import { LOCALE } from '../../i18n';
import { STREET_CHAINS } from '../lib/stores';
import { humanizeTag, normalizeForSearch, tokenize } from '../lib/text';
import type { IndexedProduct, Product } from '../lib/types';
import { isOnlineShop } from '../online/shops';
import type { ChainSummary } from './summary';
import type { PlacedShop } from './types';

/**
 * „Znajdź produkt”: a kind of product (skyr, kabanosy…), every product of that kind with the
 * nearest shops that sell it, filters from several angles, and — for the products picked — the
 * shops around that have them. What is known is which CHAIN sells a product (Open Food Facts'
 * stores, a chain's own pages), never what is on a given shop's shelf today.
 */

export const TRAITS = ['protein', 'light', 'lowSugar', 'vegetarian', 'vegan', 'noPalm'] as const;
export type Trait = (typeof TRAITS)[number];

export const FIND_SORTS = ['near', 'protein', 'density', 'light', 'popular'] as const;
export type FindSort = (typeof FIND_SORTS)[number];

/** `near`: sold by a chain with a shop inside the radius; `all`: anything that matches. */
export type Scope = 'near' | 'all';

/** g of protein per 100 g for „Dużo białka”. */
export const HIGH_PROTEIN_G = 10;
/** kcal per 100 g for „Lekkie”. */
export const LIGHT_KCAL = 100;
/** g of sugars per 100 g for „Mało cukru”. */
export const LOW_SUGAR_G = 5;
/** How many products can be picked at once: the address stays short, the map readable. */
export const MAX_PICKED = 10;

export interface FindFilters {
  q: string;
  /** A category key („en:skyrs”): products of that category only. */
  type: string | null;
  scope: Scope;
  /** Chains with a shop around; a product sold by any of them (OR). */
  chains: string[];
  brand: string | null;
  /** Every one must hold (AND). */
  traits: Trait[];
}

/** A value that is not known never passes a threshold. */
export function traitTest(trait: Trait, p: Product): boolean {
  const n = p.nutrition;
  switch (trait) {
    case 'protein':
      return n.protein !== null && n.protein >= HIGH_PROTEIN_G;
    case 'light':
      return n.kcal !== null && n.kcal <= LIGHT_KCAL;
    case 'lowSugar':
      return n.sugars !== null && n.sugars <= LOW_SUGAR_G;
    case 'vegetarian':
      return p.vegetarian === 'yes' || p.vegan === 'yes';
    case 'vegan':
      return p.vegan === 'yes';
    case 'noPalm':
      return p.palmOil === 'free';
  }
}

/** The display name of a category: the dictionary's, or the tag made readable. */
export const categoryName = (key: string, names: Record<string, string>): string => names[key] ?? humanizeTag(key);

const indexCache = new WeakMap<readonly IndexedProduct[], string[]>();

/**
 * Each product's text for „what kind of product”: name, generic name, brands and barcode (its
 * search text) plus the names of its categories — a skyr only its category calls a skyr is found
 * too. Built once per product list (~50 ms for 29 thousand), in the products' order.
 */
export function typeIndex(products: readonly IndexedProduct[], categoryNames: Record<string, string>): string[] {
  let index = indexCache.get(products);
  if (!index) {
    index = products.map((p) =>
      p.categories.length
        ? `${p.searchText} ${normalizeForSearch(p.categories.map((c) => categoryName(c, categoryNames)).join(' '))}`
        : p.searchText,
    );
    indexCache.set(products, index);
  }
  return index;
}

/** The chains you walk into that sell it (see `STREET_CHAINS`). */
export const streetChains = (p: Product): string[] => p.stores.filter((s) => STREET_CHAINS.has(s));

export interface FindItem {
  product: IndexedProduct;
  /** Chains with a shop inside the radius that sell it, nearest first. */
  near: ChainSummary[];
  /** Chains that sell it with no shop inside the radius. */
  far: string[];
  /** Sold in an online shop. */
  online: boolean;
  /** Metres to the nearest shop that sells it; Infinity when none is around. */
  distance: number;
}

export function itemOf(product: IndexedProduct, byChain: ReadonlyMap<string, ChainSummary>): FindItem {
  const near: ChainSummary[] = [];
  const far: string[] = [];
  for (const chain of streetChains(product)) {
    const around = byChain.get(chain);
    if (around) near.push(around);
    else far.push(chain);
  }
  near.sort((a, b) => a.nearest.distance - b.nearest.distance);
  return {
    product,
    near,
    far,
    online: (product.online?.length ?? 0) > 0 || product.stores.some(isOnlineShop),
    distance: near[0]?.nearest.distance ?? Infinity,
  };
}

export interface Count {
  key: string;
  count: number;
}

export interface FindFacets {
  /** Results with every other filter, nearby only and all. */
  scope: Record<Scope, number>;
  /** Categories worth narrowing to, best first (see `topTypes`). */
  types: Count[];
  /** Per nearby chain: results sold there. */
  chains: Record<string, number>;
  /** The most common brands, most common first. */
  brands: Count[];
  /** Per trait: results that have it. */
  traits: Record<Trait, number>;
}

export interface FindResult {
  /** No text and no category yet: nothing is searched. */
  started: boolean;
  items: FindItem[];
  facets: FindFacets;
}

interface FindInput {
  products: readonly IndexedProduct[];
  /** `typeIndex(products, …)`. */
  index: readonly string[];
  categoryNames: Record<string, string>;
  filters: FindFilters;
  sort: FindSort;
  /** The nearby chains (`summarizeChains`), by chain key. */
  byChain: ReadonlyMap<string, ChainSummary>;
}

const TYPE_LIMIT = 8;
const BRAND_LIMIT = 12;

type Dim = 'scope' | 'type' | 'chains' | 'brand' | 'trait';

function emptyFacets(): FindFacets {
  return {
    scope: { near: 0, all: 0 },
    types: [],
    chains: {},
    brands: [],
    traits: Object.fromEntries(TRAITS.map((t) => [t, 0])) as Record<Trait, number>,
  };
}

const bump = (counts: Map<string, number>, key: string) => counts.set(key, (counts.get(key) ?? 0) + 1);

/**
 * Categories to narrow to: only ones that DO narrow (fewer than all the products the other filters
 * leave), those whose name holds the typed words first („skyr” → Skyr, Skyr pitny), then the most
 * common. The chosen one always stays, so it can be switched off.
 */
function topTypes(counts: Map<string, number>, total: number, input: FindInput): Count[] {
  const tokens = tokenize(input.filters.q);
  const named = (key: string) => {
    const name = normalizeForSearch(categoryName(key, input.categoryNames));
    return tokens.length > 0 && tokens.some((t) => name.includes(t));
  };
  const chosen = input.filters.type;
  return [...counts]
    .filter(([key, count]) => key === chosen || (count >= 2 && count < total))
    .map(([key, count]) => ({ key, count, named: named(key) }))
    .sort((a, b) => Number(b.key === chosen) - Number(a.key === chosen) || Number(b.named) - Number(a.named) || b.count - a.count)
    .slice(0, TYPE_LIMIT)
    .map(({ key, count }) => ({ key, count }));
}

function topBrands(counts: Map<string, number>, chosen: string | null): Count[] {
  return [...counts]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => Number(b.key === chosen) - Number(a.key === chosen) || b.count - a.count)
    .slice(0, BRAND_LIMIT);
}

const collator = new Intl.Collator(LOCALE, { sensitivity: 'base', numeric: true });

function sortValue(item: FindItem, sort: Exclude<FindSort, 'near'>): number | null {
  const n = item.product.nutrition;
  switch (sort) {
    case 'protein':
      return n.protein === null ? null : -n.protein;
    case 'density':
      return n.protein === null || !n.kcal ? null : -(n.protein / n.kcal);
    case 'light':
      return n.kcal;
    case 'popular':
      return item.product.popularity === null ? null : -item.product.popularity;
  }
}

/** Ascending by value with unknowns last, then more popular, then by name: the same order every time. */
export function sortItems(items: FindItem[], sort: FindSort): FindItem[] {
  const keyed = items.map((item) => ({
    item,
    v: sort === 'near' ? (Number.isFinite(item.distance) ? item.distance : null) : sortValue(item, sort),
  }));
  keyed.sort((a, b) => {
    if (a.v !== b.v) {
      if (a.v === null) return 1;
      if (b.v === null) return -1;
      return a.v - b.v;
    }
    const pa = a.item.product.popularity ?? -1;
    const pb = b.item.product.popularity ?? -1;
    return (
      pb - pa ||
      collator.compare(a.item.product.name, b.item.product.name) ||
      (a.item.product.code < b.item.product.code ? -1 : a.item.product.code > b.item.product.code ? 1 : 0)
    );
  });
  return keyed.map((k) => k.item);
}

/**
 * The products of the typed kind with every filter, sorted, and the counts beside each filter. A
 * count is „disjunctive”: what the results would be with that option, given every OTHER filter —
 * ticking Lidl does not make Biedronka read zero. One pass: a product failing exactly one filter is
 * counted for that filter only.
 */
export function findProducts(input: FindInput): FindResult {
  const { products, index, filters, byChain } = input;
  const tokens = tokenize(filters.q);
  const facets = emptyFacets();
  if (tokens.length === 0 && filters.type === null) return { started: false, items: [], facets };

  const typeCounts = new Map<string, number>();
  const brandCounts = new Map<string, number>();
  const chainCounts = new Map<string, number>();
  let typeTotal = 0;
  const results: FindItem[] = [];

  for (let i = 0; i < products.length; i++) {
    const text = index[i]!;
    if (!tokens.every((t) => text.includes(t))) continue;
    const p = products[i]!;
    const item = itemOf(p, byChain);
    const nearKeys = item.near.map((c) => c.chain);

    let failures = 0;
    let failed: Dim | null = null;
    const fail = (dim: Dim) => {
      failures++;
      failed = dim;
    };
    if (filters.scope === 'near' && nearKeys.length === 0) fail('scope');
    if (filters.type !== null && !p.categories.includes(filters.type)) fail('type');
    if (filters.chains.length > 0 && !nearKeys.some((c) => filters.chains.includes(c))) fail('chains');
    if (filters.brand !== null && !p.brands.includes(filters.brand)) fail('brand');
    if (filters.traits.some((t) => !traitTest(t, p))) fail('trait');
    if (failures > 1) continue;

    const countType = () => {
      typeTotal++;
      for (const c of p.categories) bump(typeCounts, c);
    };
    if (failures === 0) {
      results.push(item);
      facets.scope.all++;
      if (nearKeys.length) facets.scope.near++;
      countType();
      for (const c of nearKeys) bump(chainCounts, c);
      for (const b of p.brands) bump(brandCounts, b);
      for (const t of TRAITS) if (traitTest(t, p)) facets.traits[t]++;
      continue;
    }
    // Failing one filter only: it counts for that filter's options, nowhere else. Traits are AND, so
    // their counts come from the results alone.
    switch (failed as Dim | null) {
      case 'scope':
        facets.scope.all++;
        break;
      case 'type':
        countType();
        break;
      case 'chains':
        for (const c of nearKeys) bump(chainCounts, c);
        break;
      case 'brand':
        for (const b of p.brands) bump(brandCounts, b);
        break;
    }
  }

  facets.types = topTypes(typeCounts, typeTotal, input);
  facets.brands = topBrands(brandCounts, filters.brand);
  facets.chains = Object.fromEntries(chainCounts);
  return { started: true, items: sortItems(results, input.sort), facets };
}

/**
 * How many products a suggested kind would find: all of them, or (`nearOnly`) those sold by a chain
 * with a shop around.
 */
export function countKind(
  query: string,
  products: readonly IndexedProduct[],
  index: readonly string[],
  nearOnly: boolean,
  byChain: ReadonlyMap<string, ChainSummary>,
): number {
  const tokens = tokenize(query);
  let n = 0;
  for (let i = 0; i < products.length; i++) {
    if (!tokens.every((t) => index[i]!.includes(t))) continue;
    if (nearOnly && !streetChains(products[i]!).some((c) => byChain.has(c))) continue;
    n++;
  }
  return n;
}

export interface ShopHit {
  shop: PlacedShop;
  /** Codes of the picked products its chain sells, in the order they were picked. */
  codes: string[];
  /** Its chain sells every picked product that is sold anywhere around. */
  complete: boolean;
}

/** One stop of the shopping plan: the shop and what to buy there that the earlier stops did not have. */
export interface Stop {
  hit: ShopHit;
  covers: string[];
}

/** A chain with picked products around: its nearest shop, and how many of its shops are inside the radius. */
export interface ChainHit {
  hit: ShopHit;
  shops: number;
}

export interface PickedShops {
  /** Picked products sold by a chain with a shop around: what „everything” means here. */
  wanted: number;
  /** Shops around with at least one picked product, nearest first. */
  shops: ShopHit[];
  /**
   * Where to go: the nearest shop with the most of the picked products, then — for what it lacks —
   * the next such shop, at most `MAX_STOPS`. One stop when a shop has everything. Each step looks
   * at the distance from the user, not a route between the shops.
   */
  plan: Stop[];
  /** Picked products around that the plan does not reach (more chains needed than `MAX_STOPS`). */
  left: string[];
  /** One line per chain: most of the picked products first, then the nearest. */
  chains: ChainHit[];
}

/** A shopping trip of more than three shops is no answer to „where do I go”. */
export const MAX_STOPS = 3;

/** Where around the picked products are: `placed` are the shops inside the radius, nearest first. */
export function shopsForPicked(picked: readonly FindItem[], placed: readonly PlacedShop[]): PickedShops {
  const wantedCodes = picked.filter((item) => item.near.length > 0).map((item) => item.product.code);
  const wanted = wantedCodes.length;
  const chainsOf = picked.map((item) => ({ code: item.product.code, chains: new Set(streetChains(item.product)) }));
  const shops: ShopHit[] = [];
  for (const shop of placed) {
    if (!shop.chain) continue;
    const codes = chainsOf.filter((p) => p.chains.has(shop.chain!)).map((p) => p.code);
    if (codes.length) shops.push({ shop, codes, complete: codes.length === wanted });
  }

  // Greedy: the shop with the most of what is still missing, the nearest of those (`shops` is nearest first).
  const plan: Stop[] = [];
  const left = new Set(wantedCodes);
  while (left.size > 0 && plan.length < MAX_STOPS) {
    let next: Stop | null = null;
    for (const hit of shops) {
      const covers = hit.codes.filter((c) => left.has(c));
      if (covers.length > (next?.covers.length ?? 0)) next = { hit, covers };
    }
    if (!next) break;
    plan.push(next);
    for (const c of next.covers) left.delete(c);
  }

  const byChain = new Map<string, ChainHit>();
  for (const hit of shops) {
    const entry = byChain.get(hit.shop.chain!);
    if (entry) entry.shops++;
    else byChain.set(hit.shop.chain!, { hit, shops: 1 });
  }
  const chains = [...byChain.values()].sort(
    (a, b) => b.hit.codes.length - a.hit.codes.length || a.hit.shop.distance - b.hit.shop.distance,
  );
  return { wanted, shops, plan, left: wantedCodes.filter((c) => left.has(c)), chains };
}
