import type { Session } from '../types';
import { blockDone } from './clock';
import type { Step } from './steps';

/**
 * Chwile na małpi okrzyk (`src/cheers.ts`): koniec części treningu i koniec całego treningu.
 *
 * Koniec części to ten sam koniec, który trafia do dziennika (`settlePart` w `clock.ts`) —
 * w prowadzeniu i w widoku listy, po ostatniej serii albo po pominięciu reszty części. Część
 * pominięta w całości, zanim się zaczęła, końca nie ma, więc i okrzyku.
 *
 * Porównujemy stan przed i po zmianie, a nie liczymy końców: otwarcie aplikacji z sesją, w której
 * części już się skończyły, nie krzyczy wstecz, a cofnięcie i ponowny zapis tej samej serii nie
 * krzyczy drugi raz.
 */
export interface PartsSnapshot {
  /** Sesja, do której należy stan (`Session.started`) — inna sesja to nowy początek. */
  session: string;
  /** Bloki z zapisanym końcem. */
  ended: number[];
  /** Nic już nie czeka w żadnej części, a któraś się wydarzyła. */
  allDone: boolean;
}

export function partsSnapshot(s: Session, steps: readonly Step[]): PartsSnapshot {
  const parts = s.clock?.parts ?? {};
  const ended = Object.entries(parts)
    .filter(([, p]) => p.end !== undefined)
    .map(([b]) => Number(b))
    .sort((a, b) => a - b);
  const blocks = [...new Set(steps.map((st) => st.block))];
  const allDone = ended.length > 0 && blocks.length > 0 && blocks.every((b) => blockDone(steps, s, b));
  return { session: s.started, ended, allDone };
}

export type CheerMoment = { kind: 'part' | 'finale'; blocks: number[] };

/**
 * Okrzyk po zmianie z `prev` na `now`. `heard` — bloki tej sesji, po których okrzyk już padł
 * (części otwarte cofnięciem i zamknięte znów milczą). Finał zamiast okrzyku części, gdy ta część
 * kończy cały trening.
 */
export function cheerMoment(prev: PartsSnapshot | null, now: PartsSnapshot, heard: ReadonlySet<number>): CheerMoment | null {
  if (!prev || prev.session !== now.session) return null;
  const fresh = now.ended.filter((b) => !prev.ended.includes(b) && !heard.has(b));
  if (!fresh.length) return null;
  return { kind: now.allDone ? 'finale' : 'part', blocks: fresh };
}
