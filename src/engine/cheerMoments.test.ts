import { describe, expect, it } from 'vitest';
import { BUILTIN } from '../data/exercises';
import type { AppState, Session } from '../types';
import { cheerMoment, partsSnapshot } from './cheerMoments';
import { settlePart } from './clock';
import { freshState } from './plan';
import { sessionSteps } from './steps';

const W = BUILTIN[0]!;
const T0 = Date.parse('2026-12-09T18:00:00Z');

function start(): { state: AppState; s: Session } {
  const state = freshState();
  const s: Session = { workout: W.id, started: new Date(T0).toISOString(), ready: 'ok', res: {}, done: {}, skip: {}, clock: { begin: T0, parts: { 1: { start: T0 } } } };
  state.session = s;
  return { state, s };
}

const steps = (state: AppState) => sessionSteps(state, W);
const blocks = (state: AppState) => [...new Set(steps(state).map((st) => st.block))];

/** Część skończona tak jak w aplikacji: ćwiczenia zamknięte, potem rozliczenie zegara. */
function finish(state: AppState, block: number, at: number) {
  const s = state.session!;
  for (const st of steps(state)) if (st.block === block) s.done[st.ex] = true;
  settlePart(s, steps(state), block, at);
}

describe('chwile na małpi okrzyk', () => {
  it('trening ma kilka części — inaczej test nie sprawdza finału', () => {
    expect(blocks(start().state).length).toBeGreaterThan(1);
  });

  it('koniec części — okrzyk części; koniec ostatniej — finał', () => {
    const { state } = start();
    const heard = new Set<number>();
    let before = partsSnapshot(state.session!, steps(state));
    const all = blocks(state);
    all.forEach((b, i) => {
      finish(state, b, T0 + (i + 1) * 60_000);
      const now = partsSnapshot(state.session!, steps(state));
      const m = cheerMoment(before, now, heard);
      expect(m).toEqual({ kind: i === all.length - 1 ? 'finale' : 'part', blocks: [b] });
      m!.blocks.forEach((x) => heard.add(x));
      before = now;
    });
  });

  it('otwarcie aplikacji w środku treningu nie krzyczy za części skończone wcześniej', () => {
    const { state } = start();
    finish(state, 1, T0 + 60_000);
    expect(cheerMoment(null, partsSnapshot(state.session!, steps(state)), new Set())).toBeNull();
  });

  it('część otwarta cofnięciem i zamknięta znów — bez drugiego okrzyku', () => {
    const { state } = start();
    const before = partsSnapshot(state.session!, steps(state));
    finish(state, 1, T0 + 60_000);
    const after = partsSnapshot(state.session!, steps(state));
    expect(cheerMoment(before, after, new Set())?.kind).toBe('part');
    // Cofnięcie: koniec schodzi; ponowne zamknięcie: koniec wraca — ale ta część już miała okrzyk.
    const reopened = { ...after, ended: [] };
    expect(cheerMoment(reopened, after, new Set([1]))).toBeNull();
  });

  it('część pominięta w całości, zanim się zaczęła — bez okrzyku (nic się w niej nie wydarzyło)', () => {
    const { state } = start();
    const s = state.session!;
    const second = blocks(state)[1]!;
    const before = partsSnapshot(s, steps(state));
    for (const st of steps(state)) if (st.block === second) s.skip[st.ex] = true;
    settlePart(s, steps(state), second, T0 + 60_000);
    expect(cheerMoment(before, partsSnapshot(s, steps(state)), new Set())).toBeNull();
  });

  it('inna sesja — nowy początek, bez okrzyku', () => {
    const { state } = start();
    const before = partsSnapshot(state.session!, steps(state));
    state.session!.started = new Date(T0 + 86_400_000).toISOString();
    finish(state, 1, T0 + 86_460_000);
    expect(cheerMoment(before, partsSnapshot(state.session!, steps(state)), new Set())).toBeNull();
  });
});
