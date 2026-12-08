import { RefreshCw } from 'lucide-react';
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react';
import { pluralEn, text } from '../../../i18n';
import { useDataset } from '../../hooks/useDataset';
import type { GeoState } from '../../hooks/useGeolocation';
import { plural } from '../../lib/format';
import { STREET_CHAINS } from '../../lib/stores';
import type { Dataset, IndexedProduct } from '../../lib/types';
import { findProducts, itemOf, MAX_PICKED, shopsForPicked, typeIndex } from '../../nearby/find';
import { shopsOf } from '../../nearby/overpass';
import { radiusLabel } from '../../nearby/radius';
import { placeShops, summarizeChains } from '../../nearby/summary';
import type { FindState } from '../../nearby/url';
import { COMMON } from '../common/text';
import { DataFooter } from '../common/DataFooter';
import { ProductDetail } from '../common/ProductDetail';
import { StatusScreen } from '../common/StatusScreen';
import { AddressSearch } from './AddressSearch';
import { AroundStatus } from './AroundStatus';
import type { EatNow } from './EatNow';
import { FindGallery } from './FindGallery';
import { FindShops } from './FindShops';
import { RadiusSlider } from './RadiusSlider';

const T = text({
  pl: {
    locating: 'Szukam Twojej lokalizacji…',
    denied: 'Brak zgody na lokalizację. Wpisz adres, żeby zobaczyć, co jest w pobliżu.',
    failed: 'Nie udało się ustalić lokalizacji. Wpisz adres, żeby zobaczyć, co jest w pobliżu.',
    savedLocating: 'Pokazuję ostatnio zapisane miejsce, szukam aktualnej lokalizacji…',
    loading: (radius: string) => `Szukam sklepów w promieniu ${radius}…`,
    fetchFailed: 'Nie udało się pobrać sklepów.',
    what: 'sklepy',
    none: (radius: string) => `W promieniu ${radius} nie ma sklepów sieci, o których produktach coś wiem. Zwiększ promień.`,
    found: (radius: string, n: number) =>
      `W promieniu ${radius}: ${n} ${plural(n, 'sklep sieci', 'sklepy sieci', 'sklepów sieci')} z danymi o produktach.`,
    partial: (n: number, radius: string) =>
      `Na razie: ${n} ${plural(n, 'sklep sieci', 'sklepy sieci', 'sklepów sieci')} w promieniu ${radius}.`,
  },
  en: {
    locating: 'Looking for your location…',
    denied: 'No permission to use your location. Type an address to see what’s nearby.',
    failed: 'Couldn’t find your location. Type an address to see what’s nearby.',
    savedLocating: 'Showing the last saved place while I look for your current location…',
    loading: (radius: string) => `Looking for shops within ${radius}…`,
    fetchFailed: 'Couldn’t fetch the shops.',
    what: 'shops',
    none: (radius: string) => `Within ${radius} there are no shops of chains I know products of. Widen the radius.`,
    found: (radius: string, n: number) => `Within ${radius}: ${n} chain ${pluralEn(n, 'shop', 'shops')} with product data.`,
    partial: (n: number, radius: string) => `So far: ${n} chain ${pluralEn(n, 'shop', 'shops')} within ${radius}.`,
  },
});

type ViewProps = Parameters<typeof EatNow>[0];

/** „Znajdź produkt” waits for the products: without them there is nothing to search. */
export function FindView(props: ViewProps) {
  const data = useDataset();
  if (data.status === 'loading') return <StatusScreen kind="loading" />;
  if (data.status === 'error') return <StatusScreen kind="error" message={data.message} onRetry={data.retry} />;
  return <Find dataset={data.dataset} products={data.products} {...props} />;
}

function statusLine(geo: GeoState, osm: ViewProps['osm'], radius: number, count: number): string {
  if (!geo.position) {
    if (geo.status === 'locating') return T.locating;
    if (geo.status === 'denied') return T.denied;
    return T.failed;
  }
  if (osm.status === 'loading' || osm.status === 'idle') return T.loading(radiusLabel(radius));
  if (osm.status === 'error') return osm.error ?? T.fetchFailed;
  return count === 0 ? T.none(radiusLabel(radius)) : T.found(radiusLabel(radius), count);
}

/**
 * „Znajdź produkt”: a kind of product → every product of that kind (a gallery with filters) → the
 * ones picked → the shops around that sell them, on a map. The products come from the app's own
 * data and the shops from the same OpenStreetMap answer the other views use: nothing new leaves the
 * device, and the position stays out of the address.
 */
function Find({
  dataset,
  products,
  state,
  update,
  closeEntry,
  geo,
  locate,
  setManual,
  setRadius,
  osm,
  retryOsm: retry,
}: ViewProps & { dataset: Dataset; products: IndexedProduct[] }) {
  const find = state.find;
  const dict = dataset.dictionaries;
  const setFind = useCallback(
    (patch: Partial<FindState>, options?: { push?: boolean }) => update((s) => ({ find: { ...s.find, ...patch } }), options),
    [update],
  );

  // Shops of the chains the map knows, inside the radius — only as far as the list is complete, so a
  // wider search still under way cannot make a shop 2 km away „the nearest”.
  const shops = useMemo(() => shopsOf(osm.items), [osm.items]);
  const placed = useMemo(
    () => (geo.position ? placeShops(shops, geo.position, osm.completeWithin, STREET_CHAINS).known : []),
    [shops, geo.position, osm.completeWithin],
  );
  const chains = useMemo(() => summarizeChains(placed), [placed]);
  const byChain = useMemo(() => new Map(chains.map((c) => [c.chain, c])), [chains]);
  const located = geo.position !== null;
  const shopsPending = located && (osm.status === 'loading' || osm.status === 'idle');
  const shopsFailed = located && osm.status === 'error' && placed.length === 0;

  const index = useMemo(() => typeIndex(products, dict.categories), [products, dict.categories]);
  // Without a position nothing is „nearby”, and nothing is near or far.
  const scope = located ? find.scope : 'all';
  const sort = !located && find.sort === 'near' ? 'popular' : find.sort;
  const result = useMemo(
    () =>
      findProducts({
        products,
        index,
        categoryNames: dict.categories,
        // Only chains that are around count: a chain from a shared link with no shop here (or before the
        // shops arrive) has no chip to switch it off, and would empty the gallery without saying why.
        filters: { q: find.q, type: find.type, scope, chains: find.chains.filter((c) => byChain.has(c)), brand: find.brand, traits: find.traits },
        sort,
        byChain,
      }),
    [products, index, dict.categories, find.q, find.type, scope, find.chains, find.brand, find.traits, sort, byChain],
  );

  const byCode = useMemo(() => new Map(products.map((p) => [p.code, p])), [products]);
  const pickedItems = useMemo(
    () =>
      find.picked
        .map((code) => byCode.get(code))
        .filter((p): p is IndexedProduct => p !== undefined)
        .map((p) => itemOf(p, byChain)),
    [find.picked, byCode, byChain],
  );
  const hits = useMemo(() => shopsForPicked(pickedItems, placed), [pickedItems, placed]);

  const togglePick = useCallback(
    (code: string) =>
      update((s) => {
        if (s.find.picked.includes(code)) return { find: { ...s.find, picked: s.find.picked.filter((c) => c !== code) } };
        // Codes from an old link that are no longer in the data are dropped here, so they never take a place.
        const picked = s.find.picked.filter((c) => byCode.has(c));
        if (picked.length >= MAX_PICKED) return {};
        return { find: { ...s.find, picked: [...picked, code] } };
      }),
    [update, byCode],
  );

  // The gallery's place is kept while the map is open: Back lands on the card that was last ticked.
  const galleryY = useRef(0);
  const mapHeading = useRef<HTMLHeadingElement>(null);
  const wasMap = useRef(find.map);
  const showMap = () => {
    galleryY.current = window.scrollY;
    setFind({ map: true }, { push: true });
  };
  useLayoutEffect(() => {
    if (wasMap.current === find.map) return;
    wasMap.current = find.map;
    if (find.map) {
      window.scrollTo?.(0, 0);
      mapHeading.current?.focus({ preventScroll: true });
    } else {
      window.scrollTo?.(0, galleryY.current);
    }
  }, [find.map]);

  const openProduct = state.product ? byCode.get(state.product) : undefined;
  const open = useCallback((code: string) => update({ product: code }, { push: true }), [update]);

  const sure = Math.floor(osm.completeWithin / 100) * 100;
  const progress =
    geo.position && osm.status !== 'ready' && sure >= 100 && osm.completeWithin < state.radius
      ? T.partial(placed.filter((s) => s.distance <= sure).length, radiusLabel(sure))
      : null;
  const note = geo.source === 'saved' && geo.status === 'locating' ? T.savedLocating : null;

  return (
    <>
      <div className="grp fd-near-controls">
        <RadiusSlider radius={state.radius} onChange={setRadius} />
        <AddressSearch onPick={setManual} />
        {note && <p className="fd-near-place-note">{note}</p>}
        <div className="fd-near-status">
          <AroundStatus
            state={{ ...osm, items: placed }}
            what={T.what}
            status={statusLine(geo, osm, state.radius, placed.length)}
            progress={progress}
            showServer={located}
          />
          {osm.status === 'error' && (
            <button type="button" className="btn sm ghost" onClick={retry}>
              <RefreshCw size={16} strokeWidth={2} aria-hidden />
              {COMMON.retry}
            </button>
          )}
        </div>
      </div>

      {find.map ? (
        <FindShops
          picked={pickedItems}
          hits={hits}
          dict={dict}
          center={geo.position}
          radius={state.radius}
          shopsPending={shopsPending}
          shopsFailed={shopsFailed}
          shown={osm.shown}
          dataAsOf={osm.dataAsOf}
          onBack={() => closeEntry({ find: { ...find, map: false } })}
          onRemove={togglePick}
          locate={locate}
          setManual={setManual}
          headingRef={mapHeading}
        />
      ) : (
        <FindGallery
          find={find}
          setFind={setFind}
          togglePick={togglePick}
          showMap={showMap}
          result={result}
          products={products}
          index={index}
          dict={dict}
          chains={chains}
          byChain={byChain}
          located={located}
          shopsPending={shopsPending}
          shopsFailed={shopsFailed}
          scope={scope}
          sort={sort}
          pickedItems={pickedItems}
          onOpen={open}
        />
      )}

      <DataFooter dataset={dataset} />

      {openProduct && (
        <ProductDetail
          key={openProduct.code}
          product={openProduct}
          dict={dict}
          nearbyLink={false}
          onClose={() => closeEntry({ product: null })}
        />
      )}
    </>
  );
}
