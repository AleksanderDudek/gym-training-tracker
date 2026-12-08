import L from 'leaflet';
import { useEffect, useRef } from 'react';
import { text } from '../../../i18n';
import type { ShopHit } from '../../nearby/find';
import type { LatLon } from '../../nearby/types';
import { MapFrame, POPUP_OPTIONS, popupKeeper, useBaseMap } from './baseMap';

const T = text({
  pl: { map: 'Mapa sklepów z wybranymi produktami', go: 'Prowadź' },
  en: { map: 'Map of shops with the picked products', go: 'Directions' },
});

interface Props {
  center: LatLon | null;
  radius: number;
  shops: ShopHit[];
  /** The shops of the shopping plan, in order: numbered pins on top, so the map and the plan point at the same shops. */
  stops: string[];
  /** Lines under the shop's name in its popup: chain · distance, address, hours, what it has. */
  describe: (hit: ShopHit) => string[];
  /** Walking directions to the shop in the device's maps app. */
  directions: (hit: ShopHit) => string;
  onPick: (position: LatLon) => void;
  pickOnClick: boolean;
  onViewChange?: (center: LatLon) => void;
  describedBy?: string;
}

/** Popup content: text nodes and a link only — shop names come from OpenStreetMap, where anyone can type anything. */
export function findPopup(hit: ShopHit, props: Pick<Props, 'describe' | 'directions'>): HTMLElement {
  const root = document.createElement('div');
  root.className = 'fd-near-pop';
  const line = (text: string, className = '') => {
    const p = document.createElement('p');
    p.textContent = text;
    if (className) p.className = className;
    root.appendChild(p);
  };
  line(hit.shop.name, 'fd-near-pop-name');
  props.describe(hit).forEach((l, i, all) => line(l, i === all.length - 1 ? 'fd-near-pop-count' : i > 0 ? 'fd-near-pop-soft' : ''));
  const go = document.createElement('a');
  go.className = 'btn sm fd-near-pop-btn';
  go.href = props.directions(hit);
  go.target = '_blank';
  go.rel = 'noopener noreferrer';
  go.textContent = T.go;
  root.appendChild(go);
  return root;
}

/**
 * Shops of the chains that sell the picked products: green when the chain sells every picked product
 * that is to be had around, gold when only some. The stops of the shopping plan are numbered pins on top.
 */
export function FindMap(props: Props) {
  const { shops, stops, describedBy } = props;
  const { box, map, pins, you, colors, twoFingers } = useBaseMap(props);
  const latest = useRef(props);
  useEffect(() => {
    latest.current = props;
  });
  /** The shop whose popup is open: it stays open when the pins are redrawn. */
  const openId = useRef<string | null>(null);

  useEffect(() => {
    const group = pins.current;
    const c = colors.current;
    if (!group || !c) return;
    const keeper = popupKeeper(openId, box.current);
    group.clearLayers();
    const numbered = new Map(stops.map((id, i) => [id, i + 1]));
    const popup = (hit: ShopHit) => () => findPopup(hit, latest.current);
    // The canvas draws in the order added: partial first, complete over them; the numbered stops are markers above the canvas.
    const order = [...shops].sort((a, b) => Number(a.complete) - Number(b.complete));
    for (const hit of order) {
      if (numbered.has(hit.shop.id)) continue;
      const pin = L.circleMarker([hit.shop.lat, hit.shop.lon], {
        radius: 7,
        color: c.edge,
        weight: 2,
        fillColor: hit.complete ? c.great : c.ok,
        fillOpacity: 0.95,
      })
        .bindPopup(popup(hit), POPUP_OPTIONS)
        .addTo(group);
      keeper.track(hit.shop.id, pin);
    }
    for (const hit of shops) {
      const n = numbered.get(hit.shop.id);
      if (!n) continue;
      const pin = L.marker([hit.shop.lat, hit.shop.lon], {
        // A number only: the shop's name goes in as an attribute (`title`), never as HTML.
        icon: L.divIcon({
          className: `fd-near-pin ${hit.complete ? 'fd-near-pin-great' : 'fd-near-pin-ok'}`,
          html: `<span>${n}</span>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        }),
        title: hit.shop.name,
        alt: hit.shop.name,
        riseOnHover: true,
      })
        .bindPopup(popup(hit), POPUP_OPTIONS)
        .addTo(group);
      keeper.track(hit.shop.id, pin);
    }
    you.current?.bringToFront();
    keeper.restore();
  }, [shops, stops, box, pins, colors, map, you]);

  return <MapFrame boxRef={box} twoFingers={twoFingers} label={T.map} describedBy={describedBy} />;
}
