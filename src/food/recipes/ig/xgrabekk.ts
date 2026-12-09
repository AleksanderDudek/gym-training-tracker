import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Dishes from the Instagram profile @xgrabekk that already pass THE RULE on typical values with
 * the original amounts. The dish and its idea come from the posts; the amounts are the posts' own,
 * the swaps to this app's ingredients and every word are written here.
 */
export const IG_XGRABEKK_RECIPES: Recipe[] = [
  {
    id: 'ig-xgrabekk-nuggetsy-z-kurczaka',
    name: say('Nuggetsy z kurczaka z ziemniakami i szparagami', 'Chicken nuggets with potatoes and asparagus'),
    kind: 'obiad',
    minutes: 90,
    servings: 4,
    tool: say('Piekarnik i dwie blachy', 'Oven and two trays'),
    description: say(
      'Kawałki piersi w chrupiącej panierce z płatków, do tego pieczone ziemniaki i szparagi – obiad na cztery porcje.',
      'Chicken breast pieces in a crunchy flake coating, with roasted potatoes and asparagus – dinner for four.',
    ),
    inspiredBy: instagram('Chrupiące nuggetsy z kurczaka z ziemniakami i szparagami', 'DeHGCYwtJ8h', 'reel'),
    items: [
      { ingredient: 'chickenFillet', grams: 1200, measure: say('1,2 kg piersi', '1.2 kg breast') },
      { ingredient: 'oats', grams: 70, measure: say('70 g płatków owsianych', '70 g rolled oats') },
      { ingredient: 'cornFlakes', grams: 70, measure: say('70 g płatków kukurydzianych', '70 g corn flakes') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'flour', grams: 60, measure: say('60 g mąki', '60 g flour') },
      { ingredient: 'asparagus', grams: 450, measure: say('450 g mrożonych szparagów', '450 g frozen asparagus') },
      { ingredient: 'potato', grams: 400, measure: say('400 g ugotowanych ziemniaków', '400 g boiled potatoes') },
      { ingredient: 'oil', grams: 5, measure: say('5 ml', '5 ml') },
      {
        ingredient: 'spices',
        grams: 8,
        measure: say('przyprawa do kurczaka, czosnek, papryka', 'chicken seasoning, garlic, paprika'),
      },
      { ingredient: 'saltPepper', grams: 2, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Pokrój pierś w kawałki, dopraw i odstaw na godzinę do lodówki.',
        'Cut the breast into pieces, season it and leave in the fridge for an hour.',
      ),
      say(
        'Rozdrobnij oba rodzaje płatków i wymieszaj. Obtaczaj kawałki kolejno w mące, rozbitym jajku i płatkach.',
        'Crush both kinds of flakes and mix. Coat the pieces in flour, then beaten egg, then the flakes.',
      ),
      say(
        'Ułóż nuggetsy na blasze i piecz 22–25 minut w 200°C (góra-dół).',
        'Lay the nuggets on a tray and bake 22–25 minutes at 200°C (top and bottom heat).',
      ),
      say(
        'Na drugiej blasze upiecz doprawione ziemniaki i szparagi, około 20 minut w 200°C.',
        'On a second tray roast the seasoned potatoes and asparagus, about 20 minutes at 200°C.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-kurczak-ze-szpinakiem-w-sosie-skyrowym',
    name: say('Kurczak ze szpinakiem w sosie skyrowym', 'Chicken with spinach in a skyr sauce'),
    kind: 'obiad',
    minutes: 30,
    servings: 4,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Kawałki piersi duszone ze szpinakiem i cebulą, zalane skyrem zamiast śmietany. Post podaje tylko składniki, kroki są dopisane.',
      'Chicken pieces simmered with spinach and onion, with skyr instead of cream. The post lists only ingredients; the steps are filled in.',
    ),
    inspiredBy: instagram('Kurczak ze szpinakiem w sosie skyrowym', 'DV_ZsVmjZ9S', 'reel'),
    items: [
      { ingredient: 'chickenFillet', grams: 1000, measure: say('1 kg piersi', '1 kg breast') },
      { ingredient: 'onion', grams: 100, measure: say('1 cebula', '1 onion') },
      { ingredient: 'spinach', grams: 450, measure: say('450 g mrożonego', '450 g frozen') },
      { ingredient: 'skyr', grams: 125, measure: say('125 g', '125 g') },
      { ingredient: 'spices', grams: 8, measure: say('przyprawa do kurczaka, oregano', 'chicken seasoning, oregano') },
      { ingredient: 'garlic', grams: 6, measure: say('2 ząbki', '2 cloves') },
      { ingredient: 'saltPepper', grams: 2, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Pokrój pierś w kostkę, dopraw i podsmaż na patelni, aż straci surowy kolor.',
        'Dice the breast, season it and fry until it loses its raw colour.',
      ),
      say(
        'Dodaj posiekaną cebulę i czosnek, smaż kilka minut.',
        'Add the chopped onion and garlic and fry for a few minutes.',
      ),
      say(
        'Wsyp szpinak i duś pod przykryciem, aż się rozmrozi i odparuje nadmiar wody.',
        'Add the spinach and simmer covered until it thaws and the excess water cooks off.',
      ),
      say(
        'Zdejmij z ognia, wmieszaj skyr i dopraw. Nie gotuj po dodaniu skyru, żeby się nie zważył.',
        'Take off the heat, stir in the skyr and season. Do not boil after adding it, or it curdles.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-omlet-twarogowy-z-borowkami',
    name: say('Omlet twarogowy z borówkami i skyrem', 'Quark omelette with blueberries and skyr'),
    kind: 'miska',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Gruby omlet z twarogu, jajek i odrobiny mąki, z borówkami w środku i skyrem na wierzchu. Post podaje tylko składniki, kroki są dopisane.',
      'A thick omelette of quark, eggs and a little flour, blueberries inside and skyr on top. The post lists only ingredients; the steps are filled in.',
    ),
    inspiredBy: instagram('Omlet twarogowy z borówkami i skyrem', 'Da52COWNRHG', 'reel'),
    items: [
      { ingredient: 'quark', grams: 100, measure: say('100 g', '100 g') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'flour', grams: 40, measure: say('40 g mąki', '40 g flour') },
      { ingredient: 'whey', grams: 10, measure: say('10 g odżywki białkowej', '10 g protein powder') },
      {
        ingredient: 'blueberries',
        grams: 130,
        measure: say('70 g do ciasta i 60 g na wierzch', '70 g in the batter and 60 g on top'),
      },
      { ingredient: 'skyr', grams: 75, measure: say('75 g', '75 g') },
      { ingredient: 'cinnamon', grams: 1, measure: say('szczypta', 'a pinch') },
    ],
    steps: [
      say(
        'Rozgnieć twaróg z jajkami, wmieszaj mąkę, odżywkę, szczyptę proszku do pieczenia i 70 g borówek.',
        'Mash the quark with the eggs, then mix in the flour, protein powder, a pinch of baking powder and 70 g blueberries.',
      ),
      say(
        'Wylej ciasto na rozgrzaną patelnię i smaż na małym ogniu pod przykryciem, aż się zetnie.',
        'Pour the batter into a hot pan and cook on low heat under a lid until set.',
      ),
      say(
        'Przełóż na talerz, na wierzch nałóż skyr i pozostałe borówki, posyp cynamonem.',
        'Slide onto a plate, top with skyr and the rest of the blueberries, and dust with cinnamon.',
      ),
    ],
  },
];
