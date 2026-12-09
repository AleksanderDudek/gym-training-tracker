import type { GoTrueClient } from '@supabase/auth-js';
import { sztabAnonKey } from '../link/config';
import { authUrl } from './config';
import { AUTH_STORAGE_KEY } from './store';

/**
 * Biblioteka logowania Supabase (`@supabase/auth-js`, bez reszty `supabase-js`) — ładowana dopiero,
 * gdy jest potrzebna: ekran logowania albo sprawdzenie dostępu w tle. Start aplikacji jej nie czeka.
 *
 * `detectSessionInUrl: false`: link z maila obsługujemy sami (`?konto=…&code=…`), bo aplikacja ma
 * trasy w `#`, a na iPhonie link otwiera Safari, nie aplikację z ikony — tam działa kod z maila.
 */

let client: Promise<GoTrueClient> | null = null;

export function auth(): Promise<GoTrueClient> {
  client ??= import('@supabase/auth-js').then(
    ({ AuthClient }) =>
      new AuthClient({
        url: authUrl(),
        headers: { apikey: sztabAnonKey() },
        storageKey: AUTH_STORAGE_KEY,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
        flowType: 'pkce',
      }),
    (e: unknown) => {
      // Kawałek nie doszedł (bez sieci przy pierwszym użyciu) — następna próba ładuje od nowa.
      client = null;
      throw e;
    },
  );
  return client;
}

/** Dla testów: następne `auth()` tworzy klienta od nowa (np. po podmianie atrapy). */
export function resetAuthClient(): void {
  client = null;
}

/** Błędy logowania w słowach aplikacji — ekran wie, co powiedzieć i dokąd poprowadzić. */
export type AuthFail =
  | 'bad_login'
  | 'unconfirmed'
  | 'exists'
  | 'weak'
  | 'same_password'
  | 'bad_email'
  | 'bad_code'
  | 'rate'
  | 'signup_off'
  /** Konto z logowaniem dwuetapowym: nowe hasło wymaga też kodu z aplikacji uwierzytelniającej. */
  | 'mfa'
  | 'bad_totp'
  | 'offline'
  | 'other';

const BY_CODE: Record<string, AuthFail> = {
  invalid_credentials: 'bad_login',
  email_not_confirmed: 'unconfirmed',
  user_already_exists: 'exists',
  email_exists: 'exists',
  weak_password: 'weak',
  same_password: 'same_password',
  email_address_invalid: 'bad_email',
  validation_failed: 'bad_email',
  otp_expired: 'bad_code',
  otp_disabled: 'bad_code',
  over_email_send_rate_limit: 'rate',
  over_request_rate_limit: 'rate',
  signup_disabled: 'signup_off',
  insufficient_aal: 'mfa',
  mfa_verification_failed: 'bad_totp',
  mfa_challenge_expired: 'bad_totp',
  email_provider_disabled: 'signup_off',
};

export function authFail(e: unknown): AuthFail {
  if (!e || typeof e !== 'object') return 'other';
  const err = e as { name?: unknown; code?: unknown; status?: unknown };
  // Brak sieci, przerwane połączenie, 5xx — biblioteka zgłasza je jako „do ponowienia”.
  if (err.name === 'AuthRetryableFetchError' || err.status === 0) return 'offline';
  if (typeof err.code === 'string' && BY_CODE[err.code]) return BY_CODE[err.code]!;
  if (err.status === 429) return 'rate';
  return 'other';
}
