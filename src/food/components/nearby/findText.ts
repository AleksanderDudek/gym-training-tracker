import { text } from '../../../i18n';
import { formatNumber } from '../../lib/format';
import type { Dictionaries } from '../../lib/types';
import type { FindItem } from '../../nearby/find';
import { formatDistance } from '../../nearby/geo';
import { onlineShop } from '../../online/shops';

/** Words shared by the gallery card and the list of picked products. */
export const FT = text({
  pl: {
    notNear: 'nie ma w pobliżu',
    online: 'online',
    noShops: 'brak danych o sklepach',
    nearest: 'najbliżej',
    nums: (kcal: string, protein: string) => `${kcal} kcal · ${protein} g białka`,
    per100: 'w 100 g',
  },
  en: {
    notNear: 'not nearby',
    online: 'online',
    noShops: 'no shop data',
    nearest: 'nearest',
    nums: (kcal: string, protein: string) => `${kcal} kcal · ${protein} g protein`,
    per100: 'per 100 g',
  },
});

const DASH = '–';

/** „64 kcal · 12 g białka” per 100 g; an unknown value is a dash, never a zero. */
export function numsLine(item: FindItem): string {
  const n = item.product.nutrition;
  return FT.nums(n.kcal === null ? DASH : formatNumber(n.kcal, 0), n.protein === null ? DASH : formatNumber(n.protein, 1));
}

const SHOWN_CHAINS = 2;

/**
 * Where the product is to be had, shortest first: the nearest chains with their distance („Biedronka
 * 200 m · Lidl 350 m +1”); without a shop around, the chains that sell it or the online shops;
 * without a known position, the chains alone.
 */
export function whereLine(item: FindItem, located: boolean, dict: Dictionaries): { text: string; near: boolean } {
  const name = (chain: string) => dict.stores[chain] ?? chain;
  const more = (n: number) => (n > SHOWN_CHAINS ? ` +${n - SHOWN_CHAINS}` : '');
  if (item.near.length) {
    const shown = item.near.slice(0, SHOWN_CHAINS).map((c) => `${name(c.chain)} ${formatDistance(c.nearest.distance)}`);
    return { text: shown.join(' · ') + more(item.near.length), near: true };
  }
  if (item.far.length) {
    const chains = item.far.slice(0, SHOWN_CHAINS).map(name).join(', ') + more(item.far.length);
    return { text: located ? `${FT.notNear} · ${chains}` : chains, near: false };
  }
  if (item.online) {
    const shops = [...new Set((item.product.online ?? []).map((o) => dict.stores[o.shop] ?? onlineShop(o.shop)?.name ?? o.shop))];
    return { text: shops.length ? `${FT.online} · ${shops.slice(0, SHOWN_CHAINS).join(', ')}${more(shops.length)}` : FT.online, near: false };
  }
  return { text: FT.noShops, near: false };
}
