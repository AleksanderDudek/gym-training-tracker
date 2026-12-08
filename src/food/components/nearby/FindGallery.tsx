import { Map as MapIcon, Search, X } from 'lucide-react';
import { useMemo, useState, type ReactNode } from 'react';
import { pluralEn, text } from '../../../i18n';
import { Segmented } from '../../../components/ui';
import { useDebouncedDraft } from '../../hooks/useDebouncedDraft';
import { formatNumber, plural } from '../../lib/format';
import type { Dictionaries, IndexedProduct } from '../../lib/types';
import {
  categoryName,
  countKind,
  FIND_SORTS,
  HIGH_PROTEIN_G,
  LIGHT_KCAL,
  LOW_SUGAR_G,
  MAX_PICKED,
  TRAITS,
  type FindItem,
  type FindResult,
  type FindSort,
  type Scope,
  type Trait,
} from '../../nearby/find';
import { formatDistance } from '../../nearby/geo';
import type { ChainSummary } from '../../nearby/summary';
import type { FindState } from '../../nearby/url';
import { ChipRow } from '../recipes/ChipRow';
import { FindCard } from './FindCard';
import '../common/common.css';

const T = text({
  pl: {
    title: 'Na co masz ochotę?',
    search: 'Szukaj rodzaju produktu',
    placeholder: 'np. skyr, kabanosy, twaróg',
    clear: 'Wyczyść wyszukiwanie',
    ideas: 'Podpowiedzi',
    startHint: 'Wybierz rodzaj albo wpisz nazwę, markę czy kod. Zaznacz produkty, a mapa pokaże, gdzie je kupisz w okolicy.',
    scope: 'Zakres',
    near: 'W pobliżu',
    all: 'Wszystkie',
    noPlace: 'Ustal, gdzie jesteś, a zawęzisz listę do sklepów w pobliżu.',
    count: (n: number, near: boolean) =>
      `${formatNumber(n, 0)} ${plural(n, 'produkt', 'produkty', 'produktów')}${near ? ' w sklepach w pobliżu' : ''}`,
    type: 'Rodzaj',
    anyType: 'Każdy',
    traitsLabel: 'Cechy',
    traits: {
      protein: `Dużo białka (≥ ${HIGH_PROTEIN_G} g)`,
      light: `Lekkie (≤ ${LIGHT_KCAL} kcal)`,
      lowSugar: `Mało cukru (≤ ${LOW_SUGAR_G} g)`,
      vegetarian: 'Wegetariańskie',
      vegan: 'Wegańskie',
      noPalm: 'Bez oleju palmowego',
    } as Record<Trait, string>,
    chains: 'Sieć',
    brand: 'Marka',
    anyBrand: 'Każda',
    sort: 'Kolejność',
    sorts: {
      near: 'Najbliżej',
      protein: 'Najwięcej białka',
      density: 'Białko na 100 kcal',
      light: 'Najmniej kcal',
      popular: 'Najpopularniejsze',
    } as Record<FindSort, string>,
    gallery: 'Produkty',
    more: (n: number) => `Pokaż więcej (${formatNumber(n, 0)})`,
    waiting: 'Szukam sklepów w pobliżu — lista zaraz się zapełni.',
    noneNear: 'W sklepach w pobliżu nie ma nic takiego.',
    failed: 'Nie udało się pobrać sklepów w pobliżu. Spróbuj ponownie u góry albo pokaż wszystkie produkty.',
    showAll: (n: number) => `Pokaż wszystkie (${formatNumber(n, 0)})`,
    noneFiltered: 'Nic nie spełnia wszystkich filtrów.',
    clearFilters: 'Wyczyść filtry',
    unknown: (q: string) => `Nie znam produktu „${q}”. Spróbuj innej nazwy albo wybierz rodzaj z podpowiedzi.`,
    picked: 'Wybrane produkty',
    pickedCount: (n: number) => `Wybrane: ${n}`,
    full: `Najwyżej ${MAX_PICKED} — usuń któryś, żeby dodać inny.`,
    clearPicked: 'Wyczyść',
    showMap: 'Pokaż na mapie',
  },
  en: {
    title: 'What do you fancy?',
    search: 'Search for a kind of product',
    placeholder: 'e.g. skyr, kabanos, quark',
    clear: 'Clear the search',
    ideas: 'Ideas',
    startHint: 'Pick a kind or type a name, a brand or a barcode. Tick products and the map shows where to buy them nearby.',
    scope: 'Range',
    near: 'Nearby',
    all: 'All',
    noPlace: 'Set where you are to narrow the list to shops nearby.',
    count: (n: number, near: boolean) => `${formatNumber(n, 0)} ${pluralEn(n, 'product', 'products')}${near ? ' in shops nearby' : ''}`,
    type: 'Kind',
    anyType: 'Any',
    traitsLabel: 'Features',
    traits: {
      protein: `High protein (≥ ${HIGH_PROTEIN_G} g)`,
      light: `Light (≤ ${LIGHT_KCAL} kcal)`,
      lowSugar: `Low sugar (≤ ${LOW_SUGAR_G} g)`,
      vegetarian: 'Vegetarian',
      vegan: 'Vegan',
      noPalm: 'No palm oil',
    } as Record<Trait, string>,
    chains: 'Chain',
    brand: 'Brand',
    anyBrand: 'Any',
    sort: 'Order',
    sorts: {
      near: 'Nearest',
      protein: 'Most protein',
      density: 'Protein per 100 kcal',
      light: 'Fewest kcal',
      popular: 'Most popular',
    } as Record<FindSort, string>,
    gallery: 'Products',
    more: (n: number) => `Show more (${formatNumber(n, 0)})`,
    waiting: 'Looking for shops nearby — the list will fill in shortly.',
    noneNear: 'Nothing like that in the shops nearby.',
    failed: 'Couldn’t fetch the shops nearby. Try again above or show all products.',
    showAll: (n: number) => `Show all (${formatNumber(n, 0)})`,
    noneFiltered: 'Nothing matches all the filters.',
    clearFilters: 'Clear filters',
    unknown: (q: string) => `I don’t know “${q}”. Try another name or pick a kind from the ideas.`,
    picked: 'Picked products',
    pickedCount: (n: number) => `Picked: ${n}`,
    full: `${MAX_PICKED} at most — remove one to add another.`,
    clearPicked: 'Clear',
    showMap: 'Show on the map',
  },
});

type Kind =
  | 'skyr'
  | 'quark'
  | 'cottage'
  | 'greek'
  | 'kefir'
  | 'kabanos'
  | 'ham'
  | 'tuna'
  | 'eggs'
  | 'hummus'
  | 'tofu'
  | 'protein'
  | 'riceCakes'
  | 'oats';

const KIND_LABELS = text<Record<Kind, string>>({
  pl: {
    skyr: 'Skyr',
    quark: 'Twaróg',
    cottage: 'Serek wiejski',
    greek: 'Jogurt grecki',
    kefir: 'Kefir',
    kabanos: 'Kabanosy',
    ham: 'Szynka',
    tuna: 'Tuńczyk',
    eggs: 'Jaja',
    hummus: 'Hummus',
    tofu: 'Tofu',
    protein: 'Proteinowe',
    riceCakes: 'Wafle ryżowe',
    oats: 'Płatki owsiane',
  },
  en: {
    skyr: 'Skyr',
    quark: 'Quark',
    cottage: 'Cottage cheese',
    greek: 'Greek yoghurt',
    kefir: 'Kefir',
    kabanos: 'Kabanos',
    ham: 'Ham',
    tuna: 'Tuna',
    eggs: 'Eggs',
    hummus: 'Hummus',
    tofu: 'Tofu',
    protein: 'Protein products',
    riceCakes: 'Rice cakes',
    oats: 'Oat flakes',
  },
});

/**
 * Kinds a gym-goer reaches for, with the words that find them. The words are Polish in both
 * languages, like the product data, and a stem where the plural would miss the singular
 * („kabanos” finds „kabanosy” and „kabanos drobiowy”).
 */
const KINDS: { kind: Kind; q: string }[] = [
  { kind: 'skyr', q: 'skyr' },
  { kind: 'quark', q: 'twaróg' }, // i18n-ignore: a search word in the data's language
  { kind: 'cottage', q: 'serek wiejski' },
  { kind: 'greek', q: 'jogurt grecki' },
  { kind: 'kefir', q: 'kefir' },
  { kind: 'kabanos', q: 'kabanos' },
  { kind: 'ham', q: 'szynka' },
  { kind: 'tuna', q: 'tuńczyk' }, // i18n-ignore: a search word in the data's language
  { kind: 'eggs', q: 'jaja' },
  { kind: 'hummus', q: 'hummus' },
  { kind: 'tofu', q: 'tofu' },
  { kind: 'protein', q: 'protein' },
  { kind: 'riceCakes', q: 'wafle ryżowe' }, // i18n-ignore: a search word in the data's language
  { kind: 'oats', q: 'płatki owsiane' }, // i18n-ignore: a search word in the data's language
];

/** Cards shown at first, and added by „Pokaż więcej”: about six phone screens. */
const PAGE = 24;

interface Props {
  find: FindState;
  setFind: (patch: Partial<FindState>) => void;
  togglePick: (code: string) => void;
  showMap: () => void;
  result: FindResult;
  products: readonly IndexedProduct[];
  index: readonly string[];
  dict: Dictionaries;
  /** Nearby chains, nearest first. */
  chains: ChainSummary[];
  byChain: ReadonlyMap<string, ChainSummary>;
  located: boolean;
  /** The shops around are still arriving: „nothing nearby” is not final yet. */
  shopsPending: boolean;
  /** Fetching the shops around failed and nothing is kept from before: „nothing nearby” would be a guess. */
  shopsFailed: boolean;
  scope: Scope;
  sort: FindSort;
  pickedItems: FindItem[];
  onOpen: (code: string) => void;
}

/** A row of chips where several can be on at once (`aria-pressed`), in the dress of `ChipRow`. */
function ToggleRow<K extends string>({
  label,
  options,
  on,
  onToggle,
}: {
  label: string;
  options: { key: K; label: ReactNode }[];
  on: readonly K[];
  onToggle: (key: K) => void;
}) {
  return (
    <div className="fd-rec-chiprow" role="group" aria-label={label}>
      <span className="seg-label" aria-hidden="true">
        {label}
      </span>
      <div className="chips fd-rec-chips">
        {options.map((o) => (
          <button key={o.key} type="button" aria-pressed={on.includes(o.key)} onClick={() => onToggle(o.key)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const n = (count: number) => <span className="fd-rec-chip-n"> {formatNumber(count, 0)}</span>;
const flip = <K,>(list: readonly K[], key: K): K[] => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]);

/**
 * Steps one to three of „Znajdź produkt”: what kind of product (ideas, then the search field), the
 * gallery with its filters, and picking — with a bar at the bottom that takes the picked products
 * to the map.
 */
export function FindGallery(props: Props) {
  const { find, setFind, result, dict, located, scope, sort, pickedItems } = props;
  const [draft, setDraft, flush] = useDebouncedDraft(
    find.q,
    // A new kind of product: the category and the brand chosen for the last one no longer apply.
    (q) => setFind({ q: q.trim(), type: null, brand: null }),
    (a, b) => a.trim() === b.trim(),
  );
  const facets = result.facets;
  const filtersOn = find.type !== null || find.brand !== null || find.chains.length > 0 || find.traits.length > 0;

  const kinds = useMemo(() => {
    if (result.started) return [];
    // Counted nearby only once nearby chains are known: while they load, after a failed fetch or with
    // none in the radius, every idea would count 0 and the start screen would be empty.
    const nearOnly = located && scope === 'near' && props.byChain.size > 0;
    return KINDS.map((k) => ({ ...k, count: countKind(k.q, props.products, props.index, nearOnly, props.byChain) })).filter(
      (k) => k.count > 0,
    );
  }, [result.started, located, scope, props.products, props.index, props.byChain]);

  // „Pokaż więcej” belongs to one list: another search or filter starts from the first page again.
  const listKey = JSON.stringify([find.q, find.type, find.scope, find.chains, find.brand, find.traits, sort]);
  const [page, setPage] = useState({ key: listKey, shown: PAGE });
  const shown = page.key === listKey ? page.shown : PAGE;
  const items = result.items.slice(0, shown);
  const picked = new Set(find.picked);
  // Counted on the products the app knows: a code from an old link that is no longer in the data does not take a place.
  const full = pickedItems.length >= MAX_PICKED;

  const empty = (() => {
    if (!result.started || result.items.length > 0) return null;
    if (scope === 'near' && facets.scope.all > 0) {
      return (
        <>
          <p className="empty fd-near-empty">{props.shopsPending ? T.waiting : props.shopsFailed ? T.failed : T.noneNear}</p>
          <button type="button" className="btn ghost sm" onClick={() => setFind({ scope: 'all' })}>
            {T.showAll(facets.scope.all)}
          </button>
        </>
      );
    }
    if (filtersOn) {
      return (
        <>
          <p className="empty fd-near-empty">{T.noneFiltered}</p>
          <button type="button" className="btn ghost sm" onClick={() => setFind({ type: null, brand: null, chains: [], traits: [] })}>
            {T.clearFilters}
          </button>
        </>
      );
    }
    return <p className="empty fd-near-empty">{T.unknown(find.q || (find.type ? categoryName(find.type, dict.categories) : ''))}</p>;
  })();

  const chainOptions = props.chains
    .filter((c) => (facets.chains[c.chain] ?? 0) > 0 || find.chains.includes(c.chain))
    .map((c) => ({
      key: c.chain,
      label: (
        <>
          {dict.stores[c.chain] ?? c.chain}
          {n(facets.chains[c.chain] ?? 0)}
          <span className="fd-rec-chip-n"> · {formatDistance(c.nearest.distance)}</span>
        </>
      ),
    }));
  const traitOptions = TRAITS.filter((t) => facets.traits[t] > 0 || find.traits.includes(t)).map((t) => ({
    key: t,
    label: (
      <>
        {T.traits[t]}
        {n(facets.traits[t])}
      </>
    ),
  }));

  return (
    <section className="wrap fd-near-find" aria-labelledby="fd-near-find-h">
      <h2 id="fd-near-find-h" className="fd-near-find-h">
        {T.title}
      </h2>
      {/* `div`, nie `label`: przycisk w etykiecie dokleiłby się do nazwy pola. */}
      <div role="search" className="fd-near-find-search">
        <Search size={20} strokeWidth={2} aria-hidden />
        <input
          type="search"
          name="q"
          aria-label={T.search}
          placeholder={T.placeholder}
          autoComplete="off"
          enterKeyHint="search"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={flush}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              flush();
              e.currentTarget.blur();
            }
          }}
        />
        {draft && (
          <button type="button" className="fd-near-find-clear" aria-label={T.clear} onClick={() => setDraft('')}>
            <X size={20} strokeWidth={2} aria-hidden />
          </button>
        )}
      </div>

      {!result.started ? (
        <div className="fd-near-find-start">
          {kinds.length > 0 && (
            <div className="fd-rec-chiprow" role="group" aria-label={T.ideas}>
              <span className="seg-label" aria-hidden="true">
                {T.ideas}
              </span>
              <div className="chips fd-near-find-kinds">
                {kinds.map((k) => (
                  <button key={k.kind} type="button" onClick={() => setFind({ q: k.q, type: null, brand: null })}>
                    {KIND_LABELS[k.kind]}
                    {n(k.count)}
                  </button>
                ))}
              </div>
            </div>
          )}
          <p className="hint">{T.startHint}</p>
        </div>
      ) : (
        <>
          {located ? (
            <Segmented<Scope>
              label={T.scope}
              options={[
                { key: 'near', label: `${T.near} (${formatNumber(facets.scope.near, 0)})` },
                { key: 'all', label: `${T.all} (${formatNumber(facets.scope.all, 0)})` },
              ]}
              value={scope}
              onChange={(next) => setFind({ scope: next })}
            />
          ) : (
            <p className="hint fd-near-find-noplace">{T.noPlace}</p>
          )}
          {facets.types.length > 0 && (
            <ChipRow<string>
              label={T.type}
              value={find.type}
              onChange={(type) => setFind({ type })}
              options={[
                { key: null, label: T.anyType },
                ...facets.types.map((t) => ({
                  key: t.key,
                  label: (
                    <>
                      {categoryName(t.key, dict.categories)}
                      {n(t.count)}
                    </>
                  ),
                })),
              ]}
            />
          )}
          {traitOptions.length > 0 && (
            <ToggleRow<Trait>
              label={T.traitsLabel}
              options={traitOptions}
              on={find.traits}
              onToggle={(t) => setFind({ traits: flip(find.traits, t) })}
            />
          )}
          {chainOptions.length > 0 && (
            <ToggleRow<string>
              label={T.chains}
              options={chainOptions}
              on={find.chains}
              onToggle={(c) => setFind({ chains: flip(find.chains, c) })}
            />
          )}
          {facets.brands.length > 1 && (
            <ChipRow<string>
              label={T.brand}
              value={find.brand}
              onChange={(brand) => setFind({ brand })}
              options={[
                { key: null, label: T.anyBrand },
                ...facets.brands.map((b) => ({
                  key: b.key,
                  label: (
                    <>
                      {dict.brands[b.key] ?? b.key}
                      {n(b.count)}
                    </>
                  ),
                })),
              ]}
            />
          )}

          <div className="fd-near-find-head">
            <p className="fd-near-find-count" role="status">
              {T.count(result.items.length, located && scope === 'near')}
            </p>
            <label className="fd-near-find-sort">
              <span>{T.sort}</span>
              <select value={sort} onChange={(e) => setFind({ sort: e.target.value as FindSort })}>
                {FIND_SORTS.filter((s) => located || s !== 'near').map((s) => (
                  <option key={s} value={s}>
                    {T.sorts[s]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {empty}
          {items.length > 0 && (
            <ul className="fd-grid fd-near-find-grid" aria-label={T.gallery}>
              {items.map((item) => (
                <li key={item.product.code}>
                  <FindCard
                    item={item}
                    dict={dict}
                    located={located}
                    picked={picked.has(item.product.code)}
                    onToggle={props.togglePick}
                    onOpen={props.onOpen}
                  />
                </li>
              ))}
            </ul>
          )}
          {result.items.length > shown && (
            <button
              type="button"
              className="btn ghost sm fd-near-find-more"
              onClick={() => setPage({ key: listKey, shown: shown + PAGE })}
            >
              {T.more(result.items.length - shown)}
            </button>
          )}
        </>
      )}

      {pickedItems.length > 0 && (
        <div className="fd-near-find-bar" role="region" aria-label={T.picked}>
          <p className="fd-near-find-bar-text">
            <b>{T.pickedCount(pickedItems.length)}</b> <span>{pickedItems.map((i) => i.product.name).join(', ')}</span>
          </p>
          {full && <p className="fd-near-find-bar-full">{T.full}</p>}
          <div className="fd-near-find-bar-btns">
            <button type="button" className="btn ghost sm" onClick={() => setFind({ picked: [] })}>
              {T.clearPicked}
            </button>
            <button type="button" className="btn sm" onClick={props.showMap}>
              <MapIcon size={18} strokeWidth={2} aria-hidden />
              {T.showMap}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
