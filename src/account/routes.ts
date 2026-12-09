import { useSyncExternalStore } from 'react';
import { CODE_VALID_MS } from './config';

/**
 * Trasy ekranów konta w części `#` adresu — osobne dla rejestracji i logowania, żeby przycisk
 * „wstecz” prowadził tam, skąd ktoś przyszedł, a link „Załóż konto” dało się komuś wysłać.
 *
 * - `#/rejestracja` → `#/rejestracja/kod` (kod z maila potwierdza adres i od razu loguje)
 * - `#/logowanie` (adres niepotwierdzony → świeży kod i `#/rejestracja/kod`)
 * - `#/haslo` → `#/haslo/kod` (kod z maila i nowe hasło na jednym ekranie)
 *
 * Konto specjalisty (trener, dietetyk, fizjoterapeuta, lekarz) zakłada się w osobnej aplikacji,
 * GYM TRACKER Sztab — tu jest tylko odnośnik do niej.
 *
 * Adres sprzed logowania (np. zaproszenie od prowadzącego) czeka w pamięci i wraca po zalogowaniu.
 * Krok kodu też czeka w pamięci: na telefonie ktoś przełącza się do poczty, a aplikacja z ikony
 * bywa wtedy zamykana — po powrocie trafia z powrotem do kodu, nie do pustego formularza.
 */

export type AuthRoute = 'rejestracja' | 'rejestracja/kod' | 'logowanie' | 'haslo' | 'haslo/kod';

const ROUTES: readonly AuthRoute[] = ['rejestracja', 'rejestracja/kod', 'logowanie', 'haslo', 'haslo/kod'];

/** `#/logowanie` → `logowanie`; trasa aplikacji albo pusty `#` → `null`. */
export function authRouteOf(hash: string): AuthRoute | null {
  const path = hash.replace(/^#\/?/, '').split('?')[0]!.replace(/\/+$/, '');
  return ROUTES.find((r) => r === path) ?? null;
}

const EVENT = 'gt-auth-route';

/** Przejście między ekranami konta: `push` — z wpisem w historii (działa „wstecz”). */
export function goAuth(route: AuthRoute, { replace = false } = {}): void {
  const hash = `#/${route}`;
  if (window.location.hash === hash) return;
  if (replace) window.history.replaceState(window.history.state, '', hash);
  else window.history.pushState(null, '', hash);
  window.dispatchEvent(new Event(EVENT));
}

const subscribe = (fn: () => void) => {
  window.addEventListener('hashchange', fn);
  window.addEventListener('popstate', fn);
  window.addEventListener(EVENT, fn);
  return () => {
    window.removeEventListener('hashchange', fn);
    window.removeEventListener('popstate', fn);
    window.removeEventListener(EVENT, fn);
  };
};

/** Bieżąca trasa ekranu konta (albo `null`, gdy `#` wskazuje coś w aplikacji). */
export const useAuthRoute = (): AuthRoute | null =>
  useSyncExternalStore(
    subscribe,
    () => authRouteOf(window.location.hash),
    () => null,
  );

// Pamięć urządzenia. Błędy zapisu (tryb prywatny, pełna pamięć) niczego nie psują: wtedy po prostu nie pamiętamy.
const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string | null): void => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Bez pamięci — bez udogodnienia.
  }
};

const RETURN_KEY = 'gt-auth-return';
const PENDING_KEY = 'gt-auth-pending';
const KNOWN_KEY = 'gt-auth-known';

/** Adres w aplikacji, który ktoś otworzył przed zalogowaniem — po zalogowaniu wraca. Godzina ważności. */
export function rememberReturn(hash: string): void {
  if (!hash || hash === '#' || hash === '#/' || authRouteOf(hash)) return;
  write(RETURN_KEY, JSON.stringify({ hash, at: Date.now() }));
}

/** Po zalogowaniu: z ekranu konta na adres sprzed logowania albo na stronę główną (bez wpisu w historii). */
export function leaveAuthRoutes(): void {
  if (!authRouteOf(window.location.hash)) return;
  const back = takeReturn() ?? '#/';
  window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}${back}`);
  window.dispatchEvent(new Event(EVENT));
}

function takeReturn(): string | null {
  const raw = read(RETURN_KEY);
  write(RETURN_KEY, null);
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as { hash?: unknown; at?: unknown };
    const fresh = typeof v.at === 'number' && Date.now() - v.at < CODE_VALID_MS;
    return fresh && typeof v.hash === 'string' && v.hash.startsWith('#/') && !authRouteOf(v.hash) ? v.hash : null;
  } catch {
    return null;
  }
}

export type CodePurpose = 'signup' | 'recovery';

export interface Pending {
  email: string;
  purpose: CodePurpose;
  at: number;
}

/** Na jaki adres poszedł kod i po co — do kroku kodu, także po zamknięciu aplikacji. */
export function savePending(email: string, purpose: CodePurpose): void {
  write(PENDING_KEY, JSON.stringify({ email, purpose, at: Date.now() }));
}

/** Kod sprzed ponad godziny i tak wygasł — wtedy nie ma do czego wracać. */
export function readPending(): Pending | null {
  const raw = read(PENDING_KEY);
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<Pending>;
    if (typeof v.email !== 'string' || !v.email || (v.purpose !== 'signup' && v.purpose !== 'recovery') || typeof v.at !== 'number') return null;
    return Date.now() - v.at < CODE_VALID_MS ? { email: v.email, purpose: v.purpose, at: v.at } : null;
  } catch {
    return null;
  }
}

export const clearPending = (): void => write(PENDING_KEY, null);

/** Na tym urządzeniu ktoś już się logował — po wylogowaniu pierwszy jest ekran logowania, nie rejestracji. */
export const markKnownDevice = (): void => write(KNOWN_KEY, '1');
export const knownDevice = (): boolean => read(KNOWN_KEY) === '1';

/** Dokąd prowadzić, gdy `#` nie wskazuje ekranu konta: niedokończony kod, logowanie albo rejestracja. */
export function defaultAuthRoute(): AuthRoute {
  const pending = readPending();
  if (pending) return pending.purpose === 'signup' ? 'rejestracja/kod' : 'haslo/kod';
  return knownDevice() ? 'logowanie' : 'rejestracja';
}
