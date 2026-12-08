import { useSyncExternalStore } from 'react';

/**
 * Konto zapamiętane na tym urządzeniu: kto jest zalogowany i jaki dostęp miał przy ostatnim
 * sprawdzeniu. Z tego bramka decyduje przy starcie — bez sieci i bez czekania na bibliotekę
 * logowania. Sesja (tokeny) leży osobno, pod kluczem biblioteki (`AUTH_STORAGE_KEY`).
 */

export type Access = 'allowed' | 'blocked' | 'pending';

export interface AccountMemo {
  userId: string;
  email: string;
  /** `null`: zalogowany, ale dostępu jeszcze nie udało się sprawdzić — wpuszczamy (domyślnie każdy go ma). */
  access: Access | null;
  admin: boolean;
  /** Kiedy ostatnio serwer potwierdził dostęp (ms); 0 — nigdy. */
  checkedAt: number;
}

export const ACCOUNT_KEY = 'gt-account';
export const AUTH_STORAGE_KEY = 'gt-auth';
const EVENT = 'gt-account';

const ACCESS: readonly Access[] = ['allowed', 'blocked', 'pending'];

function clean(v: unknown): AccountMemo | null {
  if (!v || typeof v !== 'object') return null;
  const m = v as Record<string, unknown>;
  if (typeof m.userId !== 'string' || !m.userId || typeof m.email !== 'string') return null;
  return {
    userId: m.userId,
    email: m.email,
    access: ACCESS.find((a) => a === m.access) ?? null,
    admin: m.admin === true,
    checkedAt: typeof m.checkedAt === 'number' && Number.isFinite(m.checkedAt) ? m.checkedAt : 0,
  };
}

let cache: { raw: string | null; memo: AccountMemo | null } = { raw: null, memo: null };
/**
 * Ostatni zapis, który nie trafił do pamięci urządzenia (pełna, tryb prywatny): obowiązuje do
 * zamknięcia karty, inaczej udane logowanie zostawiłoby kogoś na ekranie logowania.
 * `undefined` — brak takiego zapisu, liczy się `localStorage`.
 */
let unsaved: AccountMemo | null | undefined;

export function readAccount(): AccountMemo | null {
  if (unsaved !== undefined) return unsaved;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(ACCOUNT_KEY);
  } catch {
    return null;
  }
  // Ten sam obiekt, dopóki zapis się nie zmienił — `useSyncExternalStore` porównuje referencje.
  if (raw === cache.raw) return cache.memo;
  let memo: AccountMemo | null = null;
  try {
    memo = raw ? clean(JSON.parse(raw)) : null;
  } catch {
    memo = null;
  }
  cache = { raw, memo };
  return memo;
}

export function writeAccount(memo: AccountMemo | null): void {
  try {
    if (memo) localStorage.setItem(ACCOUNT_KEY, JSON.stringify(memo));
    else localStorage.removeItem(ACCOUNT_KEY);
    unsaved = undefined;
  } catch {
    // Pełna pamięć albo tryb prywatny: konto działa do zamknięcia karty.
    unsaved = memo;
  }
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Zmiana hasła w toku: kod z maila (albo link) dał sesję, ale nowego hasła jeszcze nie ma.
 * W `sessionStorage`, żeby przeładowanie karty nie wpuściło do aplikacji bez ustawienia hasła.
 */
const RECOVERY_KEY = 'gt-recovery';

export function recoveryPending(): boolean {
  try {
    return sessionStorage.getItem(RECOVERY_KEY) === '1';
  } catch {
    return false;
  }
}

export function setRecoveryPending(on: boolean): void {
  try {
    if (on) sessionStorage.setItem(RECOVERY_KEY, '1');
    else sessionStorage.removeItem(RECOVERY_KEY);
  } catch {
    // Bez pamięci karty: krok „nowe hasło” trwa do przeładowania, jak wcześniej.
  }
}

/** Zmiana konta — w tej karcie (zdarzenie) i w innych (zdarzenie `storage`). */
export function onAccountChange(fn: () => void): () => void {
  const storage = (e: StorageEvent) => {
    if (e.key === ACCOUNT_KEY || e.key === null) fn();
  };
  window.addEventListener(EVENT, fn);
  window.addEventListener('storage', storage);
  return () => {
    window.removeEventListener(EVENT, fn);
    window.removeEventListener('storage', storage);
  };
}

export const useAccount = (): AccountMemo | null => useSyncExternalStore(onAccountChange, readAccount, () => null);
