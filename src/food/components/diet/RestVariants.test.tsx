// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Food } from '../../diet/foods';
import type { RestVariant } from '../../diet/suggest';
import { RestVariants } from './RestVariants';

const food = (key: string, kcal: number, protein: number): Food => ({
  key,
  name: key,
  detail: '',
  source: 'custom',
  amountLabel: '1 porcja',
  nutrients: { kcal, protein, carbs: 20, fat: 10 },
  per100: null,
  grams: null,
  stores: [],
  atHome: true,
  role: kcal >= 350 ? 'main' : 'light',
});

const variant = (...foods: Food[]): RestVariant => ({
  meals: foods.map((f, i) => ({
    slot: i ? 'kolacja' : 'obiad',
    suggestion: { food: f, score: 1, best: false, fit: { level: 'great', reason: 'pasuje' }, reasons: [], where: 'masz w domu' },
  })),
  kcal: foods.reduce((n, f) => n + f.nutrients.kcal, 0),
  protein: foods.reduce((n, f) => n + (f.nutrients.protein ?? 0), 0),
});

const VARIANTS = [
  variant(food('Kurczak z ryżem', 620, 52), food('Twaróg z chlebem', 480, 40)),
  variant(food('Makaron z indykiem', 690, 48), food('Skyr z owocami', 300, 25)),
  variant(food('Leniwe', 640, 45), food('Kefir z bułką', 380, 20)),
];

describe('„Reszta dnia” — warianty', () => {
  it('pierwszy wariant otwarty, kolejne zwinięte do swojej sumy i otwierane stuknięciem', async () => {
    const user = userEvent.setup();
    const onLog = vi.fn();
    render(<RestVariants variants={VARIANTS} left={{ kcal: 1100, protein: 90 }} onLog={onLog} />);

    const first = screen.getByRole('region', { name: 'Wariant 1' });
    expect(within(first).queryByRole('group')).toBeNull();
    expect(within(first).getByRole('button', { name: /Kurczak z ryżem/ })).toBeVisible();

    const second = screen.getByRole('region', { name: 'Wariant 2' });
    const head = within(second).getByText('Wariant 2').closest('summary')!;
    // Suma widać bez rozwijania — da się porównać warianty jednym spojrzeniem.
    expect(head).toHaveTextContent(/^Wariant 2 · 990 kcal z 1100 kcal · 73 g białka \(z 90\)$/);
    expect(within(second).getByRole('button', { name: /Makaron z indykiem/ })).not.toBeVisible();

    await user.click(head);
    await user.click(within(second).getByRole('button', { name: /Makaron z indykiem/ }));
    expect(onLog).toHaveBeenCalledWith(VARIANTS[1]!.meals[0]!.suggestion.food);
    expect(screen.getByRole('region', { name: 'Wariant 3' }).querySelector('details')).not.toHaveAttribute('open');
  });
});
