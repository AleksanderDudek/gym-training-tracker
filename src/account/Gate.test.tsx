// @vitest-environment jsdom
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { AccountGate } from './Gate';
import { ACCOUNT_KEY, AUTH_STORAGE_KEY } from './store';
import type { AccountMemo } from './store';
import { leaveAuthRoutes } from './routes';

/**
 * Bramka kont z atrapą biblioteki logowania (`./client`) i atrapą funkcji bazy (`fetch` na
 * `/rest/v1/rpc/…`). Prawdziwy GoTrue i baza — `apps/sztab/test/db/accounts.test.ts` i Playwright.
 */

const fake = vi.hoisted(() => {
  type Session = { access_token: string; user: { id: string; email: string } };
  const ok = { data: {}, error: null };
  const f = {
    session: null as Session | null,
    signInWithPassword: vi.fn(),
    signUp: vi.fn(),
    verifyOtp: vi.fn(),
    resend: vi.fn(async () => ok),
    resetPasswordForEmail: vi.fn(async () => ok),
    updateUser: vi.fn(async () => ok),
    getSession: vi.fn(async () => ({ data: { session: f.session }, error: null })),
    refreshSession: vi.fn(async () => ({ data: { session: null }, error: { name: 'AuthApiError', code: 'refresh_token_not_found', status: 400 } })),
    signOut: vi.fn(async () => {
      f.session = null;
      return { error: null };
    }),
    stopAutoRefresh: vi.fn(async () => {}),
    mfa: {
      listFactors: vi.fn(async () => ({ data: { all: [], totp: [{ id: 'totp-1' }] }, error: null })),
      challengeAndVerify: vi.fn(async ({ code }: { code: string }) =>
        code === '246810' ? { data: {}, error: null } : { data: null, error: { name: 'AuthApiError', code: 'mfa_verification_failed', status: 422 } },
      ),
    },
  };
  return f;
});

vi.mock('./client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./client')>()),
  auth: async () => fake,
  resetAuthClient: () => {},
}));

// Ekran blokady pobiera kopię danych — bez prawdziwej bazy urządzenia i bez pobierania pliku.
const backup = vi.hoisted(() => ({ dietLost: false }));
vi.mock('../storage/storage', () => ({ store: { get: async () => ({ sessions: [] }) } }));
vi.mock('../backup', () => ({ downloadBackup: async () => ({ dietLost: backup.dietLost }) }));

const ME = { id: '11111111-1111-4111-8111-111111111111', email: 'ola@example.com' };
const signedIn = () => {
  fake.session = { access_token: 'token-1', user: ME };
};

/** Odpowiedzi funkcji bazy: `app_account` mówi, jaki dostęp ma zalogowany. */
let access: 'allowed' | 'blocked' | 'pending' | 'unpaid' | 'offline' | 401 = 'allowed';
/** Pola subskrypcji dopisywane do odpowiedzi `app_account`. */
let subReply: Record<string, unknown> = {};
/** Inne funkcje bazy niż `app_account` (prośby z ekranu „nieopłacone”). */
let other: Record<string, (body: Record<string, unknown>) => Response> = {};
const calls: { name: string; auth: string | null }[] = [];

function stubRpc() {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      const name = String(url).split('/rpc/')[1] ?? '';
      calls.push({ name, auth: new Headers(init?.headers).get('Authorization') });
      if (access === 'offline') throw new TypeError('Failed to fetch');
      if (access === 401) return new Response(JSON.stringify({ code: 'PGRST301', message: 'JWT expired' }), { status: 401 });
      const handler = other[name];
      if (handler) return handler(JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>);
      return new Response(JSON.stringify({ access, admin: false, since: '2026-12-01T10:00:00Z', ...subReply }), {
        headers: { 'content-type': 'application/json' },
      });
    }),
  );
}

const remember = (memo: Partial<AccountMemo>) =>
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify({ userId: ME.id, email: ME.email, access: 'allowed', admin: false, checkedAt: Date.now(), ...memo }));

const app = () => (
  <AccountGate>
    <p>aplikacja</p>
  </AccountGate>
);

beforeEach(async () => {
  // Nowe pokolenie sesji: sprawdzenie, które zostało w locie z poprzedniego testu, niczego tu nie zapisze.
  await (await import('./session')).signOut();
  localStorage.clear();
  sessionStorage.clear();
  backup.dietLost = false;
  window.history.replaceState(null, '', '/#/sesja');
  vi.stubEnv('VITE_ACCOUNTS', 'on');
  vi.stubEnv('VITE_SZTAB_URL', 'https://sb.example');
  vi.stubEnv('VITE_SZTAB_ANON_KEY', 'anon-key');
  fake.session = null;
  access = 'allowed';
  subReply = {};
  other = {};
  calls.length = 0;
  for (const fn of [...Object.values(fake), ...Object.values(fake.mfa)]) if (typeof fn === 'function' && 'mockClear' in fn) fn.mockClear();
  stubRpc();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('bramka', () => {
  test('bez przełącznika w buildzie — sama aplikacja, żadnego zapytania', () => {
    vi.stubEnv('VITE_ACCOUNTS', '');
    render(app());
    expect(screen.getByText('aplikacja')).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  test('bez konta na urządzeniu — rejestracja pod własnym adresem, z obietnicą o danych i odnośnikiem dla specjalistów', async () => {
    vi.stubEnv('VITE_SZTAB_APP_URL', 'https://sztab.example/');
    render(app());
    expect(await screen.findByRole('heading', { name: 'Załóż konto' })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/rejestracja');
    expect(screen.queryByText('aplikacja')).toBeNull();
    expect(screen.getByText('Konto służy tylko do logowania. Treningi, posiłki i wyniki zostają na tym telefonie.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'politykę prywatności' })).toHaveAttribute('href', '/privacy.html');
    // Rejestracja i logowanie to dwa ekrany z odnośnikiem, nie jeden formularz z przełącznikiem.
    expect(screen.queryByRole('button', { name: 'Zaloguj się' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Zaloguj się' })).toHaveAttribute('href', '#/logowanie');
    // Konto specjalisty — osobna aplikacja, osobna rejestracja.
    const expert = screen.getByRole('link', { name: 'Konto specjalisty zakładasz w GYM TRACKER Sztab' });
    expect(expert).toHaveAttribute('href', 'https://sztab.example/rejestracja');
    expect(expert).toHaveAttribute('target', '_blank');
  });

  test('bez adresu Sztabu w buildzie — bez odnośnika dla specjalistów', async () => {
    render(app());
    expect(await screen.findByRole('heading', { name: 'Załóż konto' })).toBeInTheDocument();
    expect(screen.queryByText(/GYM TRACKER Sztab/)).toBeNull();
  });

  test('rejestracja: e-mail i hasło → kod z maila → aplikacja; adres sprzed rejestracji wraca', async () => {
    window.history.replaceState(null, '', '/#/wspolpraca/zaproszenie?z=abc');
    fake.signUp.mockResolvedValue({ data: { user: { identities: [{}] }, session: null }, error: null });
    fake.verifyOtp.mockImplementation(async () => {
      signedIn();
      return { data: { session: fake.session }, error: null };
    });
    const user = userEvent.setup();
    render(app());
    await user.type(await screen.findByLabelText('E-mail'), ' ola@example.com ');
    await user.type(screen.getByLabelText('Hasło'), 'krotkie');
    await user.click(screen.getByRole('button', { name: 'Załóż konto' }));
    // Za krótkie hasło: komunikat, bez zapytania.
    expect(screen.getByRole('alert')).toHaveTextContent('Hasło ma mieć co najmniej 10 znaków.');
    expect(fake.signUp).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText('Hasło'), ' i dłuższe');
    await user.click(screen.getByRole('button', { name: 'Załóż konto' }));
    // Bez linku powrotnego: mail niesie tylko kod. Znacznik „skąd konto” wybiera treść maila.
    expect(fake.signUp).toHaveBeenCalledWith({
      email: 'ola@example.com',
      password: 'krotkie i dłuższe',
      options: { data: { app: 'gym-tracker' } },
    });
    expect(await screen.findByRole('heading', { name: 'Sprawdź skrzynkę' })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/rejestracja/kod');
    expect(screen.getByText('Wysłaliśmy sześciocyfrowy kod na ola@example.com. Wpisz go tutaj — działa przez godzinę.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Wyślij ponownie za \d+ s$/ })).toBeDisabled();

    // Sześć cyfr — potwierdzenie samo, bez szukania przycisku; od razu zalogowany.
    const go = vi.spyOn(window.history, 'go');
    await user.type(screen.getByLabelText('Kod z maila'), '123456');
    expect(fake.verifyOtp).toHaveBeenCalledWith({ email: 'ola@example.com', token: '123456', type: 'email' });
    expect(await screen.findByText('aplikacja')).toBeInTheDocument();
    expect(window.location.hash).toBe('#/wspolpraca/zaproszenie?z=abc');
    // Ekrany konta zwinięte w historii: „wstecz” w aplikacji nie wraca do kodu ani rejestracji.
    expect(go).toHaveBeenCalledWith(-1);
    expect(window.history.state).toBeNull();
    go.mockRestore();
    expect(JSON.parse(localStorage.getItem(ACCOUNT_KEY)!)).toMatchObject({ userId: ME.id, email: ME.email, access: 'allowed' });
    expect(calls.at(-1)).toEqual({ name: 'app_account', auth: 'Bearer token-1' });
    // Niedokończony kod niczego już nie trzyma.
    expect(localStorage.getItem('gt-auth-pending')).toBeNull();
  });

  test('krok kodu przetrwa zamknięcie aplikacji (przełączenie do poczty) — po powrocie znów kod', async () => {
    fake.signUp.mockResolvedValue({ data: { user: { identities: [{}] }, session: null }, error: null });
    const user = userEvent.setup();
    const first = render(app());
    await user.type(await screen.findByLabelText('E-mail'), 'ola@example.com');
    await user.type(screen.getByLabelText('Hasło'), 'dziesiec znakow');
    await user.click(screen.getByRole('button', { name: 'Załóż konto' }));
    expect(await screen.findByRole('heading', { name: 'Sprawdź skrzynkę' })).toBeInTheDocument();
    first.unmount();

    // Aplikacja z ikony startuje od strony głównej, nie od ostatniego adresu.
    window.history.replaceState(null, '', '/');
    render(app());
    expect(await screen.findByRole('heading', { name: 'Sprawdź skrzynkę' })).toBeInTheDocument();
    expect(screen.getByText(/kod na ola@example\.com/)).toBeInTheDocument();
  });

  test('zły kod — komunikat; „Zmień adres” wraca do rejestracji; adres już z kontem — logowanie', async () => {
    fake.signUp.mockResolvedValueOnce({ data: { user: { identities: [{}] }, session: null }, error: null });
    fake.verifyOtp.mockResolvedValue({ data: { session: null }, error: { name: 'AuthApiError', code: 'otp_expired', status: 403 } });
    const user = userEvent.setup();
    render(app());
    await user.type(await screen.findByLabelText('E-mail'), 'ola@example.com');
    await user.type(screen.getByLabelText('Hasło'), 'dziesiec znakow');
    await user.click(screen.getByRole('button', { name: 'Załóż konto' }));
    await user.type(await screen.findByLabelText('Kod z maila'), '000000');
    expect(await screen.findByRole('alert')).toHaveTextContent('Zły albo wygasły kod.');

    await user.click(screen.getByRole('button', { name: 'Zmień adres' }));
    expect(await screen.findByRole('heading', { name: 'Załóż konto' })).toBeInTheDocument();
    expect(screen.getByLabelText('E-mail')).toHaveValue('ola@example.com');
    fake.signUp.mockResolvedValueOnce({ data: { user: { identities: [] }, session: null }, error: null });
    await user.type(screen.getByLabelText('Hasło'), 'dziesiec znakow');
    await user.click(screen.getByRole('button', { name: 'Załóż konto' }));
    expect(await screen.findByText('Ten adres ma już konto. Zaloguj się albo ustaw nowe hasło.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Zaloguj się' })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/logowanie');
  });

  test('logowanie: osobny ekran; złe hasło, potem niepotwierdzony adres — świeży kod i krok kodu', async () => {
    fake.signInWithPassword
      .mockResolvedValueOnce({ data: {}, error: { name: 'AuthApiError', code: 'invalid_credentials', status: 400 } })
      .mockResolvedValueOnce({ data: {}, error: { name: 'AuthApiError', code: 'email_not_confirmed', status: 400 } });
    vi.stubEnv('VITE_SZTAB_APP_URL', 'https://sztab.example');
    const user = userEvent.setup();
    render(app());
    await user.click(await screen.findByRole('link', { name: 'Zaloguj się' }));
    expect(await screen.findByRole('heading', { name: 'Zaloguj się' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Załóż konto' })).toHaveAttribute('href', '#/rejestracja');
    expect(screen.getByRole('link', { name: 'Zaloguj się do GYM TRACKER Sztab' })).toHaveAttribute('href', 'https://sztab.example/logowanie');
    await user.type(screen.getByLabelText('E-mail'), 'ola@example.com');
    await user.type(screen.getByLabelText('Hasło'), 'cokolwiek');
    await user.click(screen.getByRole('button', { name: 'Zaloguj się' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Zły e-mail albo hasło.');
    await user.click(screen.getByRole('button', { name: 'Zaloguj się' }));
    expect(await screen.findByRole('heading', { name: 'Sprawdź skrzynkę' })).toBeInTheDocument();
    expect(fake.resend).toHaveBeenCalledWith({ type: 'signup', email: 'ola@example.com' });
    expect(screen.getByText('Adres nie jest jeszcze potwierdzony. Wysłaliśmy nowy kod — wpisz go tutaj.')).toBeInTheDocument();
  });

  test('„wstecz” z kroku kodu wraca do rejestracji', async () => {
    fake.signUp.mockResolvedValue({ data: { user: { identities: [{}] }, session: null }, error: null });
    const user = userEvent.setup();
    render(app());
    await user.type(await screen.findByLabelText('E-mail'), 'ola@example.com');
    await user.type(screen.getByLabelText('Hasło'), 'dziesiec znakow');
    await user.click(screen.getByRole('button', { name: 'Załóż konto' }));
    expect(await screen.findByRole('heading', { name: 'Sprawdź skrzynkę' })).toBeInTheDocument();
    act(() => window.history.back());
    expect(await screen.findByRole('heading', { name: 'Załóż konto' })).toBeInTheDocument();
  });

  test('nie pamiętam hasła: kod i nowe hasło na jednym ekranie → aplikacja', async () => {
    fake.verifyOtp.mockImplementation(async () => {
      signedIn();
      return { data: { session: fake.session }, error: null };
    });
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/logowanie');
    render(app());
    await user.click(await screen.findByRole('link', { name: 'Nie pamiętasz hasła?' }));
    expect(await screen.findByRole('heading', { name: 'Nie pamiętasz hasła?' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('E-mail'), 'ola@example.com');
    await user.click(screen.getByRole('button', { name: 'Wyślij kod' }));
    expect(fake.resetPasswordForEmail).toHaveBeenCalledWith('ola@example.com');
    expect(await screen.findByRole('heading', { name: 'Ustaw nowe hasło' })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/haslo/kod');
    await user.type(screen.getByLabelText('Kod z maila'), '654321');
    await user.type(screen.getByLabelText('Nowe hasło'), 'nowe hasło na lata');
    await user.click(screen.getByRole('button', { name: 'Ustaw hasło' }));
    expect(fake.verifyOtp).toHaveBeenCalledWith({ email: 'ola@example.com', token: '654321', type: 'recovery' });
    expect(fake.updateUser).toHaveBeenCalledWith({ password: 'nowe hasło na lata' });
    expect(await screen.findByText('aplikacja')).toBeInTheDocument();
    expect(window.location.hash).toBe('#/');
  });

  test('bez sieci: zapamiętany dostęp otwiera aplikację od razu i zostaje', async () => {
    remember({ checkedAt: Date.now() - 3 * 24 * 3600_000 });
    localStorage.setItem(AUTH_STORAGE_KEY, '{}');
    signedIn();
    access = 'offline';
    render(app());
    expect(screen.getByText('aplikacja')).toBeInTheDocument();
    await waitFor(() => expect(calls.map((c) => c.name)).toContain('app_account'));
    expect(screen.getByText('aplikacja')).toBeInTheDocument();
  });

  test('odebrany dostęp przy sprawdzeniu w tle — ekran blokady z danymi i wylogowaniem', async () => {
    remember({});
    signedIn();
    access = 'blocked';
    const user = userEvent.setup();
    render(app());
    expect(await screen.findByRole('heading', { name: 'Dostęp wstrzymany' })).toBeInTheDocument();
    expect(screen.getByText('Konto ola@example.com nie ma teraz dostępu do aplikacji.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pobierz kopię danych' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Sprawdź ponownie' }));
    expect(await screen.findByText('Bez zmian.')).toBeInTheDocument();

    // Dostęp wrócił — „Sprawdź ponownie” otwiera aplikację.
    access = 'allowed';
    await user.click(screen.getByRole('button', { name: 'Sprawdź ponownie' }));
    expect(await screen.findByText('aplikacja')).toBeInTheDocument();
  });

  test('czekający na zgodę i wylogowanie — potem ekran logowania (urządzenie zna konto)', async () => {
    remember({ access: 'pending' });
    signedIn();
    access = 'pending';
    localStorage.setItem('gt-auth-known', '1');
    const user = userEvent.setup();
    render(app());
    expect(await screen.findByRole('heading', { name: 'Czekasz na zgodę' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Wyloguj' }));
    expect(await screen.findByRole('heading', { name: 'Zaloguj się' })).toBeInTheDocument();
    expect(localStorage.getItem(ACCOUNT_KEY)).toBeNull();
    expect(fake.signOut).toHaveBeenCalledWith({ scope: 'local' });
  });

  test('token odrzucony i bez odświeżenia (konto usunięte) — wylogowanie', async () => {
    remember({});
    signedIn();
    access = 401;
    render(app());
    expect(await screen.findByRole('heading', { name: 'Załóż konto' })).toBeInTheDocument();
    expect(fake.refreshSession).toHaveBeenCalled();
    expect(localStorage.getItem(ACCOUNT_KEY)).toBeNull();
  });

  test('wylogowanie w trakcie sprawdzenia — spóźniona odpowiedź serwera nie przywraca konta', async () => {
    remember({});
    signedIn();
    let release!: () => void;
    const held = new Promise<void>((r) => (release = r));
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        await held;
        return new Response(JSON.stringify({ access: 'blocked', admin: false, since: '2026-12-01T10:00:00Z' }), {
          headers: { 'content-type': 'application/json' },
        });
      }),
    );
    render(app());
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    const { signOut } = await import('./session');
    await act(() => signOut());
    expect(await screen.findByRole('heading', { name: 'Załóż konto' })).toBeInTheDocument();
    // Każdy zapis konta po wylogowaniu — bez strażnika spóźniona odpowiedź na chwilę przywraca
    // konto (mignięcie ekranu blokady), zanim następne sprawdzenie znów je usunie.
    const writes: (string | null)[] = [];
    const seen = () => writes.push(localStorage.getItem(ACCOUNT_KEY));
    window.addEventListener('gt-account', seen);
    try {
      await act(async () => {
        release();
        // Odpowiedź dochodzi i jest czytana (`json()`) — kilka taktów.
        await (vi.mocked(fetch).mock.results[0]!.value as Promise<Response>);
        await new Promise((r) => setTimeout(r, 50));
      });
    } finally {
      window.removeEventListener('gt-account', seen);
    }
    expect(writes.filter((w) => w !== null)).toEqual([]);
    expect(localStorage.getItem(ACCOUNT_KEY)).toBeNull();
    expect(screen.queryByRole('heading', { name: 'Dostęp wstrzymany' })).toBeNull();
  });

  test('pełna pamięć urządzenia — po zalogowaniu i tak aplikacja (do zamknięcia karty)', async () => {
    const original = Storage.prototype.setItem;
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (this: Storage, k: string, v: string) {
      if (k === ACCOUNT_KEY) throw new DOMException('full', 'QuotaExceededError');
      original.call(this, k, v);
    });
    fake.signInWithPassword.mockImplementation(async () => {
      signedIn();
      return { data: {}, error: null };
    });
    try {
      const user = userEvent.setup();
      window.history.replaceState(null, '', '/#/logowanie');
      render(app());
      await user.type(await screen.findByLabelText('E-mail'), 'ola@example.com');
      await user.type(screen.getByLabelText('Hasło'), 'dobre hasło 123');
      await user.click(screen.getByRole('button', { name: 'Zaloguj się' }));
      expect(await screen.findByText('aplikacja')).toBeInTheDocument();
      expect(localStorage.getItem(ACCOUNT_KEY)).toBeNull();
    } finally {
      setItem.mockRestore();
    }
  });

  test('serwer odrzuca świeżą sesję zaraz po logowaniu — komunikat, nie cichy powrót do formularza', async () => {
    fake.signInWithPassword.mockImplementation(async () => {
      signedIn();
      return { data: {}, error: null };
    });
    access = 401;
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/logowanie');
    render(app());
    await user.type(await screen.findByLabelText('E-mail'), 'ola@example.com');
    await user.type(screen.getByLabelText('Hasło'), 'dobre hasło 123');
    await user.click(screen.getByRole('button', { name: 'Zaloguj się' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Coś poszło nie tak.');
  });

  test('zmiana hasła przerwana (słabe hasło, przeładowanie) — znów „nowe hasło”, nie aplikacja; można z niej wyjść', async () => {
    fake.verifyOtp.mockImplementation(async () => {
      signedIn();
      localStorage.setItem(AUTH_STORAGE_KEY, '{}');
      return { data: { session: fake.session }, error: null };
    });
    fake.updateUser.mockResolvedValueOnce({ data: {}, error: { name: 'AuthApiError', code: 'weak_password', status: 422 } } as never);
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/haslo');
    const first = render(app());
    await user.type(await screen.findByLabelText('E-mail'), 'ola@example.com');
    await user.click(screen.getByRole('button', { name: 'Wyślij kod' }));
    await user.type(await screen.findByLabelText('Kod z maila'), '654321');
    await user.type(screen.getByLabelText('Nowe hasło'), 'hasło hasło hasło');
    await user.click(screen.getByRole('button', { name: 'Ustaw hasło' }));
    // Kod zużyty, hasło odrzucone: zostaje samo „nowe hasło”, z powodem.
    expect(await screen.findByText('Kod przyjęty. Zostało nowe hasło.')).toBeInTheDocument();
    expect(screen.getByText('Hasło jest za słabe albo za krótkie.')).toBeInTheDocument();
    expect(screen.queryByLabelText('Kod z maila')).toBeNull();
    first.unmount();

    // Telefon zamknął aplikację (pamięć karty znika): sesja jest, sprawdzenie w tle zapisuje konto — a ekran dalej czeka na hasło.
    sessionStorage.clear();
    render(app());
    expect(await screen.findByText('Kod przyjęty. Zostało nowe hasło.')).toBeInTheDocument();
    await waitFor(() => expect(localStorage.getItem(ACCOUNT_KEY)).not.toBeNull());
    expect(screen.queryByText('aplikacja')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Anuluj zmianę hasła' }));
    expect(await screen.findByRole('heading', { name: 'Zaloguj się' })).toBeInTheDocument();
    expect(localStorage.getItem(ACCOUNT_KEY)).toBeNull();
    // Następna osoba na tym urządzeniu nie dostaje kroku kodu z cudzym adresem.
    expect(localStorage.getItem('gt-auth-pending')).toBeNull();
  });

  test('hasło zmienione, ale serwer odrzuca sesję — zwykłe logowanie z powodem, nie martwy ekran nowego hasła', async () => {
    fake.verifyOtp.mockImplementation(async () => {
      signedIn();
      localStorage.setItem(AUTH_STORAGE_KEY, '{}');
      return { data: { session: fake.session }, error: null };
    });
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/haslo');
    render(app());
    await user.type(await screen.findByLabelText('E-mail'), 'ola@example.com');
    await user.click(screen.getByRole('button', { name: 'Wyślij kod' }));
    await user.type(await screen.findByLabelText('Kod z maila'), '654321');
    await user.type(screen.getByLabelText('Nowe hasło'), 'nowe hasło na lata');
    access = 401;
    await user.click(screen.getByRole('button', { name: 'Ustaw hasło' }));
    expect(fake.updateUser).toHaveBeenCalledWith({ password: 'nowe hasło na lata' });
    expect(await screen.findByRole('heading', { name: 'Zaloguj się' })).toBeInTheDocument();
    expect(screen.getByText('Coś poszło nie tak. Spróbuj ponownie za chwilę.')).toBeInTheDocument();
    expect(screen.queryByText('Kod przyjęty. Zostało nowe hasło.')).toBeNull();
    expect(localStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
  });

  test('wyjście z ekranów konta wywołane dwa razy (StrictMode) cofa historię tylko raz', async () => {
    window.history.replaceState({ gtAuth: 0 }, '', '/#/rejestracja');
    window.history.pushState({ gtAuth: 1 }, '', '/#/logowanie');
    const go = vi.spyOn(window.history, 'go');
    leaveAuthRoutes();
    leaveAuthRoutes();
    expect(go).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(window.location.hash).toBe('#/'));
    expect(window.history.state).toBeNull();
    go.mockRestore();
  });

  test('reset hasła na koncie z logowaniem dwuetapowym — drugi kod z aplikacji uwierzytelniającej, potem aplikacja', async () => {
    fake.verifyOtp.mockImplementation(async () => {
      signedIn();
      localStorage.setItem(AUTH_STORAGE_KEY, '{}');
      return { data: { session: fake.session }, error: null };
    });
    fake.updateUser
      .mockResolvedValueOnce({ data: {}, error: { name: 'AuthApiError', code: 'insufficient_aal', status: 401 } } as never)
      .mockResolvedValueOnce({ data: {}, error: null } as never);
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/#/haslo');
    render(app());
    await user.type(await screen.findByLabelText('E-mail'), 'ola@example.com');
    await user.click(screen.getByRole('button', { name: 'Wyślij kod' }));
    await user.type(await screen.findByLabelText('Kod z maila'), '654321');
    await user.type(screen.getByLabelText('Nowe hasło'), 'nowe hasło na lata');
    await user.click(screen.getByRole('button', { name: 'Ustaw hasło' }));
    expect(await screen.findByText('To konto ma logowanie dwuetapowe — wpisz też kod z aplikacji uwierzytelniającej.')).toBeInTheDocument();
    const totp = screen.getByLabelText('Kod z aplikacji uwierzytelniającej');
    await user.type(screen.getByLabelText('Nowe hasło'), 'nowe hasło na lata');
    await user.type(totp, '111111');
    await user.click(screen.getByRole('button', { name: 'Ustaw hasło' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Zły albo wygasły kod z aplikacji uwierzytelniającej.');
    await user.clear(totp);
    await user.type(totp, '246 810');
    await user.click(screen.getByRole('button', { name: 'Ustaw hasło' }));
    expect(fake.mfa.challengeAndVerify).toHaveBeenLastCalledWith({ factorId: 'totp-1', code: '246810' });
    expect(await screen.findByText('aplikacja')).toBeInTheDocument();
  });

  test('„Wyślij kod ponownie” daje krokowi kodu świeżą godzinę', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      fake.signUp.mockResolvedValue({ data: { user: { identities: [{}] }, session: null }, error: null });
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      render(app());
      await user.type(await screen.findByLabelText('E-mail'), 'ola@example.com');
      await user.type(screen.getByLabelText('Hasło'), 'dziesiec znakow');
      await user.click(screen.getByRole('button', { name: 'Załóż konto' }));
      expect(await screen.findByRole('heading', { name: 'Sprawdź skrzynkę' })).toBeInTheDocument();
      // Kod wysłany 50 minut temu — za chwilę krok kodu by wygasł.
      const pending = JSON.parse(localStorage.getItem('gt-auth-pending')!) as { at: number };
      localStorage.setItem('gt-auth-pending', JSON.stringify({ ...pending, at: Date.now() - 50 * 60_000 }));
      for (let s = 0; s <= 60; s++) await act(() => vi.advanceTimersByTimeAsync(1000));
      await user.click(screen.getByRole('button', { name: 'Wyślij kod ponownie' }));
      expect(await screen.findByText('Wysłane. Sprawdź skrzynkę.')).toBeInTheDocument();
      expect(JSON.parse(localStorage.getItem('gt-auth-pending')!).at as number).toBeGreaterThan(Date.now() - 5_000);
    } finally {
      vi.useRealTimers();
    }
  });

  test('ekran blokady: kopia danych bez dziennika jedzenia — powiedziane wprost', async () => {
    remember({ access: 'blocked' });
    signedIn();
    access = 'blocked';
    backup.dietLost = true;
    const user = userEvent.setup();
    render(app());
    await user.click(await screen.findByRole('button', { name: 'Pobierz kopię danych' }));
    expect(await screen.findByText('Kopia zapisana, ale bez dziennika jedzenia — nie udało się go odczytać.')).toBeInTheDocument();
  });
});

describe('subskrypcja', () => {
  const unpaidReply = {
    source: 'none',
    paidUntil: '2026-11-30T10:00:00Z',
    plan: 'month',
    cancelAtPeriodEnd: false,
    giftUntil: null,
    renewUrl: 'https://naffy.io/odnow',
    paymentEmailRequested: null,
  };
  const ok = (v: unknown) => new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('bez opłaconej subskrypcji — ekran z odnowieniem; „właśnie zapłaciłem” sprawdza, aż dostęp wróci', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    remember({});
    signedIn();
    access = 'unpaid';
    subReply = unpaidReply;
    other.app_request_sync = () => ok({ queued: 1, syncAlive: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(app());
    expect(await screen.findByRole('heading', { name: 'Subskrypcja nieaktywna' })).toBeInTheDocument();
    expect(screen.queryByText('aplikacja')).toBeNull();
    expect(screen.getByText(/Ostatni opłacony okres skończył się/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Odnów subskrypcję' })).toHaveAttribute('href', 'https://naffy.io/odnow');
    expect(screen.getByRole('button', { name: 'Pobierz kopię danych' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Właśnie zapłaciłem — sprawdź' }));
    expect(await screen.findByText(/Sprawdzam płatność w Naffy/)).toBeInTheDocument();
    expect(calls.map((c) => c.name)).toContain('app_request_sync');

    // Synchronizacja zobaczyła płatność — kolejne pytanie o dostęp otwiera aplikację.
    access = 'allowed';
    subReply = { ...unpaidReply, source: 'naffy', paidUntil: '2027-01-30T10:00:00Z' };
    await act(() => vi.advanceTimersByTimeAsync(15_000));
    expect(await screen.findByText('aplikacja')).toBeInTheDocument();
  });

  test('synchronizacja nie działa — mówi to wprost zamiast udawać sprawdzanie', async () => {
    remember({});
    signedIn();
    access = 'unpaid';
    subReply = unpaidReply;
    other.app_request_sync = () => ok({ queued: 1, syncAlive: false });
    const user = userEvent.setup();
    render(app());
    await user.click(await screen.findByRole('button', { name: 'Właśnie zapłaciłem — sprawdź' }));
    expect(await screen.findByText(/Sprawdzanie płatności chwilowo nie działa/)).toBeInTheDocument();
  });

  test('„płaciłem z innego adresu”: własny adres odrzucony, inny zgłoszony do administratora', async () => {
    remember({});
    signedIn();
    access = 'unpaid';
    subReply = unpaidReply;
    other.app_request_payment_email = (body) =>
      body.p_email === ME.email
        ? new Response(JSON.stringify({ code: 'P0001', message: 'same_email' }), { status: 400 })
        : ok({ requested: String(body.p_email).toLowerCase() });
    const user = userEvent.setup();
    render(app());
    await user.click(await screen.findByRole('button', { name: 'Płaciłem z innego adresu' }));
    const field = screen.getByLabelText('Adres e-mail podany przy płatności w Naffy');
    await user.type(field, 'zly-adres');
    await user.click(screen.getByRole('button', { name: 'Wyślij do sprawdzenia' }));
    expect(await screen.findByText('To nie wygląda na adres e-mail.')).toBeInTheDocument();

    await user.clear(field);
    await user.type(field, ME.email);
    await user.click(screen.getByRole('button', { name: 'Wyślij do sprawdzenia' }));
    expect(await screen.findByText('To jest adres tego konta — płatność z niego sprawdzamy już sami.')).toBeInTheDocument();

    subReply = { ...unpaidReply, paymentEmailRequested: 'mama@example.com' };
    await user.clear(screen.getByLabelText('Adres e-mail podany przy płatności w Naffy'));
    await user.type(screen.getByLabelText('Adres e-mail podany przy płatności w Naffy'), 'Mama@Example.com');
    await user.click(screen.getByRole('button', { name: 'Wyślij do sprawdzenia' }));
    expect(await screen.findByText('Zgłoszone. Sprawdzimy płatność z adresu mama@example.com i włączymy dostęp.')).toBeInTheDocument();
  });

  test('bez sieci ekran „nieopłacone” zostaje z pamięci — nie wpuszcza po cichu', async () => {
    remember({ access: 'unpaid' });
    signedIn();
    access = 'offline';
    render(app());
    expect(await screen.findByRole('heading', { name: 'Subskrypcja nieaktywna' })).toBeInTheDocument();
    expect(screen.queryByText('aplikacja')).toBeNull();
  });
});

