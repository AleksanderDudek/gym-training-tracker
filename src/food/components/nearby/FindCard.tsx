import { Check, Info, MapPin } from 'lucide-react';
import { text } from '../../../i18n';
import { brandLine } from '../../lib/display';
import type { Dictionaries } from '../../lib/types';
import type { FindItem } from '../../nearby/find';
import { ProductImage } from '../common/ProductImage';
import { FT, numsLine, whereLine } from './findText';

const T = text({
  pl: { details: (name: string) => `Szczegóły: ${name}` },
  en: { details: (name: string) => `Details: ${name}` },
});

interface Props {
  item: FindItem;
  dict: Dictionaries;
  located: boolean;
  picked: boolean;
  onToggle: (code: string) => void;
  onOpen: (code: string) => void;
}

/**
 * A product in the gallery. Picking is what this screen is for, so the whole card picks: the name is a
 * toggle button (`aria-pressed`) whose `::after` covers the card, as in the product list. The ⓘ button
 * above it opens the product's card (ingredients, allergens).
 */
export function FindCard({ item, dict, located, picked, onToggle, onOpen }: Props) {
  const p = item.product;
  const meta = [brandLine(p, dict), p.quantity].filter(Boolean).join(' · ');
  const where = whereLine(item, located, dict);
  return (
    <article className={`fd-card fd-near-find-card${picked ? ' fd-near-find-on' : ''}`}>
      <ProductImage path={p.images.front} size={200} alt="" padded />
      {picked && (
        <span className="fd-near-find-tick" aria-hidden="true">
          <Check size={18} strokeWidth={3} />
        </span>
      )}
      <button type="button" className="fd-near-find-info" aria-label={T.details(p.name)} onClick={() => onOpen(p.code)}>
        <Info size={20} strokeWidth={2} aria-hidden />
      </button>
      <div className="fd-card-body">
        <h3 className="fd-card-name">
          <button type="button" className="fd-card-open" aria-pressed={picked} onClick={() => onToggle(p.code)}>
            {p.name}
          </button>
        </h3>
        {meta && <p className="fd-card-meta">{meta}</p>}
        <p className="fd-near-find-nums">
          {numsLine(item)} <small>{FT.per100}</small>
        </p>
        <p className={`fd-near-find-where${where.near ? ' fd-near-find-here' : ''}`}>
          {where.near && <MapPin size={14} strokeWidth={2.25} aria-hidden />}
          {where.text}
        </p>
      </div>
    </article>
  );
}
