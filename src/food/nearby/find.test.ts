import { describe, expect, test } from 'vitest';
import { indexProducts } from '../lib/search';
import type { Product } from '../lib/types';
import { makeProduct } from '../test/fixtures';
import {
  countKind,
  findProducts,
  itemOf,
  shopsForPicked,
  sortItems,
  traitTest,
  typeIndex,
  type FindFilters,
  type FindSort,
} from './find';
import { summarizeChains, type ChainSummary } from './summary';
import type { PlacedShop } from './types';

const n = (kcal: number | null, protein: number | null, sugars: number | null = null) => ({
  kcal,
  protein,
  sugars,
  fat: null,
  saturatedFat: null,
  carbs: null,
  fiber: null,
  salt: null,
});

const RAW: Product[] = [
  makeProduct({
    code: '1',
    name: 'Skyr naturalny',
    brands: ['piatnica'],
    categories: ['en:dairies', 'en:skyrs'],
    stores: ['biedronka', 'lidl'],
    nutrition: n(64, 12, 3.5),
    vegetarian: 'yes',
    popularity: 50,
  }),
  makeProduct({
    code: '2',
    name: 'Skyr waniliowy',
    brands: ['piatnica'],
    categories: ['en:dairies', 'en:skyrs', 'en:flavoured-skyrs'],
    stores: ['lidl'],
    nutrition: n(85, 10, 9),
    popularity: 20,
  }),
  // A skyr only by its category, sold by a chain with no shop around.
  makeProduct({
    code: '3',
    name: 'Jogurt islandzki',
    brands: ['bakoma'],
    categories: ['en:dairies', 'en:skyrs'],
    stores: ['kaufland'],
    nutrition: n(70, 11, 4),
  }),
  // Online only; and one whose store is a free-text slug, not a chain the map knows.
  makeProduct({
    code: '4',
    name: 'Skyr proteinowy',
    categories: ['en:dairies'],
    stores: ['guiltfree'],
    online: [{ shop: 'guiltfree', url: 'https://example.com/skyr', price: 9, checked: '2026-10-01' }],
    nutrition: n(60, 15, null),
  }),
  makeProduct({ code: '5', name: 'Skyr z malin', categories: ['en:dairies'], stores: ['malina'], nutrition: n(null, 9) }),
  makeProduct({
    code: '6',
    name: 'Kabanosy drobiowe',
    brands: ['tarczynski'],
    categories: ['en:meats', 'pl:kabanosy'],
    stores: ['biedronka'],
    nutrition: n(300, 25, 1),
  }),
  makeProduct({
    code: '7',
    name: 'Kabanosy wegańskie',
    categories: ['en:plant-based-foods', 'pl:kabanosy'],
    stores: ['zabka'],
    nutrition: n(250, 18, 2),
    vegan: 'yes',
    palmOil: 'free',
  }),
];
const PRODUCTS = indexProducts(RAW, { piatnica: 'Piątnica', bakoma: 'Bakoma', tarczynski: 'Tarczyński' });
const NAMES = { 'en:skyrs': 'Skyr', 'en:dairies': 'Nabiał', 'en:flavoured-skyrs': 'Skyry smakowe', 'pl:kabanosy': 'Kabanosy' };
const INDEX = typeIndex(PRODUCTS, NAMES);

const shop = (id: string, chain: string, distance: number): PlacedShop => ({
  id,
  name: chain,
  chain,
  lat: 52,
  lon: 21,
  address: null,
  openingHours: null,
  distance,
});
// Biedronka 200 m, Lidl 350 m (two shops), Żabka 500 m; no Kaufland around.
const PLACED = [shop('b1', 'biedronka', 200), shop('l1', 'lidl', 350), shop('z1', 'zabka', 500), shop('l2', 'lidl', 900)];
const BY_CHAIN: ReadonlyMap<string, ChainSummary> = new Map(summarizeChains(PLACED).map((c) => [c.chain, c]));

const FILTERS: FindFilters = { q: '', type: null, scope: 'near', chains: [], brand: null, traits: [] };
const find = (filters: Partial<FindFilters>, sort: FindSort = 'near') =>
  findProducts({ products: PRODUCTS, index: INDEX, categoryNames: NAMES, filters: { ...FILTERS, ...filters }, sort, byChain: BY_CHAIN });
const codes = (r: ReturnType<typeof find>) => r.items.map((i) => i.product.code);

describe('typeIndex', () => {
  test('finds by name, brand and category name, without Polish letters', () => {
    expect(codes(find({ q: 'skyr', scope: 'all' }))).toEqual(['1', '2', '3', '4', '5']);
    expect(codes(find({ q: 'piatnica', scope: 'all' })).sort()).toEqual(['1', '2']);
    expect(codes(find({ q: 'TARCZYŃSKI', scope: 'all' }))).toEqual(['6']);
    // „Jogurt islandzki” is a skyr only by its category.
    expect(codes(find({ q: 'islandzki skyr', scope: 'all' }))).toEqual(['3']);
  });

  test('is built once per product list', () => {
    expect(typeIndex(PRODUCTS, NAMES)).toBe(INDEX);
  });
});

describe('itemOf', () => {
  test('nearby chains nearest first, chains with no shop around apart, online flagged', () => {
    const skyr = itemOf(PRODUCTS[0]!, BY_CHAIN);
    expect(skyr.near.map((c) => c.chain)).toEqual(['biedronka', 'lidl']);
    expect(skyr.distance).toBe(200);
    const far = itemOf(PRODUCTS[2]!, BY_CHAIN);
    expect(far).toMatchObject({ near: [], far: ['kaufland'], distance: Infinity, online: false });
    expect(itemOf(PRODUCTS[3]!, BY_CHAIN)).toMatchObject({ near: [], far: [], online: true });
  });

  test('a free-text store key is not a chain: a local „Malina” sells nothing here', () => {
    const byMalina = new Map([...BY_CHAIN, ['malina', { chain: 'malina', count: 1, nearest: shop('m', 'malina', 50) }]]);
    expect(itemOf(PRODUCTS[4]!, byMalina)).toMatchObject({ near: [], far: [] });
  });
});

describe('findProducts', () => {
  test('nothing typed: not started, nothing searched', () => {
    expect(find({ q: '  ' })).toMatchObject({ started: false, items: [] });
    // A category alone (from a link) is a search.
    expect(codes(find({ type: 'pl:kabanosy' }))).toEqual(['6', '7']);
  });

  test('„W pobliżu” keeps what a chain around sells; the count of all stays beside it', () => {
    const r = find({ q: 'skyr' });
    expect(codes(r)).toEqual(['1', '2']);
    expect(r.facets.scope).toEqual({ near: 2, all: 5 });
  });

  test('chains are OR, counted against the other filters', () => {
    const r = find({ q: 'skyr', chains: ['biedronka'] });
    expect(codes(r)).toEqual(['1']);
    expect(r.facets.chains).toEqual({ biedronka: 1, lidl: 2 });
    expect(codes(find({ q: 'skyr', chains: ['biedronka', 'lidl'] }))).toEqual(['1', '2']);
  });

  test('traits are AND; an unknown value never passes a threshold', () => {
    expect(codes(find({ q: 'skyr', scope: 'all', traits: ['protein'] }))).toEqual(['1', '2', '3', '4']);
    expect(codes(find({ q: 'skyr', scope: 'all', traits: ['protein', 'lowSugar'] }))).toEqual(['1', '3']);
    const r = find({ q: 'skyr', scope: 'all' });
    // Skyr z malin has no kcal: not „light”, and its 9 g of protein is not „a lot”.
    expect(r.facets.traits).toMatchObject({ protein: 4, light: 4, lowSugar: 2, vegetarian: 1, vegan: 0 });
    expect(codes(find({ q: 'kabanos', traits: ['vegan', 'noPalm'] }))).toEqual(['7']);
    expect(traitTest('vegetarian', RAW[6]!)).toBe(true);
  });

  test('a category narrows; the ones named like the words come first, the ones that narrow nothing never', () => {
    const r = find({ q: 'skyr', scope: 'all' });
    // Nabiał holds all five: no use as a filter.
    expect(r.facets.types).toEqual([
      { key: 'en:skyrs', count: 3 },
    ]);
    const typed = find({ q: 'skyr', scope: 'all', type: 'en:skyrs' });
    expect(codes(typed)).toEqual(['1', '2', '3']);
    // The chosen one stays offered, with the count it has against the other filters.
    expect(typed.facets.types[0]).toEqual({ key: 'en:skyrs', count: 3 });
  });

  test('brands: most common first, counted without their own filter', () => {
    const r = find({ q: 'skyr', scope: 'all', brand: 'bakoma' });
    expect(codes(r)).toEqual(['3']);
    expect(r.facets.brands).toEqual([
      { key: 'bakoma', count: 1 },
      { key: 'piatnica', count: 2 },
    ]);
  });
});

describe('sortItems', () => {
  const items = find({ q: 'skyr', scope: 'all' }).items;
  const order = (sort: FindSort) => sortItems(items, sort).map((i) => i.product.code);

  test('nearest first, the ones with no shop around last (more popular, then by name, among them)', () => {
    expect(order('near')).toEqual(['1', '2', '3', '4', '5']);
  });

  test('protein, protein per kcal, fewest kcal, popular — unknowns last', () => {
    expect(order('protein')).toEqual(['4', '1', '3', '2', '5']);
    // 15/60, 12/64, 11/70, 10/85; no kcal last.
    expect(order('density')).toEqual(['4', '1', '3', '2', '5']);
    expect(order('light')).toEqual(['4', '1', '3', '2', '5']);
    expect(order('popular')).toEqual(['1', '2', '3', '4', '5']);
  });
});

describe('countKind', () => {
  test('all of a kind, or only what a chain around sells', () => {
    expect(countKind('skyr', PRODUCTS, INDEX, false, BY_CHAIN)).toBe(5);
    expect(countKind('skyr', PRODUCTS, INDEX, true, BY_CHAIN)).toBe(2);
    expect(countKind('kabanos', PRODUCTS, INDEX, true, BY_CHAIN)).toBe(2);
  });
});

describe('shopsForPicked', () => {
  const pick = (...cs: string[]) => cs.map((c) => itemOf(PRODUCTS.find((p) => p.code === c)!, BY_CHAIN));
  const stops = (r: ReturnType<typeof shopsForPicked>) => r.plan.map((s) => [s.hit.shop.id, s.covers]);

  test('one shop with everything: the nearest such is the whole plan', () => {
    const r = shopsForPicked(pick('1', '2'), PLACED);
    expect(r.wanted).toBe(2);
    expect(r.shops.map((s) => [s.shop.id, s.codes, s.complete])).toEqual([
      ['b1', ['1'], false],
      ['l1', ['1', '2'], true],
      ['l2', ['1', '2'], true],
    ]);
    expect(stops(r)).toEqual([['l1', ['1', '2']]]);
    expect(r.left).toEqual([]);
  });

  test('no shop with everything: the nearest with the most, then the nearest with the rest', () => {
    // Skyr waniliowy at Lidl, both kabanosy: Biedronka (drobiowe) and Żabka (wegańskie).
    const r = shopsForPicked(pick('2', '6', '7'), PLACED);
    expect(r.shops.every((s) => !s.complete)).toBe(true);
    expect(stops(r)).toEqual([
      ['b1', ['6']],
      ['l1', ['2']],
      ['z1', ['7']],
    ]);
    expect(r.left).toEqual([]);
  });

  test('at most three stops; what they do not reach is said', () => {
    const many = [...PLACED, shop('k1', 'kaufland', 1000)];
    const byChain = new Map(summarizeChains(many).map((c) => [c.chain, c]));
    const items = ['2', '6', '7', '3'].map((c) => itemOf(PRODUCTS.find((p) => p.code === c)!, byChain));
    const r = shopsForPicked(items, many);
    expect(r.plan).toHaveLength(3);
    expect(r.left).toEqual(['3']);
  });

  test('a product sold nowhere around does not make „everything” impossible', () => {
    const r = shopsForPicked(pick('1', '3', '4'), PLACED);
    expect(r.wanted).toBe(1);
    expect(r.plan[0]).toMatchObject({ covers: ['1'], hit: { complete: true } });
    expect(r.plan[0]?.hit.shop.id).toBe('b1');
  });

  test('one line per chain: its nearest shop and how many more, most products first', () => {
    const r = shopsForPicked(pick('1', '2'), PLACED);
    expect(r.chains.map((c) => [c.hit.shop.id, c.shops])).toEqual([
      ['l1', 2],
      ['b1', 1],
    ]);
  });

  test('nothing picked is sold around: no shops, no plan', () => {
    expect(shopsForPicked(pick('3', '4'), PLACED)).toEqual({ wanted: 0, shops: [], plan: [], left: [], chains: [] });
  });
});
