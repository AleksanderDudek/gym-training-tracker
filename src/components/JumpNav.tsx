import type { ReactNode } from 'react';
import { text } from '../i18n';

const T = text({
  pl: { jump: 'Przejdź do' },
  en: { jump: 'Jump to' },
});

/**
 * Grupy długich stron (Ustawienia, Profil) i rząd skrótów do nich.
 *
 * Długa strona z dwudziestoma kartami jedna pod drugą to ściana: oko nie ma się czego
 * złapać, a to, czego się szuka, trzeba sobie przypomnieć po nazwie. Kilka nazwanych grup
 * (prawo Millera — tyle, ile mieści pamięć robocza) i rząd przycisków na górze, które do nich
 * przewijają, zamieniają szukanie na wybór z widocznej listy.
 *
 * Skróty są przyciskami, nie odnośnikami `#id`: trasy aplikacji siedzą w hashu, więc kotwica
 * zmieniłaby ekran. Przewinięcie zatrzymuje się pod przyklejonym paskiem (`scroll-padding-top`
 * na `html`), a fokus przechodzi na podpis grupy — klawiatura i czytnik ekranu lądują tam,
 * gdzie oko.
 */

export interface JumpItem {
  id: string;
  label: string;
}

const reducedMotion = (): boolean =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Przewija do grupy i oddaje fokus jej podpisowi. */
export function jumpTo(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView?.({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  document.getElementById(`${id}-head`)?.focus({ preventScroll: true });
}

export function JumpNav({ items }: { items: JumpItem[] }) {
  return (
    <nav className="jumpnav" aria-label={T.jump}>
      <span className="jumpnav-label" aria-hidden="true">
        {T.jump}
      </span>
      <div className="jumpnav-row">
        {items.map((it) => (
          <button key={it.id} type="button" onClick={() => jumpTo(it.id)}>
            {it.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

/**
 * Nazwana grupa kart: obszar dla czytnika ekranu (`section` z nazwą) i widoczny podpis na tle
 * strony. Karty w środku zostają sobą — z nagłówkami `h2` jak dotąd.
 */
export function Group({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const head = `${id}-head`;
  return (
    <section className="pagegroup" id={id} aria-labelledby={head}>
      <p className="group-head" id={head} tabIndex={-1}>
        {title}
      </p>
      {children}
    </section>
  );
}
