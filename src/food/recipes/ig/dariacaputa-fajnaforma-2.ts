import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Second pass over the Instagram profiles @dariacaputa and @fajnaforma: dishes that were left out
 * the first time for want of an ingredient this app now lists. Only the idea of each dish comes
 * from a post; the amounts are the post's own (household measures turned into grams) and every word
 * is written here. A dish that still needs a product the app does not list, or that does not pass
 * THE RULE at the post's own amounts, is not in this file.
 */
export const IG_DARIACAPUTA_FAJNAFORMA_2_RECIPES: Recipe[] = [
  {
    id: 'ig-dariacaputa-blacha-bananowo-czekoladowa',
    name: say('Blacha bananowo-czekoladowa z serka wiejskiego', 'Banana-chocolate cottage cheese tray bake'),
    kind: 'slone',
    minutes: 30,
    servings: 4,
    tool: say('Blender i frytkownica beztłuszczowa (lub piekarnik)', 'Blender and air fryer (or oven)'),
    description: say(
      'Miękkie ciasto z serka wiejskiego, banana i białka w proszku, z kawałkami gorzkiej czekolady.',
      'A soft bake of cottage cheese, banana and protein powder, studded with dark chocolate.',
    ),
    inspiredBy: instagram('Blacha bananowo-czekoladowa z serka wiejskiego (air fryer)', 'DdHIOiBMJ2_'),
    items: [
      {
        ingredient: 'cottage',
        grams: 200,
        measure: say('200 g serka wiejskiego wysokobiałkowego', '200 g high-protein cottage cheese'),
      },
      {
        ingredient: 'banana',
        grams: 120,
        measure: say('1 dojrzały banan', '1 ripe banana'),
      },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('30 g białka w proszku', '30 g protein powder'),
      },
      { ingredient: 'peanutButter', grams: 20, measure: say('20 g', '20 g') },
      { ingredient: 'cocoa', grams: 10, measure: say('10 g', '10 g') },
      {
        ingredient: 'darkChocolate',
        grams: 15,
        measure: say('3 kostki', '3 squares'),
      },
    ],
    steps: [
      say(
        'Zblenduj serek, banana, jajko, białko w proszku, masło orzechowe i kakao na gładką masę.',
        'Blend the cottage cheese, banana, egg, protein powder, peanut butter and cocoa until smooth.',
      ),
      say(
        'Wmieszaj pokruszoną czekoladę i wylej masę do formy wyłożonej papierem.',
        'Stir in the crushed chocolate and pour into a paper-lined tin.',
      ),
      say(
        'Na wierzchu ułóż plasterki banana, jeśli lubisz karmelizowaną skórkę.',
        'Lay banana slices on top if you like a caramelised crust.',
      ),
      say(
        'Piecz 20 minut w 180°C, ostudź i pokrój na 4 kawałki.',
        'Bake for 20 minutes at 180°C, let cool and cut into 4 pieces.',
      ),
    ],
  },
  {
    id: 'ig-dariacaputa-pizza-na-ciescie-z-serka-wiejskiego',
    name: say('Proteinowa pizza na cieście z serka wiejskiego', 'Protein pizza on a cottage cheese base'),
    kind: 'obiad',
    minutes: 40,
    tool: say('Piekarnik i blender', 'Oven and blender'),
    description: say(
      'Cienkie ciasto z serka wiejskiego i jajka, z sosem pomidorowym, wędliną z kurczaka i lekkim serem.',
      'A thin base of cottage cheese and egg, topped with tomato sauce, chicken ham and light cheese.',
    ),
    inspiredBy: instagram('Proteinowa pizza na cieście z serka wiejskiego', 'Da5n_ZyMWa1'),
    items: [
      {
        ingredient: 'cottage',
        grams: 200,
        measure: say('200 g serka wiejskiego lekkiego', '200 g light cottage cheese'),
      },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'flour',
        grams: 60,
        measure: say('60 g mąki pszennej lub orkiszowej', '60 g wheat or spelt flour'),
      },
      {
        ingredient: 'passata',
        grams: 40,
        measure: say(
          'ok. 3 łyżki sosu (ilość nie podana w poście, założona)',
          'about 3 tbsp sauce (amount not given in the post, assumed)',
        ),
      },
      {
        ingredient: 'chicken',
        grams: 40,
        measure: say('40 g chudej wędliny z kurczaka', '40 g lean chicken ham'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 30,
        measure: say(
          '30 g sera light (w poście: ser piórko)',
          '30 g light cheese (the post uses a light slicing cheese)',
        ),
      },
    ],
    steps: [
      say(
        'Wymieszaj serek, jajko i mąkę na gęste ciasto i rozsmaruj je cienko na blasze z papierem.',
        'Mix the cottage cheese, egg and flour into a thick batter and spread it thin on a lined tray.',
      ),
      say('Piecz 25 minut w 185°C z termoobiegiem.', 'Bake for 25 minutes at 185°C with the fan on.'),
      say(
        'Posmaruj spód sosem, ułóż wędlinę i starty ser.',
        'Spread the base with sauce and add the ham and grated cheese.',
      ),
      say(
        'Piecz jeszcze 10 minut, na koniec dodaj świeżą rukolę, jeśli chcesz.',
        'Bake 10 more minutes, then add fresh rocket if you like.',
      ),
    ],
  },
  {
    id: 'ig-dariacaputa-pudding-chia-z-jogurtem',
    name: say('Pudding chia z jogurtem i truskawkami', 'Chia pudding with yoghurt and strawberries'),
    kind: 'miska',
    minutes: 5,
    tool: say('Miska lub słoik', 'A bowl or a jar'),
    description: say(
      'Chia nasiąknięta jogurtem i białkiem w proszku przez noc, z truskawkami i odrobiną gorzkiej czekolady.',
      'Chia soaked overnight in yoghurt and protein powder, with strawberries and a little dark chocolate.',
    ),
    inspiredBy: instagram('Pudding chia z jogurtem i truskawkami', 'DXHvA3-jAEt'),
    items: [
      {
        ingredient: 'chia',
        grams: 20,
        measure: say('20 g nasion chia', '20 g chia seeds'),
      },
      {
        ingredient: 'proteinYogurt',
        grams: 100,
        measure: say('100 g jogurtu greckiego lekkiego', '100 g light Greek yoghurt'),
      },
      {
        ingredient: 'whey',
        grams: 25,
        measure: say('25 g białka w proszku', '25 g protein powder'),
      },
      {
        ingredient: 'strawberries',
        grams: 100,
        measure: say('100 g truskawek lub owoców leśnych', '100 g strawberries or forest fruit'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 5,
        measure: say('1 starta kostka', '1 grated square'),
      },
      {
        ingredient: 'water',
        grams: 30,
        measure: say('odrobina wody', 'a splash of water'),
      },
    ],
    steps: [
      say(
        'Wymieszaj chia, jogurt, białko w proszku i odrobinę wody.',
        'Stir the chia, yoghurt, protein powder and a splash of water together.',
      ),
      say('Przykryj i wstaw na noc do lodówki, aż zgęstnieje.', 'Cover and leave in the fridge overnight until thick.'),
      say(
        'Rano ułóż na wierzchu truskawki i startą czekoladę.',
        'In the morning top with strawberries and grated chocolate.',
      ),
    ],
  },
  {
    id: 'ig-fajnaforma-batoniki-proteinowe-z-polewa-kakaowa',
    name: say('Batoniki proteinowe z polewą kakaową', 'Protein bars with a cocoa glaze'),
    kind: 'mix',
    minutes: 30,
    servings: 8,
    tool: say('Miska i forma', 'A bowl and a tin'),
    description: say(
      'Masa z białka w proszku, masła orzechowego i mąki owsianej, pokryta kakaową polewą; chłodzona w lodówce.',
      'A dough of protein powder, peanut butter and oat flour, covered with a cocoa glaze and chilled.',
    ),
    inspiredBy: instagram('Batoniki proteinowe z polewą kakaową', 'DTNh5pWjLdV'),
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
  {
    id: 'ig-fajnaforma-lava-cake-proteinowa',
    name: say('Jednoporcjowa lava cake proteinowa', 'Single-serve protein lava cake'),
    kind: 'slone',
    minutes: 15,
    tool: say('Piekarnik i kubek lub ramekin', 'Oven and a mug or ramekin'),
    description: say(
      'Czekoladowe ciastko z białka w proszku, kakao i mleka, z płynnym środkiem po upieczeniu.',
      'A chocolate cake of protein powder, cocoa and milk with a molten middle.',
    ),
    inspiredBy: instagram('Jednoporcjowa lava cake proteinowa', 'Dcn4ndBM9kc', 'reel'),
    items: [
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('1 miarka czekoladowej odżywki', '1 scoop of chocolate protein powder'),
      },
      {
        ingredient: 'cocoa',
        grams: 8,
        measure: say('1,5 łyżki gorzkiego kakao', '1.5 tbsp unsweetened cocoa'),
      },
      {
        ingredient: 'milk',
        grams: 80,
        measure: say('80 ml mleka 1,5%', '80 ml 1.5% milk'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 5.5,
        measure: say('1 kostka', '1 square'),
      },
      {
        ingredient: 'sweetener',
        grams: 3,
        measure: say('słodzik do smaku (ilość założona)', 'sweetener to taste (amount assumed)'),
      },
    ],
    steps: [
      say(
        'Wymieszaj odżywkę, kakao, pół łyżeczki proszku do pieczenia i słodzik.',
        'Mix the protein powder, cocoa, half a teaspoon of baking powder and the sweetener.',
      ),
      say(
        'Wlej mleko i zamieszaj na gładko, przelej do ramekina.',
        'Add the milk, stir smooth and pour into a ramekin.',
      ),
      say(
        'Posyp kostką czekolady i piecz 8–10 minut w 180°C, aż środek zostanie płynny.',
        'Sprinkle with the chocolate and bake 8–10 minutes at 180°C, until the middle is still runny.',
      ),
    ],
  },
];
