import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Dishes reworked from @exercise4cheatmeals (batch 2, after the shelf items they name were added to
 * the catalog). The dish and its idea come from the posts; the gram amounts (US measures converted),
 * the swaps to this app's ingredients and every word are written here. Amounts follow the posts and
 * were not bent to pass THE RULE.
 */
export const IG_EXERCISE4CHEATMEALS_2_RECIPES: Recipe[] = [
  {
    id: 'ig-e4cm-blt-dip',
    name: say('Dip BLT na skyrze', 'BLT dip on skyr'),
    kind: 'slone',
    minutes: 30,
    servings: 13,
    tool: say('Patelnia i miska', 'Frying pan and bowl'),
    description: say(
      'Chrupiący boczek, pomidor i serek w gęstej bazie ze skyru – lekka alternatywa dla majonezowego dipu.',
      'Crisp bacon, tomato and cream cheese in a thick skyr base – a light stand-in for a mayo-heavy dip.',
    ),
    inspiredBy: instagram('BLT Dip', 'DgQIbTExES5'),
    items: [
      {
        ingredient: 'turkeyBacon',
        grams: 108,
        measure: say('108 g chudego bekonu (1 opakowanie)', '108 g lean bacon (1 pack)'),
      },
      {
        ingredient: 'skyr',
        grams: 450,
        measure: say('450 g skyru lub jogurtu greckiego 0%', '450 g skyr or 0% Greek yoghurt'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 100,
        measure: say('100 g serka śmietankowego light', '100 g light cream cheese'),
      },
      {
        ingredient: 'tomato',
        grams: 150,
        measure: say('150 g pomidorów', '150 g tomatoes'),
      },
    ],
    steps: [
      say(
        'Usmaż boczek na chrupko, odsącz na papierze i posiekaj drobno.',
        'Fry the bacon crisp, drain it on paper and chop it small.',
      ),
      say('Wymieszaj skyr z serkiem, aż masa będzie gładka.', 'Stir the skyr and cream cheese until smooth.'),
      say('Dodaj boczek i pokrojone pomidory, dopraw do smaku.', 'Fold in the bacon and chopped tomatoes and season.'),
      say(
        'Schłodź pół godziny. Porcja to ok. 60 g – podawaj z warzywami.',
        'Chill for half an hour. A serving is about 60 g – serve with raw veg.',
      ),
    ],
  },
  {
    id: 'ig-e4cm-tzatziki-fit',
    name: say('Tzatziki z skyru', 'Skyr tzatziki'),
    kind: 'slone',
    minutes: 30,
    servings: 20,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Gęsty sos z jogurtu, ogórka i sera – 30 g porcji prawie bez kalorii, na całe tygodnie kanapek i misek.',
      'A thick yoghurt, cucumber and cheese sauce – a 30 g portion for next to no calories, for a week of wraps and bowls.',
    ),
    inspiredBy: instagram('Tzatziki Sauce for Fat Loss', 'DXH6JCupgXi'),
    items: [
      {
        ingredient: 'skyr',
        grams: 320,
        measure: say('320 g skyru lub jogurtu greckiego 2%', '320 g skyr or 2% Greek yoghurt'),
      },
      {
        ingredient: 'oil',
        grams: 8,
        measure: say('8 g oliwy', '8 g olive oil'),
      },
      {
        ingredient: 'lemon',
        grams: 30,
        measure: say('30 g białego octu lub soku z cytryny', '30 g white vinegar or lemon juice'),
      },
      {
        ingredient: 'dill',
        grams: 1.3,
        measure: say('1,3 g suszonego kopru', '1.3 g dried dill'),
      },
      {
        ingredient: 'cucumber',
        grams: 160,
        measure: say(
          '160 g ogórka, obranego, bez gniazd nasiennych, startego',
          '160 g cucumber, peeled, deseeded and grated',
        ),
      },
      {
        ingredient: 'garlic',
        grams: 6,
        measure: say('6 g czosnku', '6 g garlic'),
      },
      {
        ingredient: 'feta',
        grams: 84,
        measure: say('84 g sera feta (oryginał: feta bez tłuszczu)', '84 g feta (the original uses fat-free feta)'),
      },
      {
        ingredient: 'saltPepper',
        grams: 6.5,
        measure: say('sól i pieprz', 'salt and pepper'),
      },
    ],
    steps: [
      say('Posól starty ogórek i odciśnij z niego wodę.', 'Salt the grated cucumber and squeeze the water out.'),
      say(
        'Rozkrusz fetę i wymieszaj ją ze skyrem, oliwą, octem i czosnkiem.',
        'Crumble the feta and mix it with the skyr, oil, vinegar and garlic.',
      ),
      say('Dodaj ogórek i koperek, dopraw solą i pieprzem.', 'Add the cucumber and dill, then season.'),
      say(
        'Odstaw na pół godziny w lodówce. Porcja to ok. 30 g.',
        'Rest for half an hour in the fridge. A serving is about 30 g.',
      ),
    ],
  },
  {
    id: 'ig-e4cm-stroganow-meal-prep',
    name: say('Strogonow z makaronem z ciecierzycy', 'Chickpea-pasta beef stroganoff meal prep'),
    kind: 'obiad',
    minutes: 50,
    servings: 5,
    tool: say('Duży rondel', 'Large pot'),
    description: say(
      'Chuda wołowina z pieczarkami w kremowym sosie ze skyru, podana z makaronem z ciecierzycy – na pięć pudełek.',
      'Lean beef and mushrooms in a creamy skyr sauce over chickpea pasta – enough for five boxes.',
    ),
    inspiredBy: instagram('Beef Stroganoff', 'DbvqL6TB_K6'),
    items: [
      {
        ingredient: 'leanBeef',
        grams: 896,
        measure: say('896 g chudej mielonej wołowiny (96%)', '896 g lean ground beef (96%)'),
      },
      {
        ingredient: 'oil',
        grams: 10,
        measure: say('10 g oliwy', '10 g olive oil'),
      },
      {
        ingredient: 'mushrooms',
        grams: 454,
        measure: say('454 g pieczarek', '454 g mushrooms'),
      },
      {
        ingredient: 'onion',
        grams: 400,
        measure: say('400 g cebuli', '400 g onion'),
      },
      {
        ingredient: 'garlic',
        grams: 20,
        measure: say('20 g czosnku', '20 g garlic'),
      },
      {
        ingredient: 'flour',
        grams: 15,
        measure: say('15 g mąki', '15 g flour'),
      },
      {
        ingredient: 'tomatoPaste',
        grams: 30,
        measure: say('30 g koncentratu', '30 g tomato paste'),
      },
      {
        ingredient: 'spices',
        grams: 4,
        measure: say('4 g papryki wędzonej', '4 g smoked paprika'),
      },
      {
        ingredient: 'soySauce',
        grams: 30,
        measure: say('30 g sosu sojowego (zamiast worcestershire)', '30 g soy sauce (in place of Worcestershire)'),
      },
      {
        ingredient: 'gelatin',
        grams: 14,
        measure: say('14 g żelatyny', '14 g gelatine'),
      },
      {
        ingredient: 'skyr',
        grams: 255,
        measure: say('255 g skyru lub jogurtu greckiego 2%', '255 g skyr or 2% Greek yoghurt'),
      },
      {
        ingredient: 'lentilPasta',
        grams: 336,
        measure: say('336 g makaronu z ciecierzycy', '336 g chickpea pasta'),
      },
      {
        ingredient: 'water',
        grams: 500,
        measure: say('ok. 500 ml bulionu wołowego (wino pomijamy)', 'about 500 ml beef stock (the wine is left out)'),
      },
      {
        ingredient: 'saltPepper',
        grams: 12,
        measure: say('sól i pieprz', 'salt and pepper'),
      },
    ],
    steps: [
      say(
        'Zrumień wołowinę z solą, odlej nadmiar tłuszczu i przełóż do miski.',
        'Brown the beef with salt, pour off the excess fat and set it aside.',
      ),
      say(
        'Na oliwie podsmaż cebulę, pieczarki i czosnek, dodaj mąkę, koncentrat i paprykę.',
        'Soften the onion, mushrooms and garlic in the oil, then add the flour, paste and paprika.',
      ),
      say(
        'Wlej bulion z żelatyną i sos sojowy, gotuj, aż sos zgęstnieje, i dodaj mięso.',
        'Add the stock with the gelatine and the soy sauce, simmer until thick, then return the beef.',
      ),
      say(
        'Odstaw z ognia i wmieszaj skyr, żeby się nie zważył.',
        'Take it off the heat and stir in the skyr so it does not split.',
      ),
      say(
        'Ugotuj makaron, połącz z sosem i podziel na pięć porcji.',
        'Cook the pasta, combine with the sauce and divide into five.',
      ),
    ],
  },
  {
    id: 'ig-e4cm-alfredo-meal-prep',
    name: say('Kurczak alfredo z brokułem', 'Chicken alfredo with broccoli meal prep'),
    kind: 'obiad',
    minutes: 40,
    servings: 5,
    tool: say('Patelnia i garnek', 'Pan and pot'),
    description: say(
      'Pierś z kurczaka w lekkim sosie z mleka, serka i twarogu, z makaronem i brokułami – pięć pudełek.',
      'Chicken breast in a light sauce of milk, cream cheese and cottage cheese, with pasta and broccoli – five boxes.',
    ),
    inspiredBy: instagram('Chicken Alfredo Meal Prep for Fat Loss', 'DW1ea2Ch323'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 1008,
        measure: say('1008 g piersi z kurczaka', '1008 g chicken breast'),
      },
      {
        ingredient: 'oil',
        grams: 10,
        measure: say('10 g oliwy', '10 g olive oil'),
      },
      {
        ingredient: 'garlic',
        grams: 10,
        measure: say('10 g czosnku', '10 g garlic'),
      },
      {
        ingredient: 'milk',
        grams: 360,
        measure: say('360 g mleka 2%', '360 g 2% milk'),
      },
      {
        ingredient: 'water',
        grams: 500,
        measure: say('500 ml bulionu drobiowego', '500 ml chicken stock'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 84,
        measure: say('84 g serka śmietankowego light', '84 g light cream cheese'),
      },
      {
        ingredient: 'cottage',
        grams: 112,
        measure: say('112 g serka wiejskiego', '112 g cottage cheese'),
      },
      {
        ingredient: 'wholemealPasta',
        grams: 308,
        measure: say('308 g makaronu fettuccine (suchego)', '308 g dry fettuccine'),
      },
      {
        ingredient: 'broccoli',
        grams: 300,
        measure: say('300 g brokułów', '300 g broccoli'),
      },
      {
        ingredient: 'parmesan',
        grams: 28,
        measure: say('28 g parmezanu', '28 g parmesan'),
      },
      {
        ingredient: 'potatoStarch',
        grams: 20,
        measure: say('20 g skrobi ziemniaczanej rozmieszanej w 30 g wody', '20 g potato starch whisked in 30 g water'),
      },
      {
        ingredient: 'spices',
        grams: 6,
        measure: say('czosnek i cebula granulowane', 'garlic and onion powder'),
      },
      {
        ingredient: 'saltPepper',
        grams: 5,
        measure: say('sól i pieprz', 'salt and pepper'),
      },
    ],
    steps: [
      say(
        'Pokrój kurczaka w kostkę i zrumień na oliwie z czosnkiem.',
        'Dice the chicken and brown it in the oil with the garlic.',
      ),
      say(
        'Wlej bulion i mleko, dodaj serek, twaróg i przyprawy, gotuj, aż się połączą.',
        'Pour in the stock and milk, add the cream cheese, cottage cheese and spices and simmer until blended.',
      ),
      say('Zagęść rozmieszaną skrobią, wsyp parmezan.', 'Thicken with the starch slurry and stir in the parmesan.'),
      say(
        'Ugotuj makaron i brokuły, wymieszaj z sosem i podziel na pięć pudełek.',
        'Cook the pasta and broccoli, toss with the sauce and divide into five boxes.',
      ),
    ],
  },
  {
    id: 'ig-e4cm-nalesnikowa-lazania',
    name: say('Naleśnikowa lazania ze szpinakiem', 'Crepe lasagna with spinach and beef'),
    kind: 'obiad',
    minutes: 100,
    servings: 12,
    tool: say('Piekarnik i patelnia', 'Oven and pan'),
    description: say(
      'Białkowe naleśniki przełożone sosem z chudej wołowiny i trzema serami ze szpinakiem, zapiekane pod mozzarellą.',
      'Protein crepes layered with lean beef sauce and a three-cheese spinach filling, baked under mozzarella.',
    ),
    inspiredBy: instagram('Crepe lasagna', 'DUTak7nkcsC'),
    items: [
      {
        ingredient: 'egg',
        grams: 200,
        measure: say('3 jajka do naleśników i 1 do nadzienia', '3 eggs for the crepes and 1 for the filling'),
      },
      {
        ingredient: 'milk',
        grams: 480,
        measure: say('480 g mleka odtłuszczonego', '480 g fat-free milk'),
      },
      {
        ingredient: 'oil',
        grams: 30,
        measure: say('15 g do naleśników i 15 g do sosu', '15 g for the crepes and 15 g for the sauce'),
      },
      {
        ingredient: 'whey',
        grams: 35,
        measure: say('35 g odżywki neutralnej', '35 g unflavoured protein powder'),
      },
      {
        ingredient: 'flour',
        grams: 50,
        measure: say('50 g mąki', '50 g flour'),
      },
      {
        ingredient: 'potatoStarch',
        grams: 10,
        measure: say('10 g skrobi', '10 g potato starch'),
      },
      {
        ingredient: 'leanBeef',
        grams: 448,
        measure: say('448 g chudej mielonej wołowiny (96%)', '448 g lean ground beef (96%)'),
      },
      {
        ingredient: 'onion',
        grams: 250,
        measure: say('250 g cebuli, startej', '250 g onion, grated'),
      },
      {
        ingredient: 'garlic',
        grams: 25,
        measure: say('25 g czosnku', '25 g garlic'),
      },
      {
        ingredient: 'pepper',
        grams: 30,
        measure: say('30 g papryczek chilli (zamiast calabryjskich)', '30 g chillies (in place of Calabrian ones)'),
      },
      {
        ingredient: 'tomatoPaste',
        grams: 45,
        measure: say('45 g koncentratu', '45 g tomato paste'),
      },
      {
        ingredient: 'cannedTomatoes',
        grams: 1588,
        measure: say('1588 g pomidorów z puszki', '1588 g crushed tomatoes'),
      },
      {
        ingredient: 'ricotta',
        grams: 454,
        measure: say('454 g ricotty', '454 g ricotta'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 672,
        measure: say('448 g do nadzienia i 224 g na wierzch', '448 g in the filling and 224 g on top'),
      },
      {
        ingredient: 'cottage',
        grams: 224,
        measure: say('224 g serka wiejskiego', '224 g cottage cheese'),
      },
      {
        ingredient: 'parmesan',
        grams: 45,
        measure: say('45 g parmezanu', '45 g parmesan'),
      },
      {
        ingredient: 'spinach',
        grams: 284,
        measure: say('284 g mrożonego szpinaku, odciśniętego', '284 g frozen spinach, squeezed dry'),
      },
      {
        ingredient: 'saltPepper',
        grams: 25,
        measure: say('sól, pieprz, czosnek granulowany', 'salt, pepper and garlic powder'),
      },
    ],
    steps: [
      say(
        'Zmiksuj ciasto na naleśniki z jajek, mleka, mąki, skrobi i odżywki i usmaż cienkie placki.',
        'Blend the crepe batter from eggs, milk, flour, starch and protein and fry thin crepes.',
      ),
      say(
        'Zrumień wołowinę z cebulą i czosnkiem, dodaj koncentrat, chilli i pomidory i gotuj sos.',
        'Brown the beef with the onion and garlic, add the paste, chillies and tomatoes and simmer the sauce.',
      ),
      say(
        'Wymieszaj ricottę, twaróg, mozzarellę, parmezan, szpinak i jajko na nadzienie.',
        'Mix the ricotta, cottage cheese, mozzarella, parmesan, spinach and egg into a filling.',
      ),
      say(
        'Układaj warstwami: sos, naleśniki, nadzienie, i tak do końca. Posyp mozzarellą.',
        'Layer sauce, crepes and filling until it is all used, then top with mozzarella.',
      ),
      say(
        'Piecz w 190°C około 35 minut, odstaw na 15 minut i pokrój na 12 kawałków.',
        'Bake at 190°C for about 35 minutes, rest for 15 and cut into 12 pieces.',
      ),
    ],
  },
];
