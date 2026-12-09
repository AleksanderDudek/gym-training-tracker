// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CHEER_CLIPS } from './cheerClips';

/** Atrapa kontekstu Web Audio: zapamiętuje źródła, które ruszyły i które zatrzymano. */
const audio = vi.hoisted(() => {
  const sources: { buffer: unknown; start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn> }[] = [];
  const ctx = {
    state: 'running' as string,
    destination: {},
    resume: vi.fn(async () => {
      ctx.state = 'running';
    }),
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
}));

const parts = CHEER_CLIPS.filter((c) => c.kind === 'part').map((c) => c.id);

beforeEach(() => {
  localStorage.clear();
  audio.on = true;
  audio.sources.length = 0;
  audio.ctx.state = 'running';
  audio.ctx.resume.mockClear();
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
    const { refill, without } = await import('./cheers');
    let bag = { left: [] as string[], last: null as string | null };
    const heard: string[] = [];
    for (let i = 0; i < parts.length * 30; i++) {
      bag = refill(bag, parts);
      const id = bag.left[0]!;
      heard.push(id);
      bag = without(bag, id);
    }
    for (let i = 0; i < heard.length; i += parts.length) expect(new Set(heard.slice(i, i + parts.length)).size).toBe(parts.length);
    for (let i = 1; i < heard.length; i++) expect(heard[i]).not.toBe(heard[i - 1]);
  });

  it('okrzyk usunięty z aplikacji znika z zapamiętanego worka', async () => {
    const { refill } = await import('./cheers');
    expect(refill({ left: ['part-dawno-usuniety', parts[2]!], last: null }, parts).left).toEqual([parts[2]]);
  });

  it('zepsuty zapis worka — losuje od nowa zamiast się wywrócić', async () => {
    localStorage.setItem('gt-cheers', JSON.stringify({ part: { left: 'nie lista' }, finale: 7 }));
    const { cheer } = await import('./cheers');
    expect(await cheer('part')).toBe(true);
    expect(await cheer('finale')).toBe(true);
  });
});

describe('odtwarzanie', () => {
  it('koniec części: plik okrzyku części, start dźwięku i krótka wibracja', async () => {
    const { cheer } = await import('./cheers');
    expect(await cheer('part')).toBe(true);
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

  it('przed pierwszym stuknięciem — tylko wibracja, bez pobierania', async () => {
    audio.on = false;
    const { cheer } = await import('./cheers');
    expect(await cheer('part')).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
    expect(navigator.vibrate).toHaveBeenCalled();
  });

  it('dźwięk wznawiany tym samym stuknięciem (pierwszy zapis w liście) — okrzyk czeka i gra', async () => {
    audio.ctx.state = 'suspended';
    const { cheer } = await import('./cheers');
    expect(await cheer('part')).toBe(true);
    expect(audio.ctx.resume).toHaveBeenCalled();
    expect(audio.sources[0]!.start).toHaveBeenCalled();
  });

  it('dźwięk nie ruszył — cisza, a okrzyk zostaje w worku na następny raz', async () => {
    audio.ctx.state = 'interrupted';
    audio.ctx.resume.mockImplementationOnce(() => new Promise(() => undefined));
    const { cheer } = await import('./cheers');
    expect(await cheer('part')).toBe(false);
    expect(audio.sources).toHaveLength(0);
    const missed = String(vi.mocked(fetch).mock.calls[0]![0]);
    audio.ctx.state = 'running';
    expect(await cheer('part')).toBe(true);
    // Zagrał ten sam okrzyk, już wczytany — bez drugiego pobrania.
    const bags = JSON.parse(localStorage.getItem('gt-cheers')!) as { part: { last: string } };
    expect(missed.endsWith(`/${bags.part.last}.mp3`)).toBe(true);
    expect(vi.mocked(fetch).mock.calls.map((c) => String(c[0])).filter((u) => u === missed)).toHaveLength(1);
  });

  it('plik, który nie przyszedł — cisza zamiast okrzyku po czasie; następny okrzyk już gra', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response('nie ma', { status: 404 }));
    const { cheer } = await import('./cheers');
    expect(await cheer('part')).toBe(false);
    expect(audio.sources).toHaveLength(0);
    expect(await cheer('part')).toBe(true);
  });

  it('wczytanie z wyprzedzeniem: następny okrzyk każdego rodzaju, zagrany bez drugiego pobrania', async () => {
    const { preloadCheers, cheer } = await import('./cheers');
    preloadCheers();
    await vi.waitFor(() => expect(audio.ctx.decodeAudioData).toHaveBeenCalledTimes(2));
    const ready = vi.mocked(fetch).mock.calls.map((c) => String(c[0]));
    await cheer('part');
    const urls = vi.mocked(fetch).mock.calls.map((c) => String(c[0]));
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.slice(0, 2)).toEqual(ready);
  });
});

describe('finał', () => {
  const S = '2026-12-09T18:00:00.000Z';

  it('raz na sesję — „Zamknij trening” po finale z ostatniej części nie gra drugiego', async () => {
    const { cheerFinale } = await import('./cheers');
    await cheerFinale(S);
    await cheerFinale(S);
    expect(audio.sources).toHaveLength(1);
    await cheerFinale('2026-12-10T18:00:00.000Z');
    expect(audio.sources).toHaveLength(2);
  });

  it('finał, który nie zagrał, nie jest zapamiętany — gra przy zamknięciu treningu', async () => {
    audio.on = false;
    const { cheerFinale } = await import('./cheers');
    await cheerFinale(S);
    audio.on = true;
    await cheerFinale(S);
    expect(audio.sources).toHaveLength(1);
  });

  it('dwa finały naraz (koniec ostatniej części i zamknięcie) — jeden', async () => {
    const { cheerFinale } = await import('./cheers');
    await Promise.all([cheerFinale(S), cheerFinale(S)]);
    expect(audio.sources).toHaveLength(1);
  });
});
