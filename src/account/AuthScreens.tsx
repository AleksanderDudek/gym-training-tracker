import { useEffect, useId, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { downloadBackup } from '../backup';
import { store } from '../storage/storage';
import { MIN_PASSWORD } from './config';
import type { AuthFail } from './client';
import { LOCALE } from '../i18n';
import { askPaymentEmail, checkAccess, forgotPassword, requestPaidCheck, resendCode, setNewPassword, signIn, signOut, signUp, verifyCode } from './session';
import type { EmailReturn } from './session';
import type { AccountMemo } from './store';
import { AT, FAIL } from './text';
import './account.css';

/**
 * Ekrany przed aplikacją: logowanie i rejestracja, kod z maila, nowe hasło — i „Dostęp
 * wstrzymany” / „Czekasz na zgodę”. Trasa w `#` zostaje nietknięta: po zalogowaniu otwiera się
 * to, po co ktoś przyszedł (np. zaproszenie od prowadzącego).
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_S = 60;

type Step =
  | { kind: 'form'; mode: 'signin' | 'signup' }
  | { kind: 'code'; email: string }
  | { kind: 'forgot' }
  | { kind: 'reset'; email: string }
  | { kind: 'newPassword' };

function Frame({
  title,
  lead,
  info,
  focusKey,
  children,
}: {
  title: string;
  lead?: ReactNode;
  /** Komunikat w regionie `status` — ten sam element przez wszystkie kroki, więc czytnik go ogłasza. */
  info?: string | null;
  /** Krok — przy zmianie fokus wraca na tytuł, także gdy dwa kroki mają ten sam tytuł. */
  focusKey?: string;
  children: ReactNode;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  // Nowy krok — fokus na jego tytuł: czytnik ekranu mówi, gdzie jesteśmy, a nie milknie.
  useEffect(() => heading.current?.focus({ preventScroll: true }), [title, focusKey]);
  return (
    <main className="wrap ac">
      <p className="ac-brand" aria-hidden="true">
        GYM TRACKER
      </p>
      <h1 className="ac-title" tabIndex={-1} ref={heading}>
        {title}
      </h1>
      {lead && <p className="ac-lead">{lead}</p>}
      <p className="ac-info" role="status">
        {info ?? ''}
      </p>
      {children}
    </main>
  );
}

function Problem({ text }: { text: string | null }) {
  return (
    <p className="ac-error" role="alert">
      {text ?? ''}
    </p>
  );
}

function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: 'current-password' | 'new-password';
  hint?: string;
}) {
  const [shown, setShown] = useState(false);
  const hintId = useId();
  return (
    <>
      <label className="fld ac-field">
        <span>{label}</span>
        <input
          type={shown ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={hint ? hintId : undefined}
          maxLength={200}
        />
      </label>
      {hint && (
        <p className="hint ac-hint" id={hintId}>
          {hint}
        </p>
      )}
      <label className="ac-show">
        <input type="checkbox" checked={shown} onChange={(e) => setShown(e.target.checked)} />
        <span>{AT.show}</span>
      </label>
    </>
  );
}

function EmailField({
  value,
  onChange,
  autoComplete = 'email',
}: {
  value: string;
  onChange: (v: string) => void;
  /** Przy logowaniu `username` — tak menedżery haseł łączą adres z zapisanym hasłem. */
  autoComplete?: 'email' | 'username';
}) {
  return (
    <label className="fld ac-field">
      <span>{AT.email}</span>
      <input
        type="email"
        inputMode="email"
        autoComplete={autoComplete}
        autoCapitalize="none"
        spellCheck={false}
        maxLength={254}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function CodeField({ value, onChange, onComplete }: { value: string; onChange: (v: string) => void; onComplete?: (v: string) => void }) {
  return (
    <label className="fld ac-field">
      <span>{AT.code}</span>
      <input
        type="text"
        className="ac-code"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9 ]*"
        maxLength={7}
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          onChange(v);
          if (onComplete && v.replace(/\D/g, '').length === 6) onComplete(v);
        }}
      />
    </label>
  );
}

/** Odliczanie do ponownego wysłania kodu — Supabase i tak nie wyśle częściej. */
function useCountdown(): [number, () => void] {
  const [until, setUntil] = useState(() => Date.now() + RESEND_S * 1000);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (now >= until) return;
    const t = window.setTimeout(() => setNow(Date.now()), 1000);
    return () => window.clearTimeout(t);
  }, [now, until]);
  const left = Math.max(0, Math.ceil((until - now) / 1000));
  const restart = () => {
    setUntil(Date.now() + RESEND_S * 1000);
    setNow(Date.now());
  };
  return [left, restart];
}

function ResendButton({ email, purpose, onFail }: { email: string; purpose: 'signup' | 'recovery'; onFail: (f: AuthFail | null, info?: string) => void }) {
  const [left, restart] = useCountdown();
  return (
    <button
      type="button"
      className="btn ghost sm"
      disabled={left > 0}
      onClick={async () => {
        restart();
        const r = await resendCode(email, purpose);
        onFail(r === 'ok' ? null : r, r === 'ok' ? AT.resent : undefined);
      }}
    >
      {left > 0 ? AT.resendIn(left) : AT.resend}
    </button>
  );
}

const NOTICE: Partial<Record<NonNullable<EmailReturn>, string>> = {
  confirmed: AT.confirmedNote,
  link_failed: AT.linkFailed,
};

export function AuthScreens({ notice, recovering, onRecovered }: { notice: EmailReturn; recovering: boolean; onRecovered: () => void }) {
  const [step, setStep] = useState<Step>(() => (recovering ? { kind: 'newPassword' } : { kind: 'form', mode: notice ? 'signin' : 'signup' }));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(notice ? (NOTICE[notice] ?? null) : null);
  const [busy, setBusy] = useState(false);

  const go = (next: Step) => {
    setError(null);
    setCode('');
    setStep(next);
  };
  const fail = (f: AuthFail | null, msg?: string) => {
    setError(f ? FAIL[f] : null);
    setInfo(msg ?? null);
  };
  const run = async (job: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await job();
    } finally {
      setBusy(false);
    }
  };
  const emailOk = () => {
    if (EMAIL.test(email.trim())) return true;
    setError(AT.badEmail);
    return false;
  };
  const passwordOk = (p: string) => {
    if (p.length >= MIN_PASSWORD) return true;
    setError(AT.tooShort(MIN_PASSWORD));
    return false;
  };

  if (step.kind === 'form') {
    const signingUp = step.mode === 'signup';
    const submit = (e: FormEvent) => {
      e.preventDefault();
      if (!emailOk() || (signingUp && !passwordOk(password))) return;
      void run(async () => {
        if (signingUp) {
          const r = await signUp(email, password);
          if (r === 'code') go({ kind: 'code', email: email.trim() });
          else if (r === 'exists') {
            setStep({ kind: 'form', mode: 'signin' });
            setInfo(AT.existsNote);
          } else if (r !== 'ok') fail(r);
          return;
        }
        const r = await signIn(email, password);
        if (r === 'unconfirmed') {
          // Pierwszy kod mógł wygasnąć — świeży leci od razu (albo czeka na limit, wtedy jest „Wyślij ponownie”).
          await resendCode(email, 'signup');
          go({ kind: 'code', email: email.trim() });
          setInfo(FAIL.unconfirmed);
        } else if (r !== 'ok') fail(r);
      });
    };
    return (
      <Frame title={signingUp ? AT.signUp : AT.signIn} lead={AT.lead} info={info} focusKey={step.kind}>
        <div className="seg ac-mode" role="group" aria-label={AT.mode}>
          {(['signup', 'signin'] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={step.mode === m}
              onClick={() => {
                setInfo(null);
                go({ kind: 'form', mode: m });
              }}
            >
              {m === 'signup' ? AT.signUp : AT.signIn}
            </button>
          ))}
        </div>
        <form onSubmit={submit} noValidate className="ac-form">
          <EmailField value={email} onChange={setEmail} autoComplete={signingUp ? 'email' : 'username'} />
          <PasswordField
            label={AT.password}
            value={password}
            onChange={setPassword}
            autoComplete={signingUp ? 'new-password' : 'current-password'}
            hint={signingUp ? AT.passwordHint(MIN_PASSWORD) : undefined}
          />
          <Problem text={error} />
          <button type="submit" className="btn wide" disabled={busy}>
            {busy ? AT.busy : signingUp ? AT.signUp : AT.signIn}
          </button>
        </form>
        {signingUp ? (
          <p className="hint ac-small">
            {AT.privacy}{' '}
            <a href={`${import.meta.env.BASE_URL}privacy.html`} target="_blank" rel="noopener">
              {AT.privacyLink}
            </a>
            .
          </p>
        ) : (
          <button type="button" className="btn ghost sm ac-link" onClick={() => go({ kind: 'forgot' })}>
            {AT.forgot}
          </button>
        )}
        <p className="hint ac-note">{AT.note}</p>
      </Frame>
    );
  }

  if (step.kind === 'code') {
    const confirm = (value: string) =>
      run(async () => {
        if (value.replace(/\D/g, '').length !== 6) {
          setError(AT.codeFormat);
          return;
        }
        const r = await verifyCode(step.email, value, 'signup');
        if (r !== 'ok') fail(r);
      });
    return (
      <Frame title={AT.codeTitle} lead={AT.codeLead(step.email)} info={info} focusKey={step.kind}>
        <form
          className="ac-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            void confirm(code);
          }}
        >
          <CodeField value={code} onChange={setCode} onComplete={(v) => void confirm(v)} />
          <Problem text={error} />
          <button type="submit" className="btn wide" disabled={busy}>
            {busy ? AT.busy : AT.confirm}
          </button>
        </form>
        <p className="hint">{AT.codeSpam}</p>
        <div className="btnrow">
          <ResendButton email={step.email} purpose="signup" onFail={fail} />
          <button type="button" className="btn ghost sm" onClick={() => go({ kind: 'form', mode: 'signup' })}>
            {AT.otherEmail}
          </button>
        </div>
      </Frame>
    );
  }

  if (step.kind === 'forgot') {
    return (
      <Frame title={AT.forgotTitle} lead={AT.forgotLead} info={info} focusKey={step.kind}>
        <form
          className="ac-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!emailOk()) return;
            void run(async () => {
              const r = await forgotPassword(email);
              if (r === 'ok') {
                setPassword('');
                go({ kind: 'reset', email: email.trim() });
              } else fail(r);
            });
          }}
        >
          <EmailField value={email} onChange={setEmail} />
          <Problem text={error} />
          <button type="submit" className="btn wide" disabled={busy}>
            {busy ? AT.busy : AT.sendCode}
          </button>
        </form>
        <button type="button" className="btn ghost sm ac-link" onClick={() => go({ kind: 'form', mode: 'signin' })}>
          {AT.back}
        </button>
      </Frame>
    );
  }

  if (step.kind === 'reset') {
    return (
      <Frame title={AT.forgotTitle} lead={AT.resetLead(step.email)} info={info} focusKey={step.kind}>
        <form
          className="ac-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (code.replace(/\D/g, '').length !== 6) {
              setError(AT.codeFormat);
              return;
            }
            if (!passwordOk(password)) return;
            void run(async () => {
              const r = await verifyCode(step.email, code, 'recovery');
              if (r !== 'ok') {
                fail(r);
                return;
              }
              const s = await setNewPassword(password);
              if (s !== 'ok') {
                // Kod już zużyty: z tej sesji można tylko ustawić hasło — krok „nowe hasło”.
                setStep({ kind: 'newPassword' });
                fail(s);
              }
            });
          }}
        >
          <CodeField value={code} onChange={setCode} />
          <PasswordField
            label={AT.newPassword}
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            hint={AT.passwordHint(MIN_PASSWORD)}
          />
          <Problem text={error} />
          <button type="submit" className="btn wide" disabled={busy}>
            {busy ? AT.busy : AT.setPassword}
          </button>
        </form>
        <div className="btnrow">
          <ResendButton email={step.email} purpose="recovery" onFail={fail} />
          <button type="button" className="btn ghost sm" onClick={() => go({ kind: 'forgot' })}>
            {AT.otherEmail}
          </button>
        </div>
      </Frame>
    );
  }

  return (
    <Frame title={AT.newPasswordTitle} lead={AT.newPasswordLead} info={info} focusKey={step.kind}>
      <form
        className="ac-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!passwordOk(password)) return;
          void run(async () => {
            const r = await setNewPassword(password);
            if (r === 'ok') onRecovered();
            else fail(r);
          });
        }}
      >
        <PasswordField
          label={AT.newPassword}
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          hint={AT.passwordHint(MIN_PASSWORD)}
        />
        <Problem text={error} />
        <button type="submit" className="btn wide" disabled={busy}>
          {busy ? AT.busy : AT.setPassword}
        </button>
      </form>
      {/* Wyjście bez nowego hasła: wylogowanie, potem zwykły ekran logowania. */}
      <button
        type="button"
        className="btn ghost sm ac-link"
        disabled={busy}
        onClick={() =>
          void run(async () => {
            await signOut();
            onRecovered();
          })
        }
      >
        {AT.cancelReset}
      </button>
    </Frame>
  );
}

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
