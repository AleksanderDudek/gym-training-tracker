// @vitest-environment node
import { execFileSync } from 'node:child_process';
import { afterAll, describe, expect, it } from 'vitest';
import { admin as service, anon, coachClient as userClient } from './env';

/**
 * Konta aplikacji GYM TRACKER na żywej bazie (lokalny Supabase): dostęp domyślny, ręczne
 * zatwierdzanie, blokada, uprawnienia administratora i usuwanie konta.
 *
 * Schemat `private` nie jest wystawiony przez API — administratora i prowadzącego dopisujemy
 * prosto w bazie (`psql` w kontenerze), tak jak zrobi to właściciel poleceniem SQL.
 */

const sql = (query: string): string =>
  execFileSync('docker', ['exec', 'supabase_db_sztab', 'psql', '-U', 'postgres', '-tAc', query], { encoding: 'utf8' }).trim();

const makeAdmin = (id: string) => sql(`insert into private.app_admins (user_id) values ('${id}') on conflict do nothing`);
const makeCoach = (id: string) =>
  sql(
    `insert into public.coaches (id, display_name, profession, public_key, key_fingerprint, sealed_key) values ('${id}', 'Anna Test', 'trainer', '{"kty":"EC","crv":"P-256","x":"a","y":"b"}', 'AAAAAAAAAAAAAAAAAAAAAA', 'p1.x')`,
  );
const setAuto = (on: boolean) => sql(`update private.app_settings set auto_approve = ${on}`);

// Ustawienie jest wspólne dla całej bazy: po tym pliku zawsze wraca do domyślnego.
afterAll(() => setAuto(true));

type Client = Awaited<ReturnType<typeof userClient>>;

/** Włącza TOTP i podaje kod — sesja przechodzi na aal2. Zwraca sekret (do kolejnych kodów). */
async function enrollTotp(u: Client): Promise<string> {
  const enrolled = await u.client.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'test' });
  expect(enrolled.error).toBeNull();
  const secret = enrolled.data!.type === 'totp' ? enrolled.data!.totp.secret : '';
  expect((await u.client.auth.mfa.challengeAndVerify({ factorId: enrolled.data!.id, code: await totp(secret) })).error).toBeNull();
  return secret;
}

/** Administrator z aplikacją uwierzytelniającą i sesją aal2 — tylko taki zarządza dostępem. */
async function adminClient() {
  const a = await userClient();
  makeAdmin(a.id);
  await enrollTotp(a);
  return a;
}

interface Listed {
  id: string;
  email: string;
  access: string;
  seen: boolean;
  confirmed: boolean;
  coach: boolean;
  admin: boolean;
  note: string | null;
}
interface Overview {
  users: Listed[];
  total: number;
  counts: { all: number; allowed: number; blocked: number; pending: number };
  autoApprove: boolean;
}

describe('app_account', () => {
  it('nowy użytkownik ma dostęp od razu, a drugie wywołanie nic nie zmienia', async () => {
    const u = await userClient();
    const first = await u.client.rpc('app_account');
    expect(first.error).toBeNull();
    expect(first.data).toMatchObject({ access: 'allowed', admin: false });
    const again = await u.client.rpc('app_account');
    expect(again.data).toEqual(first.data);
  });

  it('bez logowania żadnej funkcji kont ani tabel `private`', async () => {
    const a = anon();
    for (const fn of ['app_account', 'app_delete_account', 'admin_users']) {
      const { error } = await a.rpc(fn);
      expect(error?.code, fn).toBe('42501');
    }
    expect((await a.rpc('admin_set_access', { p_user: crypto.randomUUID(), p_access: 'blocked' })).error?.code).toBe('42501');
    const u = await userClient();
    // `private` nie jest schematem API — PostgREST go nie zna, także dla zalogowanego.
    expect((await u.client.schema('private').from('app_members').select('*')).error).not.toBeNull();
  });

  it('zwykły użytkownik nie zarządza dostępem', async () => {
    const u = await userClient();
    const other = await userClient();
    expect((await u.client.rpc('admin_users')).error?.message).toBe('forbidden');
    expect((await u.client.rpc('admin_set_access', { p_user: other.id, p_access: 'blocked' })).error?.message).toBe('forbidden');
    expect((await u.client.rpc('admin_set_auto_approve', { p_on: false })).error?.message).toBe('forbidden');
  });
});

describe('administrator', () => {
  it('widzi użytkowników z liczbami, szuka po e-mailu i filtruje stan', async () => {
    const boss = await adminClient();
    const u = await userClient();
    await u.client.rpc('app_account');
    const never = await userClient(); // zarejestrowany, ale aplikacji jeszcze nie otworzył

    const all = await boss.client.rpc('admin_users', { p_query: u.email.slice(0, 20).toUpperCase() });
    expect(all.error).toBeNull();
    const list = all.data as Overview;
    expect(list.users.map((x) => x.id)).toEqual([u.id]);
    expect(list.users[0]).toMatchObject({ email: u.email, access: 'allowed', seen: true, confirmed: true, coach: false, admin: false });
    expect(list.counts.all).toBeGreaterThanOrEqual(3);
    expect(list.autoApprove).toBe(true);

    const notSeen = (await boss.client.rpc('admin_users', { p_query: never.email })).data as Overview;
    expect(notSeen.users[0]).toMatchObject({ access: 'allowed', seen: false });

    const blocked = (await boss.client.rpc('admin_users', { p_access: 'blocked', p_query: u.email })).data as Overview;
    expect(blocked.users).toEqual([]);
    expect((await boss.client.rpc('admin_users', { p_access: 'nope' })).error?.message).toBe('bad_access');
  });

  it('blokuje i przywraca — użytkownik widzi to przy następnym sprawdzeniu; notatka zostaje albo znika', async () => {
    const boss = await adminClient();
    const u = await userClient();
    await u.client.rpc('app_account');

    const set = await boss.client.rpc('admin_set_access', { p_user: u.id, p_access: 'blocked', p_note: '  spam  ' });
    expect(set.error).toBeNull();
    expect(set.data).toMatchObject({ access: 'blocked', note: 'spam' });
    expect((await u.client.rpc('app_account')).data).toMatchObject({ access: 'blocked' });

    // Bez notatki (null) — dotychczasowa zostaje.
    expect((await boss.client.rpc('admin_set_access', { p_user: u.id, p_access: 'allowed' })).data).toMatchObject({
      access: 'allowed',
      note: 'spam',
    });
    expect((await u.client.rpc('app_account')).data).toMatchObject({ access: 'allowed' });
    // Pusty tekst — notatka znika.
    expect((await boss.client.rpc('admin_set_access', { p_user: u.id, p_access: 'allowed', p_note: '' })).data).toMatchObject({ note: null });
  });

  it('dostęp ustawiony komuś, kto aplikacji jeszcze nie otworzył, czeka na niego', async () => {
    const boss = await adminClient();
    const u = await userClient();
    expect((await boss.client.rpc('admin_set_access', { p_user: u.id, p_access: 'blocked' })).error).toBeNull();
    expect((await u.client.rpc('app_account')).data).toMatchObject({ access: 'blocked' });
  });

  it('nie zablokuje sam siebie; zły stan i nieznany użytkownik to błędy z kodem', async () => {
    const boss = await adminClient();
    expect((await boss.client.rpc('app_account')).data).toMatchObject({ admin: true });
    expect((await boss.client.rpc('admin_set_access', { p_user: boss.id, p_access: 'blocked' })).error?.message).toBe('self');
    expect((await boss.client.rpc('admin_set_access', { p_user: crypto.randomUUID(), p_access: 'blocked' })).error?.message).toBe(
      'not_found',
    );
    const u = await userClient();
    expect((await boss.client.rpc('admin_set_access', { p_user: u.id, p_access: 'maybe' })).error?.message).toBe('bad_access');
  });

  it('ręczne zatwierdzanie: nowi czekają, administrator ich wpuszcza', async () => {
    const boss = await adminClient();
    try {
      expect((await boss.client.rpc('admin_set_auto_approve', { p_on: false })).data).toBe(false);
      const u = await userClient();
      expect((await u.client.rpc('app_account')).data).toMatchObject({ access: 'pending' });
      const waiting = (await boss.client.rpc('admin_users', { p_access: 'pending', p_query: u.email })).data as Overview;
      expect(waiting.autoApprove).toBe(false);
      expect(waiting.users.map((x) => x.id)).toEqual([u.id]);
      await boss.client.rpc('admin_set_access', { p_user: u.id, p_access: 'allowed' });
      expect((await u.client.rpc('app_account')).data).toMatchObject({ access: 'allowed' });
    } finally {
      await boss.client.rpc('admin_set_auto_approve', { p_on: true });
    }
    // Z powrotem automatycznie — kto już czekał, czeka dalej, nowi wchodzą od razu.
    expect((await (await userClient()).client.rpc('app_account')).data).toMatchObject({ access: 'allowed' });
  });

  it('sesja z samym hasłem (aal1) niczym nie zarządza — ani lista, ani blokada, ani ustawienie', async () => {
    const boss = await adminClient();
    const u = await userClient();
    expect((await boss.client.rpc('admin_users')).error).toBeNull();

    const pw = anon();
    expect((await pw.auth.signInWithPassword({ email: boss.email, password: 'correct horse battery 9' })).error).toBeNull();
    expect((await pw.rpc('admin_users')).error?.message).toBe('mfa_required');
    expect((await pw.rpc('admin_set_access', { p_user: u.id, p_access: 'blocked' })).error?.message).toBe('mfa_required');
    expect((await pw.rpc('admin_set_auto_approve', { p_on: false })).error?.message).toBe('mfa_required');
    expect(sql(`select count(*) from private.app_members where user_id = '${u.id}'`)).toBe('0');
    expect(sql('select auto_approve from private.app_settings')).toBe('t');
    // Własne konto (dostęp do aplikacji) działa i bez kodu.
    expect((await pw.rpc('app_account')).data).toMatchObject({ access: 'allowed', admin: true });
  }, 20_000);

  it('administrator bez aplikacji uwierzytelniającej musi ją najpierw włączyć', async () => {
    const boss = await userClient();
    makeAdmin(boss.id);
    const u = await userClient();
    expect((await boss.client.rpc('admin_users')).error?.message).toBe('mfa_enroll');
    expect((await boss.client.rpc('admin_set_access', { p_user: u.id, p_access: 'blocked' })).error?.message).toBe('mfa_enroll');
    expect((await boss.client.rpc('admin_set_auto_approve', { p_on: false })).error?.message).toBe('mfa_enroll');
    await enrollTotp(boss);
    expect((await boss.client.rpc('admin_users')).error).toBeNull();
  }, 20_000);
});

describe('usuwanie konta', () => {
  it('użytkownik usuwa swoje konto — logowanie przestaje działać', async () => {
    const u = await userClient();
    await u.client.rpc('app_account');
    expect((await u.client.rpc('app_delete_account')).error).toBeNull();
    expect((await service().auth.admin.getUserById(u.id)).data.user).toBeNull();
    expect((await anon().auth.signInWithPassword({ email: u.email, password: 'correct horse battery 9' })).error).not.toBeNull();
    expect(sql(`select count(*) from private.app_members where user_id = '${u.id}'`)).toBe('0');
  });

  it('konto prowadzącego Sztabu usuwa się w Sztabie', async () => {
    const u = await userClient();
    makeCoach(u.id);
    expect((await u.client.rpc('app_delete_account')).error?.message).toBe('coach_account');
    expect((await service().auth.admin.getUserById(u.id)).data.user?.id).toBe(u.id);
  });

  it('administrator najpierw traci rolę; zablokowany nie zdejmie blokady, zakładając konto od nowa', async () => {
    const boss = await adminClient();
    expect((await boss.client.rpc('app_delete_account')).error?.message).toBe('admin_account');
    expect((await service().auth.admin.getUserById(boss.id)).data.user?.id).toBe(boss.id);

    const u = await userClient();
    await boss.client.rpc('admin_set_access', { p_user: u.id, p_access: 'blocked' });
    expect((await u.client.rpc('app_delete_account')).error?.message).toBe('blocked');
    expect((await service().auth.admin.getUserById(u.id)).data.user?.id).toBe(u.id);
  }, 20_000);

  it('konto z MFA usuwa się tylko z sesji z kodem', async () => {
    const u = await userClient();
    await enrollTotp(u);
    const pw = anon();
    expect((await pw.auth.signInWithPassword({ email: u.email, password: 'correct horse battery 9' })).error).toBeNull();
    expect((await pw.rpc('app_delete_account')).error?.message).toBe('mfa_required');
    expect((await service().auth.admin.getUserById(u.id)).data.user?.id).toBe(u.id);
    expect((await u.client.rpc('app_delete_account')).error).toBeNull();
    expect((await service().auth.admin.getUserById(u.id)).data.user).toBeNull();
  }, 20_000);
});

/** TOTP (RFC 6238, SHA-1, 6 cyfr, 30 s) — kod z sekretu w base32, jak aplikacja uwierzytelniająca. */
async function totp(secret: string, at = Date.now()): Promise<string> {
  const { createHmac } = await import('node:crypto');
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let bits = '';
  for (const ch of secret.replace(/=+$/, '').toUpperCase()) bits += alphabet.indexOf(ch).toString(2).padStart(5, '0');
  const key = Buffer.from(bits.match(/.{8}/g)!.map((b) => parseInt(b, 2)));
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(at / 30_000)));
  const h = createHmac('sha1', key).update(counter).digest();
  const o = h[h.length - 1]! & 0xf;
  const n = (h.readUInt32BE(o) & 0x7fffffff) % 1_000_000;
  return String(n).padStart(6, '0');
}
