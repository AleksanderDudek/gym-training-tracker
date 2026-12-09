import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { LOCALE, text } from '../i18n';
import { isRpcError } from '../link/rpc';
import { SETTINGS_PATH } from '../routing';
import { fetchUsers, giftCurrent, setAutoApprove, setGift, setPaymentEmail, setSubscription, setUserAccess, subscriptionImpact } from './api';
import type { ListedUser, SubscriptionSettings, SyncState, UsersFilter, UsersOverview } from './api';
import { auth, authFail } from './client';
import { accountsOn } from './config';
import { accessToken } from './session';
import type { Access } from './store';
import { useAccount } from './store';
import { AT } from './text';
import './account.css';

const T = text({
  pl: {
    title: 'Użytkownicy i dostęp',
    lead: 'Kto ma konto i czy może używać aplikacji. Zmiana działa przy najbliższym sprawdzeniu dostępu na telefonie użytkownika (zwykle przy otwarciu aplikacji).',
    filter: 'Pokaż',
    all: 'Wszyscy',
    allowed: 'Z dostępem',
    blocked: 'Zablokowani',
    pending: 'Czekają',
    search: 'Szukaj po adresie e-mail',
    auto: 'Nowi użytkownicy od razu z dostępem',
    autoOff: 'Wyłączone: nowe konta czekają, aż je zatwierdzisz.',
    since: (d: string) => `konto od ${d}`,
    last: (d: string) => `ostatnio ${d}`,
    never: 'jeszcze się nie logował',
    tag: { allowed: 'dostęp', blocked: 'zablokowany', pending: 'czeka', unpaid: 'bez subskrypcji' } as Record<Access, string>,
    coach: 'prowadzący (Sztab)',
    admin: 'administrator',
    unconfirmed: 'adres niepotwierdzony',
    notSeen: 'nie otworzył jeszcze aplikacji',
    you: 'to ty',
    block: 'Zablokuj',
    restore: 'Przywróć dostęp',
    approve: 'Zatwierdź',
    note: 'Notatka (widzisz ją tylko ty)',
    confirmBlock: 'Zablokuj konto',
    cancel: 'Anuluj',
    more: (n: number) => `Pokaż więcej (${n})`,
    none: 'Nikogo tu nie ma.',
    loading: 'Wczytuję…',
    forbidden: 'To konto nie zarządza użytkownikami.',
    off: 'Konta są w tej wersji aplikacji wyłączone.',
    signIn: 'Zaloguj się, żeby zarządzać użytkownikami.',
    offline: 'Brak połączenia — lista potrzebuje sieci.',
    failed: 'Nie udało się. Spróbuj ponownie.',
    retry: 'Spróbuj ponownie',
    back: 'Wróć do ustawień',
    mfaTitle: 'Kod z aplikacji uwierzytelniającej',
    mfaLead: 'To konto ma logowanie dwuetapowe. Zarządzanie użytkownikami wymaga kodu.',
    mfaCode: 'Kod (6 cyfr)',
    mfaGo: 'Potwierdź',
    mfaBad: 'Zły albo wygasły kod. Wpisz aktualny.',
    enrollTitle: 'Włącz logowanie dwuetapowe',
    enrollLead:
      'Panel pokazuje adresy wszystkich użytkowników, więc poza hasłem wymaga kodu z aplikacji uwierzytelniającej (np. Google Authenticator, 1Password). Po włączeniu inne urządzenia z tym kontem trzeba będzie zalogować ponownie.',
    enrollStart: 'Pokaż kod QR',
    qr: 'Kod QR do aplikacji uwierzytelniającej',
    secret: 'Albo wpisz w niej ten klucz:',
    enrollCode: 'Kod z aplikacji (6 cyfr)',
    saved: 'Zapisane.',
    unpaid: 'Bez subskrypcji',
    requests: 'Proszą o adres',
    subTitle: 'Subskrypcja',
    subLead: 'Dostęp dla osób z opłaconą subskrypcją w Naffy. Listę przysyła skrypt synchronizacji (scripts/naffy-sync) raz na dobę.',
    syncOk: (d: string, n: number) => `Synchronizacja działa: ostatnia pełna ${d}, subskrypcji w bazie: ${n}.`,
    syncDead: (d: string | null) =>
      d
        ? `Synchronizacja z Naffy nie działa — ostatnia udana pełna ${d}. Nikt, kto wtedy płacił, nie traci dostępu, ale nowe płatności nie dochodzą. Odnów ciasteczko Naffy (scripts/naffy-sync/README.md).`
        : 'Synchronizacja z Naffy jeszcze nie przebiegła. Uruchom scripts/naffy-sync (README), zanim włączysz tryb subskrypcji.',
    syncError: (e: string) => `Ostatni błąd: ${e}`,
    products: 'Produkty Naffy, które dają dostęp',
    productCount: (n: number) => `${n} subskr.`,
    noProducts: 'Brak produktów — pojawią się po pierwszej synchronizacji.',
    grace: 'Dni zapasu po końcu opłaconego okresu',
    renewUrl: 'Link „Odnów subskrypcję” (strona produktu w Naffy)',
    saveSettings: 'Zapisz ustawienia',
    modeOn: 'Tryb subskrypcji: włączony — aplikacja tylko dla płacących, obdarowanych i administratorów.',
    modeOff: 'Tryb subskrypcji: wyłączony — dostęp jak dotąd.',
    turnOn: 'Włącz tryb subskrypcji',
    turnOff: 'Wyłącz tryb subskrypcji',
    impact: (n: number) =>
      n === 0 ? 'Nikt nie straci dostępu. Włączyć?' : `Dostęp straci ${n} ${n === 1 ? 'osoba' : n < 5 ? 'osoby' : 'osób'} (bez subskrypcji i bez daru). Włączyć?`,
    confirmOn: 'Tak, włącz',
    noProductsErr: 'Najpierw zaznacz produkt, który daje dostęp.',
    noSyncErr: 'Najpierw musi przebiec udana synchronizacja (ostatnie 7 dni).',
    badUrl: 'Link musi być bezpieczny (https).',
    transition: 'Okres przejściowy: daruj dostęp do tej daty każdemu, kto ma dziś dostęp i nie płaci',
    transitionGo: 'Daruj',
    transitionDone: (n: number) => `Darowano dostęp: ${n}.`,
    transitionNote: 'okres przejściowy',
    paying: 'płaci',
    paidUntil: (d: string) => `opłacona do ${d}`,
    ending: 'nie odnowi się',
    stale: 'synchronizacja nie działa',
    giftUntil: (d: string) => `dar do ${d}`,
    payEmail: (e: string) => `płaci z ${e}`,
    asks: (e: string) => `Prosi o adres płatności: ${e}`,
    taken: 'Ten adres ma już inne konto (jako logowanie albo adres płatności). Jedna subskrypcja — jedno konto.',
    approveEmail: 'Zatwierdź adres',
    rejectEmail: 'Odrzuć',
    gift: 'Daruj dostęp',
    giftEnd: 'Odbierz dar',
    giftUntilLabel: 'Do kiedy',
    giftNote: 'Notatka (np. tester, wspierający)',
    giftSave: 'Daruj',
  },
  en: {
    title: 'Users and access',
    lead: 'Who has an account and whether they can use the app. A change takes effect at the next access check on the user’s phone (usually when the app opens).',
    filter: 'Show',
    all: 'Everyone',
    allowed: 'With access',
    blocked: 'Blocked',
    pending: 'Waiting',
    search: 'Search by email',
    auto: 'New users get access straight away',
    autoOff: 'Off: new accounts wait until you approve them.',
    since: (d: string) => `account since ${d}`,
    last: (d: string) => `last seen ${d}`,
    never: 'hasn’t signed in yet',
    tag: { allowed: 'access', blocked: 'blocked', pending: 'waiting', unpaid: 'no subscription' } as Record<Access, string>,
    coach: 'coach (Sztab)',
    admin: 'admin',
    unconfirmed: 'address not confirmed',
    notSeen: 'hasn’t opened the app yet',
    you: 'you',
    block: 'Block',
    restore: 'Restore access',
    approve: 'Approve',
    note: 'Note (only you see it)',
    confirmBlock: 'Block the account',
    cancel: 'Cancel',
    more: (n: number) => `Show more (${n})`,
    none: 'Nobody here.',
    loading: 'Loading…',
    forbidden: 'This account doesn’t manage users.',
    off: 'Accounts are switched off in this version of the app.',
    signIn: 'Sign in to manage users.',
    offline: 'No connection — the list needs the network.',
    failed: 'That didn’t work. Try again.',
    retry: 'Try again',
    back: 'Back to settings',
    mfaTitle: 'Code from your authenticator app',
    mfaLead: 'This account uses two-step sign-in. Managing users needs the code.',
    mfaCode: 'Code (6 digits)',
    mfaGo: 'Confirm',
    mfaBad: 'Wrong or expired code. Enter the current one.',
    enrollTitle: 'Turn on two-step sign-in',
    enrollLead:
      'The panel shows every user’s email address, so besides the password it needs a code from an authenticator app (e.g. Google Authenticator, 1Password). Once it’s on, other devices with this account will need to sign in again.',
    enrollStart: 'Show the QR code',
    qr: 'QR code for the authenticator app',
    secret: 'Or enter this key in it:',
    enrollCode: 'Code from the app (6 digits)',
    saved: 'Saved.',
    unpaid: 'No subscription',
    requests: 'Asking for an address',
    subTitle: 'Subscription',
    subLead: 'Access for people with a paid subscription on Naffy. The sync script (scripts/naffy-sync) sends the list once a day.',
    syncOk: (d: string, n: number) => `Sync is working: last full run ${d}, subscriptions in the database: ${n}.`,
    syncDead: (d: string | null) =>
      d
        ? `Sync with Naffy isn’t working — last successful full run ${d}. Nobody who was paying then loses access, but new payments don’t arrive. Renew the Naffy cookie (scripts/naffy-sync/README.md).`
        : 'Sync with Naffy hasn’t run yet. Run scripts/naffy-sync (README) before turning subscription mode on.',
    syncError: (e: string) => `Last error: ${e}`,
    products: 'Naffy products that grant access',
    productCount: (n: number) => `${n} subs.`,
    noProducts: 'No products — they appear after the first sync.',
    grace: 'Days of grace after the paid period ends',
    renewUrl: '“Renew the subscription” link (product page on Naffy)',
    saveSettings: 'Save settings',
    modeOn: 'Subscription mode: on — the app is for paying users, gifted users and admins only.',
    modeOff: 'Subscription mode: off — access as before.',
    turnOn: 'Turn subscription mode on',
    turnOff: 'Turn subscription mode off',
    impact: (n: number) => (n === 0 ? 'Nobody loses access. Turn it on?' : `${n} ${n === 1 ? 'person loses' : 'people lose'} access (no subscription, no gift). Turn it on?`),
    confirmOn: 'Yes, turn it on',
    noProductsErr: 'First tick a product that grants access.',
    noSyncErr: 'A successful sync (last 7 days) has to run first.',
    badUrl: 'The link has to be secure (https).',
    transition: 'Transition: grant access until this date to everyone who has access today and isn’t paying',
    transitionGo: 'Grant',
    transitionDone: (n: number) => `Access granted: ${n}.`,
    transitionNote: 'transition period',
    paying: 'paying',
    paidUntil: (d: string) => `paid until ${d}`,
    ending: 'won’t renew',
    stale: 'sync not working',
    giftUntil: (d: string) => `gift until ${d}`,
    payEmail: (e: string) => `pays from ${e}`,
    asks: (e: string) => `Asks for a payment address: ${e}`,
    taken: 'Another account already has this address (as its login or payment address). One subscription, one account.',
    approveEmail: 'Approve address',
    rejectEmail: 'Reject',
    gift: 'Grant access',
    giftEnd: 'Remove gift',
    giftUntilLabel: 'Until',
    giftNote: 'Note (e.g. tester, supporter)',
    giftSave: 'Grant',
  },
});

const PAGE = 50;
const FILTERS: readonly (UsersFilter | null)[] = [null, 'allowed', 'unpaid', 'blocked', 'pending', 'requests'];
const inDays = (n: number) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
/** Data z pola `date` jako koniec tego dnia w strefie urządzenia. */
const endOfDay = (d: string) => new Date(`${d}T23:59:59`).toISOString();
const day = (iso: string | null): string =>
  iso ? new Date(iso).toLocaleDateString(LOCALE, { day: 'numeric', month: 'short', year: 'numeric' }) : '';

type Load = { kind: 'loading' } | { kind: 'ready'; data: UsersOverview } | { kind: 'error'; code: string };

/**
 * Logowanie dwuetapowe w samym panelu: funkcje administratora wymagają sesji aal2.
 * `enroll` — konto nie ma jeszcze aplikacji uwierzytelniającej: najpierw kod QR i klucz, potem
 * pierwszy kod (on też podnosi sesję do aal2). Zakładanie zaczyna się od przycisku, nie samo.
 */
function MfaStep({ enroll, onDone }: { enroll: boolean; onDone: () => void }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [setup, setSetup] = useState<{ factorId: string; qr: string; secret: string } | null>(null);

  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      const a = await auth();
      // Porzucone wcześniejsze próby (niepotwierdzone) zajmują nazwę — sprzątamy je przed nową.
      const listed = await a.mfa.listFactors();
      for (const f of listed.data?.all ?? []) if (f.status === 'unverified') await a.mfa.unenroll({ factorId: f.id });
      const { data, error: e } = await a.mfa.enroll({ factorType: 'totp', friendlyName: 'GYM TRACKER' });
      if (e || !data || data.type !== 'totp') setError(e && authFail(e) === 'offline' ? T.offline : T.failed);
      else setSetup({ factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
    } catch {
      setError(T.offline);
    } finally {
      setBusy(false);
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const digits = code.replace(/\D/g, '');
    if (digits.length !== 6) {
      setError(AT.codeFormat);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const a = await auth();
      const factorId = setup?.factorId ?? (await a.mfa.listFactors()).data?.totp[0]?.id;
      if (!factorId) {
        setError(T.failed);
        return;
      }
      const r = await a.mfa.challengeAndVerify({ factorId, code: digits });
      if (!r.error) onDone();
      else setError(authFail(r.error) === 'offline' ? T.offline : T.mfaBad);
    } catch {
      setError(T.offline);
    } finally {
      setBusy(false);
    }
  };

  const asking = !enroll || setup !== null;
  return (
    <form className="grp ac-form" onSubmit={(e) => void submit(e)} noValidate>
      <h2>{enroll ? T.enrollTitle : T.mfaTitle}</h2>
      <p className="tight">{enroll ? T.enrollLead : T.mfaLead}</p>
      {setup && (
        <div className="ac-mfa-setup">
          <img className="ac-qr" src={setup.qr} alt={T.qr} width={176} height={176} />
          <p className="hint">{T.secret}</p>
          <code className="ac-secret">{setup.secret}</code>
        </div>
      )}
      {asking && (
        <label className="fld ac-field">
          <span>{enroll ? T.enrollCode : T.mfaCode}</span>
          <input type="text" className="ac-code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} value={code} onChange={(e) => setCode(e.target.value)} />
        </label>
      )}
      <p className="ac-error" role="alert">
        {error ?? ''}
      </p>
      <div className="btnrow">
        {asking ? (
          <button type="submit" className="btn" disabled={busy}>
            {busy ? AT.busy : T.mfaGo}
          </button>
        ) : (
          <button type="button" className="btn" disabled={busy} onClick={() => void start()}>
            {busy ? AT.busy : T.enrollStart}
          </button>
        )}
        <a className="btn ghost sm" href={SETTINGS_PATH}>
          {T.back}
        </a>
      </div>
    </form>
  );
}

function UserRow({
  user,
  self,
  onChange,
  onGift,
  onPaymentEmail,
}: {
  user: ListedUser;
  self: boolean;
  onChange: (to: Access, note?: string) => Promise<boolean>;
  onGift: (until: string | null, note?: string) => Promise<boolean>;
  onPaymentEmail: (email: string | null) => Promise<boolean>;
}) {
  const [blocking, setBlocking] = useState(false);
  const [gifting, setGifting] = useState(false);
  const [giftDate, setGiftDate] = useState(inDays(30));
  const [giftNote, setGiftNote] = useState(user.giftNote ?? '');
  const [note, setNote] = useState(user.note ?? '');
  const [busy, setBusy] = useState(false);
  const act = async (to: Access, withNote?: string) => {
    setBusy(true);
    const ok = await onChange(to, withNote);
    setBusy(false);
    if (ok) setBlocking(false);
  };
  const run = async (job: () => Promise<boolean>) => {
    setBusy(true);
    const ok = await job();
    setBusy(false);
    if (ok) setGifting(false);
  };
  const meta = [T.since(day(user.createdAt)), user.lastSignInAt ? T.last(day(user.lastSignInAt)) : T.never].join(' · ');
  return (
    <li className="ac-user" data-access={user.access}>
      <p className="ac-user-email">{user.email}</p>
      <p className="ac-user-meta">{meta}</p>
      <p className="ac-user-tags">
        <span className={`ac-tag ac-tag-${user.access}`}>{T.tag[user.access]}</span>
        {user.admin && <span className="ac-tag">{T.admin}</span>}
        {user.coach && <span className="ac-tag">{T.coach}</span>}
        {!user.confirmed && <span className="ac-tag">{T.unconfirmed}</span>}
        {!user.seen && <span className="ac-tag">{T.notSeen}</span>}
        {self && <span className="ac-tag">{T.you}</span>}
        {user.paidUntil && (
          <span className="ac-tag ac-tag-allowed">
            {T.paidUntil(day(user.paidUntil))}
            {user.cancelAtPeriodEnd ? ` · ${T.ending}` : ''}
          </span>
        )}
        {user.source === 'naffy_stale' && <span className="ac-tag">{T.stale}</span>}
        {user.giftUntil && <span className="ac-tag">{T.giftUntil(day(user.giftUntil))}</span>}
        {user.paymentEmail && <span className="ac-tag">{T.payEmail(user.paymentEmail)}</span>}
      </p>
      {user.note && <p className="ac-user-note">„{user.note}”</p>}
      {user.giftNote && user.giftUntil && <p className="ac-user-note">„{user.giftNote}”</p>}
      {user.paymentEmailRequested && (
        <div className="ac-user-edit">
          <p className="tight">{T.asks(user.paymentEmailRequested)}</p>
          <div className="btnrow">
            <button type="button" className="btn sm" disabled={busy} onClick={() => void run(() => onPaymentEmail(user.paymentEmailRequested))}>
              {T.approveEmail}
            </button>
            <button type="button" className="btn ghost sm" disabled={busy} onClick={() => void run(() => onPaymentEmail(user.paymentEmail))}>
              {T.rejectEmail}
            </button>
          </div>
        </div>
      )}
      {!self && !blocking && !gifting && (
        <div className="btnrow">
          {user.access === 'blocked' && (
            <button type="button" className="btn sm" disabled={busy} onClick={() => void act('allowed')}>
              {T.restore}
            </button>
          )}
          {user.access === 'pending' && (
            <button type="button" className="btn sm" disabled={busy} onClick={() => void act('allowed')}>
              {T.approve}
            </button>
          )}
          {user.access !== 'blocked' && !user.admin && (
            <button type="button" className="btn ghost sm" disabled={busy} onClick={() => setGifting(true)}>
              {T.gift}
            </button>
          )}
          {user.giftUntil && (
            <button type="button" className="btn ghost sm" disabled={busy} onClick={() => void run(() => onGift(null))}>
              {T.giftEnd}
            </button>
          )}
          {user.access !== 'blocked' && (
            <button type="button" className="btn ghost sm ac-danger" disabled={busy} onClick={() => setBlocking(true)}>
              {T.block}
            </button>
          )}
        </div>
      )}
      {gifting && (
        <form
          className="ac-user-edit"
          onSubmit={(e) => {
            e.preventDefault();
            if (giftDate) void run(() => onGift(endOfDay(giftDate), giftNote));
          }}
        >
          <label className="fld">
            <span>{T.giftUntilLabel}</span>
            <input type="date" min={inDays(1)} value={giftDate} onChange={(e) => setGiftDate(e.target.value)} />
          </label>
          <label className="fld">
            <span>{T.giftNote}</span>
            <input type="text" maxLength={200} value={giftNote} onChange={(e) => setGiftNote(e.target.value)} />
          </label>
          <div className="btnrow">
            <button type="submit" className="btn sm" disabled={busy || !giftDate}>
              {busy ? AT.busy : T.giftSave}
            </button>
            <button type="button" className="btn ghost sm" onClick={() => setGifting(false)}>
              {T.cancel}
            </button>
          </div>
        </form>
      )}
      {blocking && (
        <form
          className="ac-user-edit"
          onSubmit={(e) => {
            e.preventDefault();
            void act('blocked', note);
          }}
        >
          <label className="fld">
            <span>{T.note}</span>
            <input type="text" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          <div className="btnrow">
            <button type="submit" className="btn sm ac-danger-fill" disabled={busy}>
              {busy ? AT.busy : T.confirmBlock}
            </button>
            <button type="button" className="btn ghost sm" onClick={() => setBlocking(false)}>
              {T.cancel}
            </button>
          </div>
        </form>
      )}
    </li>
  );
}

/**
 * Ustawienia subskrypcji: stan synchronizacji (czerwony, gdy nie działa), produkty, zapas dni,
 * link do odnowienia, okres przejściowy i tryb — włączany dopiero po pokazaniu, ilu osobom
 * zabierze dostęp.
 */
function SubscriptionPanel({
  settings,
  sync,
  write,
  onMessage,
}: {
  settings: SubscriptionSettings;
  sync: SyncState;
  write: (job: (token: string) => Promise<unknown>) => Promise<boolean>;
  onMessage: (m: string) => void;
}) {
  const [products, setProducts] = useState<string[]>(settings.products);
  const [grace, setGrace] = useState(String(settings.graceDays));
  const [url, setUrl] = useState(settings.renewUrl ?? '');
  const [until, setUntil] = useState(inDays(14));
  const [impact, setImpact] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const known = [
    ...sync.products,
    ...settings.products.filter((id) => !sync.products.some((p) => p.id === id)).map((id) => ({ id, name: null, count: 0 })),
  ];
  const refusal = (e: unknown): string | null => {
    if (isRpcError(e, 'no_products')) return T.noProductsErr;
    if (isRpcError(e, 'no_sync')) return T.noSyncErr;
    if (isRpcError(e, 'bad_url')) return T.badUrl;
    return null;
  };
  /** Zapis z tłumaczeniem odmów bazy na zdania (reszta — ogólny komunikat strony). */
  const save = async (job: (token: string) => Promise<unknown>) => {
    setBusy(true);
    try {
      return await write(async (token) => {
        try {
          return await job(token);
        } catch (e) {
          const why = refusal(e);
          if (why) {
            onMessage(why);
            throw Object.assign(new Error(why), { handled: true });
          }
          throw e;
        }
      });
    } finally {
      setBusy(false);
    }
  };

  const lastFull = sync.lastCompleteAt ? day(sync.lastCompleteAt) : null;
  return (
    <div className="grp ac-sub">
      <h3>{T.subTitle}</h3>
      <p className="tight">{T.subLead}</p>
      {sync.alive && lastFull ? (
        <p className="tight">{T.syncOk(lastFull, sync.subscriptions)}</p>
      ) : (
        <p className="ac-error" role="alert">
          {T.syncDead(lastFull)}
        </p>
      )}
      {sync.lastOk === false && sync.lastError && <p className="hint">{T.syncError(sync.lastError)}</p>}

      <p className="tight">
        <strong>{settings.required ? T.modeOn : T.modeOff}</strong>
      </p>

      <fieldset className="ac-products">
        <legend>{T.products}</legend>
        {known.length === 0 && <p className="hint">{T.noProducts}</p>}
        {known.map((p) => (
          <label key={p.id} className="ac-toggle">
            <input
              type="checkbox"
              checked={products.includes(p.id)}
              onChange={(e) => setProducts((cur) => (e.target.checked ? [...cur, p.id] : cur.filter((x) => x !== p.id)))}
            />
            <span>
              {p.name ?? p.id} <span className="hint">({T.productCount(p.count)})</span>
            </span>
          </label>
        ))}
      </fieldset>
      <label className="fld ac-field">
        <span>{T.grace}</span>
        <input type="number" min={0} max={30} inputMode="numeric" value={grace} onChange={(e) => setGrace(e.target.value)} />
      </label>
      <label className="fld ac-field">
        <span>{T.renewUrl}</span>
        <input type="url" placeholder="naffy.io/…" value={url} onChange={(e) => setUrl(e.target.value)} />
      </label>
      <div className="btnrow">
        <button
          type="button"
          className="btn sm"
          disabled={busy}
          onClick={() => {
            const g = Math.min(30, Math.max(0, Math.round(Number(grace) || 0)));
            void save((token) => setSubscription(token, { products, graceDays: g, renewUrl: url.trim() }));
          }}
        >
          {busy ? AT.busy : T.saveSettings}
        </button>
        {settings.required ? (
          <button type="button" className="btn ghost sm" disabled={busy} onClick={() => void save((token) => setSubscription(token, { required: false }))}>
            {T.turnOff}
          </button>
        ) : impact === null ? (
          <button
            type="button"
            className="btn ghost sm"
            disabled={busy}
            onClick={() =>
              void save(async (token) => {
                setImpact(await subscriptionImpact(token, products));
              })
            }
          >
            {T.turnOn}
          </button>
        ) : null}
      </div>
      {impact !== null && !settings.required && (
        <div role="group" aria-label={T.turnOn}>
          <p className="tight">{T.impact(impact)}</p>
          <div className="btnrow">
            <button
              type="button"
              className="btn sm ac-danger-fill"
              disabled={busy}
              onClick={() =>
                void save((token) => setSubscription(token, { required: true, products })).then(() => setImpact(null))
              }
            >
              {busy ? AT.busy : T.confirmOn}
            </button>
            <button type="button" className="btn ghost sm" onClick={() => setImpact(null)}>
              {T.cancel}
            </button>
          </div>
        </div>
      )}

      <form
        className="ac-user-edit"
        onSubmit={(e) => {
          e.preventDefault();
          if (!until) return;
          void (async () => {
            let n = 0;
            const ok = await save(async (token) => {
              n = await giftCurrent(token, endOfDay(until), T.transitionNote);
            });
            if (ok) onMessage(T.transitionDone(n));
          })();
        }}
      >
        <label className="fld">
          <span>{T.transition}</span>
          <input type="date" min={inDays(1)} value={until} onChange={(e) => setUntil(e.target.value)} />
        </label>
        <div className="btnrow">
          <button type="submit" className="btn ghost sm" disabled={busy || !until}>
            {T.transitionGo}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function UsersPage() {
  const memo = useAccount();
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<UsersFilter | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const [reload, setReload] = useState(0);
  const [load, setLoad] = useState<Load>({ kind: 'loading' });
  const [msg, setMsg] = useState<string | null>(null);

  // Wpisywanie nie pyta serwera przy każdej literze.
  useEffect(() => {
    const t = window.setTimeout(() => {
      setQuery(draft.trim());
      setLimit(PAGE);
    }, 300);
    return () => window.clearTimeout(t);
  }, [draft]);

  const signedIn = memo !== null;
  useEffect(() => {
    if (!accountsOn() || !signedIn) return;
    let live = true;
    // Gotowa lista zostaje na ekranie, póki nie przyjdzie nowa — bez mrugania przy każdej literze.
    void (async () => {
      const token = await accessToken();
      if (!token) {
        if (live) setLoad({ kind: 'error', code: 'unauthorized' });
        return;
      }
      try {
        const data = await fetchUsers(token, { query, access: filter, limit });
        if (live) setLoad({ kind: 'ready', data });
      } catch (e) {
        if (live) setLoad({ kind: 'error', code: isRpcError(e) ? e.code : 'other' });
      }
    })();
    return () => {
      live = false;
    };
  }, [signedIn, query, filter, limit, reload]);

  const write = useCallback(async (job: (token: string) => Promise<unknown>): Promise<boolean> => {
    const token = await accessToken();
    if (!token) {
      setMsg(T.signIn);
      return false;
    }
    try {
      await job(token);
      setMsg(T.saved);
      setReload((n) => n + 1);
      return true;
    } catch (e) {
      // Odmowę z własnym zdaniem pokazał już ten, kto ją dostał (panel subskrypcji).
      if (!(e instanceof Error && 'handled' in e)) setMsg(isRpcError(e, 'offline') ? T.offline : isRpcError(e, 'taken') ? T.taken : T.failed);
      return false;
    }
  }, []);

  if (!accountsOn()) return <p className="wrap empty">{T.off}</p>;
  if (!memo) return <p className="wrap empty">{T.signIn}</p>;

  const counts = load.kind === 'ready' ? load.data.counts : null;
  const label = (f: UsersFilter | null) => {
    const name = f === null ? T.all : T[f];
    return counts ? `${name} (${counts[f ?? 'all']})` : name;
  };

  return (
    <section className="wrap ac-users" aria-labelledby="ac-users-h">
      <div className="grp">
        <h2 id="ac-users-h">{T.title}</h2>
        <p className="tight">{T.lead}</p>
      </div>

      {load.kind === 'error' && (load.code === 'mfa_required' || load.code === 'mfa_enroll') ? (
        <MfaStep key={load.code} enroll={load.code === 'mfa_enroll'} onDone={() => setReload((n) => n + 1)} />
      ) : load.kind === 'error' ? (
        <div className="grp">
          <p className="tight" role="alert">
            {load.code === 'forbidden' ? T.forbidden : load.code === 'offline' ? T.offline : T.failed}
          </p>
          <div className="btnrow">
            {load.code !== 'forbidden' && (
              <button
                type="button"
                className="btn sm"
                onClick={() => {
                  setLoad({ kind: 'loading' });
                  setReload((n) => n + 1);
                }}
              >
                {T.retry}
              </button>
            )}
            <a className="btn ghost sm" href={SETTINGS_PATH}>
              {T.back}
            </a>
          </div>
        </div>
      ) : (
        <>
          {load.kind === 'ready' && (
            <SubscriptionPanel
              key={JSON.stringify(load.data.subscription)}
              settings={load.data.subscription}
              sync={load.data.sync}
              write={write}
              onMessage={setMsg}
            />
          )}
          <div className="grp">
            {load.kind === 'ready' && (
              <>
                <label className="ac-toggle">
                  <input
                    type="checkbox"
                    checked={load.data.autoApprove}
                    onChange={(e) => {
                      const on = e.target.checked;
                      void write((token) => setAutoApprove(token, on));
                    }}
                  />
                  <span>{T.auto}</span>
                </label>
                {!load.data.autoApprove && <p className="hint">{T.autoOff}</p>}
              </>
            )}
            <div className="seg ac-filter" role="group" aria-label={T.filter}>
              {FILTERS.map((f) => (
                <button
                  key={f ?? 'all'}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => {
                    setFilter(f);
                    setLimit(PAGE);
                  }}
                >
                  {label(f)}
                </button>
              ))}
            </div>
            <label className="ac-users-search">
              <input type="search" aria-label={T.search} placeholder={T.search} value={draft} onChange={(e) => setDraft(e.target.value)} />
            </label>
            <p className="ac-info" role="status">
              {msg ?? ''}
            </p>
          </div>

          {load.kind === 'loading' ? (
            <p className="wrap empty">{T.loading}</p>
          ) : load.data.users.length === 0 ? (
            <p className="empty">{T.none}</p>
          ) : (
            <ul className="ac-users-list">
              {load.data.users.map((u) => (
                <UserRow
                  key={u.id}
                  user={u}
                  self={u.id === memo.userId}
                  onChange={(to, note) => write((token) => setUserAccess(token, u.id, to, note))}
                  onGift={(until, note) => write((token) => setGift(token, u.id, until, note))}
                  onPaymentEmail={(email) => write((token) => setPaymentEmail(token, u.id, email))}
                />
              ))}
            </ul>
          )}
          {load.kind === 'ready' && load.data.users.length < load.data.total && (
            <button type="button" className="btn ghost wide" onClick={() => setLimit((n) => n + PAGE)}>
              {T.more(load.data.total - load.data.users.length)}
            </button>
          )}
        </>
      )}
    </section>
  );
}
