// @vitest-environment jsdom
import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BUILTIN } from './data/exercises';
import { settlePart } from './engine/clock';
import { freshState } from './engine/plan';
import { sessionSteps } from './engine/steps';
import type { AppState } from './types';
import { useCheers } from './useCheers';

const cheers = vi.hoisted(() => ({
  cheer: vi.fn(async () => undefined),
  preloadCheers: vi.fn(),
  finale: new Set<string>(),
}));
vi.mock('./cheers', () => ({
  cheer: cheers.cheer,
  preloadCheers: cheers.preloadCheers,
  finaleDone: (s: string) => cheers.finale.has(s),
  markFinale: (s: string) => cheers.finale.add(s),
}));

const W = BUILTIN[0]!;
const T0 = Date.parse('2026-12-09T18:00:00Z');

function training(): AppState {
  const state = freshState();
  state.session = { workout: W.id, started: new Date(T0).toISOString(), ready: 'ok', res: {}, done: {}, skip: {}, clock: { begin: T0, parts: { 1: { start: T0 } } } };
  return state;
}

/** Nowy stan (jak `commit` w aplikacji) ze skończoną częścią `block`. */
function finished(prev: AppState, block: number): AppState {
  const next = structuredClone(prev);
  const steps = sessionSteps(next, W);
  for (const st of steps) if (st.block === block) next.session!.done[st.ex] = true;
  settlePart(next.session!, steps, block, T0 + block * 60_000);
  return next;
}

const blocks = (s: AppState) => [...new Set(sessionSteps(s, W).map((st) => st.block))];

beforeEach(() => {
  cheers.cheer.mockClear();
  cheers.preloadCheers.mockClear();
  cheers.finale.clear();
});

describe('małpie okrzyki w trakcie treningu', () => {
  it('po każdej części okrzyk, po ostatniej — finał (raz); okrzyki czekają wczytane od startu', () => {
    let state = training();
    const { rerender } = renderHook((s: AppState) => useCheers(s), { initialProps: state });
    expect(cheers.preloadCheers).toHaveBeenCalled();
    const all = blocks(state);
    all.forEach((b, i) => {
      state = finished(state, b);
      rerender(state);
      expect(cheers.cheer).toHaveBeenLastCalledWith(i === all.length - 1 ? 'finale' : 'part');
    });
    expect(cheers.cheer).toHaveBeenCalledTimes(all.length);
    expect(cheers.finale.has(state.session!.started)).toBe(true);
  });

  it('wyłączone w ustawieniach — cisza i nic nie wczytuje', () => {
    let state = training();
    state.cfg.cheers = false;
    const { rerender } = renderHook((s: AppState) => useCheers(s), { initialProps: state });
    state = finished(state, 1);
    rerender(state);
    expect(cheers.cheer).not.toHaveBeenCalled();
    expect(cheers.preloadCheers).not.toHaveBeenCalled();
  });

  it('aplikacja otwarta w środku treningu — bez okrzyku za części skończone wcześniej', () => {
    const state = finished(training(), 1);
    const { rerender } = renderHook((s: AppState) => useCheers(s), { initialProps: state });
    rerender(structuredClone(state));
    expect(cheers.cheer).not.toHaveBeenCalled();
  });

  it('cofnięcie serii i ponowne zamknięcie części — bez drugiego okrzyku', () => {
    let state = training();
    const { rerender } = renderHook((s: AppState) => useCheers(s), { initialProps: state });
    state = finished(state, 1);
    rerender(state);
    // Cofnięcie: ćwiczenia otwarte, koniec części zdjęty.
    const undone = structuredClone(state);
    undone.session!.done = {};
    settlePart(undone.session!, sessionSteps(undone, W), 1, T0 + 120_000);
    rerender(undone);
    rerender(finished(undone, 1));
    expect(cheers.cheer).toHaveBeenCalledTimes(1);
  });

  it('dane jeszcze się wczytują (stan null) — nic się nie dzieje', () => {
    renderHook(() => useCheers(null));
    expect(cheers.cheer).not.toHaveBeenCalled();
  });
});
