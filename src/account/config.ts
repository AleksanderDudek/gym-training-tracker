import { sztabAnonKey, sztabUrl } from '../link/config';

/**
 * Konta użytkowników (rejestracja, logowanie, dostęp) — włączane w buildzie.
 *
 * - `VITE_ACCOUNTS=on` (zmienna repozytorium `ACCOUNTS`) — aplikacja wymaga konta z dostępem.
 * - Adres i klucz: ten sam projekt Supabase co współpraca (`VITE_SZTAB_URL`, `VITE_SZTAB_ANON_KEY`).
 *
 * Bez przełącznika albo bez adresu aplikacja działa jak dotąd: żadnej bramki, żadnego zapytania.
 * Czytane przy każdym wywołaniu — testy podmieniają zmienne (`vi.stubEnv`).
 */
// `||`, nie `??`: workflow wdrożenia podaje nieustawioną zmienną repozytorium jako pusty tekst.
export const accountsOn = (): boolean =>
  String(import.meta.env.VITE_ACCOUNTS || '').trim().toLowerCase() === 'on' && sztabUrl() !== '' && sztabAnonKey() !== '';

export const authUrl = (): string => `${sztabUrl()}/auth/v1`;

/**
 * Adres, na który wraca link z maila (dla tych, którzy klikną link zamiast wpisać kod): ta sama
 * aplikacja z dopiskiem, po co wróciła. Supabase doda `code`. Adres musi być na liście
 * „Redirect URLs” projektu, inaczej link prowadzi na stronę główną projektu (Sztab).
 */
export const returnUrl = (purpose: 'potwierdz' | 'haslo'): string =>
  `${window.location.origin}${window.location.pathname}?konto=${purpose}`;

/** Najkrótsze hasło — jak `minimum_password_length` projektu. */
export const MIN_PASSWORD = 10;

/** Jak często sprawdzać dostęp, gdy aplikacja jest otwarta, i od jakiego wieku sprawdzać po powrocie do niej. */
export const CHECK_EVERY_MS = 6 * 3600_000;
export const RECHECK_AFTER_MS = 10 * 60_000;
