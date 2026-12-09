// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { fetchAll, fetchForEmail, NaffyAuthError, parseEnv, PAGE, readPage, summarize, toRow } from './lib';
import type { Fetcher } from './lib';

// Kształt rekordu nagrany z GraphQL Naffy 2026-12-09 (adres zamieniony).
const recorded = {
  id: '6b0f0c0d0e0f101112131415',
  status: 'active',
  interval: 'month',
  intervalCount: 1,
  cancelAtPeriodEnd: null,
  cancelledAt: null,
  createdAt: '2026-10-04T10:12:00.000Z',
  period: { start: '2026-12-04T10:12:00.000Z', end: '2027-01-04T10:12:00.000Z' },
  product: { id: 'p1', name: 'Tylko Luz Nas Uratuje' },
  customer: { email: '  Kupujacy@Example.TEST ' },
};

describe('toRow', () => {
  it('przepisuje rekord Naffy na wiersz bazy, adres bez wielkich liter i spacji', () => {
    expect(toRow(recorded)).toEqual({
      naffyId: recorded.id,
      email: 'kupujacy@example.test',
      productId: 'p1',
      productName: 'Tylko Luz Nas Uratuje',
      status: 'active',
      plan: 'month',
      periodEnd: '2027-01-04T10:12:00.000Z',
      cancelAtPeriodEnd: null,
      cancelledAt: null,
      startedAt: '2026-10-04T10:12:00.000Z',
    });
  });

  it('rekord bez id albo e-maila jest pomijany; dziwne daty to null', () => {
    expect(toRow({ ...recorded, id: '' })).toBeNull();
    expect(toRow({ ...recorded, customer: null })).toBeNull();
    expect(toRow(null)).toBeNull();
    expect(toRow({ ...recorded, period: { end: 'jutro' } })?.periodEnd).toBeNull();
  });
});

describe('readPage', () => {
  it('bez sesji Naffy odpowiada tekstem „Unauthenticated” albo błędem — to błąd logowania', () => {
    expect(() => readPage(200, 'Unauthenticated')).toThrow(NaffyAuthError);
    expect(() => readPage(401, '')).toThrow(NaffyAuthError);
    expect(() => readPage(200, JSON.stringify({ errors: [{ message: 'x', extensions: { code: 'UNAUTHENTICATED' } }] }))).toThrow(NaffyAuthError);
  });

  it('inny błąd GraphQL i nie-JSON to zwykły błąd, nie „wyloguj”', () => {
    expect(() => readPage(200, JSON.stringify({ errors: [{ message: 'Internal server error' }] }))).toThrow(/naffy_error/);
    expect(() => readPage(502, '<html>')).toThrow(/naffy_bad_reply/);
    expect(() => readPage(200, JSON.stringify({ data: {} }))).toThrow(/naffy_bad_reply/);
  });

  it('bez liczby wszystkich — total null, nie długość strony', () => {
    expect(readPage(200, JSON.stringify({ data: { findSubscriptions: { subscriptions: [recorded] } } })).total).toBeNull();
  });

  it('strona z liczbą wszystkich', () => {
    expect(readPage(200, JSON.stringify({ data: { findSubscriptions: { pagination: { total: 1 }, subscriptions: [recorded] } } }))).toEqual({
      total: 1,
      rows: [recorded],
    });
  });
});

describe('fetchAll', () => {
  const many = (n: number) => Array.from({ length: n }, (_, i) => ({ ...recorded, id: `s${i}`, customer: { email: `u${i}@x.test` } }));

  it('przechodzi wszystkie strony po offsecie', async () => {
    const all = many(PAGE * 2 + 7);
    const seen: unknown[] = [];
    const get: Fetcher = async (v) => {
      seen.push(v);
      const off = (v.paginate as { offset: number }).offset;
      return { total: all.length, rows: all.slice(off, off + PAGE) };
    };
    const rows = await fetchAll(get);
    expect(rows).toHaveLength(all.length);
    expect(seen).toHaveLength(3);
  });

  it('błąd na drugiej stronie to błąd całości — nigdy połowa listy jako „pełna”', async () => {
    const get: Fetcher = async (v) => {
      if ((v.paginate as { offset: number }).offset > 0) throw new Error('boom');
      return { total: PAGE * 2, rows: many(PAGE) };
    };
    await expect(fetchAll(get)).rejects.toThrow('boom');
  });

  it('Naffy przycina limit do 50 — dalej stronicujemy po offsecie, nie kończymy na krótkiej stronie', async () => {
    const all = many(130);
    const offsets: number[] = [];
    const get: Fetcher = async (v) => {
      const off = (v.paginate as { offset: number }).offset;
      offsets.push(off);
      return { total: all.length, rows: all.slice(off, off + 50) };
    };
    expect(await fetchAll(get)).toHaveLength(130);
    expect(offsets).toEqual([0, 50, 100]);
  });

  it('bez liczby wszystkich kończy pusta strona; pobrane mniej niż „wszystkich” to błąd, nie pełna lista', async () => {
    const all = many(120);
    const noTotal: Fetcher = async (v) => {
      const off = (v.paginate as { offset: number }).offset;
      return { total: null, rows: all.slice(off, off + PAGE) };
    };
    expect(await fetchAll(noTotal)).toHaveLength(120);
    const lying: Fetcher = async (v) => ({ total: 500, rows: (v.paginate as { offset: number }).offset === 0 ? many(PAGE) : [] });
    await expect(fetchAll(lying)).rejects.toThrow('naffy_incomplete');
  });

  it('ta sama subskrypcja na dwóch stronach liczy się raz', async () => {
    const all = many(PAGE + 1);
    const get: Fetcher = async (v) => {
      const off = (v.paginate as { offset: number }).offset;
      // Druga strona zaczyna się od powtórzonego ostatniego rekordu pierwszej (lista się przesunęła).
      return off === 0 ? { total: PAGE + 1, rows: all.slice(0, PAGE) } : { total: PAGE + 1, rows: [all[PAGE - 1], all[PAGE]] };
    };
    expect(await fetchAll(get)).toHaveLength(PAGE + 1);
  });

  it('odpowiedź, która się nie kończy, zatrzymuje bezpiecznik', async () => {
    const get: Fetcher = async () => ({ total: null, rows: many(PAGE) });
    await expect(fetchAll(get)).rejects.toThrow('naffy_too_many_pages');
  });
});

describe('fetchForEmail', () => {
  it('szuka adresu i zostawia tylko dokładnie ten adres', async () => {
    let filter: unknown;
    const get: Fetcher = async (v) => {
      filter = v.filter;
      return {
        total: 2,
        rows: [
          { ...recorded, id: 'a', customer: { email: 'Anna@x.test' } },
          { ...recorded, id: 'b', customer: { email: 'anna.kowalska@x.test' } },
        ],
      };
    };
    const rows = await fetchForEmail(get, ' ANNA@x.test');
    expect(filter).toEqual({ search: 'anna@x.test' });
    expect(rows.map((r) => r.naffyId)).toEqual(['a']);
  });
});

describe('summarize', () => {
  it('liczy subskrypcje i aktywne per produkt', () => {
    const rows = [
      toRow(recorded)!,
      { ...toRow(recorded)!, naffyId: 'x', periodEnd: '2020-01-01T00:00:00.000Z' },
      { ...toRow(recorded)!, naffyId: 'y', productId: 'p2', productName: 'Oddech' },
    ];
    const s = summarize(rows);
    expect(s.total).toBe(3);
    expect(s.products[0]).toMatchObject({ id: 'p1', count: 2 });
    expect(s.products[0]!.active).toBe(Date.parse(recorded.period.end) > Date.now() ? 1 : 0);
  });
});

describe('parseEnv', () => {
  it('czyta `~/.env`: export, cudzysłowy, komentarze', () => {
    expect(
      parseEnv(`# k\nexport A=1\nB="x y # nie komentarz"\nC='z'\nD=w # komentarz\nzła linia\n`),
    ).toEqual({ A: '1', B: 'x y # nie komentarz', C: 'z', D: 'w' });
  });
});
