import { isRpcError } from '../link/rpc';
import { deleteOwnAccount, fetchAccount } from './api';
import { auth, authFail, resetAuthClient } from './client';
import type { AuthFail } from './client';
import { returnUrl } from './config';
import { AUTH_STORAGE_KEY, readAccount, writeAccount } from './store';

/**
 * Operacje konta: logowanie, rejestracja z kodem, reset hasła, wylogowanie, usunięcie konta
 * i sprawdzenie dostępu. Łączą bibliotekę logowania (`client.ts`), funkcje bazy (`api.ts`)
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

const remember = (session: Session, access: Awaited<ReturnType<typeof fetchAccount>> | null) =>
  writeAccount({
    userId: session.user.id,
    email: session.user.email ?? '',
    access: access?.access ?? null,
    admin: access?.admin ?? false,
    checkedAt: access ? Date.now() : 0,
  });

/** Sesja usunięta z urządzenia — także wtedy, gdy serwer nie odpowiada (wylogowanie bez sieci). */
async function forget(a: AuthClient | null): Promise<void> {
  if (a) {
    await a.stopAutoRefresh().catch(() => {});
    await a.signOut({ scope: 'local' }).catch(() => {});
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
 */
export async function checkAccess(): Promise<CheckResult> {
  const a = await client();
  if (!a) return 'offline';
  const { data, error } = await a.getSession();
  let session = data.session;
  if (!session) {
    if (error && authFail(error) === 'offline') return 'offline';
    if (readAccount()) await forget(a);
    return 'signed_out';
  }
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      remember(session, await fetchAccount(session.access_token));
      return 'ok';
    } catch (e) {
      if (isRpcError(e, 'unauthorized') && attempt === 0) {
        const r = await a.refreshSession();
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

export type Outcome = 'ok' | AuthFail;

export async function signIn(email: string, password: string): Promise<Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const { error } = await a.signInWithPassword({ email: email.trim(), password });
  if (error) return authFail(error);
  await checkAccess();
  return 'ok';
}

/** `code` — mail z kodem wysłany; `ok` — projekt nie wymaga potwierdzenia, zalogowany od razu. */
export async function signUp(email: string, password: string): Promise<'code' | Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const { data, error } = await a.signUp({ email: email.trim(), password, options: { emailRedirectTo: returnUrl('potwierdz') } });
  if (error) return authFail(error);
  if (data.session) {
    await checkAccess();
    return 'ok';
  }
  // Adres z potwierdzonym kontem: Supabase odpowiada „sukcesem” bez tożsamości i maila nie wysyła.
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) return 'exists';
  return 'code';
}

export type CodePurpose = 'signup' | 'recovery';

/** Kod z maila. Po rejestracji — od razu zalogowany; po resecie — sesja do ustawienia nowego hasła. */
export async function verifyCode(email: string, code: string, purpose: CodePurpose): Promise<Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const token = code.replace(/\D/g, '');
  if (token.length !== 6) return 'bad_code';
  const { error } = await a.verifyOtp({ email: email.trim(), token, type: purpose === 'signup' ? 'email' : 'recovery' });
  if (error) return authFail(error);
  if (purpose === 'signup') await checkAccess();
  return 'ok';
}

export async function resendCode(email: string, purpose: CodePurpose): Promise<Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const { error } =
    purpose === 'signup'
      ? await a.resend({ type: 'signup', email: email.trim(), options: { emailRedirectTo: returnUrl('potwierdz') } })
      : await a.resetPasswordForEmail(email.trim(), { redirectTo: returnUrl('haslo') });
  return error ? authFail(error) : 'ok';
}

/** Mail z kodem do zmiany hasła. Supabase nie mówi, czy konto istnieje — ekran też nie. */
export const forgotPassword = (email: string): Promise<Outcome> => resendCode(email, 'recovery');

/** Nowe hasło po kodzie z maila (sesja z `verifyCode(…, 'recovery')`), potem do aplikacji. */
export async function setNewPassword(password: string): Promise<Outcome> {
  const a = await client();
  if (!a) return 'offline';
  const { error } = await a.updateUser({ password });
  if (error) return authFail(error);
  await checkAccess();
  return 'ok';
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

/** Wylogowanie z tego urządzenia. Dane aplikacji zostają; inne urządzenia — bez zmian. */
export async function signOut(): Promise<void> {
  await forget(await client());
}

export async function deleteAccount(): Promise<'ok' | 'coach_account' | 'offline' | 'other'> {
  const a = await client();
  if (!a) return 'offline';
  const { data } = await a.getSession();
  if (!data.session) return 'other';
  try {
    await deleteOwnAccount(data.session.access_token);
  } catch (e) {
    if (isRpcError(e, 'coach_account')) return 'coach_account';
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

export type EmailReturn = 'signed_in' | 'recovery' | 'confirmed' | 'link_failed' | null;

/**
 * Powrót z linku w mailu (`?konto=potwierdz|haslo`, od Supabase `code` albo `error`). Adres
 * zawsze czyszczony. W tej samej przeglądarce kod wymienia się na sesję; w innej (Safari zamiast
 * aplikacji z ikony) adres i tak jest już potwierdzony — wystarczy się zalogować.
 */
export async function handleEmailReturn(): Promise<EmailReturn> {
  const url = new URL(window.location.href);
  const purpose = url.searchParams.get('konto');
  if (purpose !== 'potwierdz' && purpose !== 'haslo') return null;
  const code = url.searchParams.get('code');
  const failed = url.searchParams.has('error') || url.searchParams.has('error_code');
  for (const k of ['konto', 'code', 'error', 'error_code', 'error_description']) url.searchParams.delete(k);
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  if (failed) return 'link_failed';
  if (code) {
    const a = await client();
    const exchanged = a ? await a.exchangeCodeForSession(code).catch(() => null) : null;
    if (exchanged?.data.session) {
      if (purpose === 'haslo') return 'recovery';
      await checkAccess();
      return 'signed_in';
    }
  }
  return purpose === 'potwierdz' ? 'confirmed' : 'link_failed';
}
