import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { accountsOn, CHECK_EVERY_MS, RECHECK_AFTER_MS } from './config';
import { leaveAuthRoutes, useAuthRoute } from './routes';
import { AUTH_STORAGE_KEY, readAccount, recoveryPending, useAccount } from './store';

/**
 * Bramka kont: aplikacja tylko dla zalogowanych z dostępem — gdy build ma konta włączone
 * (`accountsOn()`); bez tego przepuszcza wszystko, jak dotąd.
 *
 * Decyzja zapada z pamięci urządzenia, od razu i bez sieci: kto ostatnio miał dostęp, wchodzi,
 * a serwer jest pytany w tle (start, powrót do aplikacji po 10 min, co 6 h, odzyskana sieć).
 * Odebrany dostęp działa przy najbliższym takim sprawdzeniu. Ekrany logowania i sesja
 * (`@supabase/auth-js`) ładują się dopiero, gdy są potrzebne.
 *
 * To bramka użytkowników aplikacji. Konta specjalistów (prowadzących) zakłada i obsługuje osobna
 * aplikacja, GYM TRACKER Sztab — ekrany logowania tylko do niej odsyłają.
 */

const AuthScreens = lazy(() => import('./AuthScreens').then((m) => ({ default: m.AuthScreens })));
const NoAccess = lazy(() => import('./AccessScreens').then((m) => ({ default: m.NoAccess })));
const Unpaid = lazy(() => import('./AccessScreens').then((m) => ({ default: m.Unpaid })));
const session = () => import('./session');

const hasStoredSession = (): boolean => {
  try {
    return localStorage.getItem(AUTH_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
};

/** Sprawdzanie dostępu w tle, póki ktoś jest zalogowany. */
function useAccessChecks(signedIn: boolean): void {
  useEffect(() => {
    // Sesja bez zapamiętanego konta (np. wyczyszczony wpis) — jedno sprawdzenie ją odtworzy.
    if (!signedIn && !hasStoredSession()) return;
    let stopped = false;
    const check = () => {
      if (stopped || (typeof navigator !== 'undefined' && navigator.onLine === false)) return;
      void session().then((s) => (stopped ? undefined : s.checkAccess()));
    };
    const stale = () => Date.now() - (readAccount()?.checkedAt ?? 0) > RECHECK_AFTER_MS;
    const onVisible = () => {
      if (document.visibilityState === 'visible' && stale()) check();
    };
    const onOnline = () => {
      if (stale()) check();
    };
    check();
    const timer = window.setInterval(check, CHECK_EVERY_MS);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', onOnline);
    return () => {
      stopped = true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', onOnline);
    };
  }, [signedIn]);
}

function Gate({ children }: { children: ReactNode }) {
  const memo = useAccount();
  // Zmiana hasła przerwana przeładowaniem karty wraca do kroku „nowe hasło”, zamiast wpuścić do aplikacji.
  const [recovering, setRecovering] = useState(recoveryPending);
  useAccessChecks(memo !== null);

  if (recovering || !memo) {
    return (
      <Suspense fallback={null}>
        <AuthScreens recovering={recovering} onRecovering={() => setRecovering(true)} onRecovered={() => setRecovering(false)} />
      </Suspense>
    );
  }
  if (memo.access === 'unpaid') {
    return (
      <Suspense fallback={null}>
        <Unpaid memo={memo} />
      </Suspense>
    );
  }
  if (memo.access === 'blocked' || memo.access === 'pending') {
    return (
      <Suspense fallback={null}>
        <NoAccess memo={memo} />
      </Suspense>
    );
  }
  return <AfterSignIn>{children}</AfterSignIn>;
}

/**
 * Po zalogowaniu `#` wskazuje jeszcze ekran konta (`#/rejestracja/kod`…). Zanim aplikacja
 * przeczyta trasę, wraca adres sprzed logowania (zaproszenie od prowadzącego) albo strona główna.
 */
function AfterSignIn({ children }: { children: ReactNode }) {
  const route = useAuthRoute();
  useLayoutEffect(() => {
    if (route) leaveAuthRoutes();
  }, [route]);
  return route ? null : <>{children}</>;
}

export function AccountGate({ children }: { children: ReactNode }) {
  if (!accountsOn()) return <>{children}</>;
  return <Gate>{children}</Gate>;
}
