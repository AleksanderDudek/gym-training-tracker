// @vitest-environment jsdom
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { loadDataset, loadedDataset, type LoadedDataset } from '../../data';
import type { ShopHit } from '../../nearby/find';
import type { LatLon } from '../../nearby/types';
import { DATASET, INDEXED } from '../../test/fixtures';
import { ProductDetail } from '../common/ProductDetail';
import NearbyPage from './NearbyPage';

// Leaflet potrzebuje prawdziwego silnika układu: atrapa mapy wypisuje sklepy (zielone z „+”) i umie „kliknąć” miejsce.
vi.mock('./FindMap', () => ({
  FindMap: (props: { shops: ShopHit[]; stops: string[]; onPick: (p: LatLon) => void }) => (
    <div data-testid="map">
      <span>{props.shops.map((s) => `${s.shop.chain}${s.complete ? '+' : ''}`).join(',')}</span>
      <span>stops:{props.stops.join(',')}</span>
      <button type="button" onClick={() => props.onPick({ lat: 52.2297, lon: 21.0122 })}>
        kliknij mapę
      </button>
    </div>
  ),
}));

vi.mock('./StoreMap', () => ({ StoreMap: () => <div data-testid="store-map" /> }));

vi.mock('../../nearby/live', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../nearby/live')>();
  return {
    ...actual,
    fetchOsm: (...[center, radius, options]: Parameters<typeof actual.fetchOsm>) =>
      actual.fetchOsm(center, radius, { ...options, retryDelayMs: 0 }),
  };
});

vi.mock('../../data', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../data')>()),
  loadDataset: vi.fn(),
  loadedDataset: vi.fn(),
}));

const LOADED: LoadedDataset = { dataset: DATASET, products: INDEXED };
const HERE = { lat: 52.2297, lon: 21.0122 };
// Biedronka 300 m, Lidl 800 m i sklep bez sieci; Auchana w okolicy nie ma.
const OVERPASS = {
  version: 0.6,
  elements: [
    {
      type: 'node',
      id: 1,
      lat: HERE.lat + 0.0027,
      lon: HERE.lon,
      tags: { shop: 'supermarket', brand: 'Biedronka', name: 'Biedronka', 'addr:street': 'Marszałkowska', 'addr:housenumber': '10' },
    },
    { type: 'node', id: 2, lat: HERE.lat + 0.0072, lon: HERE.lon, tags: { shop: 'supermarket', brand: 'Lidl', name: 'Lidl' } },
    { type: 'node', id: 3, lat: HERE.lat + 0.0009, lon: HERE.lon, tags: { shop: 'convenience', name: 'Sklep u Ani' } },
  ],
};

function grantLocation(granted: boolean) {
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: {
      getCurrentPosition: (ok: PositionCallback, fail: PositionErrorCallback) =>
        granted
          ? ok({ coords: { latitude: HERE.lat, longitude: HERE.lon } } as GeolocationPosition)
          : fail({ code: 1, PERMISSION_DENIED: 1 } as GeolocationPositionError),
    },
  });
}

beforeEach(() => {
  window.localStorage.clear();
  window.localStorage.setItem('produkty-pl:nearby-view', 'find');
  window.history.replaceState(null, '', '#/w-poblizu');
  vi.mocked(loadDataset).mockReset();
  vi.mocked(loadedDataset).mockReset();
  vi.mocked(loadedDataset).mockReturnValue(LOADED);
  vi.mocked(loadDataset).mockResolvedValue(LOADED);
  grantLocation(true);
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(JSON.stringify(OVERPASS), { headers: { 'content-type': 'application/json' } })),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const shopsIn = () => screen.findByText(/W promieniu 1 km: 2 sklepy sieci z danymi o produktach\./);
const card = (name: string) => screen.getByRole('button', { name, pressed: false });
const picked = (name: string) => screen.getByRole('button', { name, pressed: true });
const query = () => new URLSearchParams(window.location.hash.split('?')[1] ?? '');

describe('Znajdź produkt', () => {
  test('podpowiedzi → galeria → wybór z dwóch wyszukiwań → mapa → Wstecz do galerii', async () => {
    const user = userEvent.setup();
    render(<NearbyPage />);
    await shopsIn();
    // Start: rodzaje z liczbą tego, co jest w sklepach w pobliżu (skyr w Biedronce i Lidlu).
    const ideas = screen.getByRole('group', { name: 'Podpowiedzi' });
    expect(within(ideas).getByRole('button', { name: /^Skyr\s*1$/ })).toBeInTheDocument();
    // Tofu jest tylko w Auchanie, którego tu nie ma — bez podpowiedzi.
    expect(within(ideas).queryByRole('button', { name: /Tofu/ })).toBeNull();

    await user.click(within(ideas).getByRole('button', { name: /^Skyr\s*1$/ }));
    expect(screen.getByRole('searchbox', { name: 'Szukaj rodzaju produktu' })).toHaveValue('skyr');
    expect(screen.getByText('1 produkt w sklepach w pobliżu')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'W pobliżu (1)' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Biedronka 300\sm · Lidl 800\sm/)).toBeInTheDocument();
    await user.click(card('Skyr naturalny'));
    expect(picked('Skyr naturalny')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Wybrane produkty' })).toHaveTextContent('Wybrane: 1');

    // Drugie wyszukiwanie: tofu nie ma w pobliżu — „Pokaż wszystkie” pokazuje je z dopiskiem.
    const box = screen.getByRole('searchbox', { name: 'Szukaj rodzaju produktu' });
    await user.clear(box);
    await user.type(box, 'tofu{Enter}');
    expect(await screen.findByText('W sklepach w pobliżu nie ma nic takiego.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Pokaż wszystkie (1)' }));
    expect(screen.getByText(/nie ma w pobliżu · Auchan/)).toBeInTheDocument();
    await user.click(card('Tofu naturalne'));
    expect(screen.getByRole('region', { name: 'Wybrane produkty' })).toHaveTextContent('Wybrane: 2');
    expect(query().get('wybrane')).toBe('2,6');

    await user.click(screen.getByRole('button', { name: 'Pokaż na mapie' }));
    expect(await screen.findByRole('heading', { name: 'Gdzie kupisz wybrane' })).toHaveFocus();
    expect(query().get('mapa')).toBe('1');
    const list = screen.getByRole('heading', { name: 'Wybrane produkty' }).closest('section')!;
    expect(within(list).getByText(/najbliżej: Biedronka 300\sm/)).toBeInTheDocument();
    expect(within(list).getByText(/nie ma w pobliżu · Auchan/)).toBeInTheDocument();
    // Tofu nie ma nigdzie w okolicy: „wszystko” to skyr, a najbliżej ma go Biedronka.
    expect(screen.getByText('Wszystko, co jest w okolicy (1 z 2), w jednym sklepie:')).toBeInTheDocument();
    expect(screen.getByTestId('map')).toHaveTextContent('biedronka+,lidl+');
    expect(screen.getByTestId('map')).toHaveTextContent('stops:node/1');
    const shops = screen.getByRole('heading', { name: /Sieci z wybranymi/ }).closest('section')!;
    expect(within(shops).getAllByText('Ma wszystko, co jest w okolicy: Skyr naturalny')).toHaveLength(2);
    expect(screen.getByText('Nie ma w pobliżu: Tofu naturalne.')).toBeInTheDocument();
    expect(within(shops).getAllByRole('link', { name: 'Prowadź' })[0]).toHaveAttribute(
      'href',
      expect.stringMatching(/destination=52\.2324\d*,21\.0122/),
    );

    // Wstecz (tu: „Zmień wybór”) wraca do galerii z tym samym wyborem.
    await user.click(screen.getByRole('button', { name: 'Zmień wybór' }));
    await waitFor(() => expect(query().get('mapa')).toBeNull());
    expect(await screen.findByRole('button', { name: 'Tofu naturalne', pressed: true })).toBeInTheDocument();
  }, 15_000);

  test('na mapie można usunąć produkt z wybranych', async () => {
    window.history.replaceState(null, '', '#/w-poblizu?widok=szukaj&wybrane=2,1&mapa=1');
    const user = userEvent.setup();
    render(<NearbyPage />);
    await shopsIn();
    // Gouda jest tylko w Biedronce, skyr w Biedronce i Lidlu.
    expect(screen.getByText('Wszystko w jednym sklepie:')).toBeInTheDocument();
    expect(screen.getByTestId('map')).toHaveTextContent('biedronka+,lidl');
    expect(screen.getByText('Ma 1 z 2: Skyr naturalny')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Usuń z wybranych: Żółty ser Gouda' }));
    expect(query().get('wybrane')).toBe('2');
    expect(screen.getByText('Tu go kupisz:')).toBeInTheDocument();
    expect(screen.getByTestId('map')).toHaveTextContent('biedronka+,lidl+');
  }, 15_000);

  test('gdy żaden sklep nie ma wszystkiego: plan z najbliższych sklepów, ponumerowany jak na mapie', async () => {
    // Gouda tylko w Biedronce (300 m), musli tylko w Lidlu (800 m).
    window.history.replaceState(null, '', '#/w-poblizu?widok=szukaj&wybrane=3,1&mapa=1');
    render(<NearbyPage />);
    await shopsIn();
    expect(screen.getByText('Żaden sklep w pobliżu nie ma wszystkiego — najbliżej kupisz to w 2 sklepach:')).toBeInTheDocument();
    const plan = screen.getByRole('heading', { name: 'Gdzie iść' }).closest('section')!;
    expect(within(plan).getAllByText(/^Kupisz: /).map((p) => p.textContent)).toEqual(['Kupisz: Żółty ser Gouda', 'Kupisz: Musli owocowe']);
    expect(screen.getByTestId('map')).toHaveTextContent('stops:node/1,node/2');
  }, 15_000);

  test('filtry: cechy i sieć z liczbami, kolejność w adresie', async () => {
    window.history.replaceState(null, '', '#/w-poblizu?widok=szukaj&q=skyr');
    const user = userEvent.setup();
    render(<NearbyPage />);
    await shopsIn();
    const chains = screen.getByRole('group', { name: 'Sieć' });
    expect(within(chains).getAllByRole('button').map((b) => b.textContent)).toEqual([
      expect.stringMatching(/^Biedronka\s*1 · 300\sm$/),
      expect.stringMatching(/^Lidl\s*1 · 800\sm$/),
    ]);
    await user.click(within(chains).getByRole('button', { name: /^Lidl/ }));
    expect(query().get('sieci')).toBe('lidl');
    const traits = screen.getByRole('group', { name: 'Cechy' });
    await user.click(within(traits).getByRole('button', { name: /^Dużo białka/ }));
    expect(query().get('cechy')).toBe('bialko');
    expect(screen.getByRole('button', { name: 'Skyr naturalny', pressed: false })).toBeInTheDocument();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Kolejność' }), 'Najwięcej białka');
    expect(query().get('kolejnosc')).toBe('bialko');
  }, 15_000);

  test('bez lokalizacji galeria pokazuje wszystko i mówi, jak zawęzić do okolicy', async () => {
    grantLocation(false);
    window.history.replaceState(null, '', '#/w-poblizu?widok=szukaj&q=skyr');
    render(<NearbyPage />);
    expect(await screen.findByText(/Brak zgody na lokalizację\. Wpisz adres/)).toBeInTheDocument();
    expect(screen.getByText('Ustal, gdzie jesteś, a zawęzisz listę do sklepów w pobliżu.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^W pobliżu/ })).toBeNull();
    expect(screen.getByText('1 produkt')).toBeInTheDocument();
    // Sieci bez odległości; „Najbliżej” nie ma sensu bez miejsca.
    expect(screen.getByText('Biedronka, Lidl')).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Najbliżej' })).toBeNull();
  }, 15_000);

  test('zmiana widoku czyści wyszukiwanie, a ostatni widok zostaje na urządzeniu', async () => {
    window.history.replaceState(null, '', '#/w-poblizu?widok=szukaj&q=skyr&wybrane=2');
    const user = userEvent.setup();
    render(<NearbyPage />);
    await shopsIn();
    await user.click(screen.getByRole('button', { name: 'Zakupy i przepisy' }));
    expect(query().get('q')).toBeNull();
    expect(query().get('wybrane')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Znajdź produkt' }));
    expect(window.localStorage.getItem('produkty-pl:nearby-view')).toBe('find');
    expect(screen.getByRole('searchbox', { name: 'Szukaj rodzaju produktu' })).toHaveValue('');
  }, 15_000);

  test('gdy sklepów nie udało się pobrać: podpowiedzi zostają, a puste listy mówią, co się stało', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('<html>busy</html>', { status: 504 })));
    const user = userEvent.setup();
    const { unmount } = render(<NearbyPage />);
    expect(await screen.findByText(/przeciążony/, {}, { timeout: 4000 })).toBeInTheDocument();
    // Bez sklepów w okolicy podpowiedzi liczą całą bazę — także tofu, którego tu nigdzie nie ma.
    const ideas = screen.getByRole('group', { name: 'Podpowiedzi' });
    expect(within(ideas).getByRole('button', { name: /^Tofu\s*1$/ })).toBeInTheDocument();
    await user.click(within(ideas).getByRole('button', { name: /^Skyr\s*1$/ }));
    expect(screen.getByText('Nie udało się pobrać sklepów w pobliżu. Spróbuj ponownie u góry albo pokaż wszystkie produkty.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pokaż wszystkie (1)' })).toBeInTheDocument();
    unmount();

    window.history.replaceState(null, '', '#/w-poblizu?widok=szukaj&wybrane=2&mapa=1');
    render(<NearbyPage />);
    expect(await screen.findByText('Nie udało się pobrać sklepów w pobliżu. Spróbuj ponownie u góry.', {}, { timeout: 4000 })).toBeInTheDocument();
  }, 15_000);

  test('sieć z linku, której tu nie ma, nie opróżnia galerii', async () => {
    window.history.replaceState(null, '', '#/w-poblizu?widok=szukaj&q=skyr&sieci=auchan');
    render(<NearbyPage />);
    await shopsIn();
    expect(screen.getByText('1 produkt w sklepach w pobliżu')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Skyr naturalny', pressed: false })).toBeInTheDocument();
  }, 15_000);

  test('kody spoza bazy (stary link) nie zajmują miejsc w wybranych', async () => {
    window.history.replaceState(null, '', '#/w-poblizu?widok=szukaj&q=gouda&wybrane=a,b,c,d,e,f,g,h,i,2');
    const user = userEvent.setup();
    render(<NearbyPage />);
    await shopsIn();
    expect(screen.getByRole('region', { name: 'Wybrane produkty' })).toHaveTextContent('Wybrane: 1');
    await user.click(card('Żółty ser Gouda'));
    expect(query().get('wybrane')).toBe('2,1');
    expect(screen.getByRole('region', { name: 'Wybrane produkty' })).toHaveTextContent('Wybrane: 2');
  }, 15_000);
});

describe('karta produktu', () => {
  const skyr = INDEXED.find((p) => p.code === '2')!;
  const pepsi = INDEXED.find((p) => p.code === '4')!;

  test('„Gdzie kupię w pobliżu?” prowadzi do mapy z tym produktem', () => {
    render(<ProductDetail product={skyr} dict={DATASET.dictionaries} onClose={() => {}} />);
    expect(screen.getByRole('link', { name: 'Gdzie kupię w pobliżu?' })).toHaveAttribute(
      'href',
      '#/w-poblizu?widok=szukaj&wybrane=2&mapa=1',
    );
  });

  test('bez sieci stacjonarnej i w samym „Znajdź produkt” odnośnika nie ma', () => {
    const { unmount } = render(<ProductDetail product={pepsi} dict={DATASET.dictionaries} onClose={() => {}} />);
    expect(screen.queryByRole('link', { name: 'Gdzie kupię w pobliżu?' })).toBeNull();
    unmount();
    render(<ProductDetail product={skyr} dict={DATASET.dictionaries} onClose={() => {}} nearbyLink={false} />);
    expect(screen.queryByRole('link', { name: 'Gdzie kupię w pobliżu?' })).toBeNull();
  });
});
