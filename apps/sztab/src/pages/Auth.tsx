import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { text } from '@gt/i18n';
import { Link } from '../components/ui';
import { GOOGLE_SIGN_IN, TRACKER_URL } from '../lib/env';
import { APP_NAME } from '../lib/labels';
import { navigate } from '../lib/router';
import { sb } from '../lib/sb';
import { verifyCode } from '../lib/mfaApi';
import type { CodeResult } from '../lib/mfaApi';
import { endRecovery, useSession } from '../session';

/**
 * Logowanie i rejestracja **specjalisty** (trener, dietetyk, fizjoterapeuta, lekarz). Użytkownicy
 * aplikacji GYM TRACKER zakładają konta w samej aplikacji — tu dostają tylko odnośnik do niej.
 *
 * Adres potwierdza się, a hasło zmienia **sześciocyfrowym kodem z maila** wpisywanym na stronie,
 * nie linkiem: link otwarty w innej przeglądarce (poczta na drugim komputerze, Outlook) nie ma
 * klucza PKCE tej karty, a skanery linków w poczcie firmowej zużywały go, zanim ktoś kliknął.
 * Hasło co najmniej 10 znaków, bez wymogu „wielkiej litery i znaku specjalnego” (NIST SP 800-63B:
 * długość, nie składnia). Komunikat po nieudanym logowaniu nie mówi, czy konto istnieje — przy
 * resecie też nie.
 */

const T = text({
  pl: {
    tagline: 'Panel dla specjalistów — trenerów, dietetyków, fizjoterapeutów i lekarzy, którzy prowadzą ludzi z GYM TRACKERem.',
    email: 'E-mail',
    password: 'Hasło',
    show: 'Pokaż hasło',
    signIn: 'Zaloguj się',
    signInTitle: 'Logowanie specjalisty',
    google: 'Zaloguj przez Google',
    noAccount: 'Nie masz konta specjalisty?',
    register: 'Załóż je',
    forgot: 'Nie pamiętasz hasła?',
    haveAccount: 'Masz już konto?',
    registerTitle: 'Konto specjalisty',
    registerLead: 'Dla prowadzących. Twoi podopieczni mają własne konta w aplikacji GYM TRACKER i łączą się z tobą przez zaproszenie.',
    pwHint: 'Co najmniej 10 znaków. Najlepiej kilka słów, których nie używasz nigdzie indziej.',
    terms: 'Akceptuję regulamin i politykę prywatności. Rozumiem, że jako prowadzący odpowiadam za dane podopiecznych (RODO).',
    create: 'Załóż konto specjalisty',
    appQuestion: 'Ćwiczysz z GYM TRACKERem?',
    appSignUp: 'Konto zakładasz w aplikacji',
    appSignIn: 'Zaloguj się w aplikacji',
    checkTitle: 'Sprawdź skrzynkę',
    codeLead: (e: string) => `Wysłaliśmy sześciocyfrowy kod na ${e}. Wpisz go tutaj — działa przez godzinę.`,
    code: 'Kod z maila',
    confirm: 'Potwierdź',
    spam: 'Nie ma maila? Zajrzyj do spamu albo wyślij kod ponownie.',
    resend: 'Wyślij kod ponownie',
    resendIn: (s: number) => `Wyślij ponownie za ${s} s`,
    resent: 'Wysłane. Sprawdź skrzynkę.',
    otherEmail: 'Zmień adres',
    resetTitle: 'Nie pamiętasz hasła?',
    resetLead: 'Podaj e-mail konta. Wyślemy kod do ustawienia nowego hasła.',
    resetSend: 'Wyślij kod',
    resetCodeLead: (e: string) => `Jeśli konto ${e} istnieje, przyszedł na nie sześciocyfrowy kod. Wpisz go, a potem ustaw nowe hasło.`,
    newTitle: 'Nowe hasło',
    newSave: 'Zapisz nowe hasło',
    newCancel: 'Anuluj i wyloguj',
    back: 'Wróć do logowania',
    errBad: 'Nieprawidłowy e-mail lub hasło.',
    errConfirm: 'Adres nie jest jeszcze potwierdzony. Wysłaliśmy nowy kod — wpisz go tutaj.',
    errEmail: 'To nie wygląda na adres e-mail.',
    errShort: 'Hasło musi mieć co najmniej 10 znaków.',
    errTerms: 'Zaznacz akceptację regulaminu.',
    errRate: 'Za dużo prób. Spróbuj za kilka minut.',
    errOther: 'Coś poszło nie tak. Spróbuj ponownie.',
    errWeak: 'To hasło jest za słabe albo wyciekło w znanym wycieku. Wybierz inne.',
    errCode: 'Zły albo wygasły kod. Sprawdź najnowszy mail albo wyślij kod ponownie.',
    errCodeFormat: 'Kod ma sześć cyfr.',
    errExists: 'Ten adres ma już konto. Zaloguj się albo ustaw nowe hasło.',
    mfaTitle: 'Kod z aplikacji',
    mfaLead: 'Wpisz sześciocyfrowy kod z aplikacji uwierzytelniającej, w której dodałeś to konto.',
    mfaCode: 'Kod (6 cyfr)',
    mfaGo: 'Potwierdź',
    mfaBad: 'Zły albo wygasły kod. Wpisz aktualny z aplikacji.',
    mfaFormat: 'Kod ma sześć cyfr.',
    mfaOut: 'Wyloguj',
    mfaNew: 'Do zmiany hasła potrzebny jest też kod z aplikacji uwierzytelniającej.',
    memberTitle: 'To konto aplikacji GYM TRACKER',
    memberLead: (e: string) =>
      `Konto ${e} założono w aplikacji GYM TRACKER dla ćwiczących. Sztab to osobny panel dla specjalistów — trenerów, dietetyków, fizjoterapeutów i lekarzy.`,
    memberApp: 'Otwórz aplikację GYM TRACKER',
    memberBecome: 'Jestem specjalistą — załóż profil w Sztabie',
    memberOut: 'Wyloguj',
  },
  en: {
    tagline: 'A panel for specialists — trainers, dietitians, physiotherapists and doctors who coach people using GYM TRACKER.',
    email: 'Email',
    password: 'Password',
    show: 'Show password',
    signIn: 'Sign in',
    signInTitle: 'Specialist sign-in',
    google: 'Sign in with Google',
    noAccount: 'No specialist account yet?',
    register: 'Create one',
    forgot: 'Forgot your password?',
    haveAccount: 'Already have an account?',
    registerTitle: 'Specialist account',
    registerLead: 'For coaches. The people you coach have their own accounts in the GYM TRACKER app and connect with you through an invite.',
    pwHint: 'At least 10 characters. A few words you use nowhere else work best.',
    terms: 'I accept the terms and privacy policy. I understand that as the coach I am responsible for my clients’ data (GDPR).',
    create: 'Create specialist account',
    appQuestion: 'Training with GYM TRACKER?',
    appSignUp: 'Create your account in the app',
    appSignIn: 'Sign in in the app',
    checkTitle: 'Check your inbox',
    codeLead: (e: string) => `We sent a six-digit code to ${e}. Enter it here — it works for an hour.`,
    code: 'Code from the email',
    confirm: 'Confirm',
    spam: 'No email? Check spam or send the code again.',
    resend: 'Send the code again',
    resendIn: (s: number) => `Send again in ${s} s`,
    resent: 'Sent. Check your inbox.',
    otherEmail: 'Change the address',
    resetTitle: 'Forgot your password?',
    resetLead: 'Enter your account email. We will send a code to set a new password.',
    resetSend: 'Send the code',
    resetCodeLead: (e: string) => `If an account ${e} exists, a six-digit code is on its way. Enter it, then set a new password.`,
    newTitle: 'New password',
    newSave: 'Save new password',
    newCancel: 'Cancel and sign out',
    back: 'Back to sign in',
    errBad: 'Wrong email or password.',
    errConfirm: 'This address is not confirmed yet. We sent a new code — enter it here.',
    errEmail: 'That doesn’t look like an email address.',
    errShort: 'The password needs at least 10 characters.',
    errTerms: 'Please accept the terms.',
    errRate: 'Too many attempts. Try again in a few minutes.',
    errOther: 'Something went wrong. Try again.',
    errWeak: 'This password is too weak or appeared in a known breach. Pick another.',
    errCode: 'Wrong or expired code. Check the latest email or send the code again.',
    errCodeFormat: 'The code has six digits.',
    errExists: 'This address already has an account. Sign in or set a new password.',
    mfaTitle: 'Code from your app',
    mfaLead: 'Enter the six-digit code from the authenticator app where you added this account.',
    mfaCode: 'Code (6 digits)',
    mfaGo: 'Confirm',
    mfaBad: 'Wrong or expired code. Enter the current one from the app.',
    mfaFormat: 'The code has six digits.',
    mfaOut: 'Sign out',
    mfaNew: 'Changing the password also needs the code from your authenticator app.',
    memberTitle: 'This is a GYM TRACKER app account',
    memberLead: (e: string) =>
      `The account ${e} was created in the GYM TRACKER app for people who train. Sztab is a separate panel for specialists — trainers, dietitians, physiotherapists and doctors.`,
    memberApp: 'Open the GYM TRACKER app',
    memberBecome: 'I’m a specialist — set up a Sztab profile',
    memberOut: 'Sign out',
  },
});

/** Kod z maila: tyle cyfr ustawia `supabase/config.toml` (`otp_length`) i produkcja (`npm run auth:config`). */
export const OTP_LENGTH = 6;
const RESEND_S = 60;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Skąd konto: szablon maila pisze „panel specjalisty” zamiast „aplikacja”. Tylko treść maila —
 * o uprawnieniach decyduje profil prowadzącego w bazie, nie ten znacznik.
 */
export const SIGNUP_ORIGIN = { app: 'sztab' } as const;

/** Na jaki adres poszedł kod — krok kodu przetrwa przeładowanie strony. */
type Pending = { email: string; purpose: 'signup' | 'recovery'; at: number };
const PENDING_KEY = 'sz-auth-pending';
function readPending(purpose: Pending['purpose']): string | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(PENDING_KEY) ?? 'null') as Pending | null;
    return v && v.purpose === purpose && typeof v.email === 'string' && Date.now() - v.at < 3600_000 ? v.email : null;
  } catch {
    return null;
  }
}
function savePending(email: string, purpose: Pending['purpose']): void {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({ email, purpose, at: Date.now() }));
  } catch {
    // Bez pamięci karty — krok kodu nie przetrwa tylko przeładowania.
  }
}
export function clearPending(): void {
  try {
    sessionStorage.removeItem(PENDING_KEY);
  } catch {
    // jw.
  }
}

const trackerLink = (hash: '#/rejestracja' | '#/logowanie') => `${TRACKER_URL.replace(/#.*$/, '')}${hash}`;

export function codeError(r: CodeResult): string {
  return r === 'bad' ? T.mfaBad : r === 'format' ? T.mfaFormat : r === 'rate' ? T.errRate : T.errOther;
}

function explain(e: { message?: string; code?: string; status?: number } | null): string {
  const code = e?.code ?? '';
  if (code === 'invalid_credentials') return T.errBad;
  if (code === 'email_not_confirmed') return T.errConfirm;
  if (code === 'weak_password') return T.errWeak;
  if (code === 'otp_expired' || code === 'otp_disabled') return T.errCode;
  if (code === 'email_address_invalid' || code === 'validation_failed') return T.errEmail;
  if (code.includes('rate_limit') || e?.status === 429) return T.errRate;
  return T.errOther;
}

function Frame({ title, children, lead }: { title: string; children: ReactNode; lead?: string }) {
  return (
    <main className="auth">
      <div className="box">
        <a className="brand" href="/" aria-label={APP_NAME}>
          <span className="mark" aria-hidden="true">GT</span>
          <span>
            GYM TRACKER<small>SZTAB</small>
          </span>
        </a>
        <p className="soft" style={{ textAlign: 'center' }}>{T.tagline}</p>
        <section className="card" aria-labelledby="auth-title">
          <h1 id="auth-title">{title}</h1>
          {lead ? <p className="soft">{lead}</p> : null}
          {children}
        </section>
      </div>
    </main>
  );
}

function useForm() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const run = (fn: () => Promise<void>) => async (e: FormEvent) => {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    try {
      await fn();
    } finally {
      setBusy(false);
    }
  };
  return { busy, err, setErr, run };
}

function PasswordField({ id, value, onChange, autoComplete, hint }: { id: string; value: string; onChange: (v: string) => void; autoComplete: 'current-password' | 'new-password'; hint?: string }) {
  const [shown, setShown] = useState(false);
  return (
    <>
      <label className="field">
        <span>{T.password}</span>
        <input id={id} type={shown ? 'text' : 'password'} autoComplete={autoComplete} required value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={hint ? `${id}-hint` : undefined} maxLength={200} />
      </label>
      {/* Podpowiedź poza etykietą: nazwa pola to „Hasło”, podpowiedź czytnik czyta jako opis. */}
      {hint ? <p className="hint small" id={`${id}-hint`}>{hint}</p> : null}
      <label className="check">
        <input type="checkbox" checked={shown} onChange={(e) => setShown(e.target.checked)} />
        <span className="small">{T.show}</span>
      </label>
    </>
  );
}

function EmailField({ value, onChange, autoComplete = 'email' }: { value: string; onChange: (v: string) => void; autoComplete?: 'email' | 'username' }) {
  return (
    <label className="field">
      <span>{T.email}</span>
      <input id="email" type="email" inputMode="email" autoComplete={autoComplete} autoCapitalize="none" spellCheck={false} required maxLength={254} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function useCountdown(): [number, () => void] {
  const [until, setUntil] = useState(() => Date.now() + RESEND_S * 1000);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (now >= until) return;
    const t = window.setTimeout(() => setNow(Date.now()), 1000);
    return () => window.clearTimeout(t);
  }, [now, until]);
  return [
    Math.max(0, Math.ceil((until - now) / 1000)),
    () => {
      setUntil(Date.now() + RESEND_S * 1000);
      setNow(Date.now());
    },
  ];
}

/** Krok kodu z maila: pole, ponowne wysłanie z odliczaniem, zmiana adresu. Pełny kod potwierdza się sam. */
function CodeStep({
  title,
  lead,
  onVerify,
  onResend,
  onOtherEmail,
  extra,
}: {
  title: string;
  lead: string;
  onVerify: (code: string) => Promise<string | null>;
  onResend: () => Promise<string | null>;
  onOtherEmail: () => void;
  extra?: ReactNode;
}) {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [left, restart] = useCountdown();
  const verify = async (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length !== OTP_LENGTH) return setErr(T.errCodeFormat);
    if (busy) return;
    setBusy(true);
    setErr(null);
    try {
      setErr(await onVerify(digits));
    } finally {
      setBusy(false);
    }
  };
  return (
    <Frame title={title} lead={lead}>
      <form
        className="stack"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void verify(code);
        }}
      >
        <label className="field">
          <span>{T.code}</span>
          <input
            id="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            maxLength={OTP_LENGTH + 4}
            className="mono"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              if (e.target.value.replace(/\D/g, '').length === OTP_LENGTH) void verify(e.target.value);
            }}
          />
        </label>
        {err ? <p className="err" role="alert">{err}</p> : null}
        <p className="okmsg" role="status">{msg ?? ''}</p>
        <button className="btn" type="submit" disabled={busy}>
          {T.confirm}
        </button>
      </form>
      <p className="small soft">{T.spam}</p>
      <div className="row">
        <button
          type="button"
          className="btn ghost"
          disabled={left > 0}
          onClick={() => {
            restart();
            setMsg(null);
            void onResend().then((e) => (e ? setErr(e) : setMsg(T.resent)));
          }}
        >
          {left > 0 ? T.resendIn(left) : T.resend}
        </button>
        <button type="button" className="btn link" onClick={onOtherEmail}>
          {T.otherEmail}
        </button>
      </div>
      {extra}
    </Frame>
  );
}

function AppNote({ to }: { to: '#/rejestracja' | '#/logowanie' }) {
  return (
    <p className="small soft">
      {T.appQuestion}{' '}
      <a href={trackerLink(to)} target="_blank" rel="noopener noreferrer">
        {to === '#/rejestracja' ? T.appSignUp : T.appSignIn}
      </a>
    </p>
  );
}

export function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const f = useForm();

  const submit = f.run(async () => {
    if (!EMAIL.test(email.trim())) return f.setErr(T.errEmail);
    const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    if (error?.code === 'email_not_confirmed') {
      // Pierwszy kod mógł wygasnąć — świeży leci od razu, a rejestracja otwiera się na kroku kodu.
      await sb.auth.resend({ type: 'signup', email: email.trim() });
      savePending(email.trim(), 'signup');
      navigate('/rejestracja');
      return;
    }
    if (error) f.setErr(explain(error));
    else navigate('/podopieczni', { replace: true });
  });

  return (
    <Frame title={T.signInTitle}>
      <form className="stack" onSubmit={submit} noValidate>
        <EmailField value={email} onChange={setEmail} autoComplete="username" />
        <PasswordField id="password" value={password} onChange={setPassword} autoComplete="current-password" />
        {f.err ? <p className="err" role="alert">{f.err}</p> : null}
        <button className="btn" type="submit" disabled={f.busy}>
          {T.signIn}
        </button>
        {GOOGLE_SIGN_IN ? (
          <button
            className="btn ghost"
            type="button"
            onClick={() => void sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}/podopieczni` } })}
          >
            {T.google}
          </button>
        ) : null}
      </form>
      <div className="stack small">
        <Link to="/haslo">{T.forgot}</Link>
        <span>
          {T.noAccount} <Link to="/rejestracja">{T.register}</Link>
        </span>
      </div>
      <AppNote to="#/logowanie" />
    </Frame>
  );
}

export function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [terms, setTerms] = useState(false);
  // Kod wysłany (także po logowaniu na niepotwierdzony adres) — rejestracja otwiera się na kroku kodu.
  const [sentTo, setSentTo] = useState<string | null>(() => readPending('signup'));
  const f = useForm();

  const submit = f.run(async () => {
    if (!EMAIL.test(email.trim())) return f.setErr(T.errEmail);
    if (password.length < 10) return f.setErr(T.errShort);
    if (!terms) return f.setErr(T.errTerms);
    const { data, error } = await sb.auth.signUp({ email: email.trim(), password, options: { data: { ...SIGNUP_ORIGIN } } });
    if (error) return f.setErr(explain(error));
    if (data.session) return navigate('/start', { replace: true });
    // Adres z potwierdzonym kontem: Supabase odpowiada „sukcesem” bez tożsamości i maila nie wysyła.
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) return f.setErr(T.errExists);
    savePending(email.trim(), 'signup');
    setSentTo(email.trim());
  });

  if (sentTo)
    return (
      <CodeStep
        title={T.checkTitle}
        lead={T.codeLead(sentTo)}
        onVerify={async (token) => {
          const { error } = await sb.auth.verifyOtp({ email: sentTo, token, type: 'email' });
          if (error) return explain(error);
          // Sesja jest — bramka sama prowadzi do pierwszych kroków (`/start`).
          clearPending();
          return null;
        }}
        onResend={async () => {
          const { error } = await sb.auth.resend({ type: 'signup', email: sentTo });
          return error ? explain(error) : null;
        }}
        onOtherEmail={() => {
          clearPending();
          setEmail(sentTo);
          setSentTo(null);
        }}
      />
    );

  return (
    <Frame title={T.registerTitle} lead={T.registerLead}>
      <form className="stack" onSubmit={submit} noValidate>
        <EmailField value={email} onChange={setEmail} />
        <PasswordField id="password" value={password} onChange={setPassword} autoComplete="new-password" hint={T.pwHint} />
        <label className="check">
          <input id="terms" type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
          <span className="small">{T.terms}</span>
        </label>
        {f.err ? <p className="err" role="alert">{f.err}</p> : null}
        <button className="btn" type="submit" disabled={f.busy}>
          {T.create}
        </button>
      </form>
      <span className="small">
        {T.haveAccount} <Link to="/logowanie">{T.signIn}</Link>
      </span>
      <AppNote to="#/rejestracja" />
    </Frame>
  );
}

export function ResetRequest() {
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState<string | null>(() => readPending('recovery'));
  const f = useForm();
  const submit = f.run(async () => {
    if (!EMAIL.test(email.trim())) return f.setErr(T.errEmail);
    // Brak konta i konto istniejące wyglądają tak samo (Supabase odpowiada sukcesem) — błąd to limit, zły adres albo sieć.
    const { error } = await sb.auth.resetPasswordForEmail(email.trim());
    if (error) return f.setErr(explain(error));
    savePending(email.trim(), 'recovery');
    setSentTo(email.trim());
  });

  if (sentTo)
    return (
      <CodeStep
        title={T.resetTitle}
        lead={T.resetCodeLead(sentTo)}
        onVerify={async (token) => {
          const { error } = await sb.auth.verifyOtp({ email: sentTo, token, type: 'recovery' });
          if (error) return explain(error);
          // Zdarzenie PASSWORD_RECOVERY prowadzi do `/haslo/nowe` (`session.tsx`).
          clearPending();
          return null;
        }}
        onResend={async () => {
          const { error } = await sb.auth.resetPasswordForEmail(sentTo);
          return error ? explain(error) : null;
        }}
        onOtherEmail={() => {
          clearPending();
          setEmail(sentTo);
          setSentTo(null);
        }}
        extra={<Link to="/logowanie">{T.back}</Link>}
      />
    );

  return (
    <Frame title={T.resetTitle} lead={T.resetLead}>
      <form className="stack" onSubmit={submit} noValidate>
        <EmailField value={email} onChange={setEmail} />
        {f.err ? <p className="err" role="alert">{f.err}</p> : null}
        <button className="btn" type="submit" disabled={f.busy}>
          {T.resetSend}
        </button>
      </form>
      <Link to="/logowanie">{T.back}</Link>
    </Frame>
  );
}

/** Po kodzie z maila: nowe hasło albo wylogowanie — panel otwiera się dopiero z nowym hasłem (`session.tsx`, `recovery`). */
export function NewPassword() {
  const { refresh } = useSession();
  const [password, setPassword] = useState('');
  const [code, setCode] = useState<string | null>(null);
  const f = useForm();
  const submit = f.run(async () => {
    if (password.length < 10) return f.setErr(T.errShort);
    // Konto z logowaniem dwuetapowym: sesja z kodu z maila ma tylko pierwszy poziom, a zmiana hasła wymaga kodu z aplikacji.
    if (code !== null) {
      const r = await verifyCode(code);
      if (r !== 'ok') return f.setErr(codeError(r));
    }
    const { error } = await sb.auth.updateUser({ password });
    if (error?.code === 'insufficient_aal') return setCode((c) => c ?? '');
    if (error) return f.setErr(explain(error));
    endRecovery();
    // Dalej jak po zalogowaniu: panel, pierwsze kroki albo sejf (`App.tsx`).
    await refresh();
  });
  return (
    <Frame title={T.newTitle}>
      <form className="stack" onSubmit={submit} noValidate>
        <PasswordField id="password" value={password} onChange={setPassword} autoComplete="new-password" hint={T.pwHint} />
        {code !== null ? (
          <label className="field">
            <span>{T.mfaCode}</span>
            <input id="code" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={9} className="mono" value={code} onChange={(e) => setCode(e.target.value)} aria-describedby="mfa-new" />
            <span className="hint" id="mfa-new">{T.mfaNew}</span>
          </label>
        ) : null}
        {f.err ? <p className="err" role="alert">{f.err}</p> : null}
        <button className="btn" type="submit" disabled={f.busy}>
          {T.newSave}
        </button>
      </form>
      <SignOutLink label={T.newCancel} />
    </Frame>
  );
}

/** Drugi krok logowania: kod z aplikacji. Sesja po haśle nic nie otwiera, dopóki kod nie przejdzie. */
export function MfaChallenge() {
  const { refresh } = useSession();
  const [code, setCode] = useState('');
  const f = useForm();
  const submit = f.run(async () => {
    const r = await verifyCode(code);
    if (r !== 'ok') return f.setErr(codeError(r));
    await refresh();
  });
  return (
    <Frame title={T.mfaTitle} lead={T.mfaLead}>
      <form className="stack" onSubmit={submit} noValidate>
        <label className="field">
          <span>{T.mfaCode}</span>
          <input id="code" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={9} autoFocus className="mono" value={code} onChange={(e) => setCode(e.target.value)} />
        </label>
        {f.err ? <p className="err" role="alert">{f.err}</p> : null}
        <button className="btn" type="submit" disabled={f.busy}>
          {T.mfaGo}
        </button>
      </form>
      <SignOutLink />
    </Frame>
  );
}

/**
 * Zalogowane konto założone w aplikacji GYM TRACKER (użytkownik, nie specjalista). Zamiast
 * od razu tworzyć profil prowadzącego — pytanie: to pomyłka (odnośnik do aplikacji) czy świadoma
 * decyzja (profil specjalisty na tym samym koncie)?
 */
export function AppAccount({ email }: { email: string }) {
  const { becomeSpecialist } = useSession();
  return (
    <Frame title={T.memberTitle} lead={T.memberLead(email)}>
      <div className="stack">
        <a className="btn" href={TRACKER_URL}>
          {T.memberApp}
        </a>
        <button type="button" className="btn ghost" onClick={becomeSpecialist}>
          {T.memberBecome}
        </button>
      </div>
      <SignOutLink label={T.memberOut} />
    </Frame>
  );
}

function SignOutLink({ label = T.mfaOut }: { label?: string }) {
  const { signOut } = useSession();
  return (
    <button type="button" className="btn link" style={{ justifyContent: 'flex-start', padding: 0 }} onClick={() => void signOut()}>
      {label}
    </button>
  );
}

export { Frame as AuthFrame };
