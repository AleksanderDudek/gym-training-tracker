import { useEffect, useState } from 'react';
import type { IconName } from './components/icons';
import { hashPath, hashQuery } from './food/hash';
import { text } from './i18n';
import type { CardioSport, DietPage, ExerciseId, FoodSection, Route, TabKey } from './types';

/**
 * Trasy trzymają się w części hash adresu, bo GitHub Pages serwuje wyłącznie pliki
 * statyczne — ścieżka `/cwiczenia/swing2` wróciłaby jako 404. Hash nie trafia na serwer,
 * więc jeden `index.html` obsługuje każdą podstronę, a ścieżka dokumentu zostaje ta sama
 * i względne adresy zasobów (`base: './'`) dalej się rozwiązują.
 */

const T = text({
  pl: {
    tabs: { train: 'Dziś', work: 'Trening', food: 'Jedzenie', ach: 'Osiągnięcia', prog: 'Profil' },
    food: { diary: 'Jedzenie', recipes: 'Przepisy', products: 'Produkty', nearby: 'W pobliżu' } as Record<FoodSection, string>,
    diet: {
      plan: 'Plan posiłków',
      plans: 'Moje plany',
      progress: 'Postęp',
      profile: 'Profil diety',
      shopping: 'Lista zakupów',
      labs: 'Badania',
    } as Record<DietPage, string>,
    sections: { plan: 'Plan', workouts: 'Treningi', atlas: 'Ćwiczenia', diary: 'Dziennik' },
    sport: { steps: 'Kroki', treadmill: 'Bieżnia', bike: 'Rower', dance: 'Taniec' } as Record<CardioSport, string>,
    screen: {
      train: 'Dziś',
      plan: 'Plan',
      atlas: 'Atlas',
      ach: 'Osiągnięcia',
      prog: 'Profil',
      work: 'Treningi',
      food: 'Jedzenie',
      set: 'Ustawienia',
    } as Record<TabKey, string>,
    exercises: 'Ćwiczenia',
    workout: 'Trening',
    editWorkout: 'Edycja treningu',
    newWorkout: 'Nowy trening',
    plans: 'Plany',
    classic: 'Plan klasyczny',
    planOne: 'Plan',
    editPlan: 'Edycja planu',
    newPlan: 'Nowy plan',
    exercise: 'Ćwiczenie',
    history: 'Twoja historia',
    snacks: 'Przekąski',
    snack: 'Przekąska',
    cardio: 'Kroki i cardio',
    promo: 'Poleć znajomym',
    users: 'Użytkownicy i dostęp',
    health: 'Zdrowie i bezpieczeństwo',
    calendar: 'Kalendarz',
    menu: 'Menu',
    restaurants: 'Lokale',
    link: 'Współpraca',
    chat: 'Wiadomości',
    visits: 'Wizyty',
    invite: 'Zaproszenie',
    assignment: 'Zalecenie',
  },
  en: {
    tabs: { train: 'Today', work: 'Training', food: 'Food', ach: 'Awards', prog: 'Profile' },
    food: { diary: 'Food', recipes: 'Recipes', products: 'Products', nearby: 'Nearby' },
    diet: {
      plan: 'Meal plan',
      plans: 'My plans',
      progress: 'Progress',
      profile: 'Diet profile',
      shopping: 'Shopping list',
      labs: 'Lab results',
    },
    sections: { plan: 'Plan', workouts: 'Workouts', atlas: 'Exercises', diary: 'Diary' },
    sport: { steps: 'Steps', treadmill: 'Treadmill', bike: 'Bike', dance: 'Dance' },
    screen: {
      train: 'Today',
      plan: 'Plan',
      atlas: 'Atlas',
      ach: 'Achievements',
      prog: 'Profile',
      work: 'Workouts',
      food: 'Food',
      set: 'Settings',
    },
    exercises: 'Exercises',
    workout: 'Workout',
    editWorkout: 'Edit workout',
    newWorkout: 'New workout',
    plans: 'Plans',
    classic: 'Classic plan',
    planOne: 'Plan',
    editPlan: 'Edit plan',
    newPlan: 'New plan',
    exercise: 'Exercise',
    history: 'Your history',
    snacks: 'Snacks',
    snack: 'Snack',
    cardio: 'Steps & cardio',
    promo: 'Recommend to friends',
    users: 'Users and access',
    health: 'Health and safety',
    calendar: 'Calendar',
    menu: 'Menu',
    restaurants: 'Restaurants',
    link: 'Working with a coach',
    chat: 'Messages',
    visits: 'Appointments',
    invite: 'Invitation',
    assignment: 'From your coach',
  },
});

/**
 * Zakładki dolnego paska. Pięć, bo tyle przewidują i wytyczne Material 3 („od trzech do
 * pięciu”), i Apple HIG (najwyżej pięć na iPhonie) — przy pięciu każda pozycja ma na ekranie
 * 320 px 64 px szerokości, a etykieta mieści się w jednym słowie.
 *
 * Kolejność idzie od codziennego do okazjonalnego, a profil stoi na końcu, jak w większości
 * aplikacji. Trening ma trzy sekcje z przełącznikiem u góry: Plan, Treningi i Ćwiczenia —
 * wszystkie trzy odpowiadają na pytanie „co trenuję”, a dzisiejszy termin i tak stoi na
 * ekranie Dziś. Połączenie Planu z Treningami zwolniło miejsce na Jedzenie bez szóstej
 * zakładki, która zeszłaby poniżej celu dotykowego. Jedzenie ma cztery sekcje: Dziennik,
 * Przepisy, Produkty i W pobliżu. Ustawienia siedzą w pasku aplikacji, bo otwiera się je raz
 * na miesiąc.
 *
 * `path` to stały korzeń zakładki. Trening i Jedzenie wracają do ostatniej sekcji, więc ich
 * odnośnik w pasku liczy `tabHref` przy każdym renderze.
 */
export const TABS: { key: TabKey; label: string; path: string; icon: IconName }[] = [
  { key: 'train', label: T.tabs.train, path: '#/sesja', icon: 'session' },
  { key: 'work', label: T.tabs.work, path: '#/treningi', icon: 'workouts' }, // i18n-ignore: trasa
  { key: 'food', label: T.tabs.food, path: '#/jedzenie', icon: 'food' },
  { key: 'ach', label: T.tabs.ach, path: '#/osiagniecia', icon: 'awards' },
  { key: 'prog', label: T.tabs.prog, path: '#/profil', icon: 'profile' },
];

/** Ustawienia mają własny przycisk w pasku aplikacji — poza dolnym paskiem, ale wciąż jeden klik. */
export const SETTINGS_PATH = '#/ustawienia';
/** Użytkownicy i dostęp — panel administratora kont (karta „Konto” w ustawieniach). */
export const USERS_PATH = '#/uzytkownicy';

/** Plakat polecający aplikację — z ustawień i z profilu. */
export const PROMO_PATH = '#/polec';

/**
 * Zdrowie i bezpieczeństwo: pełne zastrzeżenie (trening, jedzenie, badania, gdzie szukać pomocy).
 * Prowadzą tu karta w ustawieniach i odnośnik „Więcej” przy każdej podpowiedzi o jedzeniu.
 */
export const HEALTH_PATH = '#/zdrowie';

/**
 * Kalendarz: treningi, zakupy i badania na miesiąc, z eksportem do Kalendarza Google i pliku .ics.
 * Prowadzą tu karta na ekranie Dziś, karta przypomnień w ustawieniach i lista zakupów.
 */
export const CALENDAR_PATH = '#/kalendarz';

/**
 * „Czy mój zegarek jest obsługiwany?” — ustawienia z kartą zegarka. Krótki adres do wklejenia
 * w opis aplikacji w Connect IQ Store; `?model=fr265` (identyfikator albo tekst) wpisuje model.
 */
export const WATCH_PATH = '#/zegarek';

/**
 * Czy adres prowadzi wprost do karty urządzenia: `#/zegarek` albo `#/ustawienia?karta=…`. Kto
 * przyszedł z takiego linku, szuka jednej odpowiedzi — wprowadzenie dla nowych go nie zasłania
 * (tylko w tej wizycie; przy następnym zwykłym starcie wejdzie jak zawsze).
 */
export const isDeviceLink = (hash: string): boolean =>
  hashPath(hash) === WATCH_PATH || (hashPath(hash) === SETTINGS_PATH && !!hashQuery(hash).get('karta'));

const TAB_BY_PATH: Record<string, TabKey> = {
  sesja: 'train',
  // Stary adres zakładki. Zostaje, żeby zapisane linki i zakładki przeglądarki dalej działały.
  trening: 'train',
  // Stary adres zakładki Plan — dziś sekcja Treningu pod tym samym adresem.
  plan: 'plan',
  profil: 'prog',
  // Stary adres zakładki poziomów. Zapisane linki prowadzą teraz do profilu, w którym
  // te same liczby siedzą przy historii, zamiast obok niej.
  poziomy: 'prog',
  osiagniecia: 'ach',
  treningi: 'work',
  ustawienia: 'set',
  // Sprawdzanie modelu zegarka: te same ustawienia, przewinięte do karty zegarka.
  zegarek: 'set',
};

export const exercisePath = (id: ExerciseId): string => `#/cwiczenia/${encodeURIComponent(id)}`;

/** Atlas ćwiczeń — trzecia sekcja zakładki Trening. */
export const ATLAS_PATH = '#/cwiczenia';

/**
 * Zakładka Jedzenie: dziennik (z podstronami planu posiłków, postępu i profilu diety), przepisy,
 * produkty i sklepy w pobliżu. Stan strony — wyszukiwanie, filtry, otwarty produkt — siedzi
 * w zapytaniu wewnątrz hasha (`#/produkty?q=skyr`), więc trasa go nie widzi.
 */
export const FOOD_PATH = '#/jedzenie';
export const RECIPES_PATH = '#/przepisy';
export const PRODUCTS_PATH = '#/produkty';
export const NEARBY_PATH = '#/w-poblizu';

/**
 * Lokale — menu sieci gastronomicznych z wartościami odżywczymi. Podstrona Produktów (ze strzałką
 * wstecz), a nie piąta sekcja: pięć pozycji przełącznika nie mieści się na ekranie 320 px.
 */
export const RESTAURANTS_PATH = '#/lokale';
export const restaurantPath = (chain: string): string => `${RESTAURANTS_PATH}/${encodeURIComponent(chain)}`;

/**
 * Współpraca z prowadzącym (GYM TRACKER Sztab). Bez własnej zakładki — należy do profilu, jak
 * historia ćwiczeń. Zaproszenie przychodzi linkiem `#/wspolpraca/zaproszenie?i=…&f=…`
 * (`INVITE_PATH` w `@gymtracker/link`); jedna współpraca pod swoim numerem, zalecenie pod
 * `#/wspolpraca/zalecenie/<numer>`.
 */
export const LINK_PATH = '#/wspolpraca';
export const LINK_INVITE_PATH = '#/wspolpraca/zaproszenie';
export const linkConnectionPath = (id: string): string => `${LINK_PATH}/${encodeURIComponent(id)}`;
export const linkAssignmentPath = (id: string): string => `${LINK_PATH}/zalecenie/${encodeURIComponent(id)}`;
export const linkChatPath = (id: string): string => `${LINK_PATH}/${encodeURIComponent(id)}/wiadomosci`;
export const linkVisitsPath = (id: string): string => `${LINK_PATH}/${encodeURIComponent(id)}/wizyty`;

/** Czy adres to link zaproszenia — wprowadzenie dla nowych go wtedy nie zasłania. */
export const isLinkInvite = (hash: string): boolean => hashPath(hash) === LINK_INVITE_PATH;

export type LinkRoute = Extract<
  Route,
  { kind: 'link' } | { kind: 'linkInvite' } | { kind: 'linkConnection' } | { kind: 'linkAssignment' } | { kind: 'linkChat' } | { kind: 'linkVisits' }
>;
export const isLinkRoute = (route: Route): route is LinkRoute =>
  route.kind === 'link' ||
  route.kind === 'linkInvite' ||
  route.kind === 'linkConnection' ||
  route.kind === 'linkAssignment' ||
  route.kind === 'linkChat' ||
  route.kind === 'linkVisits';

/** Trasy zakładki Jedzenie: sekcje, podstrony dziennika i lokale. */
export type FoodRoute = Extract<Route, { kind: 'food' } | { kind: 'diet' } | { kind: 'restaurants' }>;
export const isFoodRoute = (route: Route): route is FoodRoute =>
  route.kind === 'food' || route.kind === 'diet' || route.kind === 'restaurants';

/** Korzeń każdej sekcji jedzenia. */
export const FOOD_SECTION_PATH: Record<FoodSection, string> = {
  diary: FOOD_PATH,
  recipes: RECIPES_PATH,
  products: PRODUCTS_PATH,
  nearby: NEARBY_PATH,
};

const FOOD_BY_PATH = Object.fromEntries(
  Object.entries(FOOD_SECTION_PATH).map(([k, v]) => [v.slice(2), k as FoodSection]),
) as Record<string, FoodSection>;

const DIET_SLUG: Record<DietPage, string> = {
  plan: 'plan',
  plans: 'plany',
  progress: 'postep',
  profile: 'profil',
  shopping: 'zakupy',
  labs: 'badania',
};

const DIET_BY_SLUG = Object.fromEntries(Object.entries(DIET_SLUG).map(([k, v]) => [v, k as DietPage])) as Record<
  string,
  DietPage
>;

export const dietPath = (page: DietPage): string => `${FOOD_PATH}/${DIET_SLUG[page]}`;

const FOOD_TITLE: Record<FoodSection, string> = T.food;

const DIET_TITLE: Record<DietPage, string> = T.diet;

/** Pozycja przełącznika sekcji: adres korzenia sekcji i jej nazwa. */
export interface SectionLink {
  path: string;
  label: string;
}

/**
 * Sekcje zakładek, w kolejności przełącznika u góry ekranu. Korzeń sekcji zachowuje się jak
 * korzeń zakładki: bez strzałki wstecz, z pamięcią przewinięcia, a zakładka do niego wraca.
 */
export const SECTIONS: Record<'work' | 'food', readonly SectionLink[]> = {
  work: [
    { path: '#/plan', label: T.sections.plan },
    { path: '#/treningi', label: T.sections.workouts }, // i18n-ignore: trasa
    { path: ATLAS_PATH, label: T.sections.atlas },
  ],
  food: [
    { path: FOOD_PATH, label: T.sections.diary },
    { path: RECIPES_PATH, label: T.food.recipes },
    { path: PRODUCTS_PATH, label: T.food.products },
    { path: NEARBY_PATH, label: T.food.nearby },
  ],
};

/** Podgląd treningu: ćwiczenia z seriami, mięśnie, doradca i start. */
export const workoutPath = (id: string): string => `#/treningi/${encodeURIComponent(id)}`; // i18n-ignore: trasa

/**
 * Kreator: pusty albo z kopią gotowego treningu. `add` — ćwiczenie do dopisania na wejściu
 * (z atlasu: „Dodaj do treningu”); bez kopii w miejscu treningu stoi „-”.
 */
export const workoutNewPath = (from?: string, add?: string): string =>
  add
    ? `#/treningi/nowy/${from ? encodeURIComponent(from) : '-'}/${encodeURIComponent(add)}` // i18n-ignore: trasa
    : from
      ? `#/treningi/nowy/${encodeURIComponent(from)}` // i18n-ignore: trasa
      : '#/treningi/nowy'; // i18n-ignore: trasa

export const workoutEditPath = (id: string, add?: string): string =>
  `#/treningi/${encodeURIComponent(id)}/edytuj${add ? `/${encodeURIComponent(add)}` : ''}`; // i18n-ignore: trasa

/** Katalog planów, konfigurator klasyczny, podgląd planu i kreator. */
export const PLANS_PATH = '#/plany';
export const PLAN_CLASSIC_PATH = '#/plany/klasyczny';
export const PLAN_NEW_PATH = '#/plany/nowy';
export const planPath = (id: string): string => `#/plany/${encodeURIComponent(id)}`;
export const planEditPath = (id: string): string => `#/plany/${encodeURIComponent(id)}/edytuj`;

/** Historia ćwiczenia w profilu. Osobny adres, więc da się ją wysłać albo zapisać. */
export const statsPath = (id: ExerciseId): string => `#/profil/${encodeURIComponent(id)}`;

/**
 * Przekąski ruchowe. Bez własnej zakładki — siódma zeszłaby poniżej 44 px celu dotykowego —
 * więc mają adresy i wejścia z ekranu sesji, profilu i podstrony ćwiczenia. Dwa widoki:
 * historia pod `#/przekaski` i zapis jednej przekąski. Zapis z identyfikatorem otwiera się
 * od razu z tym ćwiczeniem — tak wyglądały dawne linki, więc dalej prowadzą do celu.
 */
export const snacksPath = (): string => '#/przekaski';

export const snackAddPath = (id?: ExerciseId): string =>
  id ? `#/przekaski/${encodeURIComponent(id)}` : '#/przekaski/dodaj';

/**
 * Kroki, bieżnia, rower i taniec. Też bez zakładki, z tych samych powodów co przekąski: historia
 * pod `#/cardio` i zapis pod `#/cardio/kroki`, `#/cardio/bieznia`, `#/cardio/rower`,
 * `#/cardio/taniec` — adres mówi, co się wpisuje, więc skrót z ekranu Dziś otwiera od razu
 * właściwy formularz.
 */
export const cardioPath = (): string => '#/cardio';

const SPORT_SLUG: Record<CardioSport, string> = {
  steps: 'kroki', // i18n-ignore: trasa
  treadmill: 'bieznia',
  bike: 'rower',
  dance: 'taniec',
};

export const cardioAddPath = (sport: CardioSport = 'steps'): string => `#/cardio/${SPORT_SLUG[sport]}`;

const SPORT_BY_SLUG = Object.fromEntries(
  Object.entries(SPORT_SLUG).map(([k, v]) => [v, k as CardioSport]),
) as Record<string, CardioSport>;

/** Nazwa formularza w pasku aplikacji — to, co się wpisuje. */
export const SPORT_TITLE: Record<CardioSport, string> = T.sport;

/** Czy od uruchomienia była już jakaś zmiana trasy w aplikacji. */
let movedInApp = false;

/** Ekran: tytuł w pasku aplikacji i dokąd prowadzi strzałka wstecz. Zakładki nie mają rodzica. */
export interface Screen {
  title: string;
  parent: string | null;
}

const TAB_SCREEN: Record<TabKey, Screen> = {
  train: { title: T.screen.train, parent: null },
  plan: { title: T.screen.plan, parent: null },
  atlas: { title: T.screen.atlas, parent: null },
  ach: { title: T.screen.ach, parent: null },
  prog: { title: T.screen.prog, parent: null },
  work: { title: T.screen.work, parent: null },
  food: { title: T.screen.food, parent: null },
  set: { title: T.screen.set, parent: '#/profil' },
};

/**
 * Tytuł i rodzic ekranu. Podstrona ćwiczenia nosi w pasku nazwę rodzaju, a nie ćwiczenia:
 * nazwa stoi dużą czcionką w treści, a powtórzona w pasku byłaby tą samą informacją dwa razy.
 */
export function screenOf(route: Route): Screen {
  switch (route.kind) {
    case 'tab':
      return TAB_SCREEN[route.tab];
    case 'atlas':
      // Sekcja zakładki Trening — przełącznik u góry ekranu, więc bez strzałki wstecz.
      return { title: T.exercises, parent: null };
    case 'workout':
      return { title: T.workout, parent: '#/treningi' }; // i18n-ignore: trasa
    case 'workoutEdit':
      return { title: route.id ? T.editWorkout : T.newWorkout, parent: '#/treningi' }; // i18n-ignore: trasa
    case 'plans':
      return { title: T.plans, parent: '#/plan' };
    case 'planClassic':
      return { title: T.classic, parent: PLANS_PATH };
    case 'planDetail':
      return { title: T.planOne, parent: PLANS_PATH };
    case 'planEdit':
      return { title: route.id ? T.editPlan : T.newPlan, parent: PLANS_PATH };
    case 'exercise':
      return { title: T.exercise, parent: '#/cwiczenia' };
    case 'exstats':
      return { title: T.history, parent: '#/profil' };
    case 'snacks':
      return { title: T.snacks, parent: '#/sesja' };
    case 'snackAdd':
      return { title: T.snack, parent: '#/sesja' };
    case 'cardio':
      return { title: T.cardio, parent: '#/sesja' };
    case 'cardioAdd':
      return { title: SPORT_TITLE[route.sport ?? 'steps'], parent: '#/sesja' };
    case 'promo':
      return { title: T.promo, parent: SETTINGS_PATH };
    case 'users':
      return { title: T.users, parent: SETTINGS_PATH };
    case 'health':
      return { title: T.health, parent: SETTINGS_PATH };
    case 'calendar':
      return { title: T.calendar, parent: HOME };
    case 'food':
      return { title: FOOD_TITLE[route.section], parent: null };
    case 'diet':
      // Lista planów należy do planu posiłków: strzałka wraca do niego. Lista zakupów liczy się
      // też z dziennika (kafelek „Zakupy”), więc wraca do dziennika, jak inne podstrony diety.
      return {
        title: DIET_TITLE[route.page],
        parent: route.page === 'plans' ? dietPath('plan') : FOOD_PATH,
      };
    case 'restaurants':
      // Nazwa sieci stoi dużą czcionką w treści — w pasku, jak przy ćwiczeniu, rodzaj strony.
      return route.chain ? { title: T.menu, parent: RESTAURANTS_PATH } : { title: T.restaurants, parent: PRODUCTS_PATH };
    case 'link':
      return { title: T.link, parent: '#/profil' };
    case 'linkInvite':
      return { title: T.invite, parent: LINK_PATH };
    case 'linkConnection':
      return { title: T.link, parent: LINK_PATH };
    case 'linkAssignment':
      return { title: T.assignment, parent: LINK_PATH };
    case 'linkChat':
      return { title: T.chat, parent: linkConnectionPath(route.id) };
    case 'linkVisits':
      return { title: T.visits, parent: linkConnectionPath(route.id) };
  }
}

const HOME = '#/sesja';

/**
 * Ścieżka trasy: hash bez zapytania, z pustym sprowadzonym do ekranu Dziś. Zapytanie to stan
 * strony (filtry, otwarty produkt), więc o tym, czy to „ten sam ekran”, decyduje sama ścieżka.
 */
const norm = (hash: string): string => {
  const path = hashPath(hash);
  return path && path !== '#/' && path !== '#' ? path : HOME;
};

/** Bieżący adres bez zapytania, z pustym sprowadzonym do ekranu Dziś. */
export const currentPath = (): string => norm(window.location.hash);

const ROOTS = new Set([...TABS.map((t) => t.path), ...SECTIONS.work.map((s) => s.path), ...SECTIONS.food.map((s) => s.path)]);

/** Czy adres to korzeń zakładki albo jej sekcji — tam przewinięcie się pamięta. */
export const isTabRoot = (hash: string): boolean => ROOTS.has(norm(hash));

/** Zakładka, której sekcją jest ten adres; `null` dla podstron i zakładek bez sekcji. */
const sectionTab = (hash: string): 'work' | 'food' | null => {
  const path = norm(hash);
  if (SECTIONS.work.some((s) => s.path === path)) return 'work';
  if (SECTIONS.food.some((s) => s.path === path)) return 'food';
  return null;
};

/*
 * Pamięć sekcji — jak osobny stos na zakładkę w iOS. Każda sekcja pamięta swój ostatni adres
 * razem z zapytaniem (produkty wracają z wyszukiwaniem i filtrami, jak w Produktach PL), a każda
 * zakładka — swoją ostatnią sekcję: Trening otwiera się tam, gdzie ktoś go zostawił. Kopia
 * w `sessionStorage` przetrwa przeładowanie strony, ale nie zamknięcie karty: nowa wizyta zaczyna
 * od sekcji domyślnych. Bez dostępu do pamięci przeglądarki (tryb prywatny, testy w node) pamięć
 * zostaje tylko w tej wizycie.
 */
const SECTIONS_KEY = 'gt:sections';

interface SectionMemory {
  /** Ostatnia sekcja zakładki — ścieżka jej korzenia. */
  tabs: Partial<Record<'work' | 'food', string>>;
  /** Ostatni pełny adres sekcji (z zapytaniem) pod ścieżką jej korzenia. */
  hashes: Record<string, string>;
}

function readSections(): SectionMemory {
  const memo: SectionMemory = { tabs: {}, hashes: {} };
  try {
    const raw = JSON.parse(window.sessionStorage.getItem(SECTIONS_KEY) ?? 'null') as Partial<SectionMemory> | null;
    // Tylko korzenie sekcji, każdy pod własną ścieżką i w swojej zakładce — ręcznie zmieniony
    // zapis nie przeniesie nikogo gdzie indziej.
    for (const [path, hash] of Object.entries(raw?.hashes ?? {})) {
      if (typeof hash === 'string' && hash.startsWith('#/') && sectionTab(path) && norm(hash) === path) memo.hashes[path] = hash;
    }
    for (const [tab, path] of Object.entries(raw?.tabs ?? {})) {
      if (typeof path === 'string' && sectionTab(path) === tab && norm(path) === path) memo.tabs[tab as 'work' | 'food'] = path;
    }
  } catch {
    // Zepsuty zapis albo brak dostępu — zaczynamy od sekcji domyślnych.
  }
  return memo;
}

const memory = readSections();

function saveSections(): void {
  try {
    window.sessionStorage.setItem(SECTIONS_KEY, JSON.stringify(memory));
  } catch {
    // Pamięć przeglądarki niedostępna — zostaje pamięć tej wizyty.
  }
}

/** Zapamiętuje adres, jeśli to korzeń sekcji; podstrony i zakładki bez sekcji nic nie zmieniają. */
export function rememberSection(hash: string): void {
  const tab = sectionTab(hash);
  if (!tab) return;
  const path = norm(hash);
  if (memory.hashes[path] === hash && memory.tabs[tab] === path) return;
  memory.hashes[path] = hash;
  memory.tabs[tab] = path;
  saveSections();
}

/** Zapomina sekcje — kolejne wejście w zakładkę idzie do sekcji domyślnej, bez zapamiętanych filtrów. */
export function forgetSections(): void {
  memory.tabs = {};
  memory.hashes = {};
  saveSections();
}

/** Adres sekcji z jej ostatnim stanem w zapytaniu — dokąd prowadzi pozycja przełącznika sekcji. */
export const sectionHref = (path: string): string => memory.hashes[path] ?? path;

/**
 * Dokąd prowadzi zakładka w dolnym pasku. Trening i Jedzenie — do ostatniej sekcji (z jej
 * zapytaniem), a za pierwszym razem do domyślnej: Plan, gdy plan trwa (stamtąd widać kolejny
 * termin), inaczej Treningi; Jedzenie — Dziennik. Pozostałe zakładki mają stały adres.
 */
export function tabHref(key: TabKey, opts: { hasPlan: boolean }): string {
  if (key === 'work') return sectionHref(memory.tabs.work ?? (opts.hasPlan ? '#/plan' : '#/treningi')); // i18n-ignore: trasa
  if (key === 'food') return sectionHref(memory.tabs.food ?? FOOD_PATH);
  return TABS.find((t) => t.key === key)?.path ?? HOME;
}

/*
 * Pamięć przewinięcia. Każda zakładka wraca tam, gdzie ktoś ją zostawił, a powrót strzałką
 * z podstrony wraca na to samo miejsce listy — tak działają paski zakładek w iOS i Material.
 * Wejście w nową podstronę zaczyna się od góry. Wstecz rozpoznajemy po własnym stosie
 * adresów: zdarzenie `popstate` przeglądarki odpala się różnie przy zmianie samego hasha.
 */
const scrollMemo = new Map<string, number>();
const trail: string[] = [];

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

/**
 * Powrót tam, skąd ktoś przyszedł — po zapisie przekąski na ekran sesji, do atlasu albo do
 * historii ćwiczenia. Przycisk „wstecz” przeglądarki zna tę drogę lepiej niż jakakolwiek
 * zapamiętana ścieżka. Gdy ktoś otworzył adres wprost, historii w aplikacji nie ma i cofnięcie
 * wyprowadziłoby go ze strony, więc wtedy idzie na ekran zapasowy.
 */
export const goBack = (fallback: string): void => {
  // O cofnięciu decyduje własny stos tras, a nie `history.length`: po wejściu z linku
  // i jednym kroku wstecz historia przeglądarki ma dwa wpisy, ale w aplikacji nie ma już
  // dokąd wrócić — kolejne `back()` nic by nie zrobiło albo wyprowadziło ze strony.
  if (movedInApp && trail.length > 1) window.history.back();
  else go(fallback);
};

export function parseHash(hash: string): Route {
  // Ręcznie zepsuty adres (`%E0%A4%A`) nie może wywrócić aplikacji — zostaje wtedy surowy fragment.
  const decode = (x: string): string => {
    try {
      return decodeURIComponent(x);
    } catch {
      return x;
    }
  };
  const parts = hashPath(hash).replace(/^#\/?/, '').split('/').filter(Boolean).map(decode);
  const [head, second] = parts;
  if (!head) return { kind: 'tab', tab: 'train' };
  // Nieznana podstrona dziennika prowadzi do samego dziennika — adres zostaje w swojej zakładce.
  if (head === 'jedzenie' && second && Object.hasOwn(DIET_BY_SLUG, second)) return { kind: 'diet', page: DIET_BY_SLUG[second]! };
  if (Object.hasOwn(FOOD_BY_PATH, head)) return { kind: 'food', section: FOOD_BY_PATH[head]! };
  if (head === 'lokale') return { kind: 'restaurants', chain: second ?? null };
  if (head === 'cwiczenia') return second ? { kind: 'exercise', id: second } : { kind: 'atlas' };
  if (head === 'profil' && second) return { kind: 'exstats', id: second };
  if (head === 'przekaski') {
    if (!second) return { kind: 'snacks' };
    return second === 'dodaj' ? { kind: 'snackAdd' } : { kind: 'snackAdd', id: second };
  }
  if (head === 'treningi' && second) { // i18n-ignore: trasa
    const third = parts[2];
    const add = parts[3];
    if (second === 'nowy') return { kind: 'workoutEdit', from: third === '-' ? undefined : third, add };
    return third === 'edytuj' ? { kind: 'workoutEdit', id: second, add } : { kind: 'workout', id: second };
  }
  if (head === 'plany') {
    const third = parts[2];
    if (!second) return { kind: 'plans' };
    if (second === 'klasyczny') return { kind: 'planClassic' };
    if (second === 'nowy') return { kind: 'planEdit' };
    return third === 'edytuj' ? { kind: 'planEdit', id: second } : { kind: 'planDetail', id: second };
  }
  if (head === 'wspolpraca') {
    if (!second) return { kind: 'link' };
    if (second === 'zaproszenie') return { kind: 'linkInvite' };
    if (second === 'zalecenie') return parts[2] ? { kind: 'linkAssignment', id: parts[2] } : { kind: 'link' };
    if (parts[2] === 'wiadomosci') return { kind: 'linkChat', id: second };
    if (parts[2] === 'wizyty') return { kind: 'linkVisits', id: second };
    return { kind: 'linkConnection', id: second };
  }
  if (head === 'polec') return { kind: 'promo' };
  if (head === 'uzytkownicy') return { kind: 'users' };
  if (head === 'zdrowie') return { kind: 'health' };
  if (head === 'kalendarz') return { kind: 'calendar' };
  if (head === 'cardio') {
    if (!second) return { kind: 'cardio' };
    // Nieznany rodzaj otwiera kroki — zapis zawsze ma dokąd prowadzić. `hasOwn`, bo ręcznie
    // wpisane `#/cardio/constructor` trafiłoby inaczej w prototyp obiektu zamiast w zapas.
    return { kind: 'cardioAdd', sport: Object.hasOwn(SPORT_BY_SLUG, second) ? SPORT_BY_SLUG[second] : 'steps' };
  }
  // `hasOwn`, bo ręcznie wpisane `#/constructor` trafiłoby w prototyp obiektu zamiast w zapas.
  const tab = Object.hasOwn(TAB_BY_PATH, head) ? TAB_BY_PATH[head] : undefined;
  return tab ? { kind: 'tab', tab } : { kind: 'tab', tab: 'train' };
}

/**
 * Zmiana trasy przez hash, więc przycisk „wstecz” w przeglądarce działa bez dodatkowego kodu.
 * `top` zapomina zapamiętane przewinięcie celu — po starcie treningu albo planu ekran ma się
 * zacząć od góry, a nie tam, gdzie ktoś zostawił go przed chwilą w innym stanie.
 */
export const go = (path: string, opts?: { top?: boolean; replace?: boolean }): void => {
  if (opts?.top) scrollMemo.delete(norm(path));
  // Cały adres, a nie sama ścieżka: `go('#/jedzenie?dodaj=1')` z dziennika to zmiana stanu strony
  // (router ją przepuści, strona przeczyta ją z `popstate`), a nie powtórzenie bieżącego adresu.
  if (window.location.hash === path) return;
  // Zapis z kreatora zastępuje kreator w historii: „wstecz” z podglądu nie ma wracać do
  // formularza, który właśnie się zamknął.
  if (opts?.replace) {
    // Cel jest tym samym ekranem, z którego się przyszło (podgląd → edycja → zapis): cofnięcie
    // zamiast podmiany, inaczej w historii zostałyby dwa takie same wpisy pod rząd.
    if (trail.length > 1 && trail[trail.length - 2] === norm(path)) {
      window.history.back();
      return;
    }
    // Ta sama ścieżka z innym zapytaniem nie trafi na stos tras, więc nie ma czego zdejmować.
    if (norm(path) !== currentPath()) trail.pop();
    window.location.replace(path);
    return;
  }
  window.location.hash = path;
};

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    if (!trail.length) trail.push(norm(window.location.hash));
    rememberSection(window.location.hash);
    const onChange = (e: HashChangeEvent) => {
      movedInApp = true;
      const old = new URL(e.oldURL).hash;
      const from = norm(old);
      const to = norm(window.location.hash);
      // Stary adres z zapytaniem, jakie miał w chwili wyjścia: strony jedzenia zmieniają je bez
      // `hashchange` (`replaceState`), a `oldURL` niesie już tę podmienioną wersję — dopiero tu
      // widać, z jakimi filtrami ktoś wyszedł.
      rememberSection(old);
      rememberSection(window.location.hash);
      // Ta sama strona, inny stan w zapytaniu — np. „wstecz” zamyka kartę produktu. To nie jest
      // przejście: bez wpisu na stos tras, bez przewijania i bez nowej trasy (zapytania trasa nie
      // czyta). Nowy stan strona czyta sama, z `popstate`.
      if (from === to) return;
      scrollMemo.set(from, window.scrollY);
      const back = trail.length > 1 && trail[trail.length - 2] === to;
      if (back) trail.pop();
      else trail.push(to);
      setRoute(parseHash(window.location.hash));
      const y = back || isTabRoot(to) ? (scrollMemo.get(to) ?? 0) : 0;
      // Dwie klatki: w pierwszej React podmienia ekran, w drugiej jest już co przewijać.
      requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, y)));
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

/**
 * Który przycisk nawigacji ma być podświetlony. Plan z katalogiem i kreatorem planów, atlas,
 * podstrona ćwiczenia, podgląd i kreator treningu należą do Treningu; historia ćwiczenia do
 * profilu — ten sam ruch, dwa różne pytania. Przekąski i kroki należą do ekranu Dziś: to ta
 * sama odpowiedź na pytanie „co robię dzisiaj”. Sekcje i podstrony diety — do Jedzenia.
 */
export function activeTab(route: Route): TabKey {
  switch (route.kind) {
    case 'tab':
      return route.tab === 'atlas' || route.tab === 'plan' ? 'work' : route.tab;
    case 'exstats':
    case 'promo':
    case 'users':
    case 'health':
    case 'link':
    case 'linkInvite':
    case 'linkConnection':
    case 'linkAssignment':
    case 'linkChat':
    case 'linkVisits':
      return 'prog';
    case 'snacks':
    case 'snackAdd':
    case 'cardio':
    case 'cardioAdd':
    case 'calendar':
      return 'train';
    case 'plans':
    case 'planClassic':
    case 'planDetail':
    case 'planEdit':
    case 'atlas':
    case 'exercise':
    case 'workout':
    case 'workoutEdit':
      return 'work';
    case 'food':
    case 'diet':
    case 'restaurants':
      return 'food';
  }
}
