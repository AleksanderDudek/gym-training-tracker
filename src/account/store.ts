import { useSyncExternalStore } from 'react';

/**
 * Konto zapamiętane na tym urządzeniu: kto jest zalogowany i jaki dostęp miał przy ostatnim
 * sprawdzeniu. Z tego bramka decyduje przy starcie — bez sieci i bez czekania na bibliotekę
 * logowania. Sesja (tokeny) leży osobno, pod kluczem biblioteki (`AUTH_STORAGE_KEY`).
 */

/** `unpaid` — tryb subskrypcji włączony, a konto nie ma opłaconej subskrypcji Naffy. */
export type Access = 'allowed' | 'blocked' | 'pending' | 'unpaid';

/** Skąd dostęp: subskrypcja Naffy, dar administratora, rola administratora, wolny dostęp. */
export type AccessSource = 'naffy' | 'naffy_stale' | 'gift' | 'admin' | 'open' | 'none';

/** Subskrypcja i dar, jak je ostatnio podał serwer — do karty konta i ekranu „nieopłacone”. */
export interface SubscriptionInfo {
  source: AccessSource;
  paidUntil: string | null;
  plan: string | null;
  cancelAtPeriodEnd: boolean;
  giftUntil: string | null;
  renewUrl: string | null;
  paymentEmailRequested: string | null;
}

export interface AccountMemo {
  userId: string;
  email: string;
  /** `null`: zalogowany, ale dostępu jeszcze nie udało się sprawdzić — wpuszczamy (domyślnie każdy go ma). */
  access: Access | null;
  admin: boolean;
  /** Kiedy ostatnio serwer potwierdził dostęp (ms); 0 — nigdy. */
  checkedAt: number;
  /** Brak — serwer sprzed subskrypcji albo dostęp jeszcze niesprawdzony. */
  sub?: SubscriptionInfo | null;
}

export const ACCOUNT_KEY = 'gt-account';
export const AUTH_STORAGE_KEY = 'gt-auth';
const EVENT = 'gt-account';

const ACCESS: readonly Access[] = ['allowed', 'blocked', 'pending', 'unpaid'];
const SOURCES: readonly AccessSource[] = ['naffy', 'naffy_stale', 'gift', 'admin', 'open', 'none'];
const str = (v: unknown): string | null => (typeof v === 'string' && v ? v : null);

/** Odpowiedź serwera albo zapis z pamięci → informacja o subskrypcji (pole po polu). */
export function cleanSub(v: unknown): SubscriptionInfo | null {
  if (!v || typeof v !== 'object') return null;
  const m = v as Record<string, unknown>;
  const source = SOURCES.find((x) => x === m.source);
  if (!source) return null;
  const time = (t: unknown) => (typeof t === 'string' && Number.isFinite(Date.parse(t)) ? t : null);
  return {
    source,
    paidUntil: time(m.paidUntil),
    plan: str(m.plan),
    cancelAtPeriodEnd: m.cancelAtPeriodEnd === true,
    giftUntil: time(m.giftUntil),
    renewUrl: typeof m.renewUrl === 'string' && m.renewUrl.startsWith('https://') ? m.renewUrl : null,
    paymentEmailRequested: str(m.paymentEmailRequested),
  };
}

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
    sub: cleanSub(m.sub),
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
 * Zmiana hasła w toku: kod z maila dał sesję, ale nowego hasła jeszcze nie ma. W `localStorage`
 * jak sama sesja — telefon zamyka aplikację z ikony, a po ponownym starcie sesja by wpuściła do
 * aplikacji bez ustawienia hasła. Liczy się tylko przy zapisanej sesji (bez niej nie ma czego kończyć).
 * Zdejmują ją: ustawione hasło i wylogowanie.
 */
const RECOVERY_KEY = 'gt-recovery';

export function recoveryPending(): boolean {
  try {
    return localStorage.getItem(RECOVERY_KEY) === '1' && localStorage.getItem(AUTH_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

export function setRecoveryPending(on: boolean): void {
  try {
    if (on) localStorage.setItem(RECOVERY_KEY, '1');
    else localStorage.removeItem(RECOVERY_KEY);
  } catch {
    // Bez pamięci: krok „nowe hasło” trwa do przeładowania, jak wcześniej.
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
