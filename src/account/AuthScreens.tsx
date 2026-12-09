import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { sztabAppUrl } from '../link/config';
import { MIN_PASSWORD, OTP_LENGTH } from './config';
import type { AuthFail } from './client';
import { clearPending, defaultAuthRoute, goAuth, readPending, rememberReturn, savePending, useAuthRoute } from './routes';
import type { AuthRoute } from './routes';
import { forgotPassword, resendCode, setNewPassword, signIn, signOut, signUp, verifyCode } from './session';
import { recoveryPending } from './store';
import { AT, FAIL } from './text';
import { AuthLink, CodeField, digits, EMAIL, EmailField, ExpertNote, Frame, PasswordField, Problem, ResendButton, SwitchLink } from './ui';

/**
 * Ekrany przed aplikacją dla użytkownika aplikacji — każdy pod własnym adresem w `#`
 * (`routes.ts`): rejestracja, logowanie, kod z maila, nowe hasło. Rejestracja i logowanie to
 * dwa osobne ekrany z odnośnikiem między sobą, nie jeden formularz z przełącznikiem.
 *
 * Specjaliści (trenerzy, dietetycy, fizjoterapeuci, lekarze) mają osobną aplikację z własną
 * rejestracją — GYM TRACKER Sztab. Tu widzą tylko odnośnik do niej.
 *
 * Adres sprzed logowania (np. zaproszenie od prowadzącego) wraca po zalogowaniu (`Gate.tsx`).
 */

export function AuthScreens({
  recovering,
  onRecovering,
  onRecovered,
}: {
  /** Kod do zmiany hasła przyjęty, hasła jeszcze nie ma — tylko ekran „nowe hasło”. */
  recovering: boolean;
  onRecovering: () => void;
  onRecovered: () => void;
}) {
  const route = useAuthRoute();
  const [email, setEmail] = useState(() => readPending()?.email ?? '');
  const [info, setInfo] = useState<string | null>(null);
  // Reset na koncie z logowaniem dwuetapowym: ekran nowego hasła od razu z polem kodu z aplikacji.
  const [needTotp, setNeedTotp] = useState(false);

  // Adres spoza ekranów konta (zaproszenie, karta aplikacji): zapamiętany na po zalogowaniu,
  // a na ekranie — niedokończony kod, logowanie (urządzenie zna konto) albo rejestracja.
  useEffect(() => {
    if (recovering || route) return;
    rememberReturn(window.location.hash);
    goAuth(defaultAuthRoute(), { replace: true });
  }, [recovering, route]);

  // Komunikat dotyczy ekranu, na którym powstał — „wstecz” albo odnośnik go zdejmują.
  const [infoFor, setInfoFor] = useState<AuthRoute | null>(null);
  const say = (text: string | null, on: AuthRoute | null) => {
    setInfo(text);
    setInfoFor(on);
  };
  const shown = infoFor === route ? info : null;

  if (recovering) return <NewPasswordScreen notice={info} needTotp={needTotp} say={say} onDone={onRecovered} />;
  if (!route) return null;
  const shared = { email, setEmail, info: shown, say };
  switch (route) {
    case 'rejestracja':
      return <SignUpScreen {...shared} />;
    case 'logowanie':
      return <SignInScreen {...shared} />;
    case 'rejestracja/kod':
      return <CodeScreen {...shared} />;
    case 'haslo':
      return <ForgotScreen {...shared} />;
    case 'haslo/kod':
      return (
        <ResetScreen
          {...shared}
          onRecovering={(mfa) => {
            setNeedTotp(mfa);
            onRecovering();
          }}
        />
      );
  }
}

interface Shared {
  email: string;
  setEmail: (v: string) => void;
  info: string | null;
  /** Komunikat w regionie `status`, przypięty do ekranu `on` (zwykle tego, na który przechodzimy). */
  say: (text: string | null, on: AuthRoute | null) => void;
}

/** Stan formularza: zajęty (jedno wysłanie naraz) i błąd w regionie `alert`. */
function useForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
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
  const fail = (f: AuthFail) => setError(FAIL[f]);
  const emailOk = (email: string) => {
    if (EMAIL.test(email.trim())) return true;
    setError(AT.badEmail);
    return false;
  };
  const passwordOk = (p: string) => {
    if (p.length >= MIN_PASSWORD) return true;
    setError(AT.tooShort(MIN_PASSWORD));
    return false;
  };
  const codeOk = (c: string) => {
    if (digits(c).length === OTP_LENGTH) return true;
    setError(AT.codeFormat);
    return false;
  };
  return { busy, error, setError, run, fail, emailOk, passwordOk, codeOk };
}

const submitWith = (fn: () => void) => (e: FormEvent) => {
  e.preventDefault();
  fn();
};

function SignUpScreen({ email, setEmail, info, say }: Shared) {
  const [password, setPassword] = useState('');
  const f = useForm();
  const submit = submitWith(() => {
    if (!f.emailOk(email) || !f.passwordOk(password)) return;
    void f.run(async () => {
      const r = await signUp(email, password);
      if (r === 'code') {
        savePending(email.trim(), 'signup');
        say(null, null);
        goAuth('rejestracja/kod');
      } else if (r === 'exists') {
        say(AT.existsNote, 'logowanie');
        goAuth('logowanie');
      } else if (r !== 'ok') f.fail(r);
    });
  });
  return (
    <Frame title={AT.signUpTitle} lead={AT.signUpLead} info={info} focusKey="rejestracja">
      <form onSubmit={submit} noValidate className="ac-form">
        <EmailField value={email} onChange={setEmail} />
        <PasswordField label={AT.password} value={password} onChange={setPassword} autoComplete="new-password" hint={AT.passwordHint(MIN_PASSWORD)} />
        <Problem text={f.error} />
        <button type="submit" className="btn wide" disabled={f.busy}>
          {f.busy ? AT.busy : AT.createAccount}
        </button>
      </form>
      <p className="hint ac-small">
        {AT.privacy}{' '}
        <a href={`${import.meta.env.BASE_URL}privacy.html`} target="_blank" rel="noopener">
          {AT.privacyLink}
        </a>
        .
      </p>
      <SwitchLink question={AT.haveAccount} label={AT.signInLink} to="logowanie" />
      <p className="hint ac-note">{AT.note}</p>
      <ExpertNote question={AT.expertQuestion} label={AT.expertSignUp} path="/rejestracja" sztab={sztabAppUrl()} />
    </Frame>
  );
}

function SignInScreen({ email, setEmail, info, say }: Shared) {
  const [password, setPassword] = useState('');
  const f = useForm();
  const submit = submitWith(() => {
    if (!f.emailOk(email)) return;
    void f.run(async () => {
      const r = await signIn(email, password);
      if (r === 'unconfirmed') {
        // Pierwszy kod mógł wygasnąć — świeży leci od razu (albo czeka na limit, wtedy jest „Wyślij ponownie”).
        await resendCode(email, 'signup');
        savePending(email.trim(), 'signup');
        say(FAIL.unconfirmed, 'rejestracja/kod');
        goAuth('rejestracja/kod');
      } else if (r !== 'ok') f.fail(r);
    });
  });
  return (
    <Frame title={AT.signInTitle} lead={AT.signInLead} info={info} focusKey="logowanie">
      <form onSubmit={submit} noValidate className="ac-form">
        <EmailField value={email} onChange={setEmail} autoComplete="username" />
        <PasswordField label={AT.password} value={password} onChange={setPassword} autoComplete="current-password" />
        <Problem text={f.error} />
        <button type="submit" className="btn wide" disabled={f.busy}>
          {f.busy ? AT.busy : AT.signInButton}
        </button>
      </form>
      <p className="ac-switch">
        <AuthLink to="haslo">{AT.forgot}</AuthLink>
      </p>
      <SwitchLink question={AT.noAccount} label={AT.signUpLink} to="rejestracja" />
      <ExpertNote question={AT.expertSignInQuestion} label={AT.expertSignIn} path="/logowanie" sztab={sztabAppUrl()} />
    </Frame>
  );
}

/** Kod potwierdzający adres po rejestracji — po nim od razu do aplikacji, bez drugiego logowania. */
function CodeScreen({ info, say }: Shared) {
  const pending = readPending();
  const [code, setCode] = useState('');
  const f = useForm();
  // Bez adresu (kod wygasł, ktoś wszedł tu z historii) nie ma czego potwierdzać.
  useEffect(() => {
    if (pending?.purpose !== 'signup') goAuth('rejestracja', { replace: true });
  }, [pending?.purpose]);
  if (pending?.purpose !== 'signup') return null;
  const to = pending.email;
  const confirm = (value: string) => {
    if (!f.codeOk(value)) return;
    void f.run(async () => {
      const r = await verifyCode(to, value, 'signup');
      if (r !== 'ok') f.fail(r);
    });
  };
  return (
    <Frame title={AT.codeTitle} lead={AT.codeLead(to)} info={info} focusKey="rejestracja/kod">
      <form className="ac-form" noValidate onSubmit={submitWith(() => confirm(code))}>
        <CodeField value={code} onChange={setCode} onComplete={confirm} />
        <Problem text={f.error} />
        <button type="submit" className="btn wide" disabled={f.busy}>
          {f.busy ? AT.busy : AT.confirm}
        </button>
      </form>
      <p className="hint">{AT.codeSpam}</p>
      <div className="btnrow">
        <ResendButton
          onResend={async () => {
            const r = await resendCode(to, 'signup');
            // Świeży kod — świeża godzina na kroku kodu.
            if (r === 'ok') savePending(to, 'signup');
            if (r === 'ok') say(AT.resent, 'rejestracja/kod');
            else f.fail(r);
          }}
        />
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => {
            clearPending();
            goAuth('rejestracja', { replace: true });
          }}
        >
          {AT.otherEmail}
        </button>
      </div>
    </Frame>
  );
}

function ForgotScreen({ email, setEmail, info }: Shared) {
  const f = useForm();
  const submit = submitWith(() => {
    if (!f.emailOk(email)) return;
    void f.run(async () => {
      const r = await forgotPassword(email);
      if (r !== 'ok') return f.fail(r);
      savePending(email.trim(), 'recovery');
      goAuth('haslo/kod');
    });
  });
  return (
    <Frame title={AT.forgotTitle} lead={AT.forgotLead} info={info} focusKey="haslo">
      <form className="ac-form" noValidate onSubmit={submit}>
        <EmailField value={email} onChange={setEmail} />
        <Problem text={f.error} />
        <button type="submit" className="btn wide" disabled={f.busy}>
          {f.busy ? AT.busy : AT.sendCode}
        </button>
      </form>
      <p className="ac-switch">
        <AuthLink to="logowanie">{AT.backToSignIn}</AuthLink>
      </p>
    </Frame>
  );
}

/** Kod z maila i nowe hasło na jednym ekranie; po nich od razu do aplikacji. */
function ResetScreen({ info, say, onRecovering }: Shared & { onRecovering: (mfa: boolean) => void }) {
  const pending = readPending();
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const f = useForm();
  useEffect(() => {
    if (pending?.purpose !== 'recovery') goAuth('haslo', { replace: true });
  }, [pending?.purpose]);
  if (pending?.purpose !== 'recovery') return null;
  const to = pending.email;
  const submit = submitWith(() => {
    if (!f.codeOk(code) || !f.passwordOk(password)) return;
    void f.run(async () => {
      const r = await verifyCode(to, code, 'recovery');
      if (r !== 'ok') return f.fail(r);
      const s = await setNewPassword(password);
      if (s === 'ok') return;
      // Kod już zużyty: z tej sesji można tylko ustawić hasło — bramka pokaże krok „nowe hasło”.
      if (recoveryPending()) {
        say(FAIL[s], null);
        onRecovering(s === 'mfa');
      } else afterLostSession(s, say);
    });
  });
  return (
    <Frame title={AT.resetTitle} lead={AT.resetLead(to)} info={info} focusKey="haslo/kod">
      <form className="ac-form" noValidate onSubmit={submit}>
        <CodeField value={code} onChange={setCode} />
        <PasswordField label={AT.newPassword} value={password} onChange={setPassword} autoComplete="new-password" hint={AT.passwordHint(MIN_PASSWORD)} />
        <Problem text={f.error} />
        <button type="submit" className="btn wide" disabled={f.busy}>
          {f.busy ? AT.busy : AT.setPassword}
        </button>
      </form>
      <div className="btnrow">
        <ResendButton
          onResend={async () => {
            const r = await resendCode(to, 'recovery');
            if (r === 'ok') savePending(to, 'recovery');
            if (r === 'ok') say(AT.resent, 'haslo/kod');
            else f.fail(r);
          }}
        />
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => {
            clearPending();
            goAuth('haslo', { replace: true });
          }}
        >
          {AT.otherEmail}
        </button>
      </div>
    </Frame>
  );
}

/**
 * Sesji z kodu już nie ma (hasło zmienione, a serwer odrzucił sesję; sesja wygasła): ekran nowego
 * hasła nic by nie zdziałał — zwykłe logowanie, z powodem.
 */
function afterLostSession(fail: AuthFail, say: Shared['say']): void {
  say(FAIL[fail], 'logowanie');
  goAuth('logowanie', { replace: true });
}

/**
 * Kod do zmiany hasła przyjęty, hasła jeszcze nie ma (przeładowanie, słabe hasło): tylko nowe
 * hasło albo wyjście — bez tego kod z maila wpuszczałby do aplikacji bez ustawienia hasła.
 */
function NewPasswordScreen({
  notice,
  needTotp,
  say,
  onDone,
}: {
  notice: string | null;
  needTotp: boolean;
  say: Shared['say'];
  onDone: () => void;
}) {
  const [password, setPassword] = useState('');
  // Konto z logowaniem dwuetapowym: drugi kod, z aplikacji uwierzytelniającej (serwer odpowiada `mfa`).
  const [totp, setTotp] = useState<string | null>(needTotp ? '' : null);
  const f = useForm();
  return (
    <Frame title={AT.newPasswordTitle} lead={AT.newPasswordLead} info={notice} focusKey="nowe-haslo">
      <form
        className="ac-form"
        noValidate
        onSubmit={submitWith(() => {
          if (!f.passwordOk(password)) return;
          void f.run(async () => {
            const r = await setNewPassword(password, totp ?? undefined);
            if (r === 'ok') return onDone();
            if (!recoveryPending()) {
              afterLostSession(r, say);
              return onDone();
            }
            if (r === 'mfa') setTotp((c) => c ?? '');
            f.fail(r);
          });
        })}
      >
        <PasswordField label={AT.newPassword} value={password} onChange={setPassword} autoComplete="new-password" hint={AT.passwordHint(MIN_PASSWORD)} />
        {totp !== null && (
          <label className="fld ac-field">
            <span>{AT.totp}</span>
            <input
              type="text"
              className="ac-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={10}
              value={totp}
              onChange={(e) => setTotp(e.target.value)}
            />
          </label>
        )}
        <Problem text={f.error} />
        <button type="submit" className="btn wide" disabled={f.busy}>
          {f.busy ? AT.busy : AT.setPassword}
        </button>
      </form>
      {/* Wyjście bez nowego hasła: wylogowanie, potem zwykły ekran logowania. */}
      <button
        type="button"
        className="btn ghost sm ac-link"
        disabled={f.busy}
        onClick={() =>
          void f.run(async () => {
            await signOut();
            goAuth('logowanie', { replace: true });
            onDone();
          })
        }
      >
        {AT.cancelReset}
      </button>
    </Frame>
  );
}
