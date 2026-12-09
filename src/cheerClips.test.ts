import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CHEER_CLIPS, cheerUrl } from './cheerClips';

const DIR = join(import.meta.dirname, '../public/sounds/cheers');

describe('małpie okrzyki — rejestr i pliki', () => {
  it('każdy okrzyk ma plik, a w katalogu nie ma plików spoza rejestru', () => {
    const files = readdirSync(DIR).sort();
    expect(files).toEqual(CHEER_CLIPS.map((c) => `${c.id}.mp3`).sort());
  });

  it('10–20 różnych okrzyków: kilka na koniec części, kilka na finał, bez powtórzonych nazw', () => {
    expect(CHEER_CLIPS.length).toBeGreaterThanOrEqual(10);
    expect(CHEER_CLIPS.length).toBeLessThanOrEqual(20);
    expect(CHEER_CLIPS.filter((c) => c.kind === 'part').length).toBeGreaterThanOrEqual(8);
    expect(CHEER_CLIPS.filter((c) => c.kind === 'finale').length).toBeGreaterThanOrEqual(3);
    expect(new Set(CHEER_CLIPS.map((c) => c.id)).size).toBe(CHEER_CLIPS.length);
  });

  it('okrzyk części krótki (do 5 s), finał dłuższy, ale bez przesady (do 8,5 s); pliki małe', () => {
    for (const c of CHEER_CLIPS) {
      const secs = c.cut[1] - c.cut[0];
      expect(secs, c.id).toBeGreaterThan(0.8);
      expect(secs, c.id).toBeLessThanOrEqual(c.kind === 'part' ? 5 : 8.5);
      expect(statSync(join(DIR, `${c.id}.mp3`)).size, c.id).toBeLessThan(100_000);
    }
  });

  it('fragmenty jednego nagrania się nie nakładają — każdy okrzyk brzmi inaczej', () => {
    const bySource = new Map<number, (readonly [number, number])[]>();
    for (const c of CHEER_CLIPS) bySource.set(c.src.freesound, [...(bySource.get(c.src.freesound) ?? []), c.cut]);
    for (const [src, cuts] of bySource) {
      const sorted = [...cuts].sort((a, b) => a[0] - b[0]);
      for (let i = 1; i < sorted.length; i++) expect(sorted[i]![0], `nagranie ${src}`).toBeGreaterThanOrEqual(sorted[i - 1]![1]);
    }
  });

  it('każde nagranie wskazuje swoją stronę na Pixabay (pixabay.com/sound-effects/<to>/) i oryginał na Freesound', () => {
    for (const c of CHEER_CLIPS) {
      expect(c.src.pixabay, c.id).toMatch(/^[a-z0-9-]+-\d+$/);
      expect(c.src.freesound, c.id).toBeGreaterThan(0);
    }
  });

  it('adres pliku względem bazy aplikacji (Pages w podkatalogu)', () => {
    expect(cheerUrl('/gym-training-tracker/', 'part-macaque')).toBe('/gym-training-tracker/sounds/cheers/part-macaque.mp3');
    expect(cheerUrl('./', 'finale-chimp')).toBe('./sounds/cheers/finale-chimp.mp3');
  });
});
