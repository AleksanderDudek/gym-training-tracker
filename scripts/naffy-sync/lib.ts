/**
 * Synchronizacja subskrypcji Naffy z bazą kont aplikacji (spec:
 * docs/superpowers/specs/2026-12-09-subskrypcja-naffy-design.md).
 *
 * Naffy nie ma webhooków ani klucza API sprzedawcy: GraphQL dashboardu wpuszcza tylko sesję
 * (ciasteczko httpOnly). Dlatego skrypt biegnie na Macu właściciela z ciasteczkiem w `~/.env`,
 * a gdy sesja wygaśnie — niczego nie wysyła poza wpisem „nie udało się” i powiadomieniem.
 *
 * Tu tylko logika bez wejścia/wyjścia (testowana w lib.test.ts); `sync.ts` ją uruchamia.
 */

export const NAFFY_API = 'https://api.eu.naffy.io/graphql';
export const PAGE = 100;
/** Bezpiecznik: sklep ze 100 stronami subskrypcji to raczej zapętlona odpowiedź niż prawda. */
export const MAX_PAGES = 100;

// `productBundle { name }` zwraca w Naffy INTERNAL_SERVER_ERROR (sprawdzone 2026-12-09) — nie pytamy.
export const SUBSCRIPTIONS_QUERY = `query Subs($paginate: PaginateInput, $filter: SubscriptionsFilterInput) {
  findSubscriptions(paginate: $paginate, filter: $filter) {
    pagination { total }
    subscriptions {
      id status interval intervalCount cancelAtPeriodEnd cancelledAt createdAt
      period { start end }
      product { id name }
      customer { email }
    }
  }
}`;

/** Wiersz dla `naffy_sync_apply` (nazwy pól jak w migracji). */
export interface SyncRow {
  naffyId: string;
  email: string;
  productId: string | null;
  productName: string | null;
  status: string | null;
  plan: string | null;
  periodEnd: string | null;
  cancelAtPeriodEnd: boolean | null;
  cancelledAt: string | null;
  startedAt: string | null;
}

/** Sesja Naffy wygasła albo ciasteczko jest złe — trzeba je odnowić ręcznie. */
export class NaffyAuthError extends Error {
  constructor() {
    super('naffy_unauthenticated');
  }
}

export const normEmail = (v: unknown): string | null => {
  if (typeof v !== 'string') return null;
  const e = v.trim().toLowerCase();
  return e ? e : null;
};

const text = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);
const when = (v: unknown): string | null => (typeof v === 'string' && Number.isFinite(Date.parse(v)) ? new Date(v).toISOString() : null);

/** Rekord `CustomerSubscription` z Naffy → wiersz bazy. Bez id albo e-maila — pomijany (`null`). */
export function toRow(v: unknown): SyncRow | null {
  if (!v || typeof v !== 'object') return null;
  const s = v as Record<string, unknown>;
  const customer = (s.customer ?? {}) as Record<string, unknown>;
  const product = (s.product ?? {}) as Record<string, unknown>;
  const period = (s.period ?? {}) as Record<string, unknown>;
  const id = text(s.id);
  const email = normEmail(customer.email);
  if (!id || !email) return null;
  return {
    naffyId: id,
    email,
    productId: text(product.id),
    productName: text(product.name),
    status: text(s.status),
    plan: text(s.interval),
    periodEnd: when(period.end),
    cancelAtPeriodEnd: typeof s.cancelAtPeriodEnd === 'boolean' ? s.cancelAtPeriodEnd : null,
    cancelledAt: when(s.cancelledAt),
    startedAt: when(s.createdAt),
  };
}

export interface Page {
  /** `null` — Naffy nie podał liczby wszystkich (wtedy kończy dopiero pusta strona). */
  total: number | null;
  rows: unknown[];
}

interface GqlReply {
  data?: { findSubscriptions?: { pagination?: { total?: unknown }; subscriptions?: unknown } };
  errors?: { message?: string; extensions?: { code?: string } }[];
}

/**
 * Odpowiedź HTTP z GraphQL Naffy → strona. Bez sesji Naffy odpowiada samym tekstem
 * „Unauthenticated” (nie JSON) albo błędem z takim kodem — to `NaffyAuthError`.
 */
export function readPage(status: number, body: string): Page {
  if (status === 401 || status === 403 || /^\s*unauthenticated/i.test(body)) throw new NaffyAuthError();
  let json: GqlReply;
  try {
    json = JSON.parse(body) as GqlReply;
  } catch {
    throw new Error(`naffy_bad_reply: HTTP ${status}`);
  }
  if (json.errors?.length) {
    if (json.errors.some((e) => /unauthenticated|unauthorized/i.test(`${e.message ?? ''} ${e.extensions?.code ?? ''}`))) throw new NaffyAuthError();
    throw new Error(`naffy_error: ${json.errors.map((e) => e.message).join('; ').slice(0, 300)}`);
  }
  const f = json.data?.findSubscriptions;
  if (!f || !Array.isArray(f.subscriptions)) throw new Error('naffy_bad_reply: no findSubscriptions');
  const total = typeof f.pagination?.total === 'number' ? f.pagination.total : null;
  return { total, rows: f.subscriptions };
}

export type Fetcher = (variables: Record<string, unknown>) => Promise<Page>;

/**
 * Wszystkie strony subskrypcji sklepu (albo jednego wyszukiwania). Błąd strony — błąd całości.
 *
 * Koniec to pusta strona albo offset za liczbą wszystkich — nigdy „strona krótsza niż prosiliśmy”:
 * gdyby Naffy przycinał `limit` (np. do 50), pierwsza strona wyglądałaby na ostatnią, a połowa
 * sklepu poszłaby do bazy jako pełna lista. Na końcu liczba pobranych musi się zgadzać z liczbą
 * wszystkich; ta sama subskrypcja dwa razy (lista przesunęła się między stronami) liczy się raz.
 */
export async function fetchAll(get: Fetcher, filter: Record<string, unknown> = {}): Promise<SyncRow[]> {
  const byId = new Map<string, SyncRow>();
  const seenRaw = new Set<string>();
  let fetched = 0;
  let total: number | null = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const offset = fetched;
    const r = await get({ paginate: { limit: PAGE, offset }, filter });
    total = r.total ?? total;
    if (r.rows.length === 0) break;
    fetched += r.rows.length;
    for (const raw of r.rows) {
      const id = raw && typeof raw === 'object' ? (raw as { id?: unknown }).id : null;
      if (typeof id === 'string') seenRaw.add(id);
      const row = toRow(raw);
      if (row) byId.set(row.naffyId, row);
    }
    if (total !== null && fetched >= total) break;
    if (page === MAX_PAGES - 1) throw new Error('naffy_too_many_pages');
  }
  if (total !== null && seenRaw.size < total) throw new Error(`naffy_incomplete: ${seenRaw.size} z ${total}`);
  return [...byId.values()];
}

/**
 * Sprawdzenie jednego adresu („właśnie zapłaciłem”). Wyszukiwarka Naffy szuka też po imieniu,
 * więc wynik zawęża się do dokładnie tego adresu.
 */
export async function fetchForEmail(get: Fetcher, email: string): Promise<SyncRow[]> {
  const target = normEmail(email);
  if (!target) return [];
  const rows = await fetchAll(get, { search: target });
  return rows.filter((r) => r.email === target);
}

export interface ProductSummary {
  id: string | null;
  name: string | null;
  count: number;
  active: number;
}

/** Podsumowanie do logu i do pierwszego uruchomienia (`--check`): ile subskrypcji w którym produkcie. */
export function summarize(rows: SyncRow[]): { total: number; products: ProductSummary[] } {
  const now = Date.now();
  const by = new Map<string, ProductSummary>();
  for (const r of rows) {
    const key = r.productId ?? '';
    const p = by.get(key) ?? { id: r.productId, name: r.productName, count: 0, active: 0 };
    p.count += 1;
    if (r.periodEnd && Date.parse(r.periodEnd) > now) p.active += 1;
    by.set(key, p);
  }
  return { total: rows.length, products: [...by.values()].sort((a, b) => b.count - a.count) };
}

const ENV_LINE = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/;

/** Plik `KLUCZ=wartość` (jak `~/.env`): komentarze, cudzysłowy, `export` na początku. */
export function parseEnv(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of src.split(/\r?\n/)) {
    const m = line.match(ENV_LINE);
    if (!m) continue;
    let v = m[2]!;
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    else v = v.replace(/\s+#.*$/, '');
    out[m[1]!] = v;
  }
  return out;
}
