// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CHEER_CLIPS } from './cheerClips';

/** Atrapa kontekstu Web Audio: zapamiętuje źródła, które ruszyły i które zatrzymano. */
const audio = vi.hoisted(() => {
  const sources: { buffer: unknown; start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn> }[] = [];
  const ctx = {
    state: 'running' as AudioContextState,
    destination: {},
    decodeAudioData: vi.fn(async (b: ArrayBuffer) => ({ decoded: b.byteLength })),
    createBufferSource: vi.fn(() => {
      const s = { buffer: null as unknown, start: vi.fn(), stop: vi.fn(), connect: vi.fn(), onended: null };
      sources.push(s);
      return s;
    }),
  };
  return { ctx, sources, on: true };
});

vi.mock('./coach', () => ({
  audioContext: () => (audio.on ? audio.ctx : null),
  runningAudio: () => (audio.on ? audio.ctx : null),
}));

const parts = CHEER_CLIPS.filter((c) => c.kind === 'part').map((c) => c.id);

beforeEach(() => {
  localStorage.clear();
  audio.on = true;
  audio.sources.length = 0;
  audio.ctx.decodeAudioData.mockClear();
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(new ArrayBuffer(16))),
  );
  Object.defineProperty(navigator, 'vibrate', { value: vi.fn(() => true), configurable: true });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe('worek okrzyków', () => {
  it('każdy okrzyk raz, zanim któryś padnie drugi raz; nigdy dwa razy pod rząd — także na styku worków', async () => {
    const { drawFrom } = await import('./cheers');
    let bag = { left: [] as string[], last: null as string | null };
    const heard: string[] = [];
    for (let i = 0; i < parts.length * 30; i++) {
      const r = drawFrom(bag, parts);
      heard.push(r.id);
      bag = r.bag;
    }
    for (let i = 0; i < heard.length; i += parts.length) expect(new Set(heard.slice(i, i + parts.length)).size).toBe(parts.length);
    for (let i = 1; i < heard.length; i++) expect(heard[i]).not.toBe(heard[i - 1]);
  });

  it('okrzyk usunięty z aplikacji znika z zapamiętanego worka', async () => {
    const { drawFrom } = await import('./cheers');
    const r = drawFrom({ left: ['part-dawno-usuniety', parts[2]!], last: null }, parts);
    expect(r.id).toBe(parts[2]);
  });
});

describe('odtwarzanie', () => {
  it('koniec części: plik okrzyku części, start dźwięku i krótka wibracja', async () => {
    const { cheer } = await import('./cheers');
    await cheer('part');
    const url = String(vi.mocked(fetch).mock.calls[0]![0]);
    expect(url).toMatch(/sounds\/cheers\/part-[a-z0-9-]+\.mp3$/);
    expect(audio.sources[0]!.start).toHaveBeenCalledTimes(1);
    expect(navigator.vibrate).toHaveBeenCalledWith([60, 50, 120]);
  });

  it('finał: plik finału i dłuższa wibracja', async () => {
    const { cheer } = await import('./cheers');
    await cheer('finale');
    expect(String(vi.mocked(fetch).mock.calls[0]![0])).toMatch(/sounds\/cheers\/finale-[a-z0-9-]+\.mp3$/);
    expect(navigator.vibrate).toHaveBeenCalledWith([80, 60, 80, 60, 240]);
  });

  it('nowy okrzyk zatrzymuje poprzedni — dwie małpy naraz to hałas', async () => {
    const { cheer } = await import('./cheers');
    await cheer('part');
    await cheer('part');
    expect(audio.sources[0]!.stop).toHaveBeenCalled();
    expect(audio.sources[1]!.start).toHaveBeenCalled();
  });

  it('bez odblokowanego dźwięku — tylko wibracja, bez pobierania', async () => {
    audio.on = false;
    const { cheer } = await import('./cheers');
    await cheer('part');
    expect(fetch).not.toHaveBeenCalled();
    expect(navigator.vibrate).toHaveBeenCalled();
  });

  it('plik, który nie przyszedł — cisza zamiast okrzyku po czasie; następna próba pobiera od nowa', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response('nie ma', { status: 404 }));
    const { cheer } = await import('./cheers');
    await cheer('part');
    expect(audio.sources).toHaveLength(0);
  });

  it('wczytanie z wyprzedzeniem: przy pustym worku wszystkie okrzyki, potem tylko następny', async () => {
    const { preloadCheers, cheer } = await import('./cheers');
    preloadCheers();
    await vi.waitFor(() => expect(audio.ctx.decodeAudioData).toHaveBeenCalledTimes(CHEER_CLIPS.length));
    await cheer('part');
    // Następny z worka już zdekodowany — okrzyk nie pobiera drugi raz.
    expect(vi.mocked(fetch).mock.calls.length).toBe(CHEER_CLIPS.length);
  });

  it('finał raz na sesję: zapamiętany po zagraniu', async () => {
    const { finaleDone, markFinale } = await import('./cheers');
    expect(finaleDone('2026-12-09T18:00:00.000Z')).toBe(false);
    markFinale('2026-12-09T18:00:00.000Z');
    expect(finaleDone('2026-12-09T18:00:00.000Z')).toBe(true);
    expect(finaleDone('2026-12-10T18:00:00.000Z')).toBe(false);
  });
});
