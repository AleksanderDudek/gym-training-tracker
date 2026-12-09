import { useEffect, useRef, useState } from 'react';
import { downloadBackup } from '../backup';
import { LOCALE } from '../i18n';
import { store } from '../storage/storage';
import { askPaymentEmail, checkAccess, requestPaidCheck, signOut } from './session';
import type { AccountMemo } from './store';
import { AT, FAIL } from './text';
import { EMAIL, Frame, Problem } from './ui';

/**
 * Ekrany zalogowanego bez dostępu: „Dostęp wstrzymany”, „Czekasz na zgodę” i „Subskrypcja
 * nieaktywna”. Zawsze z kopią danych i wylogowaniem — dane na telefonie należą do użytkownika.
 */

/** Zablokowany albo czekający: dlaczego, co z danymi, i co da się zrobić. */
export function NoAccess({ memo }: { memo: AccountMemo }) {
  const [busy, setBusy] = useState<null | 'check' | 'save' | 'out'>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const blocked = memo.access === 'blocked';
  const run = async (what: 'check' | 'save' | 'out', job: () => Promise<string | null>) => {
    if (busy) return;
    setBusy(what);
    try {
      setMsg(await job());
    } finally {
      setBusy(null);
    }
  };
  return (
    <Frame
      title={blocked ? AT.blockedTitle : AT.pendingTitle}
      lead={blocked ? AT.blockedLead(memo.email) : AT.pendingLead(memo.email)}
      info={msg}
    >
      <p className="hint">{AT.dataStays}</p>
      <div className="actions">
        <button
          type="button"
          className="btn wide"
          disabled={busy !== null}
          onClick={() =>
            // Gdy dostęp wrócił, bramka sama otworzy aplikację — tu zostaje tylko „bez zmian”.
            void run('check', async () => ((await checkAccess()) === 'offline' ? AT.offlineCheck : AT.stillBlocked))
          }
        >
          {busy === 'check' ? AT.busy : AT.checkAgain}
        </button>
        <button
          type="button"
          className="btn ghost wide"
          disabled={busy !== null}
          onClick={() =>
            void run('save', async () => {
              try {
                const saved = await store.get();
                if (!saved) return AT.nothingToSave;
                const { dietLost } = await downloadBackup(saved);
                return dietLost ? AT.savedNoDiet : AT.saved;
              } catch {
                return AT.saveFailed;
              }
            })
          }
        >
          {busy === 'save' ? AT.busy : AT.download}
        </button>
        <button
          type="button"
          className="btn ghost wide"
          disabled={busy !== null}
          onClick={() =>
            void run('out', async () => {
              await signOut();
              return null;
            })
          }
        >
          {busy === 'out' ? AT.signingOut : AT.signOut}
        </button>
      </div>
    </Frame>
  );
}

const PAID_POLL_MS = 15_000;
const PAID_POLL_FOR_MS = 3 * 60_000;
const longDay = (iso: string) => new Date(iso).toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * „Subskrypcja nieaktywna” (stan `unpaid`): link do odnowienia w Naffy, „właśnie zapłaciłem”
 * (prośba o sprawdzenie i pytanie o dostęp co 15 s przez 3 minuty — gdy wróci, bramka sama
 * otworzy aplikację), „płaciłem z innego adresu” (prośba do administratora), kopia danych, wyloguj.
 */
export function Unpaid({ memo }: { memo: AccountMemo }) {
  const [busy, setBusy] = useState<null | 'paid' | 'email' | 'save' | 'out'>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [asking, setAsking] = useState(false);
  const [payEmail, setPayEmail] = useState('');
  const [problem, setProblem] = useState<string | null>(null);
  const poll = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (poll.current !== null) window.clearInterval(poll.current);
    },
    [],
  );
  const sub = memo.sub ?? null;
  const requested = sub?.paymentEmailRequested ?? null;

  const watch = () => {
    if (poll.current !== null) window.clearInterval(poll.current);
    const until = Date.now() + PAID_POLL_FOR_MS;
    poll.current = window.setInterval(() => {
      if (Date.now() > until) {
        if (poll.current !== null) window.clearInterval(poll.current);
        poll.current = null;
        setMsg(AT.paidNotYet);
        setAsking(true);
        return;
      }
      void checkAccess();
    }, PAID_POLL_MS);
  };

  const run = async (what: NonNullable<typeof busy>, job: () => Promise<string | null>) => {
    if (busy) return;
    setBusy(what);
    try {
      setMsg(await job());
    } finally {
      setBusy(null);
    }
  };

  return (
    <Frame
      title={AT.unpaidTitle}
      lead={
        <>
          {AT.unpaidLead(memo.email)} {sub?.paidUntil ? AT.unpaidEnded(longDay(sub.paidUntil)) : ''}
        </>
      }
      info={msg ?? (requested ? AT.payEmailWaiting(requested) : null)}
    >
      <p className="hint">{AT.unpaidHow}</p>
      <div className="actions">
        {sub?.renewUrl && (
          <a className="btn wide" href={sub.renewUrl} target="_blank" rel="noopener noreferrer">
            {AT.renew}
          </a>
        )}
        <button
          type="button"
          className={sub?.renewUrl ? 'btn ghost wide' : 'btn wide'}
          disabled={busy !== null}
          onClick={() =>
            void run('paid', async () => {
              const r = await requestPaidCheck();
              if (r === 'queued') {
                watch();
                return AT.paidChecking;
              }
              if (r === 'sync_down') return AT.paidSyncDown;
              if (r === 'too_soon') {
                watch();
                return AT.paidTooSoon;
              }
              return r === 'offline' ? AT.offlineCheck : FAIL.other;
            })
          }
        >
          {busy === 'paid' ? AT.busy : AT.justPaid}
        </button>
        {!asking && (
          <button type="button" className="btn ghost wide" disabled={busy !== null} onClick={() => setAsking(true)}>
            {AT.otherPayEmail}
          </button>
        )}
      </div>
      {asking && (
        <form
          className="ac-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const email = payEmail.trim();
            if (!EMAIL.test(email)) {
              setProblem(AT.badEmail);
              return;
            }
            setProblem(null);
            void run('email', async () => {
              const r = await askPaymentEmail(email);
              if (r === 'ok') {
                setAsking(false);
                setPayEmail('');
                return AT.payEmailSent(email.toLowerCase());
              }
              if (r === 'bad_email') setProblem(AT.badEmail);
              else if (r === 'same_email') setProblem(AT.payEmailSame);
              else setProblem(r === 'offline' ? AT.offlineCheck : FAIL.other);
              return null;
            });
          }}
        >
          <label className="fld ac-field">
            <span>{AT.payEmail}</span>
            <input type="email" autoComplete="email" inputMode="email" value={payEmail} onChange={(e) => setPayEmail(e.target.value)} />
          </label>
          <Problem text={problem} />
          <div className="actions">
            <button type="submit" className="btn wide" disabled={busy !== null}>
              {busy === 'email' ? AT.busy : AT.payEmailSend}
            </button>
          </div>
        </form>
      )}
      <p className="hint">{AT.dataStays}</p>
      <div className="actions">
        <button
          type="button"
          className="btn ghost wide"
          disabled={busy !== null}
          onClick={() =>
            void run('save', async () => {
              try {
                const saved = await store.get();
                if (!saved) return AT.nothingToSave;
                const { dietLost } = await downloadBackup(saved);
                return dietLost ? AT.savedNoDiet : AT.saved;
              } catch {
                return AT.saveFailed;
              }
            })
          }
        >
          {busy === 'save' ? AT.busy : AT.download}
        </button>
        <button
          type="button"
          className="btn ghost wide"
          disabled={busy !== null}
          onClick={() =>
            void run('out', async () => {
              await signOut();
              return null;
            })
          }
        >
          {busy === 'out' ? AT.signingOut : AT.signOut}
        </button>
      </div>
    </Frame>
  );
}
