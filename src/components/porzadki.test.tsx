// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BUILTIN } from '../data/exercises';
import { planById, planId } from '../data/plans';
import { freshState } from '../engine/plan';
import { buildSchedule, planStats, weekProgress } from '../engine/schedule';
import type { AppState, LogEntry } from '../types';
import { Achievements } from './Achievements';
import { ProfileView } from './Profile';
import { SessionHome } from './SessionHome';
import { SettingsView } from './views';

/*
 * Porządki UX (spec 2026-12-12-ux-porzadki): grupy i skróty na długich stronach, jedna główna
 * akcja na ekranie, następny krok tam, gdzie ciągnie do powrotu, szczegóły pod rozwijaczem.
 */

const noop = () => undefined;
const A = BUILTIN[0]!;

const entry = (date: string, reps = 10): LogEntry => ({
  date: `${date}T18:00:00.000Z`,
  workout: A.name,
  wid: A.id,
  ready: 'ok',
  items: [{ id: A.items[0]!.ex, sets: [{ reps, w: 16 }, { reps, w: 16 }], effort: 'solid' }],
});

/** Osiem treningów co drugi dzień, ostatni wczoraj. */
const withLog = (): AppState => {
  const s = freshState();
  for (let i = 8; i >= 1; i--) s.log.push(entry(`2026-10-${String(15 - i * 1).padStart(2, '0')}`));
  return s;
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-10-15T12:00:00'));
});

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

describe('ekran Dziś', () => {
  it('karta planu pokazuje postęp tygodnia: zdanie i kropkę na każdy termin', () => {
    const t = planById(planId('base', 'any', 3))!;
    const schedule = buildSchedule(t, { templateId: t.id, start: '2026-10-12', ticked: {} }, ['2026-10-12'], '2026-10-14');
    const week = weekProgress(schedule, planStats(schedule, '2026-10-14').week);
    const { container } = render(
      <SessionHome
        state={freshState()}
        today={{ kind: 'due', workout: A, late: 0, points: 10, week }}
        statsLine=""
        onStart={noop}
        onWeigh={noop}
        onWeighSkip={noop}
      />,
    );
    expect(screen.getByText('Tydzień 1 z 12 · zrobione 1 z 3')).toBeInTheDocument();
    const dots = container.querySelectorAll('.weekdots-dots i');
    expect([...dots].map((d) => d.className)).toEqual(['wd-done', 'wd-today', 'wd-future']);
    // Pełny jest jeden przycisk — start treningu.
    expect(screen.getByRole('button', { name: `Zacznij: ${A.name}` })).not.toHaveClass('ghost');
    expect(screen.getByRole('button', { name: 'Wybierz dowolny trening' })).toHaveClass('ghost');
  });

  it('bez planu kropek nie ma', () => {
    const { container } = render(
      <SessionHome state={freshState()} today={{ kind: 'none' }} statsLine="" onStart={noop} onWeigh={noop} onWeighSkip={noop} />,
    );
    expect(container.querySelector('.weekdots')).toBeNull();
  });
});

describe('Osiągnięcia', () => {
  it('„Najbliżej zdobycia” stoi zaraz pod półką, przed liczbami', () => {
    render(<Achievements state={withLog()} />);
    const names = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    const shelf = names.indexOf('Półka');
    expect(names[shelf + 1]).toBe('Najbliżej zdobycia');
    expect(names.indexOf('W liczbach')).toBeGreaterThan(shelf + 1);
  });
});

const settings = (state: AppState = freshState()) =>
  render(
    <SettingsView
      state={state}
      onFeedback={noop}
      onReminders={noop}
      onWatchSync={async () => ({ kind: 'skip' })}
      onPhoneSync={async () => ({ kind: 'skip' })}
      onToast={noop}
      onClockPref={noop}
      onCheersPref={noop}
      onIntro={noop}
      onWeights={noop}
      onStartWeight={noop}
      onExport={noop}
      onImport={noop}
      onReset={noop}
      onRecalibrate={noop}
    />,
  );

describe('Ustawienia', () => {
  it('karty stoją w nazwanych grupach, a polecenie zeszło do pomocy, nad „O aplikacji”', () => {
    settings();
    const groups = screen.getAllByRole('region').map((r) => r.getAttribute('aria-labelledby'));
    expect(groups).toEqual(['ust-look-head', 'ust-train-head', 'ust-devices-head', 'ust-data-head', 'ust-help-head', 'ust-reset-head']);

    const look = screen.getByRole('region', { name: 'Wygląd i język' });
    expect(within(look).getByRole('heading', { name: 'Wygląd' })).toBeInTheDocument();
    const train = screen.getByRole('region', { name: 'Trening' });
    expect(within(train).getByRole('heading', { name: 'Dostępne kettlebelle' })).toBeInTheDocument();
    expect(within(train).getByRole('heading', { name: 'Poziomy startowe' })).toBeInTheDocument();
    const data = screen.getByRole('region', { name: 'Twoje dane' });
    expect(within(data).getByRole('heading', { name: 'Kopia danych' })).toBeInTheDocument();

    const help = screen.getByRole('region', { name: 'Pomoc i informacje' });
    const order = within(help)
      .getAllByRole('heading', { level: 2 })
      .map((h) => h.textContent);
    expect(order.indexOf('Poleć znajomym')).toBe(order.indexOf('O aplikacji') - 1);
    expect(order.indexOf('Kontakt')).toBeLessThan(order.indexOf('Poleć znajomym'));

    expect(within(screen.getByRole('region', { name: 'Usuwanie danych' })).getByRole('button', { name: 'Usuń wszystkie dane' })).toBeInTheDocument();
  });

  it('skróty „Przejdź do” przewijają do grupy i oddają fokus jej podpisowi', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    settings();
    const nav = screen.getByRole('navigation', { name: 'Przejdź do' });
    expect(within(nav).getAllByRole('button').map((b) => b.textContent)).toEqual(['Wygląd', 'Trening', 'Urządzenia', 'Dane', 'Pomoc']);
    await user.click(within(nav).getByRole('button', { name: 'Dane' }));
    expect(scroll).toHaveBeenCalledTimes(1);
    expect(scroll.mock.contexts[0]).toBe(screen.getByRole('region', { name: 'Twoje dane' }));
    expect(document.activeElement).toHaveTextContent('Twoje dane');
  });

  it('zasady progresji czekają pod rozwijaczem, a przyciski kart są obrysowane', () => {
    settings();
    const how = screen.getByRole('heading', { name: 'Jak działa progresja' }).closest<HTMLElement>('.grp')!;
    const more = how.querySelector('details')!;
    expect(more).not.toHaveAttribute('open');
    expect(within(more).getByText('Pokaż 9 zasad')).toBeInTheDocument();
    expect(within(more).getByText(/Poziom z pomiaru, nie z tabelki/)).not.toBeVisible();
    for (const name of ['Zapisz listę', 'Eksportuj plik', 'Pobierz plik .xlsx', 'Zobacz plakat'])
      expect(screen.getByRole('button', { name })).toHaveClass('ghost');
  });
});

describe('Profil', () => {
  const profile = (state: AppState) =>
    render(
      <ProfileView
        state={state}
        onAvatar={noop}
        onWeight={noop}
        onHeight={noop}
        onDeleteWeight={noop}
        onMeasures={noop}
        onDeleteMeasures={noop}
        onToast={noop}
      />,
    );

  it('grupy ze skrótami, a historia zaczyna od pięciu ostatnich treningów', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    profile(withLog());
    const nav = screen.getByRole('navigation', { name: 'Przejdź do' });
    expect(within(nav).getAllByRole('button').map((b) => b.textContent)).toEqual(['Ciało', 'Ruch', 'Ćwiczenia', 'Historia', 'Więcej']);
    expect(within(screen.getByRole('region', { name: 'Ciało' })).getByRole('heading', { name: 'Sylwetka' })).toBeInTheDocument();
    expect(within(screen.getByRole('region', { name: 'Więcej' })).getByRole('heading', { name: 'Poleć znajomym' })).toBeInTheDocument();

    const history = screen.getByRole('region', { name: 'Historia treningów' });
    expect(history.querySelectorAll('.h-item')).toHaveLength(5);
    await user.click(within(history).getByRole('button', { name: 'Pokaż całą historię (8)' }));
    expect(history.querySelectorAll('.h-item')).toHaveLength(8);
  });
});
