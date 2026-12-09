import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// Teksty sprawdzamy po polsku niezależnie od języka środowiska testowego.
vi.hoisted(() => {
  (globalThis as { __KB_LANG__?: string }).__KB_LANG__ = 'pl';
});

/**
 * Logowanie i rejestracja specjalisty z atrapą klienta Supabase. Prawdziwy GoTrue (kod w mailu
 * z szablonu, Mailpit) — sprawdzenie ręczne opisane w specyfikacji 2026-12-09.
 */

type User = { id: string; email: string; user_metadata: Record<string, unknown> };
type Listener = (event: string, s: { user: User } | null) => void;

const fake = vi.hoisted(() => {
  const ok = { data: {}, error: null };
  const f = {
    listeners: [] as Listener[],
    session: null as { user: User } | null,
    getSession: vi.fn(async () => ({ data: { session: f.session } })),
    getUser: vi.fn(async () => ({ data: { user: f.session?.user ?? null } })),
    onAuthStateChange: vi.fn((cb: Listener) => {
      f.listeners.push(cb);
      return { data: { subscription: { unsubscribe: () => {} } } };
    }),
    signUp: vi.fn(),
    verifyOtp: vi.fn(),
    resend: vi.fn(async () => ok),
    signInWithPassword: vi.fn(),
    signInWithOtp: vi.fn(),
    resetPasswordForEmail: vi.fn(async () => ok),
    updateUser: vi.fn(async () => ok),
    signOut: vi.fn(async () => ok),
    mfa: { getAuthenticatorAssuranceLevel: vi.fn(async () => ({ data: { currentLevel: 'aal1', nextLevel: 'aal1' } })) },
    /** Zdarzenie biblioteki — tak jak po udanym `verifyOtp`. */
    emit: (event: string, user: User | null) => {
      f.session = user ? { user } : null;
      for (const l of f.listeners) l(event, f.session);
    },
  };
  return f;
});

vi.mock('../src/lib/sb', () => ({ sb: { auth: fake }, errorCode: () => 'unknown' }));
vi.mock('../src/lib/data', () => ({
  getCoach: vi.fn(async () => null),
  listConnections: vi.fn(async () => []),
  listInvites: vi.fn(async () => []),
  unreadCounts: vi.fn(async () => ({})),
  inviteState: () => 'open',
}));
vi.mock('../src/lib/vault', () => ({ loadDeviceKey: vi.fn(async () => null) }));
vi.mock('../src/lib/notify', () => ({ forgetNotify: () => {} }));
// Pierwsze kroki (sejf, klucze) mają własne testy — tu wystarczy wiedzieć, że się otworzyły.
vi.mock('../src/pages/Vault', () => ({ Onboarding: () => <h1>Pierwsze kroki</h1>, Unlock: () => <h1>Sejf</h1> }));

const at = (path: string) => window.history.replaceState(null, '', path);
const SPECIALIST: User = { id: 'u-1', email: 'trener@example.com', user_metadata: { app: 'sztab' } };
const APP_USER: User = { id: 'u-2', email: 'ola@example.com', user_metadata: { app: 'gym-tracker' } };

async function renderApp() {
  const { App } = await import('../src/App');
  return render(<App />);
}

beforeEach(async () => {
  (await import('../src/session')).endRecovery();
  sessionStorage.clear();
  localStorage.clear();
  fake.listeners.length = 0;
  fake.session = null;
  for (const fn of [fake.signUp, fake.verifyOtp, fake.resend, fake.signInWithPassword, fake.signInWithOtp, fake.resetPasswordForEmail, fake.updateUser, fake.signOut]) fn.mockClear();
});

describe('Sztab — konto specjalisty', () => {
  it('rejestracja: e-mail, hasło, zgoda → kod z maila → pierwsze kroki; bez linków w mailu', async () => {
    at('/rejestracja');
    fake.signUp.mockResolvedValue({ data: { user: { identities: [{}] }, session: null }, error: null });
    fake.verifyOtp.mockImplementation(async () => {
      fake.emit('SIGNED_IN', SPECIALIST);
      return { data: {}, error: null };
    });
    const user = userEvent.setup();
    await renderApp();
    expect(await screen.findByRole('heading', { name: 'Konto specjalisty' })).toBeInTheDocument();
    // Użytkownik aplikacji trafia do aplikacji, nie tutaj.
    expect(screen.getByRole('link', { name: 'Konto zakładasz w aplikacji' }).getAttribute('href')).toMatch(/#\/rejestracja$/);
    // Jedno pole hasła z podglądem zamiast „powtórz hasło”.
    expect(screen.queryByLabelText('Powtórz hasło')).toBeNull();

    await user.type(screen.getByLabelText('E-mail'), 'trener@example.com');
    await user.type(screen.getByLabelText('Hasło'), 'dziesięć znaków');
    await user.click(screen.getByRole('button', { name: 'Załóż konto specjalisty' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Zaznacz akceptację regulaminu.');
    await user.click(screen.getByLabelText(/Akceptuję regulamin/));
    await user.click(screen.getByRole('button', { name: 'Załóż konto specjalisty' }));
    expect(fake.signUp).toHaveBeenCalledWith({ email: 'trener@example.com', password: 'dziesięć znaków', options: { data: { app: 'sztab' } } });

    expect(await screen.findByRole('heading', { name: 'Sprawdź skrzynkę' })).toBeInTheDocument();
    expect(screen.getByText(/Wysłaliśmy sześciocyfrowy kod na trener@example\.com/)).toBeInTheDocument();
    await user.type(screen.getByLabelText('Kod z maila'), '123 456');
    expect(fake.verifyOtp).toHaveBeenCalledWith({ email: 'trener@example.com', token: '123456', type: 'email' });
    expect(await screen.findByRole('heading', { name: 'Pierwsze kroki' })).toBeInTheDocument();
    expect(window.location.pathname).toBe('/start');
  });

  it('zły kod — komunikat; krok kodu zostaje po przeładowaniu strony', async () => {
    at('/rejestracja');
    fake.signUp.mockResolvedValue({ data: { user: { identities: [{}] }, session: null }, error: null });
    fake.verifyOtp.mockResolvedValue({ data: {}, error: { code: 'otp_expired', status: 403 } });
    const user = userEvent.setup();
    const first = await renderApp();
    await user.type(await screen.findByLabelText('E-mail'), 'trener@example.com');
    await user.type(screen.getByLabelText('Hasło'), 'dziesięć znaków');
    await user.click(screen.getByLabelText(/Akceptuję regulamin/));
    await user.click(screen.getByRole('button', { name: 'Załóż konto specjalisty' }));
    await user.type(await screen.findByLabelText('Kod z maila'), '000000');
    expect(await screen.findByRole('alert')).toHaveTextContent('Zły albo wygasły kod.');
    first.unmount();

    await renderApp();
    expect(await screen.findByRole('heading', { name: 'Sprawdź skrzynkę' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Zmień adres' }));
    expect(await screen.findByLabelText('E-mail')).toHaveValue('trener@example.com');
  });

  it('logowanie: bez linku logowania mailem; niepotwierdzony adres — nowy kod i krok kodu', async () => {
    at('/logowanie');
    fake.signInWithPassword.mockResolvedValue({ data: {}, error: { code: 'email_not_confirmed', status: 400 } });
    const user = userEvent.setup();
    await renderApp();
    expect(await screen.findByRole('heading', { name: 'Logowanie specjalisty' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /link logowania/ })).toBeNull();
    expect(screen.getByRole('link', { name: 'Zaloguj się w aplikacji' }).getAttribute('href')).toMatch(/#\/logowanie$/);
    await user.type(screen.getByLabelText('E-mail'), 'trener@example.com');
    await user.type(screen.getByLabelText('Hasło'), 'dziesięć znaków');
    await user.click(screen.getByRole('button', { name: 'Zaloguj się' }));
    expect(await screen.findByRole('heading', { name: 'Sprawdź skrzynkę' })).toBeInTheDocument();
    expect(fake.resend).toHaveBeenCalledWith({ type: 'signup', email: 'trener@example.com' });
    expect(window.location.pathname).toBe('/rejestracja');
    expect(fake.signInWithOtp).not.toHaveBeenCalled();
  });

  it('nie pamiętam hasła: kod z maila → nowe hasło', async () => {
    at('/haslo');
    fake.verifyOtp.mockImplementation(async () => {
      fake.emit('PASSWORD_RECOVERY', SPECIALIST);
      return { data: {}, error: null };
    });
    const user = userEvent.setup();
    await renderApp();
    await user.type(await screen.findByLabelText('E-mail'), 'trener@example.com');
    await user.click(screen.getByRole('button', { name: 'Wyślij kod' }));
    // Bez adresu powrotu: mail niesie tylko kod.
    expect(fake.resetPasswordForEmail).toHaveBeenCalledWith('trener@example.com');
    await user.type(await screen.findByLabelText('Kod z maila'), '654321');
    expect(fake.verifyOtp).toHaveBeenCalledWith({ email: 'trener@example.com', token: '654321', type: 'recovery' });
    expect(await screen.findByRole('heading', { name: 'Nowe hasło' })).toBeInTheDocument();
    expect(window.location.pathname).toBe('/haslo/nowe');
    await user.type(screen.getByLabelText('Hasło'), 'zupełnie nowe hasło');
    await user.click(screen.getByRole('button', { name: 'Zapisz nowe hasło' }));
    expect(fake.updateUser).toHaveBeenCalledWith({ password: 'zupełnie nowe hasło' });
    // Dalej jak po zalogowaniu: konto bez profilu — pierwsze kroki.
    expect(await screen.findByRole('heading', { name: 'Pierwsze kroki' })).toBeInTheDocument();
    await waitFor(() => expect(window.location.pathname).toBe('/start'));
    expect(localStorage.getItem('sz-recovery')).toBeNull();
  });

  it('kod do zmiany hasła i zamknięta karta — przy następnym wejściu znów nowe hasło, nie panel; można się wylogować', async () => {
    at('/haslo');
    fake.verifyOtp.mockImplementation(async () => {
      fake.emit('PASSWORD_RECOVERY', SPECIALIST);
      return { data: {}, error: null };
    });
    const user = userEvent.setup();
    const first = await renderApp();
    await user.type(await screen.findByLabelText('E-mail'), 'trener@example.com');
    await user.click(screen.getByRole('button', { name: 'Wyślij kod' }));
    await user.type(await screen.findByLabelText('Kod z maila'), '654321');
    expect(await screen.findByRole('heading', { name: 'Nowe hasło' })).toBeInTheDocument();
    first.unmount();

    // Karta zamknięta bez nowego hasła (świeże moduły), sesja z kodu została w przeglądarce.
    vi.resetModules();
    fake.listeners.length = 0;
    at('/podopieczni');
    await renderApp();
    expect(await screen.findByRole('heading', { name: 'Nowe hasło' })).toBeInTheDocument();
    await waitFor(() => expect(window.location.pathname).toBe('/haslo/nowe'));
    expect(screen.queryByRole('heading', { name: 'Pierwsze kroki' })).toBeNull();

    fake.signOut.mockImplementationOnce(async () => {
      fake.emit('SIGNED_OUT', null);
      return { data: {}, error: null };
    });
    await user.click(screen.getByRole('button', { name: 'Anuluj i wyloguj' }));
    await waitFor(() => expect(window.location.pathname).toBe('/logowanie'));
    expect(localStorage.getItem('sz-recovery')).toBeNull();
  });

  it('strona nowego hasła bez sesji z kodu — logowanie', async () => {
    at('/haslo/nowe');
    await renderApp();
    await waitFor(() => expect(window.location.pathname).toBe('/logowanie'));
    expect(screen.queryByRole('heading', { name: 'Nowe hasło' })).toBeNull();
  });

  it('konto z aplikacji GYM TRACKER: zamiast pierwszych kroków pytanie — aplikacja czy profil specjalisty', async () => {
    at('/podopieczni');
    fake.session = { user: APP_USER };
    const user = userEvent.setup();
    await renderApp();
    expect(await screen.findByRole('heading', { name: 'To konto aplikacji GYM TRACKER' })).toBeInTheDocument();
    expect(window.location.pathname).toBe('/konto-aplikacji');
    expect(screen.getByRole('link', { name: 'Otwórz aplikację GYM TRACKER' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Jestem specjalistą — załóż profil w Sztabie' }));
    expect(await screen.findByRole('heading', { name: 'Pierwsze kroki' })).toBeInTheDocument();
    await waitFor(() => expect(window.location.pathname).toBe('/start'));
  });

  it('konto założone w Sztabie (albo sprzed znacznika) — prosto do pierwszych kroków', async () => {
    at('/podopieczni');
    fake.session = { user: { id: 'u-3', email: 'stary@example.com', user_metadata: {} } };
    await renderApp();
    expect(await screen.findByRole('heading', { name: 'Pierwsze kroki' })).toBeInTheDocument();
    await act(async () => {});
    expect(window.location.pathname).toBe('/start');
  });
});
