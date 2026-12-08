import { ArrowLeft, Crosshair, LocateFixed, Navigation, X } from 'lucide-react';
import { useId, useMemo, useRef, useState, type RefObject } from 'react';
import { pluralEn, text } from '../../../i18n';
import { formatNumber, plural } from '../../lib/format';
import type { Dictionaries } from '../../lib/types';
import type { FindItem, PickedShops, ShopHit } from '../../nearby/find';
import { walkMinutes } from '../../nearby/eat';
import { openState } from '../../nearby/hours';
import { directionsUrl, mapsPlatform } from '../../nearby/navigate';
import { radiusLabel } from '../../nearby/radius';
import type { LatLon } from '../../nearby/types';
import { ProductImage } from '../common/ProductImage';
import { distanceText, openText } from './eatText';
import { FindMap } from './FindMap';
import { FT, whereLine } from './findText';
import { NT } from './nearbyText';
import { OsmCredit } from './OsmCredit';

const T = text({
  pl: {
    back: 'Zmień wybór',
    title: 'Gdzie kupisz wybrane',
    picked: 'Wybrane produkty',
    remove: (name: string) => `Usuń z wybranych: ${name}`,
    nothing: 'Nic nie jest wybrane.',
    pickSome: 'Wróć do galerii i zaznacz produkty.',
    answer: 'Gdzie iść',
    noPlace: 'Ustal, gdzie jesteś — kliknij na mapie albo wpisz adres powyżej.',
    waiting: 'Szukam sklepów w pobliżu…',
    failed: 'Nie udało się pobrać sklepów w pobliżu. Spróbuj ponownie u góry.',
    noneNear: (radius: string) =>
      `Żadnego z wybranych produktów nie sprzedaje sieć ze sklepem w promieniu ${radius}. Zwiększ promień.`,
    allIn: 'Wszystko w jednym sklepie:',
    allInOne: 'Tu go kupisz:',
    allNear: (wanted: number, n: number) => `Wszystko, co jest w okolicy (${wanted} z ${n}), w jednym sklepie:`,
    split: (stops: number) =>
      `Żaden sklep w pobliżu nie ma wszystkiego — najbliżej kupisz to w ${stops} ${plural(stops, 'sklepie', 'sklepach', 'sklepach')}:`,
    left: (names: string) => `Reszta tylko w kolejnych sieciach (lista niżej): ${names}.`,
    notNear: (names: string) => `Nie ma w pobliżu: ${names}.`,
    buy: (names: string) => `Kupisz: ${names}`,
    go: 'Prowadź',
    goHint: 'Trasa pieszo w aplikacji map',
    has: (k: number, n: number, names: string) => `Ma ${k} z ${n}: ${names}`,
    hasAll: (names: string) => `Ma wszystko, co jest w okolicy: ${names}`,
    hasOne: (names: string) => `Ma: ${names}`,
    others: (n: number) => `i ${n} ${plural(n, 'inny sklep', 'inne sklepy', 'innych sklepów')} tej sieci w promieniu`,
    chains: 'Sieci z wybranymi',
    chainsCount: (n: number, shops: number) =>
      `${n} ${plural(n, 'sieć', 'sieci', 'sieci')}, ${shops} ${plural(shops, 'sklep', 'sklepy', 'sklepów')}`,
    more: (n: number) => `Pokaż więcej (${formatNumber(n, 0)})`,
    less: 'Pokaż mniej',
    legend: 'Legenda mapy',
    you: 'Ty',
    keyAll: 'sieć ma wszystkie',
    keySome: 'sieć ma część',
    keyStop: 'sklep z planu',
    myLocation: 'Moja lokalizacja',
    useCentre: 'Ustaw środek mapy jako moją lokalizację',
    help: 'Albo przytrzymaj palec na mapie (prawy klik na komputerze). Na telefonie mapę przesuwasz dwoma palcami, z klawiatury strzałkami, a przybliżasz klawiszami + i −.',
    caveat:
      'Wiemy, które sieci sprzedają produkt (Open Food Facts, strony sieci) — nie wiemy, czy jest dziś na półce w tym konkretnym sklepie.',
  },
  en: {
    back: 'Change the picks',
    title: 'Where to buy the picked products',
    picked: 'Picked products',
    remove: (name: string) => `Remove from the picks: ${name}`,
    nothing: 'Nothing is picked.',
    pickSome: 'Go back to the gallery and tick some products.',
    answer: 'Where to go',
    noPlace: 'Set where you are — click on the map or type an address above.',
    waiting: 'Looking for shops nearby…',
    failed: 'Couldn’t fetch the shops nearby. Try again above.',
    noneNear: (radius: string) => `None of the picked products is sold by a chain with a shop within ${radius}. Widen the radius.`,
    allIn: 'Everything in one shop:',
    allInOne: 'You’ll get it here:',
    allNear: (wanted: number, n: number) => `Everything to be had nearby (${wanted} of ${n}) in one shop:`,
    split: (stops: number) => `No shop nearby has everything — the nearest way is ${stops} shops:`,
    left: (names: string) => `The rest only in more chains (listed below): ${names}.`,
    notNear: (names: string) => `Not nearby: ${names}.`,
    buy: (names: string) => `Buy: ${names}`,
    go: 'Directions',
    goHint: 'Walking directions in a maps app',
    has: (k: number, n: number, names: string) => `Has ${k} of ${n}: ${names}`,
    hasAll: (names: string) => `Has everything to be had nearby: ${names}`,
    hasOne: (names: string) => `Has: ${names}`,
    others: (n: number) => `and ${n} more ${pluralEn(n, 'shop', 'shops')} of this chain within the radius`,
    chains: 'Chains with the picked products',
    chainsCount: (n: number, shops: number) => `${n} ${pluralEn(n, 'chain', 'chains')}, ${shops} ${pluralEn(shops, 'shop', 'shops')}`,
    more: (n: number) => `Show more (${formatNumber(n, 0)})`,
    less: 'Show less',
    legend: 'Map legend',
    you: 'You',
    keyAll: 'chain has them all',
    keySome: 'chain has some',
    keyStop: 'shop of the plan',
    myLocation: 'My location',
    useCentre: 'Use the map centre as my location',
    help: 'Or press and hold on the map (right-click on a computer). On a phone you move the map with two fingers, from the keyboard with the arrow keys, and zoom with the + and − keys.',
    caveat:
      'We know which chains sell a product (Open Food Facts, the chains’ own sites) — not whether it is on the shelf in this particular shop today.',
  },
});

/** Chains listed at first under the map. */
const TOP = 6;

interface Props {
  picked: FindItem[];
  hits: PickedShops;
  dict: Dictionaries;
  center: LatLon | null;
  radius: number;
  /** The shops around are still arriving. */
  shopsPending: boolean;
  /** Fetching the shops around failed and nothing is kept from before. */
  shopsFailed: boolean;
  shown: Parameters<typeof OsmCredit>[0]['shown'];
  dataAsOf: Parameters<typeof OsmCredit>[0]['dataAsOf'];
  onBack: () => void;
  onRemove: (code: string) => void;
  locate: () => void;
  setManual: (position: LatLon) => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

/**
 * Step four of „Znajdź produkt”: where to go (one shop with everything, or the nearest shops that
 * together have it), the map with that plan numbered, the picked products each with where it is
 * nearest, and the chains as a list — the map's content for reading and for screen readers.
 */
export function FindShops({
  picked,
  hits,
  dict,
  center,
  radius,
  shopsPending,
  shopsFailed,
  shown,
  dataAsOf,
  onBack,
  onRemove,
  locate,
  setManual,
  headingRef,
}: Props) {
  const mapHelpId = useId();
  const mapCenter = useRef<LatLon | null>(null);
  const [expanded, setExpanded] = useState(false);
  // Opening hours are read for the moment the map was opened: the page is a short errand.
  const [now] = useState(() => new Date());
  const platform = useMemo(
    () => mapsPlatform(globalThis.navigator?.userAgent ?? '', globalThis.navigator?.maxTouchPoints ?? 0),
    [],
  );
  // The same array while the plan is the same: the map redraws its pins whenever it changes.
  const stopIds = useMemo(() => hits.plan.map((s) => s.hit.shop.id), [hits.plan]);
  const nameOf = useMemo(() => new Map(picked.map((i) => [i.product.code, i.product.name])), [picked]);
  const names = (codes: string[]) => codes.map((c) => nameOf.get(c) ?? c).join(', ');
  const chainName = (chain: string | null) => (chain ? (dict.stores[chain] ?? chain) : '');

  const headOf = (hit: ShopHit) => {
    const chain = chainName(hit.shop.chain);
    return [hit.shop.name !== chain ? chain : null, distanceText(hit.shop.distance, walkMinutes(hit.shop.distance))]
      .filter(Boolean)
      .join(' · ');
  };
  const hasLine = (hit: ShopHit) => {
    if (picked.length === 1) return T.hasOne(names(hit.codes));
    return hit.complete && hit.codes.length < picked.length
      ? T.hasAll(names(hit.codes))
      : T.has(hit.codes.length, picked.length, names(hit.codes));
  };
  /** Under the shop's name: chain · distance, address, hours. */
  const placeLines = (hit: ShopHit) =>
    [headOf(hit), hit.shop.address, openText(openState(hit.shop.openingHours, now), now)].filter((x): x is string => !!x);
  const describe = (hit: ShopHit) => [...placeLines(hit), hasLine(hit)];
  const directions = (hit: ShopHit) => directionsUrl(hit.shop, platform);
  const goLink = (hit: ShopHit, ghost = false) => (
    <a className={`btn sm${ghost ? ' ghost' : ''}`} href={directions(hit)} target="_blank" rel="noopener noreferrer" title={T.goHint}>
      <Navigation size={18} strokeWidth={2} aria-hidden />
      {T.go}
    </a>
  );

  const notNear = picked.filter((i) => i.near.length === 0).map((i) => i.product.code);
  const answer = (() => {
    if (!center) return <p className="tight">{T.noPlace}</p>;
    const first = hits.plan[0];
    if (!first) return <p className="tight">{shopsPending ? T.waiting : shopsFailed ? T.failed : T.noneNear(radiusLabel(radius))}</p>;
    const several = hits.plan.length > 1;
    const lead = several
      ? T.split(hits.plan.length)
      : picked.length === 1
        ? T.allInOne
        : hits.wanted < picked.length
          ? T.allNear(hits.wanted, picked.length)
          : T.allIn;
    return (
      <>
        <p className="tight">{lead}</p>
        <ol className="fd-near-find-plan">
          {hits.plan.map((stop, i) => (
            <li key={stop.hit.shop.id}>
              {several && (
                <span className={`fd-near-pick-n ${stop.hit.complete ? 'fd-near-pin-great' : 'fd-near-pin-ok'}`} aria-hidden="true">
                  {i + 1}
                </span>
              )}
              <div className="fd-near-find-stop">
                <p className="fd-near-find-best-name">{stop.hit.shop.name}</p>
                {placeLines(stop.hit).map((line) => (
                  <p key={line} className="fd-near-soft">
                    {line}
                  </p>
                ))}
                {picked.length > 1 && <p>{T.buy(names(stop.covers))}</p>}
                {goLink(stop.hit)}
              </div>
            </li>
          ))}
        </ol>
        {hits.left.length > 0 && <p className="tight fd-near-soft">{T.left(names(hits.left))}</p>}
        {notNear.length > 0 && picked.length > 1 && <p className="tight fd-near-soft">{T.notNear(names(notNear))}</p>}
      </>
    );
  })();

  const list = expanded ? hits.chains : hits.chains.slice(0, TOP);

  return (
    <>
      <section className="wrap fd-near-find-step" aria-labelledby="fd-near-find-map-h">
        <button type="button" className="btn ghost sm fd-near-find-back" onClick={onBack}>
          <ArrowLeft size={18} strokeWidth={2} aria-hidden />
          {T.back}
        </button>
        <h2 id="fd-near-find-map-h" ref={headingRef} tabIndex={-1}>
          {T.title}
        </h2>
        {picked.length === 0 && (
          <p className="empty fd-near-empty">
            {T.nothing} {T.pickSome}
          </p>
        )}
      </section>

      {picked.length > 0 && (
        <section className="grp fd-near-answer" aria-labelledby="fd-near-find-answer-h">
          <h2 id="fd-near-find-answer-h">{T.answer}</h2>
          {answer}
        </section>
      )}

      <div className="wrap">
        <div className="fd-near-map">
          <FindMap
            center={center}
            radius={radius}
            shops={hits.shops}
            stops={stopIds}
            describe={describe}
            directions={directions}
            onPick={setManual}
            pickOnClick={!center}
            onViewChange={(c) => (mapCenter.current = c)}
            describedBy={mapHelpId}
          />
        </div>
        <ul className="fd-near-map-legend" aria-label={T.legend}>
          <li className="fd-near-key-you">{T.you}</li>
          <li className="fd-near-key-great">{T.keyAll}</li>
          <li className="fd-near-key-ok">{T.keySome}</li>
          {stopIds.length > 0 && <li className="fd-near-key-num">{T.keyStop}</li>}
        </ul>
        <div className="btnrow fd-near-map-actions">
          <button type="button" className="btn sm ghost" onClick={locate}>
            <LocateFixed size={20} strokeWidth={2} aria-hidden />
            {T.myLocation}
          </button>
          <button type="button" className="btn sm ghost" onClick={() => mapCenter.current && setManual(mapCenter.current)}>
            <Crosshair size={20} strokeWidth={2} aria-hidden />
            {T.useCentre}
          </button>
        </div>
        <p className="hint fd-near-map-help" id={mapHelpId}>
          {T.help}
        </p>
        <p className="hint fd-near-find-caveat">{T.caveat}</p>
      </div>

      {picked.length > 0 && (
        <section className="wrap fd-near-find-shops" aria-labelledby="fd-near-find-picked-h">
          <h2 id="fd-near-find-picked-h">{T.picked}</h2>
          <ul className="fd-near-find-picked">
            {picked.map((item) => {
              const where = whereLine(item, center !== null, dict);
              return (
                <li key={item.product.code}>
                  <ProductImage path={item.product.images.front} size={100} alt="" padded className="fd-near-find-thumb" />
                  <div className="fd-near-find-picked-body">
                    <p className="fd-near-find-picked-name">{item.product.name}</p>
                    <p className={`fd-near-find-where${where.near ? ' fd-near-find-here' : ''}`}>
                      {where.near ? `${FT.nearest}: ${where.text}` : where.text}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="fd-near-find-remove"
                    aria-label={T.remove(item.product.name)}
                    onClick={() => onRemove(item.product.code)}
                  >
                    <X size={20} strokeWidth={2} aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {hits.chains.length > 0 && (
        <section className="wrap fd-near-find-shops" aria-labelledby="fd-near-find-shops-h">
          <h2 id="fd-near-find-shops-h">
            {T.chains} <span className="fd-rec-count">({T.chainsCount(hits.chains.length, hits.shops.length)})</span>
          </h2>
          <ol className="fd-near-find-shoplist">
            {list.map(({ hit, shops }) => (
              <li key={hit.shop.id} className={hit.complete ? 'fd-near-find-all' : undefined}>
                <p className="fd-near-find-shop-name">{chainName(hit.shop.chain) || hit.shop.name}</p>
                {[...placeLines(hit), ...(shops > 1 ? [T.others(shops - 1)] : [])].map((line) => (
                  <p key={line} className="fd-near-soft">
                    {line}
                  </p>
                ))}
                <p className="fd-near-find-shop-has">{hasLine(hit)}</p>
                {goLink(hit, true)}
              </li>
            ))}
          </ol>
          {hits.chains.length > TOP && (
            <button type="button" className="btn ghost sm" onClick={() => setExpanded((e) => !e)}>
              {expanded ? T.less : T.more(hits.chains.length - TOP)}
            </button>
          )}
        </section>
      )}

      <div className="wrap">
        <OsmCredit shown={shown} dataAsOf={dataAsOf} />
        <p className="fd-near-privacy">{NT.privacy}</p>
      </div>
    </>
  );
}
