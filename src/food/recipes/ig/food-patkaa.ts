import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Dishes from the Instagram profile @food.patkaa that pass THE RULE on typical values with the
 * post's own amounts. The dish and its idea come from the posts; the amounts are the posts' own
 * (household measures turned into grams), the swaps to this app's ingredients and every word are
 * written here.
 */
export const IG_FOOD_PATKAA_RECIPES: Recipe[] = [
  {
    id: 'ig-patkaa-pizza-twarogowa',
    name: say('Pizza na spodzie z twarogu', 'Quark-base pizza'),
    kind: 'slone',
    minutes: 30,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Mały spód z twarogu, jajka i odrobiny mąki, pod ketchupem i mozzarellą – pizza bez drożdży.',
      'A small base of quark, egg and a little flour under ketchup and mozzarella – a pizza with no yeast.',
    ),
    inspiredBy: instagram('Pizza twarogowa', 'DfAmyFPMU8T', 'reel'),
    items: [
      { ingredient: 'quark', grams: 100, measure: say('100 g', '100 g') },
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      { ingredient: 'flour', grams: 20, measure: say('20 g mąki', '20 g flour') },
      {
        ingredient: 'mozzarellaLight',
        grams: 60,
        measure: say('20 g do ciasta i 40 g na wierzch', '20 g in the base and 40 g on top'),
      },
      { ingredient: 'zeroSauce', grams: 30, measure: say('30 g ketchupu bez cukru', '30 g sugar-free ketchup') },
      { ingredient: 'saltPepper', grams: 2, measure: say('sól, pieprz, oregano', 'salt, pepper, oregano') },
    ],
    steps: [
      say(
        'Rozgnieć twaróg widelcem z jajkiem, mąką, częścią sera, szczyptą proszku do pieczenia i przyprawami.',
        'Mash the quark with the egg, flour, part of the cheese, a pinch of baking powder and the seasoning.',
      ),
      say(
        'Rozsmaruj masę na blasze z papierem w kształt pizzy i piecz około 15 minut w 190°C.',
        'Spread the mixture into a pizza shape on a lined tray and bake about 15 minutes at 190°C.',
      ),
      say(
        'Posmaruj ketchupem, posyp resztą mozzarelli i dopiecz jeszcze 5 minut.',
        'Brush with ketchup, scatter the rest of the mozzarella and bake 5 minutes more.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-nuggetsy-w-platkach-kukurydzianych',
    name: say('Nuggetsy z kurczaka w płatkach kukurydzianych', 'Chicken nuggets in a corn flake crust'),
    kind: 'obiad',
    minutes: 35,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Paski piersi w skyrze z jajkiem i chrupiącej skorupce z płatków – pieczone, bez smażenia.',
      'Chicken strips in a skyr-and-egg coat and a crunchy flake crust – baked, not fried.',
    ),
    inspiredBy: instagram('Chrupiące nuggetsy z kurczaka', 'DZVRrTXoaGP', 'reel'),
    items: [
      { ingredient: 'chickenFillet', grams: 300, measure: say('1 duża pierś', '1 large breast') },
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'skyr',
        grams: 100,
        measure: say('100 g (zamiast jogurtu naturalnego)', '100 g (instead of plain yoghurt)'),
      },
      { ingredient: 'cornFlakes', grams: 80, measure: say('80 g, pokruszone', '80 g, crushed') },
      { ingredient: 'saltPepper', grams: 2, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Pokrój pierś w paski i oprósz solą i pieprzem.',
        'Cut the breast into strips and season with salt and pepper.',
      ),
      say(
        'Wymieszaj jajko ze skyrem, a płatki pokrusz w torebce na grubszy piasek.',
        'Whisk the egg with the skyr and crush the flakes in a bag to a coarse sand.',
      ),
      say(
        'Każdy pasek zanurz w mieszance z jajka, obtocz w płatkach i ułóż na blasze.',
        'Dip each strip in the egg mixture, roll it in the flakes and set it on a tray.',
      ),
      say(
        'Piecz około 20 minut w 200°C, aż skorupka będzie złota, a mięso w środku białe.',
        'Bake about 20 minutes at 200°C until the crust is golden and the meat white inside.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-marchewkowe-ciasto-w-kubku',
    name: say('Jednoporcjowe ciasto marchewkowe', 'Single-serve carrot cake'),
    kind: 'miska',
    minutes: 30,
    tool: say('Miska i mała foremka', 'Bowl and a small mould'),
    description: say(
      'Starta marchew, jajko, płatki i odżywka pieczone w jednej foremce – ciepły deser z cynamonem.',
      'Grated carrot, egg, oats and protein powder baked in one small mould – a warm cinnamon dessert.',
    ),
    inspiredBy: instagram('Ciasto marchewkowe (jednoporcjowe)', 'DW1kNLfjIfM', 'reel'),
    items: [
      { ingredient: 'carrot', grams: 100, measure: say('100 g startej na drobnych oczkach', '100 g, finely grated') },
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      { ingredient: 'oats', grams: 20, measure: say('20 g zmielonych płatków', '20 g ground oats') },
      { ingredient: 'whey', grams: 20, measure: say('20 g (1 miarka)', '20 g (1 scoop)') },
      { ingredient: 'cinnamon', grams: 3, measure: say('1–1,5 łyżeczki', '1–1.5 tsp') },
    ],
    steps: [
      say(
        'Zmiel płatki w blenderze na mąkę i wymieszaj z odżywką, cynamonem i połową łyżeczki proszku do pieczenia.',
        'Grind the oats to flour and mix with the protein powder, the cinnamon and half a teaspoon of baking powder.',
      ),
      say(
        'Dodaj jajko i startą marchew, wymieszaj na jednolitą masę.',
        'Add the egg and the grated carrot and stir to a smooth batter.',
      ),
      say(
        'Przelej do małej, natłuszczonej foremki i piecz w 180°C, aż patyczek wyjdzie suchy.',
        'Pour into a small greased mould and bake at 180°C until a skewer comes out dry.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-pizza-na-serku-wiejskim',
    name: say('Pizza na spodzie z serka wiejskiego z kurczakiem', 'Cottage cheese pizza with chicken'),
    kind: 'obiad',
    minutes: 60,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Spód z serka wiejskiego, jajek i odrobiny mąki, na nim kurczak, przecier i dwa sery – duża blacha białka.',
      'A base of cottage cheese, eggs and a little flour topped with chicken, passata and two cheeses – a tray of protein.',
    ),
    inspiredBy: instagram('Białkowa pizza na serku wiejskim', 'DURCZgFDGDy', 'reel'),
    items: [
      { ingredient: 'cottage', grams: 400, measure: say('400 g', '400 g') },
      { ingredient: 'egg', grams: 220, measure: say('4 jajka', '4 eggs') },
      { ingredient: 'flour', grams: 60, measure: say('60 g mąki pełnoziarnistej', '60 g wholemeal flour') },
      { ingredient: 'chickenFillet', grams: 200, measure: say('200 g piersi', '200 g breast') },
      {
        ingredient: 'mozzarellaLight',
        grams: 170,
        measure: say('120 g mozzarelli light i 50 g sera light', '120 g light mozzarella and 50 g light cheese'),
      },
      { ingredient: 'passata', grams: 80, measure: say('80 g przecieru', '80 g passata') },
      {
        ingredient: 'saltPepper',
        grams: 2,
        measure: say('sól, pieprz, bazylia, przyprawa do kurczaka', 'salt, pepper, basil, chicken seasoning'),
      },
    ],
    steps: [
      say(
        'Zblenduj serek wiejski z jajkami, mąką, szczyptą proszku do pieczenia i przyprawami na gładką masę.',
        'Blend the cottage cheese with the eggs, flour, a pinch of baking powder and the seasoning until smooth.',
      ),
      say(
        'Wylej na blachę wyłożoną papierem i piecz 20–25 minut w 180°C.',
        'Pour onto a lined tray and bake 20–25 minutes at 180°C.',
      ),
      say(
        'Podsmaż kurczaka w przyprawach i porwij go na kawałki.',
        'Fry the chicken in the seasoning and tear it into pieces.',
      ),
      say(
        'Na upieczony spód rozsmaruj przecier, ułóż kurczaka i posyp serami, po czym zapiecz, aż ser się roztopi.',
        'Spread the passata over the base, add the chicken, scatter the cheeses and bake until they melt.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-skyrnik',
    name: say('Skyrnik z piekarnika', 'Baked skyr pudding'),
    kind: 'miska',
    minutes: 40,
    tool: say('Blender i naczynie żaroodporne', 'Blender and an ovenproof dish'),
    description: say(
      'Skyr, jajko i odrobina budyniu zblendowane i zapieczone – miękki, sernikowy deser jednej osoby.',
      'Skyr, an egg and a little custard powder blended and baked – a soft, cheesecake-like dessert for one.',
    ),
    inspiredBy: instagram('Skyrnik', 'DTs4CmdjHZQ', 'reel'),
    items: [
      { ingredient: 'skyr', grams: 250, measure: say('250 g', '250 g') },
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      { ingredient: 'milk', grams: 50, measure: say('50 ml', '50 ml') },
      { ingredient: 'potatoStarch', grams: 10, measure: say('10 g proszku budyniowego', '10 g custard powder') },
    ],
    steps: [
      say(
        'Zblenduj skyr z jajkiem, mlekiem, proszkiem budyniowym i słodzikiem do smaku.',
        'Blend the skyr with the egg, milk, custard powder and sweetener to taste.',
      ),
      say('Przelej do małej formy lub naczynia żaroodpornego.', 'Pour into a small mould or ovenproof dish.'),
      say(
        'Piecz w 180°C, aż wierzch się zetnie i lekko zezłoci, a potem ostudź.',
        'Bake at 180°C until the top sets and turns lightly golden, then let it cool.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-omlet-z-borowkami',
    name: say('Omlet owsiany z borówkami', 'Oat omelette with blueberries'),
    kind: 'miska',
    minutes: 15,
    tool: say('Patelnia z pokrywką', 'Frying pan with a lid'),
    description: say(
      'Grubszy omlet z jajek, płatków i odżywki, z kefirem w cieście i borówkami w środku.',
      'A thick omelette of eggs, oats and protein powder, with kefir in the batter and blueberries folded in.',
    ),
    inspiredBy: instagram('Omlet z borówkami', 'DTVMO4ojCzL', 'reel'),
    items: [
      { ingredient: 'egg', grams: 110, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'oats', grams: 35, measure: say('35 g zmielonych płatków', '35 g ground oats') },
      { ingredient: 'whey', grams: 20, measure: say('20 g (1 miarka)', '20 g (1 scoop)') },
      { ingredient: 'kefir', grams: 70, measure: say('70 g', '70 g') },
      { ingredient: 'blueberries', grams: 80, measure: say('80 g mrożonych', '80 g frozen') },
    ],
    steps: [
      say(
        'Wymieszaj jajka, mielone płatki, odżywkę, kefir i pół łyżeczki proszku do pieczenia, dolej chlust wody, jeśli ciasto jest za gęste.',
        'Mix the eggs, ground oats, protein powder, kefir and half a teaspoon of baking powder; add a splash of water if the batter is too thick.',
      ),
      say('Wmieszaj borówki.', 'Fold in the blueberries.'),
      say(
        'Smaż na małym ogniu pod przykryciem, kilka minut z każdej strony.',
        'Cook on low heat under a lid, a few minutes on each side.',
      ),
    ],
  },
];
