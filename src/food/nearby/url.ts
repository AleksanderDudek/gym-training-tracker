import type { SortKey } from './eat';
import { MAX_PICKED, TRAITS, type FindSort, type Scope, type Trait } from './find';
import { DEFAULT_RADIUS, snapRadius } from './radius';

/**
 * „Zjedz teraz” (places to eat for today's goal), „Zakupy i przepisy” (shops and recipes) or
 * „Znajdź produkt” (a kind of product and the shops around that sell it).
 */
export type NearbyView = 'eat' | 'shops' | 'find';

/** „Znajdź produkt”: what is searched, how it is filtered and sorted, what is picked, and whether the map is open. */
export interface FindState {
  q: string;
  type: string | null;
  scope: Scope;
  chains: string[];
  brand: string | null;
  traits: Trait[];
  sort: FindSort;
  /** Codes of the picked products, in the order they were picked. */
  picked: string[];
  /** The map of the picked products is open (an entry in the history: Back returns to the gallery). */
  map: boolean;
}

export const EMPTY_FIND: FindState = {
  q: '',
  type: null,
  scope: 'near',
  chains: [],
  brand: null,
  traits: [],
  sort: 'near',
  picked: [],
  map: false,
};

/**
 * The page's state in its query string. The POSITION is deliberately not
 * part of it: a shared link would tell whoever opens it where you were.
 */
export interface NearbyState {
  view: NearbyView;
  radius: number;
  store: string | null;
  product: string | null;
  /** The place whose card is open („Zjedz teraz”) - a public venue, not where you stand. */
  place: string | null;
  sort: SortKey;
  /** Show places known to be closed now. */
  closed: boolean;
  /** Show places without menu data. */
  unknown: boolean;
  /** „Znajdź produkt” only: in the address while that view is open, reset when the view changes. */
  find: FindState;
}

const VIEW_PARAM: Record<NearbyView, string> = { eat: 'zjedz', shops: 'sklepy', find: 'szukaj' };
const SORT_PARAM: Record<SortKey, string> = { best: '', protein: 'bialko', near: 'blisko', light: 'lekko' };
const FIND_SORT_PARAM: Record<FindSort, string> = {
  near: '',
  protein: 'bialko',
  density: 'bialko-kcal',
  light: 'lekkie',
  popular: 'popularne',
};
const TRAIT_PARAM: Record<Trait, string> = {
  protein: 'bialko',
  light: 'lekkie',
  lowSugar: 'malo-cukru',
  vegetarian: 'wege',
  vegan: 'weganskie',
  noPalm: 'bez-palmy',
};

function findToParams(find: FindState, params: URLSearchParams): void {
  if (find.q.trim()) params.set('q', find.q.trim());
  if (find.type) params.set('rodzaj', find.type);
  if (find.scope === 'all') params.set('zakres', 'wszystkie');
  if (find.chains.length) params.set('sieci', find.chains.join(','));
  if (find.brand) params.set('marka', find.brand);
  // In the catalogue's order, whatever order they were ticked in: one selection, one address.
  const traits = TRAITS.filter((t) => find.traits.includes(t));
  if (traits.length) params.set('cechy', traits.map((t) => TRAIT_PARAM[t]).join(','));
  if (find.sort !== 'near') params.set('kolejnosc', FIND_SORT_PARAM[find.sort]);
  if (find.picked.length) params.set('wybrane', find.picked.join(','));
  if (find.map) params.set('mapa', '1');
}

export function nearbyToParams(state: NearbyState, defaultView: NearbyView = 'eat'): URLSearchParams {
  const params = new URLSearchParams();
  if (state.view !== defaultView) params.set('widok', VIEW_PARAM[state.view]);
  if (state.radius !== DEFAULT_RADIUS) params.set('r', String(state.radius));
  if (state.store) params.set('sklep', state.store);
  if (state.product) params.set('p', state.product);
  if (state.place) params.set('miejsce', state.place);
  if (state.sort !== 'best') params.set('sort', SORT_PARAM[state.sort]);
  if (state.closed) params.set('zamkniete', '1');
  if (state.unknown) params.set('bez-danych', '1');
  if (state.view === 'find') findToParams(state.find, params);
  return params;
}

const keyOf = <K extends string>(table: Record<K, string>, value: string | null, fallback: K): K =>
  ((Object.keys(table) as K[]).find((k) => table[k] === value) ?? fallback);

/** A comma list without empty or repeated entries. */
const listOf = (value: string | null): string[] => [...new Set((value ?? '').split(',').map((s) => s.trim()).filter(Boolean))];

function findFromParams(params: URLSearchParams): FindState {
  const traits = listOf(params.get('cechy'))
    .map((v) => TRAITS.find((t) => TRAIT_PARAM[t] === v))
    .filter((t): t is Trait => t !== undefined);
  return {
    q: params.get('q')?.trim() ?? '',
    type: params.get('rodzaj') || null,
    scope: params.get('zakres') === 'wszystkie' ? 'all' : 'near',
    chains: listOf(params.get('sieci')),
    brand: params.get('marka') || null,
    traits: TRAITS.filter((t) => traits.includes(t)),
    sort: keyOf(FIND_SORT_PARAM, params.get('kolejnosc') ?? '', 'near'),
    picked: listOf(params.get('wybrane')).slice(0, MAX_PICKED),
    map: params.get('mapa') === '1',
  };
}

/**
 * `fallbackRadius`: what to use when the link names none (the last one used here); `defaultView`:
 * the view a link without `widok` opens (the last one used here).
 */
export function nearbyFromParams(
  params: URLSearchParams,
  fallbackRadius = DEFAULT_RADIUS,
  defaultView: NearbyView = 'eat',
): NearbyState {
  const r = params.get('r');
  const view = keyOf(VIEW_PARAM, params.get('widok'), defaultView);
  return {
    view,
    radius: r === null ? snapRadius(fallbackRadius) : snapRadius(Number(r)),
    store: params.get('sklep') || null,
    product: params.get('p') || null,
    place: params.get('miejsce') || null,
    sort: keyOf(SORT_PARAM, params.get('sort') ?? '', 'best'),
    closed: params.get('zamkniete') === '1',
    unknown: params.get('bez-danych') === '1',
    find: view === 'find' ? findFromParams(params) : EMPTY_FIND,
  };
}

/** The query of „Znajdź produkt” with these products picked and their map open — for a product card anywhere. */
export function findQuery(codes: string[]): string {
  const params = new URLSearchParams({ widok: VIEW_PARAM.find, wybrane: codes.join(','), mapa: '1' });
  return params.toString();
}
