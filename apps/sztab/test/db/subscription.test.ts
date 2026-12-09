// @vitest-environment node
import { execFileSync } from 'node:child_process';
import { afterAll, afterEach, describe, expect, it } from 'vitest';
import { admin as service, anon, coachClient as userClient } from './env';

/**
 * Dostęp z subskrypcji Naffy na żywej bazie (lokalny Supabase): kolejność decyzji, zapas po
 * terminie, martwa synchronizacja, adres płatności, dar, kolejka „właśnie zapłaciłem”
 * i zapis synchronizacji tylko z kluczem `service_role`.
 */

const sql = (query: string): string =>
  execFileSync('docker', ['exec', 'supabase_db_sztab', 'psql', '-U', 'postgres', '-tAc', query], { encoding: 'utf8' }).trim();

const PRODUCT = 'prod-full';
const OTHER = 'prod-breath';

const setMode = (on: boolean, products: string[] = [PRODUCT], grace = 5) =>
  sql(
    `update private.app_settings set require_subscription = ${on}, grace_days = ${grace}, naffy_products = '{${products.join(',')}}', renew_url = 'https://naffy.io/x'`,
  );
const resetRuns = () => sql('delete from private.naffy_sync_runs');
const okRun = (daysAgo = 0) =>
  sql(`insert into private.naffy_sync_runs (at, ok, complete, rows_) values (now() - interval '${daysAgo} days', true, true, 1)`);

afterEach(() => setMode(false, [], 5));
afterAll(() => {
  setMode(false, [], 5);
  sql("update private.app_settings set renew_url = null");
});

type Client = Awaited<ReturnType<typeof userClient>>;

const day = 86_400_000;
const iso = (offsetDays: number) => new Date(Date.now() + offsetDays * day).toISOString();

let seq = 0;
function sub(email: string, periodEndDays: number, product = PRODUCT) {
  seq += 1;
  return {
    naffyId: `sub-${crypto.randomUUID()}-${seq}`,
    email,
    productId: product,
    productName: product === PRODUCT ? 'Pełny pakiet' : 'Oddech',
    status: 'active',
    plan: 'month',
    periodEnd: iso(periodEndDays),
    cancelAtPeriodEnd: false,
    cancelledAt: null,
    startedAt: iso(-30),
  };
}

async function apply(rows: unknown[], complete = false, checked: string[] = []) {
  const r = await service().rpc('naffy_sync_apply', { p_rows: rows, p_complete: complete, p_checked: checked });
  expect(r.error).toBeNull();
  return r.data as { ok: boolean; rows: number; missing: number };
}

const account = async (u: Client) => {
  const r = await u.client.rpc('app_account');
  expect(r.error).toBeNull();
  return r.data as Record<string, unknown>;
};

describe('naffy_sync_apply', () => {
  it('tylko service_role zapisuje subskrypcje i czyta kolejkę', async () => {
    const u = await userClient();
    expect((await u.client.rpc('naffy_sync_apply', { p_rows: [sub(u.email, 30)] })).error?.code).toBe('42501');
    expect((await anon().rpc('naffy_sync_apply', { p_rows: [] })).error?.code).toBe('42501');
    expect((await u.client.rpc('naffy_sync_pending')).error?.code).toBe('42501');
    expect(sql(`select count(*) from private.naffy_subscriptions where email_norm = '${u.email}'`)).toBe('0');
  });

  it('pełna lista oznacza brakujące, częściowa nie; adres porównywany bez wielkich liter i spacji', async () => {
    const u = await userClient();
    const a = sub(`  ${u.email.toUpperCase()} `, 30);
    expect(await apply([a], false)).toMatchObject({ ok: true, rows: 1 });
    expect(sql(`select email_norm from private.naffy_subscriptions where naffy_id = '${a.naffyId}'`)).toBe(u.email);

    await apply([sub('someone@example.test', 10)], false);
    expect(sql(`select missing_since is null from private.naffy_subscriptions where naffy_id = '${a.naffyId}'`)).toBe('t');

    await apply([sub('someone-else@example.test', 10)], true);
    expect(sql(`select missing_since is not null from private.naffy_subscriptions where naffy_id = '${a.naffyId}'`)).toBe('t');

    // Wraca na liście — znacznik znika.
    await apply([a], true);
    expect(sql(`select missing_since is null from private.naffy_subscriptions where naffy_id = '${a.naffyId}'`)).toBe('t');
  });

  it('ta sama subskrypcja dwa razy w jednej paczce — zapis przechodzi, wygrywa ostatnia', async () => {
    const a = sub('dup@example.test', 10);
    const later = { ...a, periodEnd: iso(40) };
    expect(await apply([a, later])).toMatchObject({ ok: true, rows: 1 });
    expect(sql(`select period_end > now() + interval '30 days' from private.naffy_subscriptions where naffy_id = '${a.naffyId}'`)).toBe('t');
  });

  it('nieudana synchronizacja zapisuje przebieg i niczego nie zmienia', async () => {
    const before = sql('select count(*) from private.naffy_subscriptions');
    const r = await service().rpc('naffy_sync_apply', { p_error: 'naffy_unauthenticated', p_complete: true });
    expect(r.data).toMatchObject({ ok: false });
    expect(sql('select count(*) from private.naffy_subscriptions')).toBe(before);
    expect(sql("select ok from private.naffy_sync_runs where error = 'naffy_unauthenticated' order by at desc limit 1")).toBe('f');
  });
});

describe('dostęp z subskrypcji', () => {
  it('tryb wyłączony: wszystko jak dotąd, ale aplikacja zna termin subskrypcji', async () => {
    setMode(false);
    const u = await userClient();
    await apply([sub(u.email, 20)]);
    expect(await account(u)).toMatchObject({ access: 'allowed', source: 'open' });
    const payer = await userClient();
    expect((await account(payer)).access).toBe('allowed');
  });

  it('tryb włączony: opłacony wchodzi, nieopłacony dostaje `unpaid` i link do odnowienia', async () => {
    resetRuns();
    okRun();
    setMode(true);
    const payer = await userClient();
    await apply([sub(payer.email, 20)]);
    const a = await account(payer);
    expect(a).toMatchObject({ access: 'allowed', source: 'naffy', plan: 'month', renewUrl: 'https://naffy.io/x' });
    expect(typeof a.paidUntil).toBe('string');

    const free = await userClient();
    expect(await account(free)).toMatchObject({ access: 'unpaid', source: 'none', paidUntil: null });
  });

  it('produkt spoza listy nie daje dostępu', async () => {
    resetRuns();
    okRun();
    setMode(true, [PRODUCT]);
    const u = await userClient();
    await apply([sub(u.email, 20, OTHER)]);
    expect((await account(u)).access).toBe('unpaid');
  });

  it('zapas dni po terminie: 3 dni po końcu okresu wchodzi przy zapasie 5, nie przy 2', async () => {
    resetRuns();
    okRun();
    const u = await userClient();
    await apply([sub(u.email, -3)]);
    setMode(true, [PRODUCT], 5);
    expect((await account(u)).access).toBe('allowed');
    setMode(true, [PRODUCT], 2);
    expect((await account(u)).access).toBe('unpaid');
  });

  it('martwa synchronizacja nie odbiera dostępu temu, kto płacił przy ostatniej udanej; innym go nie daje', async () => {
    const u = await userClient();
    await apply([sub(u.email, -8)]); // termin + 5 dni zapasu = 3 dni temu, po ostatniej udanej sprzed 9 dni
    const old = await userClient();
    await apply([sub(old.email, -20)]); // wygasła, zanim synchronizacja umarła
    resetRuns();
    okRun(9); // ostatnia udana pełna 9 dni temu
    setMode(true);
    expect(await account(u)).toMatchObject({ access: 'allowed', source: 'naffy_stale' });
    expect((await account(old)).access).toBe('unpaid');
    const fresh = await userClient();
    expect((await account(fresh)).access).toBe('unpaid');
    okRun(0);
    expect((await account(u)).access).toBe('unpaid');
  });

  it('synchronizacja „żywa” jeszcze przez tydzień, a zapas krótszy: odnowienie po ostatniej udanej nie odcina', async () => {
    const u = await userClient();
    await apply([sub(u.email, -6)]); // termin 6 dni temu, zapas 5 dni minął wczoraj
    resetRuns();
    okRun(6.5); // ostatnia udana pełna przed końcem okresu — odnowienia od tamtej pory nie widać
    setMode(true, [PRODUCT], 5);
    expect(await account(u)).toMatchObject({ access: 'allowed', source: 'naffy_stale' });
  });

  it('ręczne zatwierdzanie: płatność nie omija administratora, dar — tak', async () => {
    resetRuns();
    okRun();
    setMode(true);
    sql('update private.app_settings set auto_approve = false');
    try {
      const u = await userClient();
      await apply([sub(u.email, 20)]);
      expect((await account(u)).access).toBe('pending');
      sql(`update private.app_members set gift_until = now() + interval '3 days' where user_id = '${u.id}'`);
      expect((await account(u)).access).toBe('allowed');
    } finally {
      sql('update private.app_settings set auto_approve = true');
    }
  });

  it('blokada wygrywa z płatnością; administrator zawsze wchodzi', async () => {
    resetRuns();
    okRun();
    setMode(true);
    const u = await userClient();
    await apply([sub(u.email, 20)]);
    await account(u);
    sql(`update private.app_members set access = 'blocked' where user_id = '${u.id}'`);
    expect((await account(u)).access).toBe('blocked');

    const boss = await userClient();
    sql(`insert into private.app_admins (user_id) values ('${boss.id}')`);
    expect(await account(boss)).toMatchObject({ access: 'allowed', source: 'admin' });
  });
});

describe('użytkownik', () => {
  it('prośba o inny adres płatności: walidacja, nie własny adres, wycofanie pustym tekstem', async () => {
    const u = await userClient();
    expect((await u.client.rpc('app_request_payment_email', { p_email: 'nie-adres' })).error?.message).toBe('bad_email');
    expect((await u.client.rpc('app_request_payment_email', { p_email: u.email.toUpperCase() })).error?.message).toBe('same_email');
    expect((await u.client.rpc('app_request_payment_email', { p_email: ' Pay@Example.test ' })).data).toEqual({ requested: 'pay@example.test' });
    expect(await account(u)).toMatchObject({ paymentEmailRequested: 'pay@example.test' });
    expect((await u.client.rpc('app_request_payment_email', { p_email: '' })).data).toEqual({ requested: null });
    expect((await account(u)).paymentEmailRequested).toBeNull();
  });

  it('„właśnie zapłaciłem”: kolejka dla skryptu, najwyżej raz na 2 minuty, sprawdzenie ją zamyka', async () => {
    const u = await userClient();
    const r = await u.client.rpc('app_request_sync');
    expect(r.error).toBeNull();
    expect(r.data).toMatchObject({ queued: 1 });
    expect((await u.client.rpc('app_request_sync')).error?.message).toBe('too_soon');
    const pending = (await service().rpc('naffy_sync_pending', { p_limit: 100 })).data as string[];
    expect(pending).toContain(u.email);
    await apply([], false, [u.email]);
    expect((await service().rpc('naffy_sync_pending', { p_limit: 100 })).data as string[]).not.toContain(u.email);
  });
});

describe('administrator', () => {
  /** Administrator z sesją aal2 (TOTP), jak w accounts.test. */
  async function boss() {
    const a = await userClient();
    sql(`insert into private.app_admins (user_id) values ('${a.id}')`);
    const enrolled = await a.client.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'test' });
    const secret = enrolled.data!.type === 'totp' ? enrolled.data!.totp.secret : '';
    expect((await a.client.auth.mfa.challengeAndVerify({ factorId: enrolled.data!.id, code: await totp(secret) })).error).toBeNull();
    return a;
  }

  it('dar wpuszcza bez płatności do terminu; null go odbiera', async () => {
    resetRuns();
    okRun();
    setMode(true);
    const a = await boss();
    const u = await userClient();
    expect((await account(u)).access).toBe('unpaid');
    const g = await a.client.rpc('admin_set_gift', { p_user: u.id, p_until: iso(14), p_note: 'tester' });
    expect(g.error).toBeNull();
    expect(await account(u)).toMatchObject({ access: 'allowed', source: 'gift' });
    await a.client.rpc('admin_set_gift', { p_user: u.id, p_until: null });
    expect((await account(u)).access).toBe('unpaid');
  }, 20_000);

  it('adres płatności zatwierdzony przez administratora daje dostęp z subskrypcji z tamtego adresu', async () => {
    resetRuns();
    okRun();
    setMode(true);
    const a = await boss();
    const u = await userClient();
    const payEmail = `pay-${crypto.randomUUID()}@example.test`;
    await apply([sub(payEmail, 25)]);
    await u.client.rpc('app_request_payment_email', { p_email: payEmail });
    expect((await account(u)).access).toBe('unpaid');

    const asked = (await a.client.rpc('admin_users', { p_access: 'requests', p_query: u.email })).data as {
      users: { id: string; paymentEmailRequested: string }[];
    };
    expect(asked.users.map((x) => x.id)).toEqual([u.id]);
    expect(asked.users[0]!.paymentEmailRequested).toBe(payEmail);

    expect((await a.client.rpc('admin_set_payment_email', { p_user: u.id, p_email: payEmail })).error).toBeNull();
    expect(await account(u)).toMatchObject({ access: 'allowed', source: 'naffy', paymentEmailRequested: null });
    // Ten sam adres płatności drugiemu kontu — odmowa; adres logowania innego konta też.
    const other = await userClient();
    expect((await a.client.rpc('admin_set_payment_email', { p_user: other.id, p_email: payEmail })).error?.message).toBe('taken');
    expect((await a.client.rpc('admin_set_payment_email', { p_user: other.id, p_email: u.email })).error?.message).toBe('taken');
    // Szukanie po adresie płatności też znajduje użytkownika.
    const found = (await a.client.rpc('admin_users', { p_query: payEmail })).data as { users: { id: string }[] };
    expect(found.users.map((x) => x.id)).toEqual([u.id]);
  }, 20_000);

  it('tryb: odmowa bez produktów i bez udanej synchronizacji; skutek liczony przed włączeniem', async () => {
    const a = await boss();
    resetRuns();
    expect((await a.client.rpc('admin_set_subscription', { p_required: true, p_products: [] })).error?.message).toBe('no_products');
    expect((await a.client.rpc('admin_set_subscription', { p_required: true, p_products: [PRODUCT] })).error?.message).toBe('no_sync');
    okRun();
    const free = await userClient();
    await account(free);
    const impact = (await a.client.rpc('admin_subscription_impact', { p_products: [PRODUCT] })).data as { wouldLose: number };
    expect(impact.wouldLose).toBeGreaterThanOrEqual(1);
    expect((await a.client.rpc('admin_set_subscription', { p_renew_url: 'http://zly' })).error?.message).toBe('bad_url');
    const on = await a.client.rpc('admin_set_subscription', {
      p_required: true,
      p_products: [PRODUCT, PRODUCT, ' '],
      p_grace_days: 3,
      p_renew_url: 'https://naffy.io/odnow',
    });
    expect(on.error).toBeNull();
    expect(on.data).toMatchObject({ required: true, graceDays: 3, renewUrl: 'https://naffy.io/odnow', products: [PRODUCT] });
    expect((await account(free)).access).toBe('unpaid');
    const list = (await a.client.rpc('admin_users', { p_access: 'unpaid', p_query: free.email })).data as {
      users: { id: string }[];
      subscription: { required: boolean };
      sync: { alive: boolean };
    };
    expect(list.users.map((x) => x.id)).toEqual([free.id]);
    expect(list.subscription.required).toBe(true);
    expect(list.sync.alive).toBe(true);
  }, 20_000);

  it('okres przejściowy: dar dla każdego z dostępem, kto nie płaci', async () => {
    resetRuns();
    okRun();
    const a = await boss();
    const payer = await userClient();
    await apply([sub(payer.email, 30)]);
    await account(payer);
    const free = await userClient();
    await account(free);
    setMode(true);
    const n = await a.client.rpc('admin_gift_current', { p_until: iso(14), p_note: 'okres przejściowy' });
    expect(n.error).toBeNull();
    expect(n.data as number).toBeGreaterThanOrEqual(1);
    expect(await account(free)).toMatchObject({ access: 'allowed', source: 'gift' });
    expect(await account(payer)).toMatchObject({ source: 'naffy' });
    expect((await a.client.rpc('admin_gift_current', { p_until: iso(-1) })).error?.message).toBe('bad_value');
  }, 20_000);

  it('zwykły użytkownik nie zarządza subskrypcjami', async () => {
    const u = await userClient();
    expect((await u.client.rpc('admin_set_gift', { p_user: u.id, p_until: iso(5) })).error?.message).toBe('forbidden');
    expect((await u.client.rpc('admin_set_subscription', { p_required: false })).error?.message).toBe('forbidden');
    expect((await u.client.rpc('admin_set_payment_email', { p_user: u.id, p_email: 'a@b.cd' })).error?.message).toBe('forbidden');
    expect((await u.client.rpc('admin_gift_current', { p_until: iso(5) })).error?.message).toBe('forbidden');
    expect((await u.client.rpc('admin_subscription_impact')).error?.message).toBe('forbidden');
  });
});

/** TOTP (RFC 6238), jak w accounts.test. */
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
