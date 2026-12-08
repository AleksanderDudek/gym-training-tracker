// @vitest-environment jsdom
import { vi } from 'vitest';

// This file runs in English: the language is fixed when the i18n module is first imported.
vi.hoisted(() => {
  globalThis.__KB_LANG__ = 'en';
});

import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { loadDataset, loadedDataset, type LoadedDataset } from '../../data';
import type { ShopHit } from '../../nearby/find';
import { DATASET, INDEXED } from '../../test/fixtures';
import NearbyPage from './NearbyPage';

vi.mock('./FindMap', () => ({
  FindMap: (props: { shops: ShopHit[] }) => <div data-testid="map">{props.shops.map((s) => s.shop.chain).join(',')}</div>,
}));

vi.mock('../../data', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../data')>()),
  loadDataset: vi.fn(),
  loadedDataset: vi.fn(),
}));

const LOADED: LoadedDataset = { dataset: DATASET, products: INDEXED };
const HERE = { lat: 52.2297, lon: 21.0122 };
const OVERPASS = {
  version: 0.6,
  elements: [
    { type: 'node', id: 1, lat: HERE.lat + 0.0027, lon: HERE.lon, tags: { shop: 'supermarket', brand: 'Biedronka', name: 'Biedronka' } },
  ],
};

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '#/w-poblizu?widok=szukaj');
  vi.mocked(loadedDataset).mockReturnValue(LOADED);
  vi.mocked(loadDataset).mockResolvedValue(LOADED);
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: {
      getCurrentPosition: (ok: PositionCallback) => ok({ coords: { latitude: HERE.lat, longitude: HERE.lon } } as GeolocationPosition),
    },
  });
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(JSON.stringify(OVERPASS), { headers: { 'content-type': 'application/json' } })),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('„Znajdź produkt” speaks English: ideas, gallery, the picks bar and the map step', async () => {
  const user = userEvent.setup();
  render(<NearbyPage />);
  expect(screen.getByRole('button', { name: 'Find a product' })).toHaveAttribute('aria-pressed', 'true');
  expect(await screen.findByText('Within 1 km: 1 chain shop with product data.')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'What do you fancy?' })).toBeInTheDocument();
  await user.click(within(screen.getByRole('group', { name: 'Ideas' })).getByRole('button', { name: /^Skyr/ }));
  expect(screen.getByText('1 product in shops nearby')).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'Protein per 100 kcal' })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Skyr naturalny', pressed: false }));
  expect(screen.getByRole('region', { name: 'Picked products' })).toHaveTextContent('Picked: 1');
  await user.click(screen.getByRole('button', { name: 'Show on the map' }));
  expect(screen.getByRole('heading', { name: 'Where to buy the picked products' })).toBeInTheDocument();
  expect(screen.getByText('You’ll get it here:')).toBeInTheDocument();
  expect(screen.getByText(/nearest: Biedronka 300\sm/)).toBeInTheDocument();
});
