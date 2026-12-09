import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { OTP_LENGTH } from './config';
import { goAuth } from './routes';
import type { AuthRoute } from './routes';
import { AT } from './text';
import './account.css';

/** Wspólne klocki ekranów konta: rama z tytułem, pola formularza, komunikaty. */

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Frame({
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

export function Problem({ text }: { text: string | null }) {
  return (
    <p className="ac-error" role="alert">
      {text ?? ''}
    </p>
  );
}

export function PasswordField({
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

export function EmailField({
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

/** Cyfry kodu bez spacji i myślników (kod wklejony z maila bywa „123 456”). */
export const digits = (v: string): string => v.replace(/\D/g, '');

/**
 * Pole kodu z maila. Pełny kod (wpisany, wklejony albo podpowiedziany przez telefon z poczty)
 * potwierdza się sam — bez szukania przycisku.
 */
export function CodeField({ value, onChange, onComplete }: { value: string; onChange: (v: string) => void; onComplete?: (v: string) => void }) {
  return (
    <label className="fld ac-field">
      <span>{AT.code}</span>
      <input
        type="text"
        className="ac-code"
        inputMode="numeric"
        autoComplete="one-time-code"
        enterKeyHint="done"
        pattern="[0-9 ]*"
        maxLength={OTP_LENGTH + 4}
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          onChange(v);
          if (onComplete && digits(v).length === OTP_LENGTH) onComplete(v);
        }}
      />
    </label>
  );
}

const RESEND_S = 60;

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

export function ResendButton({ onResend }: { onResend: () => Promise<void> }) {
  const [left, restart] = useCountdown();
  return (
    <button
      type="button"
      className="btn ghost sm"
      disabled={left > 0}
      onClick={() => {
        restart();
        void onResend();
      }}
    >
      {left > 0 ? AT.resendIn(left) : AT.resend}
    </button>
  );
}

/** Odnośnik do innego ekranu konta: wpis w historii z licznikiem (`routes.ts`), więc „wstecz” wraca na poprzedni ekran. */
export function AuthLink({ to, children }: { to: AuthRoute; children: ReactNode }) {
  return (
    <a
      href={`#/${to}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        goAuth(to);
      }}
    >
      {children}
    </a>
  );
}

/** „Masz już konto? Zaloguj się”. */
export function SwitchLink({ question, label, to }: { question: string; label: string; to: AuthRoute }) {
  return (
    <p className="ac-switch">
      {question} <AuthLink to={to}>{label}</AuthLink>
    </p>
  );
}

/**
 * Konto specjalisty to osobna aplikacja (GYM TRACKER Sztab) z własną rejestracją i logowaniem.
 * Tu tylko drogowskaz — bez adresu Sztabu w buildzie go nie ma.
 */
export function ExpertNote({ question, label, path, sztab }: { question: string; label: string; path: '/rejestracja' | '/logowanie'; sztab: string }) {
  if (!sztab) return null;
  return (
    <p className="hint ac-expert">
      {question}{' '}
      <a href={`${sztab.replace(/\/+$/, '')}${path}`} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    </p>
  );
}
