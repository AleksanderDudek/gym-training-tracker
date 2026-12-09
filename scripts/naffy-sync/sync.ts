/**
 * Synchronizacja subskrypcji Naffy → baza kont GYM TRACKER. Uruchamiana przez LaunchAgenta na Macu
 * właściciela (instrukcja: scripts/naffy-sync/README.md).
 *
 *   npx tsx scripts/naffy-sync/sync.ts            pełna lista sklepu (raz na dobę)
 *   npx tsx scripts/naffy-sync/sync.ts --requests  tylko adresy z „właśnie zapłaciłem” (co 5 min)
 *   npx tsx scripts/naffy-sync/sync.ts --check     pobierz i pokaż produkty, niczego nie zapisuj
 *
 * Konfiguracja z `~/.env` (albo `--env <plik>`), nigdy z repozytorium:
 *   NAFFY_SESSION_COOKIE      nagłówek Cookie z zalogowanego dash.naffy.io
 *   GT_SUPABASE_URL           adres projektu Supabase (np. https://xxx.supabase.co)
 *   GT_SUPABASE_SERVICE_KEY   klucz service_role (albo sb_secret_…) — tylko na tym komputerze
 */
import { execFile } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fetchAll, fetchForEmail, NAFFY_API, NaffyAuthError, parseEnv, readPage, SUBSCRIPTIONS_QUERY, summarize } from './lib';
import type { Fetcher, SyncRow } from './lib';

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const envPath = (() => {
  const i = args.indexOf('--env');
  return i >= 0 && args[i + 1] ? args[i + 1]! : join(homedir(), '.env');
})();

function config() {
  let file: Record<string, string> = {};
  try {
    file = parseEnv(readFileSync(envPath, 'utf8'));
  } catch {
    // Brak pliku: tylko zmienne środowiska.
  }
  const get = (k: string) => (process.env[k] || file[k] || '').trim();
  return {
    cookie: get('NAFFY_SESSION_COOKIE'),
    url: get('GT_SUPABASE_URL').replace(/\/+$/, ''),
    key: get('GT_SUPABASE_SERVICE_KEY'),
    // Tylko do testu skryptu przeciw atrapie Naffy.
    naffyApi: get('NAFFY_API_URL') || NAFFY_API,
  };
}

const log = (msg: string) => console.log(`${new Date().toISOString()} ${msg}`);

/** Powiadomienie macOS, najwyżej raz na 6 h dla tego samego powodu (kolejka biega co 5 min). */
function notify(reason: string, body: string): void {
  const state = join(homedir(), '.naffy-sync-state.json');
  let seen: Record<string, number> = {};
  try {
    seen = JSON.parse(readFileSync(state, 'utf8')) as Record<string, number>;
  } catch {
    seen = {};
  }
  if (Date.now() - (seen[reason] ?? 0) < 6 * 3600_000) return;
  seen[reason] = Date.now();
  try {
    writeFileSync(state, JSON.stringify(seen));
  } catch {
    // Bez zapisu stanu powiadomienie przyjdzie częściej — nic gorszego.
  }
  const script = `display notification ${JSON.stringify(body)} with title "GYM TRACKER — Naffy"`;
  execFile('osascript', ['-e', script], () => {});
}

function naffy(api: string, cookie: string): Fetcher {
  return async (variables) => {
    const res = await fetch(api, {
      method: 'POST',
      // Zawieszone połączenie nie może trzymać procesu: launchd nie uruchomi następnego, póki ten żyje.
      signal: AbortSignal.timeout(30_000),
      headers: { 'content-type': 'application/json', cookie, origin: 'https://dash.naffy.io', referer: 'https://dash.naffy.io/' },
      body: JSON.stringify({ query: SUBSCRIPTIONS_QUERY, variables }),
    });
    return readPage(res.status, await res.text());
  };
}

async function rpc(url: string, key: string, name: string, body: Record<string, unknown>): Promise<unknown> {
  const res = await fetch(`${url}/rest/v1/rpc/${name}`, {
    method: 'POST',
    signal: AbortSignal.timeout(30_000),
    headers: { 'content-type': 'application/json', apikey: key, authorization: `Bearer ${key}` },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`supabase ${name}: HTTP ${res.status} ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : null;
}

async function main(): Promise<number> {
  const cfg = config();
  const check = flag('--check');
  if (!cfg.cookie) {
    log('Brak NAFFY_SESSION_COOKIE w ~/.env.');
    return 2;
  }
  if (!check && (!cfg.url || !cfg.key)) {
    log('Brak GT_SUPABASE_URL albo GT_SUPABASE_SERVICE_KEY w ~/.env.');
    return 2;
  }
  const get = naffy(cfg.naffyApi, cfg.cookie);
  const apply = (rows: SyncRow[], complete: boolean, checked: string[] = [], error: string | null = null) =>
    rpc(cfg.url, cfg.key, 'naffy_sync_apply', { p_rows: rows, p_complete: complete, p_checked: checked, p_error: error });

  try {
    if (flag('--requests')) {
      const pending = (await rpc(cfg.url, cfg.key, 'naffy_sync_pending', { p_limit: 20 })) as string[];
      if (!pending.length) return 0;
      const rows: SyncRow[] = [];
      for (const email of pending) rows.push(...(await fetchForEmail(get, email)));
      const r = await apply(rows, false, pending);
      log(`Kolejka: ${pending.length} adres(ów), ${rows.length} subskrypcji. ${JSON.stringify(r)}`);
      return 0;
    }

    const rows = await fetchAll(get);
    // Sklep z subskrypcjami nagle bez żadnej: raczej zła odpowiedź niż prawda — nie zapisujemy jako pełnej.
    if (rows.length === 0) throw new Error('naffy_empty_list');
    const s = summarize(rows);
    log(`Naffy: ${s.total} subskrypcji.`);
    for (const p of s.products) log(`  ${p.id ?? '(bez produktu)'}  ${p.name ?? ''}  wszystkie: ${p.count}, opłacone dziś: ${p.active}`);
    if (check) return 0;
    const r = await apply(rows, true);
    log(`Zapisane: ${JSON.stringify(r)}`);
    return 0;
  } catch (e) {
    const auth = e instanceof NaffyAuthError;
    const msg = auth ? 'naffy_unauthenticated' : e instanceof Error ? e.message : String(e);
    log(`Błąd: ${msg}`);
    if (!check && cfg.url && cfg.key) {
      // Zapis przebiegu, żeby panel pokazał, od kiedy synchronizacja nie działa. Żadnych zmian w danych.
      await apply([], !flag('--requests'), [], msg.slice(0, 500)).catch(() => {});
    }
    notify(
      auth ? 'auth' : 'error',
      auth ? 'Sesja Naffy wygasła — odnów NAFFY_SESSION_COOKIE w ~/.env.' : `Synchronizacja z Naffy nie działa: ${msg.slice(0, 120)}`,
    );
    return 1;
  }
}

// Bezpiecznik całego przebiegu: cokolwiek zawiśnie, proces kończy się po 10 minutach.
setTimeout(() => {
  log('Przekroczony czas przebiegu (10 min).');
  process.exit(1);
}, 10 * 60_000).unref();

main().then((code) => process.exit(code));
