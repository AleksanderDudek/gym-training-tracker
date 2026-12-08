import { isRpcError, rpc, RpcError } from '../link/rpc';
import type { Access } from './store';

/**
 * Funkcje kont w bazie (migracja `konta_aplikacji`) — wywoływane z tokenem zalogowanego użytkownika.
 * Odpowiedzi sprawdzane pole po polu: z sieci może przyjść cokolwiek.
 *
 * Błędy: `RpcError.code` to kod funkcji (`forbidden`, `mfa_required`, `self`, `coach_account`…),
 * `offline` — brak sieci, `unauthorized` — token nieważny albo konta już nie ma (HTTP 401).
 */

const ACCESS: readonly Access[] = ['allowed', 'blocked', 'pending'];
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
}

export async function fetchAccount(token: string): Promise<AccountState> {
  const v = (await call('app_account', {}, token)) as Record<string, unknown> | null;
  const a = access(v?.access);
  if (!v || !a) throw new RpcError('bad_reply', 200);
  return { access: a, admin: v.admin === true, since: time(v.since) };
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
}

export interface UsersOverview {
  users: ListedUser[];
  total: number;
  counts: Record<'all' | Access, number>;
  autoApprove: boolean;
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
  };
}

export interface UsersQuery {
  query?: string;
  access?: Access | null;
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
    counts: { all: count(c.all), allowed: count(c.allowed), blocked: count(c.blocked), pending: count(c.pending) },
    autoApprove: v.autoApprove !== false,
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
