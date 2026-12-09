import { isRpcError, rpc, RpcError } from '../link/rpc';
import { cleanSub } from './store';
import type { Access, SubscriptionInfo } from './store';

/**
 * Funkcje kont w bazie (migracja `konta_aplikacji`) — wywoływane z tokenem zalogowanego użytkownika.
 * Odpowiedzi sprawdzane pole po polu: z sieci może przyjść cokolwiek.
 *
 * Błędy: `RpcError.code` to kod funkcji (`forbidden`, `mfa_required`, `self`, `coach_account`…),
 * `offline` — brak sieci, `unauthorized` — token nieważny albo konta już nie ma (HTTP 401).
 */

const ACCESS: readonly Access[] = ['allowed', 'blocked', 'pending', 'unpaid'];
const access = (v: unknown): Access | null => ACCESS.find((a) => a === v) ?? null;
const time = (v: unknown): string | null => (typeof v === 'string' && Number.isFinite(Date.parse(v)) ? v : null);

async function call(name: string, args: Record<string, unknown>, token: string): Promise<unknown> {
  try {
    return await rpc(name, args, token);
  } catch (e) {
    if (isRpcError(e) && e.status === 401) throw new RpcError('unauthorized', 401);
    throw e;
  }
}

export interface AccountState {
  access: Access;
  admin: boolean;
  since: string | null;
  /** `null` — baza sprzed subskrypcji (bez `source` w odpowiedzi). */
  sub: SubscriptionInfo | null;
}

export async function fetchAccount(token: string): Promise<AccountState> {
  const v = (await call('app_account', {}, token)) as Record<string, unknown> | null;
  const a = access(v?.access);
  if (!v || !a) throw new RpcError('bad_reply', 200);
  return { access: a, admin: v.admin === true, since: time(v.since), sub: cleanSub(v) };
}

/** „Właśnie zapłaciłem”: kolejka sprawdzenia w Naffy. `too_soon` — najwyżej raz na 2 minuty. */
export async function requestSync(token: string): Promise<{ syncAlive: boolean }> {
  const v = (await call('app_request_sync', {}, token)) as Record<string, unknown> | null;
  return { syncAlive: v?.syncAlive !== false };
}

/** „Płaciłem z innego adresu”: prośba do administratora; pusty tekst ją wycofuje. Błędy: `bad_email`, `same_email`. */
export async function requestPaymentEmail(token: string, email: string): Promise<string | null> {
  const v = (await call('app_request_payment_email', { p_email: email }, token)) as Record<string, unknown> | null;
  return typeof v?.requested === 'string' ? v.requested : null;
}

export async function deleteOwnAccount(token: string): Promise<void> {
  await call('app_delete_account', {}, token);
}

export interface ListedUser {
  id: string;
  email: string;
  createdAt: string | null;
  lastSignInAt: string | null;
  confirmed: boolean;
  access: Access;
  /** Czy otworzył już aplikację (ma wiersz dostępu); jeśli nie — `access` to stan, który dostanie. */
  seen: boolean;
  note: string | null;
  changedAt: string | null;
  coach: boolean;
  admin: boolean;
  /** Subskrypcja i dar (z `private.app_access_of`). */
  source: string | null;
  paidUntil: string | null;
  plan: string | null;
  productName: string | null;
  cancelAtPeriodEnd: boolean;
  giftUntil: string | null;
  giftNote: string | null;
  paymentEmail: string | null;
  paymentEmailRequested: string | null;
}

export interface SubscriptionSettings {
  required: boolean;
  graceDays: number;
  renewUrl: string | null;
  products: string[];
}

export interface SyncState {
  alive: boolean;
  lastAt: string | null;
  lastOk: boolean | null;
  lastError: string | null;
  lastCompleteAt: string | null;
  subscriptions: number;
  /** Produkty Naffy widziane w synchronizacji, z liczbą subskrypcji. */
  products: { id: string; name: string | null; count: number }[];
}

export type UsersFilter = Access | 'requests';

export interface UsersOverview {
  users: ListedUser[];
  total: number;
  counts: Record<'all' | Access | 'requests' | 'paying', number>;
  autoApprove: boolean;
  subscription: SubscriptionSettings;
  sync: SyncState;
}

const count = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);

function cleanUser(v: unknown): ListedUser | null {
  if (!v || typeof v !== 'object') return null;
  const u = v as Record<string, unknown>;
  const a = access(u.access);
  if (typeof u.id !== 'string' || !a) return null;
  return {
    id: u.id,
    email: typeof u.email === 'string' ? u.email : '',
    createdAt: time(u.createdAt),
    lastSignInAt: time(u.lastSignInAt),
    confirmed: u.confirmed === true,
    access: a,
    seen: u.seen === true,
    note: typeof u.note === 'string' && u.note ? u.note : null,
    changedAt: time(u.changedAt),
    coach: u.coach === true,
    admin: u.admin === true,
    source: typeof u.source === 'string' ? u.source : null,
    paidUntil: time(u.paidUntil),
    plan: typeof u.plan === 'string' ? u.plan : null,
    productName: typeof u.productName === 'string' ? u.productName : null,
    cancelAtPeriodEnd: u.cancelAtPeriodEnd === true,
    giftUntil: time(u.giftUntil),
    giftNote: typeof u.giftNote === 'string' && u.giftNote ? u.giftNote : null,
    paymentEmail: typeof u.paymentEmail === 'string' && u.paymentEmail ? u.paymentEmail : null,
    paymentEmailRequested: typeof u.paymentEmailRequested === 'string' && u.paymentEmailRequested ? u.paymentEmailRequested : null,
  };
}

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

function cleanSettings(v: unknown): SubscriptionSettings {
  const s = (v ?? {}) as Record<string, unknown>;
  return {
    required: s.required === true,
    graceDays: count(s.graceDays),
    renewUrl: typeof s.renewUrl === 'string' && s.renewUrl ? s.renewUrl : null,
    products: strings(s.products),
  };
}

function cleanSync(v: unknown): SyncState {
  const s = (v ?? {}) as Record<string, unknown>;
  const products = Array.isArray(s.products) ? s.products : [];
  return {
    alive: s.alive === true,
    lastAt: time(s.lastAt),
    lastOk: typeof s.lastOk === 'boolean' ? s.lastOk : null,
    lastError: typeof s.lastError === 'string' && s.lastError ? s.lastError : null,
    lastCompleteAt: time(s.lastCompleteAt),
    subscriptions: count(s.subscriptions),
    products: products
      .map((p) => p as Record<string, unknown>)
      .filter((p) => typeof p.id === 'string')
      .map((p) => ({ id: p.id as string, name: typeof p.name === 'string' ? p.name : null, count: count(p.count) })),
  };
}

export interface UsersQuery {
  query?: string;
  access?: UsersFilter | null;
  limit?: number;
  offset?: number;
}

export async function fetchUsers(token: string, q: UsersQuery = {}): Promise<UsersOverview> {
  const v = (await call(
    'admin_users',
    { p_query: q.query?.trim() || null, p_access: q.access ?? null, p_limit: q.limit ?? 50, p_offset: q.offset ?? 0 },
    token,
  )) as Record<string, unknown> | null;
  if (!v || !Array.isArray(v.users)) throw new RpcError('bad_reply', 200);
  const c = (v.counts ?? {}) as Record<string, unknown>;
  return {
    users: v.users.map(cleanUser).filter((u): u is ListedUser => u !== null),
    total: count(v.total),
    counts: {
      all: count(c.all),
      allowed: count(c.allowed),
      blocked: count(c.blocked),
      pending: count(c.pending),
      unpaid: count(c.unpaid),
      requests: count(c.requests),
      paying: count(c.paying),
    },
    autoApprove: v.autoApprove !== false,
    subscription: cleanSettings(v.subscription),
    sync: cleanSync(v.sync),
  };
}

export async function setUserAccess(
  token: string,
  user: string,
  to: Access,
  note?: string | null,
): Promise<{ access: Access; note: string | null; changedAt: string | null }> {
  const v = (await call('admin_set_access', { p_user: user, p_access: to, p_note: note ?? null }, token)) as Record<
    string,
    unknown
  > | null;
  const a = access(v?.access);
  if (!v || !a) throw new RpcError('bad_reply', 200);
  return { access: a, note: typeof v.note === 'string' && v.note ? v.note : null, changedAt: time(v.changedAt) };
}

export async function setAutoApprove(token: string, on: boolean): Promise<boolean> {
  return (await call('admin_set_auto_approve', { p_on: on }, token)) === true;
}

/** Dar dostępu do `until` (null — odbiera). */
export async function setGift(token: string, user: string, until: string | null, note?: string | null): Promise<void> {
  await call('admin_set_gift', { p_user: user, p_until: until, p_note: note ?? null }, token);
}

/** Okres przejściowy: dar do `until` dla każdego z dostępem, kto nie płaci. Zwraca liczbę osób. */
export async function giftCurrent(token: string, until: string, note?: string | null): Promise<number> {
  return count(await call('admin_gift_current', { p_until: until, p_note: note ?? null }, token));
}

/** Adres płatności użytkownika (zatwierdzenie prośby; null usuwa). Zawsze zamyka prośbę. */
export async function setPaymentEmail(token: string, user: string, email: string | null): Promise<void> {
  await call('admin_set_payment_email', { p_user: user, p_email: email }, token);
}

/** Ustawienia subskrypcji; pominięte pola bez zmian. Błędy: `no_products`, `no_sync`, `bad_url`, `bad_value`. */
export async function setSubscription(
  token: string,
  change: { required?: boolean; graceDays?: number; renewUrl?: string; products?: string[] },
): Promise<SubscriptionSettings> {
  const v = await call(
    'admin_set_subscription',
    {
      p_required: change.required ?? null,
      p_grace_days: change.graceDays ?? null,
      p_renew_url: change.renewUrl ?? null,
      p_products: change.products ?? null,
    },
    token,
  );
  return cleanSettings(v);
}

/** Ilu użytkowników straciłoby dostęp po włączeniu trybu z tymi produktami. */
export async function subscriptionImpact(token: string, products?: string[]): Promise<number> {
  const v = (await call('admin_subscription_impact', { p_products: products ?? null }, token)) as Record<string, unknown> | null;
  return count(v?.wouldLose);
}
