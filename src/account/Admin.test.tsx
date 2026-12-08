// @vitest-environment jsdom
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { AccountCard } from './AccountCard';
import { ACCOUNT_KEY } from './store';
import UsersPage from './UsersPage';

/** Karta „Konto” w Ustawieniach i panel „Użytkownicy i dostęp” — z atrapą logowania i funkcji bazy. */

const fake = vi.hoisted(() => {
  const f = {
    session: { access_token: 'token-1', user: { id: 'me', email: 'admin@example.com' } } as {
      access_token: string;
      user: { id: string; email: string };
    } | null,
    signInWithPassword: vi.fn(async () => ({ data: {}, error: null as unknown })),
    updateUser: vi.fn(async () => ({ data: {}, error: null as unknown })),
    getSession: vi.fn(async () => ({ data: { session: f.session }, error: null })),
    signOut: vi.fn(async () => ({ error: null })),
    stopAutoRefresh: vi.fn(async () => {}),
    mfa: {
      listFactors: vi.fn(async () => ({
        data: { all: [] as { id: string; status: string }[], totp: [{ id: 'factor-1' }] as { id: string }[] },
        error: null,
      })),
      challengeAndVerify: vi.fn(async () => ({ data: {}, error: null as unknown })),
      unenroll: vi.fn(async () => ({ data: {}, error: null })),
      enroll: vi.fn(async () => ({
        data: { id: 'factor-new', type: 'totp', totp: { qr_code: 'data:image/svg+xml;utf-8,<svg/>', secret: 'JBSWY3DPEHPK3PXP', uri: 'otpauth://x' } },
        error: null,
      })),
    },
  };
  return f;
});

vi.mock('./client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./client')>()),
  auth: async () => fake,
  resetAuthClient: () => {},
}));

const USERS = [
  {
    id: 'u-1',
    email: 'ola@example.com',
    createdAt: '2026-12-01T10:00:00Z',
    lastSignInAt: '2026-12-07T10:00:00Z',
    confirmed: true,
    access: 'allowed',
    seen: true,
    note: null,
    changedAt: null,
    coach: true,
    admin: false,
  },
  {
    id: 'u-2',
    email: 'spam@example.com',
    createdAt: '2026-12-02T10:00:00Z',
    lastSignInAt: null,
    confirmed: false,
    access: 'blocked',
    seen: false,
    note: 'spam',
    changedAt: '2026-12-03T10:00:00Z',
    coach: false,
    admin: false,
  },
  {
    id: 'me',
    email: 'admin@example.com',
    createdAt: '2026-11-01T10:00:00Z',
    lastSignInAt: '2026-12-08T10:00:00Z',
    confirmed: true,
    access: 'allowed',
    seen: true,
    note: null,
    changedAt: null,
    coach: false,
    admin: true,
  },
];

let reply: Record<string, () => Response> = {};
const sent: { name: string; body: Record<string, unknown> }[] = [];
const json = (v: unknown, status = 200) => new Response(JSON.stringify(v), { status, headers: { 'content-type': 'application/json' } });
const overview = (autoApprove = true) => json({ users: USERS, total: 3, counts: { all: 3, allowed: 2, blocked: 1, pending: 0 }, autoApprove });

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(
    ACCOUNT_KEY,
    JSON.stringify({ userId: 'me', email: 'admin@example.com', access: 'allowed', admin: true, checkedAt: Date.now() }),
  );
  window.history.replaceState(null, '', '/#/ustawienia');
  vi.stubEnv('VITE_ACCOUNTS', 'on');
  vi.stubEnv('VITE_SZTAB_URL', 'https://sb.example');
  vi.stubEnv('VITE_SZTAB_ANON_KEY', 'anon-key');
  fake.session = { access_token: 'token-1', user: { id: 'me', email: 'admin@example.com' } };
  sent.length = 0;
  reply = {
    admin_users: () => overview(),
    admin_set_access: () => json({ access: 'blocked', note: 'spam', changedAt: '2026-12-08T10:00:00Z' }),
    admin_set_auto_approve: () => json(false),
    app_delete_account: () => json(null),
  };
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      const name = String(url).split('/rpc/')[1] ?? '';
      sent.push({ name, body: JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown> });
      return (reply[name] ?? (() => json(null)))();
    }),
  );
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('karta „Konto”', () => {
  test('bez kont albo bez zalogowanego — nic', () => {
    vi.stubEnv('VITE_ACCOUNTS', '');
    const { container, unmount } = render(<AccountCard onToast={() => {}} />);
    expect(container).toBeEmptyDOMElement();
    unmount();
    vi.stubEnv('VITE_ACCOUNTS', 'on');
    localStorage.removeItem(ACCOUNT_KEY);
    expect(render(<AccountCard onToast={() => {}} />).container).toBeEmptyDOMElement();
  });

  test('administrator: adres, panel użytkowników, zmiana hasła z obecnym hasłem', async () => {
    const toast = vi.fn();
    const user = userEvent.setup();
    render(<AccountCard onToast={toast} />);
    expect(screen.getByText('admin@example.com')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Użytkownicy i dostęp' })).toHaveAttribute('href', '#/uzytkownicy');
    await user.click(screen.getByRole('button', { name: 'Zmień hasło' }));
    await user.type(screen.getByLabelText('Obecne hasło'), 'stare hasło 123');
    await user.type(screen.getByLabelText('Nowe hasło'), 'krótkie');
    await user.click(screen.getByRole('button', { name: 'Zapisz hasło' }));
    expect(screen.getByRole('alert')).toHaveTextContent('co najmniej 10 znaków');
    await user.type(screen.getByLabelText('Nowe hasło'), ' i już dłuższe');
    await user.click(screen.getByRole('button', { name: 'Zapisz hasło' }));
    await waitFor(() => expect(toast).toHaveBeenCalledWith('Hasło zmienione.'));
    expect(fake.signInWithPassword).toHaveBeenCalledWith({ email: 'admin@example.com', password: 'stare hasło 123' });
    expect(fake.updateUser).toHaveBeenCalledWith({ password: 'krótkie i już dłuższe' });
  });

  test('zwykły użytkownik nie widzi panelu; usunięcie konta prowadzącego odsyła do Sztabu, zwykłe — wylogowuje', async () => {
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify({ userId: 'u-1', email: 'ola@example.com', access: 'allowed', admin: false, checkedAt: 1 }));
    reply.app_delete_account = () => json({ code: 'P0001', message: 'coach_account' }, 400);
    const user = userEvent.setup();
    render(<AccountCard onToast={() => {}} />);
    expect(screen.queryByRole('link', { name: 'Użytkownicy i dostęp' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Usuń konto' }));
    await user.click(screen.getByRole('button', { name: 'Tak, usuń konto' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('usuń je w Sztabie');

    reply.app_delete_account = () => json({ code: 'P0001', message: 'admin_account' }, 400);
    await user.click(screen.getByRole('button', { name: 'Tak, usuń konto' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('najpierw trzeba odebrać mu tę rolę');

    reply.app_delete_account = () => json(null);
    await user.click(screen.getByRole('button', { name: 'Tak, usuń konto' }));
    await waitFor(() => expect(localStorage.getItem(ACCOUNT_KEY)).toBeNull());
    expect(sent.filter((s) => s.name === 'app_delete_account')).toHaveLength(3);
  });

  test('błąd zmiany hasła nie przechodzi do potwierdzenia usunięcia; wynik po „Anuluj” nic nie zmienia', async () => {
    const toast = vi.fn();
    let finish!: () => void;
    fake.signInWithPassword.mockImplementationOnce(async () => ({ data: {}, error: { name: 'AuthApiError', code: 'invalid_credentials', status: 400 } }));
    const user = userEvent.setup();
    render(<AccountCard onToast={toast} />);
    await user.click(screen.getByRole('button', { name: 'Zmień hasło' }));
    await user.type(screen.getByLabelText('Obecne hasło'), 'złe hasło 1234');
    await user.type(screen.getByLabelText('Nowe hasło'), 'nowe hasło 1234');
    await user.click(screen.getByRole('button', { name: 'Zapisz hasło' }));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Anuluj' }));
    await user.click(screen.getByRole('button', { name: 'Usuń konto' }));
    expect(screen.queryByRole('alert')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Anuluj' }));

    fake.signInWithPassword.mockImplementationOnce(
      () => new Promise((r) => (finish = () => r({ data: {}, error: null }))) as never,
    );
    await user.click(screen.getByRole('button', { name: 'Zmień hasło' }));
    await user.type(screen.getByLabelText('Obecne hasło'), 'dobre hasło 1234');
    await user.type(screen.getByLabelText('Nowe hasło'), 'nowe hasło 1234');
    await user.click(screen.getByRole('button', { name: 'Zapisz hasło' }));
    await user.click(screen.getByRole('button', { name: 'Anuluj' }));
    await act(async () => {
      finish();
      await new Promise((r) => setTimeout(r, 0));
    });
    expect(toast).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Zmień hasło' })).toBeInTheDocument();
  });
});

describe('Użytkownicy i dostęp', () => {
  test('lista z liczbami i etykietami; blokada z notatką; przywrócenie; siebie nie zablokujesz', async () => {
    const user = userEvent.setup();
    render(<UsersPage />);
    // Filtry są już w stanie „wczytuję” (bez liczb) — czekamy na odpowiedź.
    await screen.findByRole('button', { name: 'Wszyscy (3)' });
    const filters = screen.getByRole('group', { name: 'Pokaż' });
    expect(within(filters).getAllByRole('button').map((b) => b.textContent)).toEqual([
      'Wszyscy (3)',
      'Z dostępem (2)',
      'Zablokowani (1)',
      'Czekają (0)',
    ]);
    const rows = screen.getAllByRole('listitem');
    expect(rows[0]).toHaveTextContent('ola@example.com');
    expect(rows[0]).toHaveTextContent('prowadzący (Sztab)');
    expect(rows[1]).toHaveTextContent('adres niepotwierdzony');
    expect(rows[1]).toHaveTextContent('„spam”');
    expect(within(rows[2]!).queryByRole('button')).toBeNull();
    expect(rows[2]).toHaveTextContent('to ty');

    await user.click(within(rows[0]!).getByRole('button', { name: 'Zablokuj' }));
    await user.type(within(rows[0]!).getByLabelText('Notatka (widzisz ją tylko ty)'), 'spam');
    await user.click(within(rows[0]!).getByRole('button', { name: 'Zablokuj konto' }));
    await waitFor(() =>
      expect(sent.find((s) => s.name === 'admin_set_access')?.body).toEqual({ p_user: 'u-1', p_access: 'blocked', p_note: 'spam' }),
    );
    expect(await screen.findByText('Zapisane.')).toBeInTheDocument();

    await user.click(within(screen.getAllByRole('listitem')[1]!).getByRole('button', { name: 'Przywróć dostęp' }));
    await waitFor(() =>
      expect(sent.filter((s) => s.name === 'admin_set_access').at(-1)?.body).toEqual({ p_user: 'u-2', p_access: 'allowed', p_note: null }),
    );
  });

  test('filtr, wyszukiwanie i przełącznik „nowi od razu z dostępem”', async () => {
    const user = userEvent.setup();
    render(<UsersPage />);
    await user.click(await screen.findByRole('button', { name: 'Zablokowani (1)' }));
    await waitFor(() => expect(sent.at(-1)?.body).toMatchObject({ p_access: 'blocked' }));
    await user.type(screen.getByRole('searchbox', { name: 'Szukaj po adresie e-mail' }), 'ola');
    await waitFor(() => expect(sent.at(-1)?.body).toMatchObject({ p_query: 'ola', p_access: 'blocked' }));

    reply.admin_users = () => overview(false);
    await user.click(screen.getByRole('checkbox', { name: 'Nowi użytkownicy od razu z dostępem' }));
    await waitFor(() => expect(sent.find((s) => s.name === 'admin_set_auto_approve')?.body).toEqual({ p_on: false }));
    expect(await screen.findByText('Wyłączone: nowe konta czekają, aż je zatwierdzisz.')).toBeInTheDocument();
  });

  test('bez uprawnień — komunikat; z MFA — kod z aplikacji, potem lista', async () => {
    reply.admin_users = () => json({ code: 'P0001', message: 'forbidden' }, 400);
    const { unmount } = render(<UsersPage />);
    expect(await screen.findByText('To konto nie zarządza użytkownikami.')).toBeInTheDocument();
    unmount();

    let mfaDone = false;
    reply.admin_users = () => (mfaDone ? overview() : json({ code: 'P0001', message: 'mfa_required' }, 400));
    fake.mfa.challengeAndVerify.mockImplementation(async () => {
      mfaDone = true;
      return { data: {}, error: null };
    });
    const user = userEvent.setup();
    render(<UsersPage />);
    await user.type(await screen.findByLabelText('Kod (6 cyfr)'), '123 456');
    await user.click(screen.getByRole('button', { name: 'Potwierdź' }));
    expect(fake.mfa.challengeAndVerify).toHaveBeenCalledWith({ factorId: 'factor-1', code: '123456' });
    expect(await screen.findByRole('button', { name: 'Wszyscy (3)' })).toBeInTheDocument();
  });

  test('administrator bez aplikacji uwierzytelniającej: włącza ją w panelu (QR i klucz), potem lista', async () => {
    let enrolled = false;
    reply.admin_users = () => (enrolled ? overview() : json({ code: 'P0001', message: 'mfa_enroll' }, 400));
    fake.mfa.listFactors.mockResolvedValueOnce({ data: { all: [{ id: 'old', status: 'unverified' }], totp: [] }, error: null });
    fake.mfa.challengeAndVerify.mockImplementation(async () => {
      enrolled = true;
      return { data: {}, error: null };
    });
    const user = userEvent.setup();
    render(<UsersPage />);
    expect(await screen.findByRole('heading', { name: 'Włącz logowanie dwuetapowe' })).toBeInTheDocument();
    expect(fake.mfa.enroll).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Pokaż kod QR' }));
    expect(await screen.findByRole('img', { name: 'Kod QR do aplikacji uwierzytelniającej' })).toHaveAttribute('src', 'data:image/svg+xml;utf-8,<svg/>');
    expect(screen.getByText('JBSWY3DPEHPK3PXP')).toBeInTheDocument();
    expect(fake.mfa.unenroll).toHaveBeenCalledWith({ factorId: 'old' });
    await user.type(screen.getByLabelText('Kod z aplikacji (6 cyfr)'), '123456');
    await user.click(screen.getByRole('button', { name: 'Potwierdź' }));
    expect(fake.mfa.challengeAndVerify).toHaveBeenCalledWith({ factorId: 'factor-new', code: '123456' });
    expect(await screen.findByRole('button', { name: 'Wszyscy (3)' })).toBeInTheDocument();
  });
});
