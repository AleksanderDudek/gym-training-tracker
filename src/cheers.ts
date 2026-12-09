/**
 * Małpie okrzyki: po każdej skończonej części treningu krótki, na koniec treningu dłuższy finał.
 *
 * - **Dźwięk** — przez kontekst Web Audio z `coach.ts`, ten sam co sygnał końca przerwy. Odblokowany
 *   stuknięciem („Zaczynam”, „Zrobione”, zapis w liście) gra potem bez stuknięcia — także na iPhonie,
 *   gdzie zwykły `<audio>` poza stuknięciem milczy. Przycisk wyciszenia iPhone'a ucisza go jak
 *   każdy dźwięk strony.
 * - **Kolejność** — worek: każdy okrzyk raz, zanim któryś padnie znów, i nigdy dwa razy pod rząd
 *   (też na styku worków). Worek przechodzi na następny trening (`localStorage`).
 * - **Bez opóźnień** — następny okrzyk każdego rodzaju czeka zdekodowany. Plik, który nie przyszedł
 *   w ciągu chwili (słaby zasięg, pierwsze uruchomienie), przepada: okrzyk po kilku sekundach
 *   brzmiałby jak pomyłka, a nie nagroda.
 */
import { CHEER_CLIPS, cheerUrl } from './cheerClips';
import type { CheerKind } from './cheerClips';
import { audioContext, runningAudio } from './coach';

const BAG_KEY = 'gt-cheers';
const FINALE_KEY = 'gt-cheer-finale';
/** Dłużej nie czekamy na plik — później okrzyk już nie pasuje do chwili. */
const LOAD_WAIT_MS = 1500;

const idsOf = (kind: CheerKind): string[] => CHEER_CLIPS.filter((c) => c.kind === kind).map((c) => c.id);

interface Bag {
  left: string[];
  last: string | null;
}

/**
 * Następny okrzyk z worka. Pusty worek napełnia się od nowa w losowej kolejności; pierwszy z nowego
 * worka nie może być ostatnim ze starego. Zwraca wybrany i worek po nim.
 */
export function drawFrom(bag: Bag, all: readonly string[], rand: () => number = Math.random): { id: string; bag: Bag } {
  let left = bag.left.filter((id) => all.includes(id));
  if (!left.length) {
    left = [...all];
    for (let i = left.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [left[i], left[j]] = [left[j]!, left[i]!];
    }
    if (left.length > 1 && left[0] === bag.last) left.push(left.shift()!);
  }
  const [id, ...rest] = left as [string, ...string[]];
  return { id, bag: { left: rest, last: id } };
}

function readBags(): Partial<Record<CheerKind, Bag>> {
  try {
    const v = JSON.parse(localStorage.getItem(BAG_KEY) ?? '{}') as unknown;
    return v && typeof v === 'object' ? (v as Partial<Record<CheerKind, Bag>>) : {};
  } catch {
    return {};
  }
}

function writeBags(bags: Partial<Record<CheerKind, Bag>>): void {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(bags));
  } catch {
    // Bez pamięci worek zaczyna się od nowa przy następnym uruchomieniu — nic poza tym.
  }
}

const emptyBag = (): Bag => ({ left: [], last: null });

/** Wyjmuje następny okrzyk z worka — z wyprzedzeniem wczytany jest właśnie ten (`preloadCheers`). */
function take(kind: CheerKind): string {
  const bags = readBags();
  const next = drawFrom(bags[kind] ?? emptyBag(), idsOf(kind));
  bags[kind] = next.bag;
  writeBags(bags);
  return next.id;
}

const buffers = new Map<string, Promise<AudioBuffer | null>>();

function load(ctx: AudioContext, id: string): Promise<AudioBuffer | null> {
  let p = buffers.get(id);
  if (!p) {
    p = fetch(cheerUrl(import.meta.env.BASE_URL, id))
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((b) => (b ? ctx.decodeAudioData(b) : null))
      .catch(() => null);
    // Nieudane wczytanie nie zostaje w pamięci — następna próba pobiera od nowa.
    void p.then((b) => {
      if (!b) buffers.delete(id);
    });
    buffers.set(id, p);
  }
  return p;
}

/** Wczytuje następny okrzyk każdego rodzaju, żeby zagrał od razu. Bez kontekstu (przed pierwszym stuknięciem) — nic. */
export function preloadCheers(): void {
  const ctx = audioContext();
  if (!ctx) return;
  for (const kind of ['part', 'finale'] as const) {
    const bag = readBags()[kind];
    // Pusty worek wylosuje dopiero przy okrzyku — wczytujemy wtedy wszystkie z tego rodzaju (kilkadziesiąt KB).
    if (bag?.left.length) void load(ctx, bag.left[0]!);
    else idsOf(kind).forEach((id) => void load(ctx, id));
  }
}

let playing: AudioBufferSourceNode | null = null;

/** Okrzyk końca części (`part`) albo treningu (`finale`). Bez odblokowanego dźwięku — tylko wibracja. */
export async function cheer(kind: CheerKind): Promise<void> {
  try {
    navigator.vibrate?.(kind === 'finale' ? [80, 60, 80, 60, 240] : [60, 50, 120]);
  } catch {
    /* brak wibracji */
  }
  const ctx = runningAudio();
  if (!ctx) return;
  const id = take(kind);
  const buffer = await Promise.race([load(ctx, id), new Promise<null>((r) => window.setTimeout(() => r(null), LOAD_WAIT_MS))]);
  if (!buffer || ctx.state !== 'running') return;
  // Nowy okrzyk zastępuje poprzedni — dwie małpy naraz to już hałas.
  try {
    playing?.stop();
  } catch {
    /* już skończył */
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.connect(ctx.destination);
  src.onended = () => {
    if (playing === src) playing = null;
  };
  playing = src;
  src.start();
  preloadCheers();
}

/** Odsłuch w Ustawieniach: okrzyk końca części, wołany prosto ze stuknięcia. */
export function previewCheer(): void {
  void cheer('part');
}

/** Finał tej sesji już był (koniec ostatniej części) — „Zamknij trening” go nie powtarza. */
export function finaleDone(session: string): boolean {
  try {
    return localStorage.getItem(FINALE_KEY) === session;
  } catch {
    return false;
  }
}

export function markFinale(session: string): void {
  try {
    localStorage.setItem(FINALE_KEY, session);
  } catch {
    /* bez pamięci najwyżej drugi finał przy zamknięciu */
  }
}

