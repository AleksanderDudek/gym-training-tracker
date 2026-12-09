import { useEffect, useRef } from 'react';
import { cheer, finaleDone, markFinale, preloadCheers } from './cheers';
import { BUILTIN } from './data/exercises';
import { cheerMoment, partsSnapshot } from './engine/cheerMoments';
import type { PartsSnapshot } from './engine/cheerMoments';
import { sessionSteps } from './engine/steps';
import type { AppState, Workout } from './types';

/** Trening trwającej sesji z dzisiejszymi zamianami — tak jak `current` w `App.tsx`. */
function sessionWorkout(state: AppState): Workout | undefined {
  const s = state.session;
  if (!s) return undefined;
  const planned = [...BUILTIN, ...state.workouts].find((w) => w.id === s.workout);
  const swap = s.swap;
  return planned && swap ? { ...planned, items: planned.items.map((i) => ({ ...i, ex: swap[i.ex] ?? i.ex })) } : planned;
}

/**
 * Małpie okrzyki (`cheers.ts`): po każdej skończonej części, a gdy ta kończy cały trening — finał.
 * Stan części przed i po zmianie (`engine/cheerMoments.ts`), więc widok prowadzony i lista krzyczą
 * tak samo, a otwarcie aplikacji w środku treningu nie krzyczy wstecz. `null` — dane się wczytują.
 */
export function useCheers(state: AppState | null): void {
  const on = state?.cfg.cheers !== false;
  const before = useRef<PartsSnapshot | null>(null);
  const heard = useRef<{ session: string; blocks: Set<number> } | null>(null);

  useEffect(() => {
    const s = state?.session;
    const w = state && sessionWorkout(state);
    if (!state || !s || !w) {
      before.current = null;
      return;
    }
    const now = partsSnapshot(s, sessionSteps(state, w));
    if (heard.current?.session !== s.started) heard.current = { session: s.started, blocks: new Set(now.ended) };
    const moment = cheerMoment(before.current, now, heard.current.blocks);
    before.current = now;
    if (!moment) return;
    moment.blocks.forEach((b) => heard.current!.blocks.add(b));
    if (!on) return;
    if (moment.kind === 'finale') {
      if (finaleDone(s.started)) return;
      markFinale(s.started);
    }
    void cheer(moment.kind);
  }, [state, on]);

  // Następny okrzyk czeka zdekodowany od początku treningu (po „Zaczynam” albo pierwszym zapisie w liście).
  const started = state?.session?.started;
  const timed = !!state?.session?.clock;
  useEffect(() => {
    if (started && timed && on) preloadCheers();
  }, [started, timed, on]);
}
