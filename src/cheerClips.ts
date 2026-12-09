/**
 * Małpie okrzyki: koniec części treningu (`part`) i koniec całego treningu (`finale`).
 *
 * Wszystkie nagrania są z wyników „monkey” w efektach dźwiękowych Pixabay
 * (pixabay.com/sound-effects/search/monkey/) — te z podpisem „freesound_community”,
 * czyli kopie nagrań z Freesound. Pliki bierzemy z oryginału na Freesound (Pixabay nie wpuszcza
 * pobierania spoza przeglądarki), który ma licencję CC0 — domena publiczna, bez obowiązku
 * podpisu. Pominięte: nagrania oznaczone jako wygenerowane przez AI, człowiek udający małpę,
 * przesterowane („monkey2”) i z pogłosem i szumem („Affen schreit”).
 *
 * Pliki w `public/sounds/cheers/` robi `npm run sounds:cheers` (`scripts/sounds/cheers.ts`):
 * wycięcie fragmentu, filtr, wyciszenie brzegów i wyrównanie głośności. Fragmenty jednego
 * nagrania się nie nakładają — każdy okrzyk brzmi inaczej.
 */

export type CheerKind = 'part' | 'finale';

export interface CheerClip {
  id: string;
  kind: CheerKind;
  /**
   * Nagranie na Freesound (CC0) i jego strona na Pixabay — sama końcówka adresu
   * `pixabay.com/sound-effects/<pixabay>/` (pełne adresy obcych stron w kodzie pilnuje test CSP).
   */
  src: { freesound: number; user: string; title: string; pixabay: string };
  /** Wycięty fragment w sekundach. */
  cut: readonly [number, number];
  /** Dodatkowe filtry ffmpeg przed wyrównaniem głośności (szum, dudnienie). */
  filter?: string;
}

const RFG = 'Radio_fragola_gorizia';
const CHIMP2 = { freesound: 400084, user: RFG, title: 'chimpanzee2.wav', pixabay: 'nature-chimpanzee2-70420' };
const CHIMP = { freesound: 400085, user: RFG, title: 'chimpanzee.wav', pixabay: 'nature-chimpanzee-101055' };
const TROOP = { freesound: 400086, user: RFG, title: 'monkeys3.wav', pixabay: 'nature-monkeys3-30632' };
const SCREECH = { freesound: 400088, user: RFG, title: 'monkey.wav', pixabay: 'nature-monkey-30631' };
const LITTLE = { freesound: 400090, user: RFG, title: 'littlemonkey.wav', pixabay: 'nature-045210-littlemonkeywav-70406' };
const SCREAM = { freesound: 219816, user: 'saraonsins', title: 'monkey scream.wav', pixabay: 'nature-monkey-scream-6407' };
const MACACO = { freesound: 392030, user: 'rafaelpicoli', title: 'Macaco.wav', pixabay: 'nature-macaco-38923' };
const CARTOON = { freesound: 128473, user: 'DarkoZL', title: 'a monkey', pixabay: 'film-special-effects-a-monkey-90879' };
const GIBBON = { freesound: 67355, user: 'Bidone', title: 'Gibbon Monkey.mp3', pixabay: 'nature-gibbon-monkey-105463' };

/** Szum tła gibona: odszumienie i pasmo samego śpiewu. */
const GIBBON_CLEAN = 'afftdn=nr=18:nf=-45,highpass=f=700,lowpass=f=7500';

export const CHEER_CLIPS: readonly CheerClip[] = [
  // Koniec części: krótko i z werwą — pohukiwanie z kulminacją, pisk, śmiech.
  { id: 'part-chimp-hoot', kind: 'part', src: CHIMP2, cut: [0.45, 4.5] },
  { id: 'part-chimp-hoot-2', kind: 'part', src: CHIMP2, cut: [5.1, 9.6] },
  { id: 'part-troop', kind: 'part', src: TROOP, cut: [8.9, 13.4] },
  { id: 'part-screech', kind: 'part', src: SCREECH, cut: [4.3, 6.2] },
  { id: 'part-chatter', kind: 'part', src: SCREECH, cut: [9.6, 12.4] },
  { id: 'part-little', kind: 'part', src: LITTLE, cut: [7.2, 10.2] },
  { id: 'part-little-2', kind: 'part', src: LITTLE, cut: [13.4, 15.7] },
  { id: 'part-macaque', kind: 'part', src: MACACO, cut: [0.65, 3.55] },
  { id: 'part-cartoon', kind: 'part', src: CARTOON, cut: [0, 1.2] },
  // Koniec treningu: dłużej, narastająco, z wielkim finałem.
  { id: 'finale-chimp', kind: 'finale', src: CHIMP, cut: [1.2, 7.4] },
  { id: 'finale-troop', kind: 'finale', src: TROOP, cut: [0.2, 8.3] },
  { id: 'finale-scream', kind: 'finale', src: SCREAM, cut: [0, 4.38] },
  // Gibon w całości: coraz wyższe zawołania aż do szczytu — sam początek byłby urwany w pół śpiewu.
  { id: 'finale-gibbon', kind: 'finale', src: GIBBON, cut: [0, 7.42], filter: GIBBON_CLEAN },
];

/** Adres pliku okrzyku (względem bazy aplikacji — działa też pod podkatalogiem Pages). */
export const cheerUrl = (base: string, id: string): string => `${base}sounds/cheers/${id}.mp3`;
