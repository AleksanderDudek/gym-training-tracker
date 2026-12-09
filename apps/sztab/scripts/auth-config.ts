/**
 * Ustawienia logowania projektu Supabase na produkcji — z repozytorium, jednym poleceniem
 * (spec `docs/superpowers/specs/2026-12-09-logowanie-rozdzielone-design.md`).
 *
 *   npm run auth:config -w @gymtracker/sztab              # pokaż różnice, nic nie zmieniaj
 *   npm run auth:config -w @gymtracker/sztab -- --apply   # zapisz
 *
 * Źródło prawdy to `supabase/config.toml` (tematy maili, długość i ważność kodu, minimalne hasło)
 * i `supabase/templates/*.html` — te same, których używa lokalny Supabase w testach.
 *
 * Token: `SUPABASE_ACCESS_TOKEN` (Personal Access Token z panelu Supabase) z otoczenia albo z `~/.env`.
 * Poczta (opcjonalnie, z otoczenia albo `~/.env`): `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`,
 * `SMTP_ADMIN_EMAIL`, `SMTP_SENDER_NAME` — bez własnej poczty Supabase wysyła tylko do członków
 * organizacji, najwyżej 2 maile na godzinę. Skrypt nigdy nie wypisuje tokenu ani hasła poczty.
 */
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SUPABASE_DIR = join(HERE, '..', 'supabase');

export type AuthConfig = Record<string, string | number | boolean | null>;

/** Wartość `klucz = …` z sekcji `[nazwa]` pliku TOML (tylko proste wartości — tyle tu potrzeba). */
export function tomlValue(toml: string, section: string, key: string): string | number | boolean | undefined {
  let inside = false;
  for (const raw of toml.split('\n')) {
    const line = raw.trim();
    if (line.startsWith('[')) {
      inside = line === `[${section}]`;
      continue;
    }
    if (!inside || line.startsWith('#')) continue;
    const m = line.match(/^([A-Za-z_]+)\s*=\s*(.+)$/);
    if (!m || m[1] !== key) continue;
    const v = m[2]!.trim();
    if (v.startsWith('"')) return JSON.parse(v.replace(/\s+#.*$/, '')) as string;
    if (v === 'true' || v === 'false') return v === 'true';
    const n = Number(v.replace(/\s+#.*$/, ''));
    return Number.isFinite(n) ? n : v;
  }
  return undefined;
}

/** Ustawienia, które produkcja ma mieć — z `config.toml` i szablonów w repozytorium. */
export function desiredFromRepo(dir = SUPABASE_DIR): AuthConfig {
  const toml = readFileSync(join(dir, 'config.toml'), 'utf8');
  const need = <T>(v: T | undefined, what: string): T => {
    if (v === undefined) throw new Error(`config.toml: brak ${what}`);
    return v;
  };
  const template = (section: string) => {
    const path = String(need(tomlValue(toml, section, 'content_path'), `${section}.content_path`));
    return readFileSync(join(dir, '..', path), 'utf8');
  };
  return {
    mailer_autoconfirm: !need(tomlValue(toml, 'auth.email', 'enable_confirmations'), 'auth.email.enable_confirmations'),
    mailer_otp_length: need(tomlValue(toml, 'auth.email', 'otp_length'), 'auth.email.otp_length') as number,
    mailer_otp_exp: need(tomlValue(toml, 'auth.email', 'otp_expiry'), 'auth.email.otp_expiry') as number,
    password_min_length: need(tomlValue(toml, 'auth', 'minimum_password_length'), 'auth.minimum_password_length') as number,
    mailer_subjects_confirmation: String(need(tomlValue(toml, 'auth.email.template.confirmation', 'subject'), 'temat potwierdzenia')),
    mailer_templates_confirmation_content: template('auth.email.template.confirmation'),
    mailer_subjects_recovery: String(need(tomlValue(toml, 'auth.email.template.recovery', 'subject'), 'temat zmiany hasła')),
    mailer_templates_recovery_content: template('auth.email.template.recovery'),
  };
}

const SMTP_KEYS = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SMTP_ADMIN_EMAIL', 'SMTP_SENDER_NAME'] as const;

/** Własna poczta — tylko gdy podane są wszystkie pola; razem z nią wyższy limit maili na godzinę. */
export function smtpFrom(env: Record<string, string | undefined>): AuthConfig | null {
  if (SMTP_KEYS.some((k) => !env[k])) return null;
  return {
    smtp_host: env.SMTP_HOST!,
    smtp_port: env.SMTP_PORT!,
    smtp_user: env.SMTP_USER!,
    smtp_pass: env.SMTP_PASS!,
    smtp_admin_email: env.SMTP_ADMIN_EMAIL!,
    smtp_sender_name: env.SMTP_SENDER_NAME!,
    rate_limit_email_sent: 100,
  };
}

// Hasło poczty i login (u części dostawców login to identyfikator klucza dostępu) — nigdy na ekran.
const SECRET = new Set(['smtp_pass']);
const HIDDEN = new Set(['smtp_pass', 'smtp_user']);

/** Krótki opis wartości do tabeli różnic: szablon jako długość i to, czy niesie kod / link; sekret — tylko „ustawione”. */
export function describe(key: string, v: unknown): string {
  if (v === null || v === undefined || v === '') return '—';
  if (HIDDEN.has(key)) return '(ustawione)';
  if (key.startsWith('mailer_templates_')) {
    const s = String(v);
    return `${s.length} znaków, kod: ${s.includes('.Token }}') ? 'tak' : 'NIE'}, link: ${s.includes('ConfirmationURL') ? 'TAK' : 'nie'}`;
  }
  return JSON.stringify(v);
}

/** Klucze, które zmieni zapis (hasła poczty porównać się nie da — API go nie zwraca — więc zawsze). */
export function diff(now: AuthConfig, want: AuthConfig): string[] {
  return Object.keys(want).filter((k) => SECRET.has(k) || String(now[k] ?? '') !== String(want[k] ?? ''));
}

function readDotEnv(): Record<string, string> {
  const out: Record<string, string> = {};
  let text = '';
  try {
    text = readFileSync(join(homedir(), '.env'), 'utf8');
  } catch {
    return out;
  }
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) out[m[1]!] = m[2]!.replace(/^(['"])(.*)\1$/, '$2');
  }
  return out;
}

function projectRef(env: Record<string, string | undefined>): string {
  if (env.SUPABASE_PROJECT_REF) return env.SUPABASE_PROJECT_REF;
  try {
    return readFileSync(join(SUPABASE_DIR, '.temp', 'project-ref'), 'utf8').trim();
  } catch {
    throw new Error('Nie wiem, który projekt: ustaw SUPABASE_PROJECT_REF albo połącz katalog (`npx supabase link`).');
  }
}

async function main(): Promise<void> {
  const apply = process.argv.includes('--apply');
  const env = { ...readDotEnv(), ...process.env };
  const token = env.SUPABASE_ACCESS_TOKEN;
  if (!token) throw new Error('Brak SUPABASE_ACCESS_TOKEN (otoczenie albo ~/.env).');
  const ref = projectRef(env);
  const url = `https://api.supabase.com/v1/projects/${ref}/config/auth`;
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Odczyt ustawień: HTTP ${res.status}`);
  const now = (await res.json()) as AuthConfig;

  const smtp = smtpFrom(env);
  const want: AuthConfig = { ...desiredFromRepo(), ...(smtp ?? {}) };
  const changes = diff(now, want);

  console.log(`Projekt ${ref}${apply ? '' : ' (podgląd — zapis: --apply)'}`);
  for (const k of Object.keys(want)) {
    const changed = changes.includes(k);
    console.log(`  ${changed ? '→' : '='} ${k}: ${describe(k, now[k])}${changed ? `  ⇒  ${describe(k, want[k])}` : ''}`);
  }
  if (!smtp) {
    console.log(
      now.smtp_host
        ? `  = poczta: własna (${describe('smtp_host', now.smtp_host)}) — bez zmian`
        : '  ! poczta: wbudowana Supabase — maile dojdą tylko do członków organizacji, 2 na godzinę. Dodaj SMTP_* do ~/.env.',
    );
  }
  if (!changes.length) return console.log('Nic do zmiany.');
  if (!apply) return console.log(`Do zmiany: ${changes.length}. Uruchom z --apply, żeby zapisać.`);

  const body = Object.fromEntries(changes.map((k) => [k, want[k]]));
  const put = await fetch(url, { method: 'PATCH', headers, body: JSON.stringify(body) });
  if (!put.ok) throw new Error(`Zapis ustawień: HTTP ${put.status} ${(await put.text()).slice(0, 300)}`);
  const after = (await put.json()) as AuthConfig;
  const left = diff(after, want).filter((k) => !SECRET.has(k));
  if (left.length) throw new Error(`Zapisane, ale serwer ma inne wartości: ${left.join(', ')}`);
  console.log(`Zapisane: ${changes.join(', ')}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e: unknown) => {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  });
}
