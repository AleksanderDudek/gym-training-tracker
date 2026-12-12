import { Check, Shuffle } from 'lucide-react';
import { text } from '../../../i18n';
import type { Food } from '../../diet/foods';
import { slotLabel, type RestVariant } from '../../diet/suggest';
import { formatNumber } from '../../lib/format';
import { DT } from './dietText';
import { useKcalShown } from './kcalShown';
import { FitBadge, MacroLine } from './SuggestionList';

const T = text({
  pl: {
    variant: (n: number) => `Wariant ${n}`,
    of: (kcal: string, left: string, protein: string) => ` · ${kcal} z ${left} · ${protein} g białka`,
    ofPlain: (protein: string) => ` · ${protein} g białka`,
    ofProtein: (left: string) => ` (z ${left})`,
    reroll: 'Inne warianty',
  },
  en: {
    variant: (n: number) => `Option ${n}`,
    of: (kcal: string, left: string, protein: string) => ` · ${kcal} of ${left} · ${protein} g protein`,
    ofPlain: (protein: string) => ` · ${protein} g protein`,
    ofProtein: (left: string) => ` (of ${left})`,
    reroll: 'Other options',
  },
});

interface Props {
  variants: RestVariant[];
  /** What is left of the day, kcal and protein — each variant says how close it lands. */
  left: { kcal: number; protein: number };
  /** „Zjedzone” on a meal; without it the list is only to read (the bigger-meal sheet). */
  onLog?: (food: Food) => void;
  onReroll?: () => void;
}

const kcal = (n: number) => `${formatNumber(Math.round(n), 0)} kcal`;

/**
 * „Reszta dnia”: kilka zestawów posiłków na to, co zostało — każdy z porami dnia i sumą wobec
 * reszty („980 z 1000 kcal, 85 g białka”). Posiłki w zestawie są dobrane tak, żeby suma trafiła
 * w resztę: każdy kolejny dostaje to, co zostało po poprzednich (`restOfDay`). Bez liczenia
 * kalorii suma mówi tylko o białku.
 */
export function RestVariants({ variants, left, onLog, onReroll }: Props) {
  const shown = useKcalShown();
  if (!variants.length) return null;
  return (
    <div className="fd-diet-rest">
      {variants.map((v, i) => {
        const head = (
          <>
            <b>{T.variant(i + 1)}</b>
            {shown ? T.of(kcal(v.kcal), kcal(left.kcal), formatNumber(v.protein, 0)) : T.ofPlain(formatNumber(v.protein, 0))}
            {left.protein > 0 && T.ofProtein(formatNumber(Math.round(left.protein), 0))}
          </>
        );
        const meals = (
          <ul className="fd-diet-list">
            {v.meals.map(({ slot, suggestion: s }) => {
              return (
                // Jedzenie w wariancie się nie powtarza, pora tak — „Dodatkowo” bywa kilka razy.
                <li key={s.food.key} className="fd-diet-row">
                  <div className="fd-diet-row-main">
                    <p className="fd-diet-group">{slotLabel(slot)}</p>
                    <p className="fd-diet-name">
                      {s.food.name} <FitBadge fit={s.fit} />
                    </p>
                    <p className="fd-diet-meta">
                      <MacroLine food={s.food} /> · {s.food.amountLabel}
                      {s.where && <> · {s.where}</>}
                    </p>
                  </div>
                  {onLog && (
                    <button
                      type="button"
                      className="btn ghost sm fd-diet-act"
                      onClick={() => onLog(s.food)}
                      aria-label={DT.ateFood(s.food.name)}
                    >
                      <Check size={20} strokeWidth={2} aria-hidden /> {DT.ate}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        );
        return (
          <section key={v.meals.map((m) => m.suggestion.food.key).join('|')} className="fd-diet-restvar" aria-label={T.variant(i + 1)}>
            {/*
              Pierwszy wariant otwarty, kolejne zwinięte do swojej sumy (prawo Hicka): jedna propozycja
              do wzięcia od razu, inne do porównania jednym spojrzeniem na nagłówki i rozwinięcia na życzenie.
            */}
            {i === 0 ? (
              <>
                <p className="fd-diet-resthead">{head}</p>
                {meals}
              </>
            ) : (
              <details className="fd-diet-restmore">
                <summary className="fd-diet-resthead">{head}</summary>
                {meals}
              </details>
            )}
          </section>
        );
      })}
      {onReroll && (
        <button type="button" className="btn ghost sm fd-diet-reroll" onClick={onReroll}>
          <Shuffle size={20} strokeWidth={2} aria-hidden /> {T.reroll}
        </button>
      )}
    </div>
  );
}
