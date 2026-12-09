import { isRpcError } from '../link/rpc';
import { deleteOwnAccount, fetchAccount, requestPaymentEmail, requestSync } from './api';
import { auth, authFail, resetAuthClient } from './client';
import type { AuthFail } from './client';
import { OTP_LENGTH } from './config';
import { clearPending, markKnownDevice } from './routes';
import type { CodePurpose } from './routes';
import { AUTH_STORAGE_KEY, readAccount, setRecoveryPending, writeAccount } from './store';

/**
 * Operacje konta użytkownika aplikacji: logowanie, rejestracja z kodem, reset hasła kodem,
 * wylogowanie, usunięcie konta i sprawdzenie dostępu. Maile niosą tylko kod — żadnych linków,
 * które na telefonie otworzyłyby inną przeglądarkę albo inną aplikację. Łączą bibliotekę logowania (`client.ts`), funkcje bazy (`api.ts`)
 * i pamięć urządzenia (`store.ts`). Każda kończy się wynikiem, nie wyjątkiem.
 */

type AuthClient = Awaited<ReturnType<typeof auth>>;
type Session = NonNullable<Awaited<ReturnType<AuthClient['getSession']>>['data']['session']>;

async function client(): Promise<AuthClient | null> {
  try {
    return await auth();
  } catch {
    // Kawałek z biblioteką nie doszedł (bez sieci przy pierwszym użyciu).
    return null;
  }
}

/**
 * Pokolenie sesji: rośnie przy wylogowaniu i przy każdym nowym zalogowaniu. Sprawdzenie dostępu
 * zaczęte w starym pokoleniu niczego już nie zapisze ani nikogo nie wyloguje — inaczej odpowiedź,
 * która przyszła po „Wyloguj”, przywróciłaby konto bez sesji, a spóźnione „brak sesji” sprzed
 * logowania wylogowałoby kogoś, kto właśnie się zalogował.
 */
let epoch = 0;
let inflight: { epoch: number; result: Promise<CheckResult> } | null = null;

/** Ile wylogowanie czeka na serwer (unieważnienie sesji), zanim i tak wyczyści urządzenie. */
const SIGN_OUT_WAIT_MS = 3000;

const remember = (session: Session, access: Awaited<ReturnType<typeof fetchAccount>> | null) =>
  writeAccount({
    userId: session.user.id,
    email: session.user.email ?? '',
    access: access?.access ?? null,
    admin: access?.admin ?? false,
    checkedAt: access ? Date.now() : 0,
    sub: access?.sub ?? null,
  });

/** Sesja usunięta z urządzenia — także wtedy, gdy serwer nie odpowiada (wylogowanie bez sieci). */
async function forget(a: AuthClient | null): Promise<void> {
  epoch += 1;
  setRecoveryPending(false);
  if (a) {
    const library = (async () => {
      await a.stopAutoRefresh().catch(() => {});
      await a.signOut({ scope: 'local' }).catch(() => {});
    })();
    // Słaba sieć nie trzyma przycisku „Wyloguj”: po chwili urządzenie czyści się samo.
    await Promise.race([library, new Promise((r) => window.setTimeout(r, SIGN_OUT_WAIT_MS))]);
  }
  try {
    for (const key of [AUTH_STORAGE_KEY, `${AUTH_STORAGE_KEY}-code-verifier`, `${AUTH_STORAGE_KEY}-user`]) localStorage.removeItem(key);
  } catch {
    // Pamięć niedostępna: nie było tam też sesji.
  }
  resetAuthClient();
  writeAccount(null);
}

export type CheckResult = 'ok' | 'offline' | 'signed_out';

/**
 * Pyta serwer o dostęp i zapamiętuje odpowiedź. Bez sieci zostawia, co było (bramka wpuszcza
 * według ostatniej odpowiedzi). Nieważny token: jedna próba odświeżenia; potem wylogowanie.
 * Równoległe wywołania w tym samym pokoleniu sesji dostają jedno sprawdzenie.
 */
export function checkAccess(): Promise<CheckResult> {
  if (inflight?.epoch === epoch) return inflight.result;
  const mine = { epoch, result: runCheck(epoch) };
  inflight = mine;
  const done = () => {
    if (inflight === mine) inflight = null;
  };
  mine.result.then(done, done);
  return mine.result;
}

async function runCheck(at: number): Promise<CheckResult> {
  // Pokolenie się zmieniło (wylogowanie, nowe logowanie): ten wynik już nic nie znaczy.
  const stale = () => epoch !== at;
  const a = await client();
  if (!a) return 'offline';
  const { data, error } = await a.getSession();
  let session = data.session;
  if (stale()) return 'offline';
  if (!session) {
    if (error && authFail(error) === 'offline') return 'offline';
    if (readAccount()) await forget(a);
    return 'signed_out';
  }
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const access = await fetchAccount(session.access_token);
      if (stale()) return 'offline';
      remember(session, access);
      return 'ok';
    } catch (e) {
      if (stale()) return 'offline';
      if (isRpcError(e, 'unauthorized') && attempt === 0) {
        const r = await a.refreshSession();
        if (stale()) return 'offline';
        if (r.data.session) {
          session = r.data.session;
          continue;
        }
        if (r.error && authFail(r.error) === 'offline') return 'offline';
        // Konto usunięte albo sesja odwołana: z tego urządzenia też.
        await forget(a);
        return 'signed_out';
      }
      if (isRpcError(e, 'unauthorized')) {
        await forget(a);
        return 'signed_out';
      }
      // Bez sieci albo dziwna odpowiedź: zalogowany, dostęp jak ostatnio (albo jeszcze nieznany).
      const memo = readAccount();
      if (!memo || memo.userId !== session.user.id) remember(session, null);
      return 'offline';
    }
  }
  return 'offline';
}

/**
 * Po udanym zalogowaniu (hasło, kod, link, nowe hasło): nowe pokolenie sesji i sprawdzenie
 * dostępu. Serwer odrzucił świeżą sesję — błąd na ekranie, nie cichy powrót do pustego formularza.
 */
async function enter(): Promise<Outcome> {
  epoch += 1;
  if ((await checkAccess()) === 'signed_out') return 'other';
  clearPending();
  markKnownDevice();
  return 'ok';
}

export type Outcome = 'ok' | AuthFail;

export async function signIn(email: string, password: string): Promise<Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const { error } = await a.signInWithPassword({ email: email.trim(), password });
  if (error) return authFail(error);
  return enter();
}

/**
 * Skąd konto: szablon maila w Supabase (`apps/sztab/supabase/templates/`) pisze po tym, czyj to
 * kod — aplikacji czy panelu specjalisty. Tylko wygląd maila; o uprawnieniach nie decyduje.
 */
export const SIGNUP_ORIGIN = { app: 'gym-tracker' } as const;

/** `code` — mail z kodem wysłany; `ok` — projekt nie wymaga potwierdzenia, zalogowany od razu. */
export async function signUp(email: string, password: string): Promise<'code' | Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const { data, error } = await a.signUp({ email: email.trim(), password, options: { data: { ...SIGNUP_ORIGIN } } });
  if (error) return authFail(error);
  if (data.session) return enter();
  // Adres z potwierdzonym kontem: Supabase odpowiada „sukcesem” bez tożsamości i maila nie wysyła.
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) return 'exists';
  return 'code';
}

/** Kod z maila. Po rejestracji — od razu zalogowany; po resecie — sesja do ustawienia nowego hasła. */
export async function verifyCode(email: string, code: string, purpose: CodePurpose): Promise<Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const token = code.replace(/\D/g, '');
  if (token.length !== OTP_LENGTH) return 'bad_code';
  const { error } = await a.verifyOtp({ email: email.trim(), token, type: purpose === 'signup' ? 'email' : 'recovery' });
  if (error) return authFail(error);
  if (purpose === 'signup') return enter();
  setRecoveryPending(true);
  return 'ok';
}

export async function resendCode(email: string, purpose: CodePurpose): Promise<Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const { error } =
    purpose === 'signup'
      ? await a.resend({ type: 'signup', email: email.trim() })
      : await a.resetPasswordForEmail(email.trim());
  return error ? authFail(error) : 'ok';
}

/** Mail z kodem do zmiany hasła. Supabase nie mówi, czy konto istnieje — ekran też nie. */
export const forgotPassword = (email: string): Promise<Outcome> => resendCode(email, 'recovery');

/**
 * Nowe hasło po kodzie z maila (sesja z `verifyCode(…, 'recovery')`), potem do aplikacji.
 * Konto z logowaniem dwuetapowym (administrator, specjalista) dostaje `mfa` — wtedy drugi raz,
 * z kodem z aplikacji uwierzytelniającej (`totp`).
 */
export async function setNewPassword(password: string, totp?: string): Promise<Outcome> {
  const a = await client();
  if (!a) return 'offline';
  if (totp !== undefined) {
    const code = totp.replace(/\D/g, '');
    if (code.length !== 6) return 'bad_totp';
    const factors = await a.mfa.listFactors();
    const factorId = factors.data?.totp[0]?.id;
    if (!factorId) return factors.error ? authFail(factors.error) : 'other';
    const verified = await a.mfa.challengeAndVerify({ factorId, code });
    if (verified.error) return authFail(verified.error);
  }
  const { error } = await a.updateUser({ password });
  if (error) return authFail(error);
  setRecoveryPending(false);
  return enter();
}

/** Zmiana hasła z Ustawień: obecne hasło potwierdza, że to właściciel konta, potem nowe. */
export async function changePassword(email: string, current: string, next: string): Promise<Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const check = await a.signInWithPassword({ email, password: current });
  if (check.error) return authFail(check.error);
  const { error } = await a.updateUser({ password: next });
  return error ? authFail(error) : 'ok';
}

/**
 * Wylogowanie z tego urządzenia. Dane aplikacji zostają; inne urządzenia — bez zmian. Niedokończony
 * kod z maila też znika — następna osoba na tym urządzeniu nie dostanie kroku kodu z cudzym adresem.
 */
export async function signOut(): Promise<void> {
  clearPending();
  await forget(await client());
}

/** Odmowy z bazy, które ekran tłumaczy po swojemu (reszta to „nie udało się”). */
export type DeleteRefusal = 'coach_account' | 'admin_account' | 'mfa_required';
const REFUSALS: readonly DeleteRefusal[] = ['coach_account', 'admin_account', 'mfa_required'];

export async function deleteAccount(): Promise<'ok' | DeleteRefusal | 'offline' | 'other'> {
  const a = await client();
  if (!a) return 'offline';
  const { data } = await a.getSession();
  if (!data.session) return 'other';
  try {
    await deleteOwnAccount(data.session.access_token);
  } catch (e) {
    const refusal = REFUSALS.find((r) => isRpcError(e, r));
    if (refusal) return refusal;
    return isRpcError(e, 'offline') ? 'offline' : 'other';
  }
  await forget(a);
  return 'ok';
}

/** Ważny token zalogowanego (odświeżony, gdy trzeba) — dla panelu administratora. */
export async function accessToken(): Promise<string | null> {
  const a = await client();
  if (!a) return null;
  const { data } = await a.getSession();
  return data.session?.access_token ?? null;
}

export type PaidCheck = 'queued' | 'sync_down' | 'too_soon' | 'offline' | 'other';

/**
 * „Właśnie zapłaciłem”: prosi o sprawdzenie adresu w Naffy (skrypt synchronizacji robi to co kilka
 * minut). Wynik sprawdzenia przyjdzie przy kolejnych `checkAccess()` — ekran pyta je sam.
 * `sync_down` — synchronizacja nie działa, prośba czeka, aż ruszy.
 */
export async function requestPaidCheck(): Promise<PaidCheck> {
  const token = await accessToken();
  if (!token) return 'other';
  try {
    const r = await requestSync(token);
    return r.syncAlive ? 'queued' : 'sync_down';
  } catch (e) {
    if (isRpcError(e, 'too_soon')) return 'too_soon';
    return isRpcError(e, 'offline') ? 'offline' : 'other';
  }
}

export type PaymentEmailResult = 'ok' | 'bad_email' | 'same_email' | 'offline' | 'other';

/** „Płaciłem z innego adresu”: prośba do administratora o powiązanie adresu z płatności. */
export async function askPaymentEmail(email: string): Promise<PaymentEmailResult> {
  const token = await accessToken();
  if (!token) return 'other';
  try {
    await requestPaymentEmail(token, email.trim());
  } catch (e) {
    for (const code of ['bad_email', 'same_email', 'offline'] as const) if (isRpcError(e, code)) return code;
    return 'other';
  }
  await checkAccess();
  return 'ok';
}
