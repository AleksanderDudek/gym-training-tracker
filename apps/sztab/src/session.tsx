import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { getCoach } from './lib/data';
import type { Coach } from './lib/data';
import { needsCode } from './lib/mfa';
import { forgetNotify } from './lib/notify';
import { navigate } from './lib/router';
import { sb } from './lib/sb';
import { loadDeviceKey } from './lib/vault';

/**
 * Stan logowania: brak sesji → kod z aplikacji (logowanie dwuetapowe, jeśli włączone) → konto bez profilu (pierwsze kroki i sejf) →
 * profil bez klucza na tym komputerze (otwarcie sejfu kodem) → gotowe.
 *
 * `member` — konto bez profilu prowadzącego, założone w aplikacji GYM TRACKER (użytkownik, nie specjalista):
 * zamiast pierwszych kroków pytanie, czy to pomyłka. Rejestracja w Sztabie (`SIGNUP_ORIGIN`) prowadzi prosto do `new`.
 */
export type Session =
  | { kind: 'loading' }
  | { kind: 'out' }
  | { kind: 'mfa'; user: User }
  | { kind: 'member'; user: User }
  | { kind: 'new'; user: User }
  | { kind: 'locked'; user: User; coach: Coach }
  | { kind: 'ready'; user: User; coach: Coach; key: CryptoKey };

interface Ctx {
  session: Session;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
  /** Konto z aplikacji — świadomie zakłada profil specjalisty (pierwsze kroki). */
  becomeSpecialist: () => void;
}

/** Konto założone w Sztabie albo świadoma decyzja z ekranu „To konto aplikacji” (w tej karcie). */
const SPECIALIST_KEY = 'sz-specialist';
const choseSpecialist = (id: string): boolean => {
  try {
    return sessionStorage.getItem(SPECIALIST_KEY) === id;
  } catch {
    return false;
  }
};
const fromApp = (user: User): boolean => (user.user_metadata as Record<string, unknown> | undefined)?.app === 'gym-tracker';

const SessionCtx = createContext<Ctx | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>({ kind: 'loading' });

  const resolve = useCallback(async (user: User | null) => {
    if (!user) {
      // Pieczęcie tokenów powiadomień z pamięci (`lib/notify.ts`) — nie przechodzą na następne konto.
      forgetNotify();
      return setSession({ kind: 'out' });
    }
    try {
      // Sesja po haśle, a konto ma włączone logowanie dwuetapowe: dalej dopiero po kodzie (też po odświeżeniu strony).
      const aal = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
      if (needsCode(aal.data)) return setSession({ kind: 'mfa', user });
      const coach = await getCoach(user.id);
      if (!coach) return setSession(fromApp(user) && !choseSpecialist(user.id) ? { kind: 'member', user } : { kind: 'new', user });
      const device = await loadDeviceKey(user.id);
      // Klucz z innego sejfu (konto usunięte i założone od nowa) nie otworzy niczego — jak brak klucza.
      if (!device || device.fingerprint !== coach.key_fingerprint) return setSession({ kind: 'locked', user, coach });
      setSession({ kind: 'ready', user, coach, key: device.privateKey });
    } catch {
      setSession({ kind: 'out' });
    }
  }, []);

  useEffect(() => {
    let alive = true;
    void sb.auth.getSession().then(({ data }) => {
      if (alive) void resolve(data.session?.user ?? null);
    });
    const { data } = sb.auth.onAuthStateChange((event, s) => {
      if (event === 'PASSWORD_RECOVERY') navigate('/haslo/nowe', { replace: true });
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'USER_UPDATED') void resolve(s?.user ?? null);
    });
    return () => {
      alive = false;
      data.subscription.unsubscribe();
    };
  }, [resolve]);

  const refresh = useCallback(async () => {
    const { data } = await sb.auth.getUser();
    await resolve(data.user);
  }, [resolve]);

  const signOut = useCallback(async () => {
    await sb.auth.signOut();
    navigate('/logowanie', { replace: true });
  }, []);

  const becomeSpecialist = useCallback(() => {
    if (session.kind !== 'member') return;
    try {
      sessionStorage.setItem(SPECIALIST_KEY, session.user.id);
    } catch {
      // Bez pamięci karty decyzja obowiązuje do przeładowania — wystarczy na pierwsze kroki.
    }
    setSession({ kind: 'new', user: session.user });
  }, [session]);

  return <SessionCtx.Provider value={{ session, refresh, signOut, becomeSpecialist }}>{children}</SessionCtx.Provider>;
}

export function useSession(): Ctx {
  const c = useContext(SessionCtx);
  if (!c) throw new Error('useSession poza SessionProvider');
  return c;
}

/** Dla stron za logowaniem — prowadzący z kluczem. */
export function useReady(): Extract<Session, { kind: 'ready' }> & Pick<Ctx, 'refresh' | 'signOut'> {
  const { session, refresh, signOut } = useSession();
  if (session.kind !== 'ready') throw new Error('useReady bez gotowej sesji');
  return { ...session, refresh, signOut };
}
