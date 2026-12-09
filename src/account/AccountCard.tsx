import { useRef, useState } from 'react';
import { LOCALE, text } from '../i18n';
import { USERS_PATH } from '../routing';
import { accountsOn, MIN_PASSWORD } from './config';
import { changePassword, deleteAccount, signOut } from './session';
import { useAccount } from './store';
import type { SubscriptionInfo } from './store';
import { AT, FAIL } from './text';
import './account.css';

const T = text({
  pl: {
    title: 'Konto',
    signedIn: 'Zalogowano jako',
    note: 'Konto służy tylko do logowania. Dane z aplikacji zostają na tym telefonie — wylogowanie ich nie usuwa.',
    users: 'Użytkownicy i dostęp',
    change: 'Zmień hasło',
    save: 'Zapisz hasło',
    saved: 'Hasło zmienione.',
    cancel: 'Anuluj',
    remove: 'Usuń konto',
    removeAsk: 'Usunąć konto? Logowanie przestanie działać na wszystkich urządzeniach. Dane z aplikacji zostaną na tym telefonie.',
    removeYes: 'Tak, usuń konto',
    coach: 'To konto jest też kontem prowadzącego w GYM TRACKER Sztab — usuń je w Sztabie (Ustawienia → Usuń konto).',
    admin: 'To konto administruje użytkownikami — najpierw trzeba odebrać mu tę rolę.',
    mfa: 'To konto ma logowanie dwuetapowe. Wyloguj się i zaloguj ponownie z kodem, potem usuń konto.',
    failed: 'Nie udało się. Sprawdź połączenie i spróbuj ponownie.',
    subPaid: (plan: string, date: string) => `Subskrypcja ${plan}: opłacona do ${date}.`,
    subEnds: 'Nie odnowi się — rezygnacja zgłoszona w Naffy.',
    plans: { month: 'miesięczna', year: 'roczna' } as Record<string, string>,
    gift: (date: string) => `Dostęp darowany do ${date}.`,
    renew: 'Zarządzaj subskrypcją',
  },
  en: {
    title: 'Account',
    signedIn: 'Signed in as',
    note: 'The account is only for signing in. The app’s data stays on this phone — signing out doesn’t delete it.',
    users: 'Users and access',
    change: 'Change password',
    save: 'Save password',
    saved: 'Password changed.',
    cancel: 'Cancel',
    remove: 'Delete account',
    removeAsk: 'Delete the account? Signing in will stop working on every device. The app’s data stays on this phone.',
    removeYes: 'Yes, delete the account',
    coach: 'This is also a coach account in GYM TRACKER Sztab — delete it in Sztab (Settings → Delete account).',
    admin: 'This account manages users — that role has to be removed first.',
    mfa: 'This account uses two-step sign-in. Sign out, sign in again with the code, then delete the account.',
    failed: 'That didn’t work. Check your connection and try again.',
    subPaid: (plan: string, date: string) => `Subscription${plan ? ` (${plan})` : ''}: paid until ${date}.`,
    subEnds: 'It won’t renew — cancelled on Naffy.',
    plans: { month: 'monthly', year: 'yearly' } as Record<string, string>,
    gift: (date: string) => `Access granted until ${date}.`,
    renew: 'Manage the subscription',
  },
});

const longDay = (iso: string) => new Date(iso).toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });

/** Wiersz o subskrypcji albo darze — tylko gdy serwer coś o nich wie. */
/** `checkedAt` — kiedy serwer to podał: subskrypcja wygasła ponad 30 dni przed tym nie jest już wiadomością. */
function SubLine({ sub, checkedAt }: { sub: SubscriptionInfo; checkedAt: number }) {
  if (sub.source === 'gift' && sub.giftUntil) return <p className="tight">{T.gift(longDay(sub.giftUntil))}</p>;
  if (!sub.paidUntil || Date.parse(sub.paidUntil) < checkedAt - 30 * 86_400_000) return null;
  return (
    <p className="tight">
      {T.subPaid(T.plans[sub.plan ?? ''] ?? '', longDay(sub.paidUntil))} {sub.cancelAtPeriodEnd ? T.subEnds : ''}
      {sub.renewUrl && (
        <>
          {' '}
          <a href={sub.renewUrl} target="_blank" rel="noopener noreferrer">
            {T.renew}
          </a>
        </>
      )}
    </p>
  );
}

/** Karta w Ustawieniach — tylko gdy konta są włączone i ktoś jest zalogowany. */
export function AccountCard({ onToast }: { onToast: (m: string) => void }) {
  const memo = useAccount();
  const [mode, setMode] = useState<'idle' | 'password' | 'delete'>('idle');
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [leaving, setLeaving] = useState(false);
  // Każde otwarcie i zamknięcie formularza to nowa sprawa: wynik, który przyszedł po „Anuluj”, nic nie zmienia.
  const job = useRef(0);
  if (!accountsOn() || !memo) return null;

  const open = (m: 'idle' | 'password' | 'delete') => {
    job.current += 1;
    setMode(m);
    setCurrent('');
    setNext('');
    setError(null);
    setBusy(false);
  };
  const close = () => open('idle');

  return (
    <div className="grp ac-card">
      <h2>{T.title}</h2>
      <p className="tight">
        {T.signedIn} <span className="ac-card-email">{memo.email}</span>
      </p>
      {memo.sub && <SubLine sub={memo.sub} checkedAt={memo.checkedAt} />}
      <p className="tight">{T.note}</p>

      {mode === 'idle' && (
        <div className="btnrow">
          {memo.admin && (
            <a className="btn sm" href={USERS_PATH}>
              {T.users}
            </a>
          )}
          <button type="button" className="btn ghost sm" onClick={() => open('password')}>
            {T.change}
          </button>
          <button
            type="button"
            className="btn ghost sm"
            disabled={leaving}
            onClick={() => {
              setLeaving(true);
              void signOut().finally(() => setLeaving(false));
            }}
          >
            {leaving ? AT.signingOut : AT.signOut}
          </button>
          <button type="button" className="btn ghost sm ac-danger" onClick={() => open('delete')}>
            {T.remove}
          </button>
        </div>
      )}

      {mode === 'password' && (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (next.length < MIN_PASSWORD) {
              setError(AT.tooShort(MIN_PASSWORD));
              return;
            }
            setBusy(true);
            const mine = job.current;
            void changePassword(memo.email, current, next).then((r) => {
              if (mine !== job.current) return;
              setBusy(false);
              if (r === 'ok') {
                close();
                onToast(T.saved);
              } else setError(FAIL[r]);
            });
          }}
        >
          <label className="fld ac-field">
            <span>{AT.currentPassword}</span>
            <input type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} />
          </label>
          <label className="fld ac-field">
            <span>{AT.newPassword}</span>
            <input type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} />
          </label>
          <p className="hint ac-hint">{AT.passwordHint(MIN_PASSWORD)}</p>
          {error && (
            <p className="ac-error" role="alert">
              {error}
            </p>
          )}
          <div className="btnrow">
            <button type="submit" className="btn sm" disabled={busy}>
              {busy ? AT.busy : T.save}
            </button>
            <button type="button" className="btn ghost sm" onClick={close}>
              {T.cancel}
            </button>
          </div>
        </form>
      )}

      {mode === 'delete' && (
        <div role="group" aria-label={T.remove}>
          <p className="tight">{T.removeAsk}</p>
          {error && (
            <p className="ac-error" role="alert">
              {error}
            </p>
          )}
          <div className="btnrow">
            <button
              type="button"
              className="btn sm ac-danger-fill"
              disabled={busy}
              onClick={() => {
                setBusy(true);
                const mine = job.current;
                void deleteAccount().then((r) => {
                  if (mine !== job.current) return;
                  setBusy(false);
                  if (r === 'coach_account') setError(T.coach);
                  else if (r === 'admin_account') setError(T.admin);
                  else if (r === 'mfa_required') setError(T.mfa);
                  else if (r !== 'ok') setError(T.failed);
                  // „ok”: pamięć konta wyczyszczona — bramka sama pokaże ekran logowania.
                });
              }}
            >
              {busy ? AT.busy : T.removeYes}
            </button>
            <button type="button" className="btn ghost sm" onClick={close}>
              {T.cancel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
