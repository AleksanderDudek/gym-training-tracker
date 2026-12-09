import { say } from '../../../i18n';
import type { Recipe } from '../catalog';

/** Quick mixes: stirred or shaken in a minute. */
export const OWN_MIX: Recipe[] = [
  {
    id: 'batoniki-proteinowe-z-polewa-kakaowa',
    name: say('Batoniki proteinowe z polewą kakaową', 'Protein bars with a cocoa glaze'),
    kind: 'mix',
    minutes: 30,
    servings: 8,
    tool: say('Miska i forma', 'A bowl and a tin'),
    description: say(
      'Masa z białka w proszku, masła orzechowego i mąki owsianej, pokryta kakaową polewą; chłodzona w lodówce.',
      'A dough of protein powder, peanut butter and oat flour, covered with a cocoa glaze and chilled.',
    ),
    items: [
      {
        ingredient: 'whey',
        grams: 150,
        measure: say('150 g odżywki białkowej (izolat ciasteczkowy)', '150 g protein powder (cookie flavour isolate)'),
      },
      { ingredient: 'peanutButter', grams: 50, measure: say('50 g', '50 g') },
      {
        ingredient: 'oats',
        grams: 80,
        measure: say('80 g mąki owsianej (zmielone płatki)', '80 g oat flour (ground oats)'),
      },
      { ingredient: 'water', grams: 100, measure: say('100 ml', '100 ml') },
      { ingredient: 'cocoa', grams: 30, measure: say('30 g', '30 g') },
      { ingredient: 'butter', grams: 20, measure: say('20 g', '20 g') },
      {
        ingredient: 'milk',
        grams: 50,
        measure: say('50 ml mleka 0,5%', '50 ml 0.5% milk'),
      },
      {
        ingredient: 'sweetener',
        grams: 20,
        measure: say('20 g erytrytolu', '20 g erythritol'),
      },
    ],
    steps: [
      say(
        'Wymieszaj odżywkę, masło orzechowe, mąkę owsianą i wodę na zwartą masę.',
        'Mix the protein powder, peanut butter, oat flour and water into a firm dough.',
      ),
      say('Uformuj z niej 8 batoników w formie wyłożonej papierem.', 'Press it into 8 bars in a paper-lined tin.'),
      say(
        'Rozpuść masło i wymieszaj je z erytrytolem, kakao i mlekiem na gładką polewę.',
        'Melt the butter and stir it with the erythritol, cocoa and milk into a smooth glaze.',
      ),
      say(
        'Polej batoniki i schłodź w lodówce, aż polewa stężeje.',
        'Pour over the bars and chill until the glaze sets.',
      ),
    ],
  },
];
