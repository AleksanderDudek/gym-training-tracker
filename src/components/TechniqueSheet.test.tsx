// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { adopt, resetCatalogForTests } from '../data/catalog/adopt';
import type { CatalogRow } from '../data/catalog/derive';
import index from '../data/catalog/index.json';
import { VIDEOS } from '../data/videos';
import { freshState } from '../engine/plan';
import { TechniqueButton } from './TechniqueButton';
import TechniqueSheet from './TechniqueSheet';
import { techniqueVideos } from './VideoEmbed';

const noop = () => {};
const sheet = (id: string, open = true) => <TechniqueSheet state={freshState()} id={id} open={open} onClose={noop} />;

afterEach(() => resetCatalogForTests());

describe('filmy w „Jak to zrobić?”', () => {
  it('ćwiczenie z kettlebell: najpierw nagrania z odważnikiem, potem ogólne — wszystkie, bez powtórek', () => {
    const v = techniqueVideos('rdl');
    expect(v.map((x) => x.id)).toEqual([...VIDEOS.rdl!.kb, ...VIDEOS.rdl!.main].map((x) => x.id));
    expect(new Set(v.map((x) => x.id)).size).toBe(v.length);
  });

  it('arkusz pokazuje filmy w pasku: miniatury, długość, język, link do YouTube — odtwarzacz dopiero po stuknięciu', () => {
    render(sheet('swing2'));
    const part = screen.getByRole('heading', { name: 'Filmy' }).closest('section')!;
    const plays = within(part).getAllByRole('button', { name: /^Odtwórz: / });
    expect(plays).toHaveLength(VIDEOS.swing2!.main.length + VIDEOS.swing2!.kb.length);
    expect(plays[0]).toHaveAccessibleName(`Odtwórz: ${VIDEOS.swing2!.kb[0]!.title}`);
    expect(within(part).getAllByRole('link', { name: 'otwórz w YouTube' })[0]).toHaveAttribute(
      'href',
      `https://www.youtube.com/watch?v=${VIDEOS.swing2!.kb[0]!.id}`,
    );
    expect(part.querySelector('iframe')).toBeNull();
    fireEvent.click(plays[0]!);
    expect(part.querySelector('iframe')).toHaveAttribute(
      'src',
      expect.stringMatching(new RegExp(`^https://www\\.youtube-nocookie\\.com/embed/${VIDEOS.swing2!.kb[0]!.id}\\?`)),
    );
  });

  it('filmy stoją po „Na co uważać”, przed krokami i mięśniami', () => {
    render(sheet('swing2'));
    const heads = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(heads.indexOf('Filmy')).toBe(heads.indexOf('Na co uważać') + 1);
    expect(heads.indexOf('Pracujące mięśnie')).toBeGreaterThan(heads.indexOf('Filmy'));
  });

  it('zamknięty arkusz zdejmuje odtwarzacz — film nie gra pod treningiem', () => {
    const view = render(sheet('swing2'));
    fireEvent.click(screen.getAllByRole('button', { name: /^Odtwórz: / })[0]!);
    expect(document.querySelector('iframe')).not.toBeNull();
    view.rerender(sheet('swing2', false));
    expect(document.querySelector('iframe')).toBeNull();
  });

  it('ćwiczenie z katalogu bez wybranych filmów — wyszukiwanie w YouTube po angielskiej nazwie', () => {
    const row = (index as CatalogRow[]).find((r) => r.n[1] === 'pull-up')!;
    const id = adopt(row);
    render(sheet(id));
    const part = screen.getByRole('heading', { name: 'Filmy' }).closest('section')!;
    expect(within(part).getByRole('link', { name: 'Szukaj nagrań w YouTube →' })).toHaveAttribute(
      'href',
      expect.stringContaining('youtube.com/results'),
    );
    expect(within(part).queryByRole('button', { name: /^Odtwórz: / })).toBeNull();
  });

  it('ćwiczenie bez filmów i spoza katalogu — bez pustej sekcji', () => {
    render(sheet('bench'));
    expect(screen.queryByRole('heading', { name: 'Filmy' })).toBeNull();
  });

  it('przycisk w treningu zapowiada filmy tylko tam, gdzie są', () => {
    const { unmount } = render(<TechniqueButton state={freshState()} id="swing2" />);
    const btn = screen.getByRole('button', { name: /^Technika: / });
    expect(btn).toHaveTextContent('filmy');
    expect(btn).toHaveAccessibleName(/— animacja, filmy, mięśnie i wskazówki$/);
    unmount();
    render(<TechniqueButton state={freshState()} id="bench" />);
    expect(screen.getByRole('button', { name: /^Technika: / })).not.toHaveTextContent('filmy');
  });
});
