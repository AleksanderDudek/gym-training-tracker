/**
 * Małpie okrzyki: po każdej skończonej części treningu krótki, na koniec treningu dłuższy finał.
 *
 * - **Dźwięk** — przez kontekst Web Audio z `coach.ts`, ten sam co sygnał końca przerwy. Odblokowany
 *   stuknięciem („Zaczynam”, „Zrobione”, zapis w liście) gra potem bez stuknięcia — także na iPhonie,
 *   gdzie zwykły `<audio>` poza stuknięciem milczy. Wznowienie po stuknięciu trwa chwilę, więc
 *   okrzyk z tego samego stuknięcia na nie czeka. Przycisk wyciszenia iPhone'a ucisza go jak każdy
 *   dźwięk strony.
 * - **Kolejność** — worek: każdy okrzyk raz, zanim któryś padnie znów, i nigdy dwa razy pod rząd
 *   (też na styku worków). Worek przechodzi na następny trening (`localStorage`). Okrzyk, który nie
 *   zagrał, bo dźwięk był wyłączony, zostaje w worku na następny raz.
 * - **Bez opóźnień** — następny okrzyk każdego rodzaju czeka zdekodowany; zagrany zwalnia pamięć.
 *   Plik, który nie przyszedł w ciągu chwili (słaby zasięg, pierwsze uruchomienie), przepada:
 *   okrzyk po kilku sekundach brzmiałby jak pomyłka, a nie nagroda.
 */
import { CHEER_CLIPS, cheerUrl } from './cheerClips';
import type { CheerKind } from './cheerClips';
import { audioContext } from './coach';

const BAG_KEY = 'gt-cheers';
const FINALE_KEY = 'gt-cheer-finale';
/** Dłużej nie czekamy na plik — później okrzyk już nie pasuje do chwili. */
const LOAD_WAIT_MS = 1500;
/** Tyle czekamy, aż dźwięk wznowiony stuknięciem ruszy. */
const RESUME_WAIT_MS = 300;

const idsOf = (kind: CheerKind): string[] => CHEER_CLIPS.filter((c) => c.kind === kind).map((c) => c.id);
const wait = (ms: number) => new Promise<null>((r) => window.setTimeout(() => r(null), ms));

interface Bag {
  left: string[];
  last: string | null;
}

/**
 * Worek z następnym okrzykiem na początku. Pusty napełnia się od nowa w losowej kolejności, a
 * pierwszy z nowego worka nie może być ostatnim ze starego. Okrzyki usunięte z aplikacji wypadają.
 */
export function refill(bag: Bag, all: readonly string[], rand: () => number = Math.random): Bag {
  let left = (Array.isArray(bag.left) ? bag.left : []).filter((id) => all.includes(id));
  if (!left.length) {
    left = [...all];
    for (let i = left.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [left[i], left[j]] = [left[j]!, left[i]!];
    }
    if (left.length > 1 && left[0] === bag.last) left.push(left.shift()!);
  }
  return { left, last: bag.last ?? null };
}

/** Worek po zagraniu `id`. */
export function without(bag: Bag, id: string): Bag {
  return { left: (Array.isArray(bag.left) ? bag.left : []).filter((x) => x !== id), last: id };
}

type Bags = Partial<Record<CheerKind, Bag>>;

function readBags(): Bags {
  try {
    const v = JSON.parse(localStorage.getItem(BAG_KEY) ?? '{}') as unknown;
    return v && typeof v === 'object' ? (v as Bags) : {};
  } catch {
    return {};
  }
}

function writeBags(bags: Bags): void {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(bags));
  } catch {
    // Bez pamięci worek zaczyna się od nowa przy następnym uruchomieniu — nic poza tym.
  }
}

function bagOf(bags: Bags, kind: CheerKind): Bag {
  const b = bags[kind];
  return b && typeof b === 'object' ? b : { left: [], last: null };
}

/** Następny okrzyk danego rodzaju, bez wyjmowania. Nowo wylosowany worek zostaje zapamiętany. */
function peek(kind: CheerKind): string {
  const bags = readBags();
  const bag = refill(bagOf(bags, kind), idsOf(kind));
  bags[kind] = bag;
  writeBags(bags);
  return bag.left[0]!;
}

function take(kind: CheerKind, id: string): void {
  const bags = readBags();
  bags[kind] = without(bagOf(bags, kind), id);
  writeBags(bags);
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
  for (const kind of ['part', 'finale'] as const) void load(ctx, peek(kind));
}

/**
 * Czy dźwięk gra. Kontekst wznowiony stuknięciem (`unlockSound`) rusza po chwili — okrzyk z tego
 * samego stuknięcia (pierwszy zapis w liście, odsłuch w Ustawieniach) na nie czeka. Na iPhonie
 * wznawia też kontekst „interrupted” po telefonie albo powrocie z tła.
 */
async function playable(ctx: AudioContext): Promise<boolean> {
  if (ctx.state !== 'running') await Promise.race([ctx.resume().catch(() => undefined), wait(RESUME_WAIT_MS)]);
  return ctx.state === 'running';
}

let playing: AudioBufferSourceNode | null = null;

/**
 * Okrzyk końca części (`part`) albo treningu (`finale`). Bez odblokowanego dźwięku — tylko wibracja.
 * `true`, gdy okrzyk zagrał.
 */
export async function cheer(kind: CheerKind): Promise<boolean> {
  try {
    navigator.vibrate?.(kind === 'finale' ? [80, 60, 80, 60, 240] : [60, 50, 120]);
  } catch {
    /* brak wibracji */
  }
  const ctx = audioContext();
  if (!ctx) return false;
  const id = peek(kind);
  // Dekodowanie nie wymaga grającego kontekstu — plik wczytuje się w czasie wznawiania.
  const loading = load(ctx, id);
  // Dźwięk wyłączony: okrzyk zostaje w worku, zagra następnym razem.
  if (!(await playable(ctx))) return false;
  take(kind, id);
  const buffer = await Promise.race([loading, wait(LOAD_WAIT_MS)]);
  // Zagrany albo spóźniony — wróci najwcześniej w następnym worku, nie trzymamy go w pamięci.
  buffers.delete(id);
  if (!buffer || ctx.state !== 'running') return false;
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
  return true;
}

/** Odsłuch w Ustawieniach: okrzyk końca części, wołany prosto ze stuknięcia. */
export function previewCheer(): void {
  void cheer('part');
}

function finaleDone(session: string): boolean {
  try {
    return localStorage.getItem(FINALE_KEY) === session;
  } catch {
    return false;
  }
}

let finaleNow: string | null = null;

/**
 * Finał sesji — raz: po ostatniej części (`useCheers`) albo przy „Zamknij trening” (trening zamknięty
 * przed końcem planu). Zapamiętany dopiero, gdy zagrał — finał, który przepadł (dźwięk jeszcze
 * nie ruszył), gra przy zamknięciu. Drugi w trakcie pierwszego — nic.
 */
export async function cheerFinale(session: string): Promise<void> {
  if (finaleNow === session || finaleDone(session)) return;
  finaleNow = session;
  try {
    if (await cheer('finale')) localStorage.setItem(FINALE_KEY, session);
  } catch {
    /* bez pamięci najwyżej drugi finał przy zamknięciu */
  } finally {
    finaleNow = null;
  }
}
