/**
 * Małpie okrzyki do `public/sounds/cheers/` z rejestru `src/cheerClips.ts`.
 *
 * Dla każdego nagrania: podgląd HQ z Freesound (oryginał kopii na Pixabay, CC0), potem dla każdego
 * fragmentu ffmpeg — wycięcie, filtr dolnoprzepustowy dudnienia (i własne filtry nagrania),
 * wyciszenie brzegów, wyrównanie głośności do jednego poziomu i ogranicznik szczytów. Wynik: mono
 * MP3 (gra w każdej przeglądarce, także w Safari na iPhonie).
 *
 * Uruchomienie: `npm run sounds:cheers` (wymaga `ffmpeg` w PATH). Pliki spoza rejestru znikają.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { CHEER_CLIPS } from '../../src/cheerClips';
import type { CheerClip } from '../../src/cheerClips';

const OUT = join(import.meta.dirname, '../../public/sounds/cheers');
const CACHE = join(tmpdir(), 'gt-cheers-src');
/** Średni poziom każdego okrzyku (dBFS) — jeden dla wszystkich, żeby żaden nie wyskakiwał. */
const TARGET_MEAN = -16;
/** Szczyt po ograniczniku: -1 dBFS — zapas na dekoder MP3. */
const LIMIT = 0.891;

function ffmpeg(args: string[]): string {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffmpeg ${args.join(' ')}\n${r.stderr}`);
  return r.stderr;
}

async function source(c: CheerClip): Promise<string> {
  const file = join(CACHE, `${c.src.freesound}.mp3`);
  if (existsSync(file)) return file;
  const page = await fetch(`https://freesound.org/people/${c.src.user}/sounds/${c.src.freesound}/`);
  if (!page.ok) throw new Error(`Freesound ${c.src.freesound}: HTTP ${page.status}`);
  const html = await page.text();
  if (!html.includes('Creative Commons 0')) throw new Error(`Freesound ${c.src.freesound}: licencja inna niż CC0`);
  const url = html.match(/https:\/\/cdn\.freesound\.org\/previews\/[^"]+-hq\.mp3/)?.[0];
  if (!url) throw new Error(`Freesound ${c.src.freesound}: brak podglądu HQ`);
  const audio = await fetch(url);
  if (!audio.ok) throw new Error(`${url}: HTTP ${audio.status}`);
  // Przez plik tymczasowy — przerwane pobieranie nie zostawi uciętego źródła, które kolejne uruchomienia wzięłyby za gotowe.
  writeFileSync(`${file}.part`, Buffer.from(await audio.arrayBuffer()));
  renameSync(`${file}.part`, file);
  return file;
}

function chain(c: CheerClip): string {
  const [from, to] = c.cut;
  const fadeOut = c.kind === 'finale' ? 0.5 : 0.15;
  return [
    `atrim=start=${from}:end=${to}`,
    'asetpts=PTS-STARTPTS',
    'highpass=f=120',
    ...(c.filter ? [c.filter] : []),
    'afade=t=in:d=0.02',
    `afade=t=out:st=${Math.max(0, to - from - fadeOut).toFixed(2)}:d=${fadeOut}`,
  ].join(',');
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  mkdirSync(CACHE, { recursive: true });
  const keep = new Set(CHEER_CLIPS.map((c) => `${c.id}.mp3`));
  for (const f of readdirSync(OUT)) if (!keep.has(f)) rmSync(join(OUT, f));

  for (const c of CHEER_CLIPS) {
    const src = await source(c);
    const base = chain(c);
    const mean = Number(ffmpeg(['-i', src, '-af', `${base},volumedetect`, '-ac', '1', '-f', 'null', '-']).match(/mean_volume: (-?[\d.]+) dB/)?.[1]);
    if (!Number.isFinite(mean)) throw new Error(`${c.id}: brak pomiaru głośności`);
    const gain = (TARGET_MEAN - mean).toFixed(1);
    const out = join(OUT, `${c.id}.mp3`);
    ffmpeg([
      '-y', '-i', src,
      '-af', `${base},volume=${gain}dB,alimiter=limit=${LIMIT}:level=false`,
      '-ac', '1', '-ar', '44100', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-q:a', '5', out,
    ]);
    const secs = (c.cut[1] - c.cut[0]).toFixed(1);
    console.log(`${c.kind.padEnd(6)} ${c.id.padEnd(20)} ${secs.padStart(4)} s  ${gain.padStart(5)} dB  ${(statSync(out).size / 1024).toFixed(0).padStart(3)} KB`);
  }
}

await main();
