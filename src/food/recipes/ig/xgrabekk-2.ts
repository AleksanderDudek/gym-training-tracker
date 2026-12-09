import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Second round for the Instagram profile @xgrabekk: dishes that were left out first for a missing ingredient and now pass
 * THE RULE on typical values with the post's own amounts. Where a post gives no weight (a tortilla, a topping, a cheese slice) a
 * plain assumption is written next to it, and the swaps to this app's ingredients and every word are written here.
 */
export const IG_XGRABEKK_2_RECIPES: Recipe[] = [
  {
    id: 'ig-xgrabekk-omlet-w-tortilli-z-sosem-skyrowym',
    name: say('Omlet w tortilli z sosem skyrowo-ketchupowym', 'Omelette in a tortilla with a skyr-ketchup sauce'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Omlet z szynką i serem zawinięty w tortillę, do tego gęsty sos ze skyru. Dopisana porcja i wielkość tortilli (60 g).',
      'Omelette with ham and cheese rolled in a tortilla, with a thick skyr sauce. The serving size and a 60 g tortilla are assumed.',
    ),
    inspiredBy: instagram('Omlecior z sosikiem (omlet w tortilli)', 'DgsIhe-u3mO', 'reel'),
    items: [
      { ingredient: 'egg', grams: 150, measure: say('3 jajka', '3 eggs') },
      {
        ingredient: 'chicken',
        grams: 80,
        measure: say('80 g szynki z piersi kurczaka', '80 g chicken breast ham'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 40,
        measure: say('40 g sera proteinowego', '40 g protein cheese'),
      },
      {
        ingredient: 'wholemealTortilla',
        grams: 60,
        measure: say('1 tortilla (60 g – założenie)', '1 tortilla (60 g – assumed)'),
      },
      {
        ingredient: 'skyr',
        grams: 100,
        measure: say('100 g skyru naturalnego', '100 g plain skyr'),
      },
      {
        ingredient: 'ketchup',
        grams: 30,
        measure: say('30 g ketchupu', '30 g ketchup'),
      },
      {
        ingredient: 'spices',
        grams: 3,
        measure: say('sól, pieprz, czosnek granulowany', 'salt, pepper, granulated garlic'),
      },
    ],
    steps: [
      say(
        'Roztrzep jajka z pokrojoną szynką, startym serem i przyprawami.',
        'Beat the eggs with the chopped ham, grated cheese and seasoning.',
      ),
      say(
        'Smaż omlet na suchej patelni pod przykryciem, aż się zetnie.',
        'Fry the omelette in a dry pan under a lid until set.',
      ),
      say(
        'Wymieszaj skyr z ketchupem i czosnkiem, dopraw solą i pieprzem; opcjonalnie dodaj srirachę.',
        'Stir skyr with ketchup and garlic, season with salt and pepper; add sriracha if you like.',
      ),
      say(
        'Zawiń omlet w podgrzaną tortillę i podaj z sosem.',
        'Roll the omelette in a warmed tortilla and serve with the sauce.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-zapiekanka-z-indykiem-ziemniakami-i-pieczarkami',
    name: say('Zapiekanka z indykiem, ziemniakami i pieczarkami', 'Turkey, potato and mushroom bake'),
    kind: 'obiad',
    minutes: 50,
    servings: 4,
    tool: say('Piekarnik i naczynie żaroodporne', 'Oven and a baking dish'),
    description: say(
      'Ziemniaki z mielonym indykiem i pieczarkami zapieczone pod sosem ze skyru, serka i śmietanki. Liczba porcji jest założona.',
      'Potatoes with turkey mince and mushrooms baked under a sauce of skyr, cream cheese and cream. The number of servings is assumed.',
    ),
    inspiredBy: instagram('Zapiekanka z indykiem, ziemniakami i pieczarkami', 'DgfPx7AOKXn', 'reel'),
    items: [
      {
        ingredient: 'potato',
        grams: 400,
        measure: say('400 g ziemniaków', '400 g potatoes'),
      },
      {
        ingredient: 'turkeyMince',
        grams: 400,
        measure: say('400 g mielonego indyka', '400 g turkey mince'),
      },
      {
        ingredient: 'mushrooms',
        grams: 400,
        measure: say('400 g pieczarek', '400 g mushrooms'),
      },
      {
        ingredient: 'oil',
        grams: 5,
        measure: say('5 ml oliwy', '5 ml olive oil'),
      },
      {
        ingredient: 'skyr',
        grams: 100,
        measure: say('100 g skyru naturalnego', '100 g plain skyr'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 100,
        measure: say('100 g serka kanapkowego', '100 g sandwich cream cheese'),
      },
      {
        ingredient: 'cream',
        grams: 100,
        measure: say('100 g śmietanki 30%', '100 g single cream (30%)'),
      },
      {
        ingredient: 'lightMayo',
        grams: 25,
        measure: say('25 g majonezu light', '25 g light mayonnaise'),
      },
      {
        ingredient: 'spices',
        grams: 8,
        measure: say('papryka, przyprawa do mięsa, czosnek', 'paprika, meat seasoning, garlic'),
      },
      {
        ingredient: 'chives',
        grams: 10,
        measure: say('szczypiorek', 'chives'),
      },
      {
        ingredient: 'saltPepper',
        grams: 3,
        measure: say('do smaku', 'to taste'),
      },
    ],
    steps: [
      say(
        'Pokrój ziemniaki i pieczarki, dopraw ziemniaki solą, papryką i pieprzem.',
        'Slice the potatoes and mushrooms; season the potatoes with salt, paprika and pepper.',
      ),
      say(
        'Wymieszaj indyka z przyprawami, ułóż w naczyniu z ziemniakami i pieczarkami, skrop oliwą i piecz 35 minut w 200°C.',
        'Mix the turkey with the seasoning, put it in a dish with the potatoes and mushrooms, drizzle with oil and bake 35 minutes at 200°C.',
      ),
      say(
        'Zmieszaj skyr, serek, śmietankę i majonez z czosnkiem, solą i pieprzem.',
        'Stir the skyr, cream cheese, cream and mayonnaise with garlic, salt and pepper.',
      ),
      say(
        'Polej zapiekankę sosem i piecz jeszcze 5–10 minut. Odczekaj 10 minut i posyp szczypiorkiem.',
        'Pour the sauce over and bake another 5–10 minutes. Rest 10 minutes and sprinkle with chives.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-tortille-z-indykiem-na-wynos',
    name: say('Tortille z indykiem, papryką i sosem skyrowym', 'Turkey and pepper tortillas with a skyr sauce'),
    kind: 'obiad',
    minutes: 40,
    servings: 8,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Osiem zwijanych tortilli z indykiem, papryką i kukurydzą oraz sosem z skyru i serka – do spakowania na kilka dni. Sriracha zastąpiona sosem sweet chilli.',
      'Eight rolled tortillas with turkey, peppers and corn and a skyr and cream cheese sauce, for packing for several days. Sriracha is replaced by sweet chilli sauce.',
    ),
    inspiredBy: instagram('Tortille na masę z indykiem', 'DgQEhy9tEuR', 'reel'),
    items: [
      {
        ingredient: 'turkeyFillet',
        grams: 1000,
        measure: say('1 kg piersi z indyka', '1 kg turkey breast'),
      },
      {
        ingredient: 'wholemealTortilla',
        grams: 480,
        measure: say('8 tortilli (po 60 g – założenie)', '8 tortillas (60 g each – assumed)'),
      },
      {
        ingredient: 'pepper',
        grams: 450,
        measure: say('3 papryki', '3 peppers'),
      },
      {
        ingredient: 'cornCanned',
        grams: 140,
        measure: say('140 g kukurydzy z puszki', '140 g tinned sweetcorn'),
      },
      {
        ingredient: 'skyr',
        grams: 250,
        measure: say('250 g skyru', '250 g skyr'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 80,
        measure: say('80 g serka do kanapek light', '80 g light cream cheese'),
      },
      {
        ingredient: 'sweetChili',
        grams: 35,
        measure: say('35 g sosu (zamiast srirachy)', '35 g sauce (instead of sriracha)'),
      },
      {
        ingredient: 'water',
        grams: 30,
        measure: say('30 ml wody z ogórków', '30 ml pickle water'),
      },
      {
        ingredient: 'spices',
        grams: 10,
        measure: say('przyprawa do mięsa, pomidory w ziołach, papryka', 'meat seasoning, herbed tomatoes, paprika'),
      },
      {
        ingredient: 'chives',
        grams: 10,
        measure: say('szczypiorek, natka', 'chives, parsley'),
      },
    ],
    steps: [
      say(
        'Pokrój indyka w kostkę, dopraw i usmaż z pokrojoną papryką i kukurydzą.',
        'Dice the turkey, season and fry with the chopped peppers and corn.',
      ),
      say(
        'Wymieszaj skyr z serkiem, sosem, wodą z ogórków i szczypiorkiem; dopraw solą i pieprzem.',
        'Stir the skyr with the cream cheese, sauce, pickle water and chives; season with salt and pepper.',
      ),
      say('Nałóż farsz na tortille, polej sosem i zwiń.', 'Fill the tortillas, add the sauce and roll up.'),
      say(
        'Podziel na osiem porcji; trzymaj w lodówce, w razie potrzeby zgrzej w opiekaczu.',
        'Divide into eight portions; keep in the fridge and heat in a sandwich toaster if you like.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-makaron-z-indykiem-w-passacie-z-mozzarella',
    name: say('Makaron z indykiem w passacie z mozzarellą', 'Pasta with turkey in passata and mozzarella'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Duża patelnia lub garnek', 'Large pan or pot'),
    description: say(
      'Indyk z cebulą i czosnkiem w sosie z passaty, z makaronem, serkiem i mozzarellą. Liczba porcji jest założona; makaron to pełnoziarnisty zamiast zwykłego.',
      'Turkey with onion and garlic in a passata sauce, with pasta, cream cheese and mozzarella. The number of servings is assumed; wholemeal pasta stands in for plain.',
    ),
    inspiredBy: instagram('Makaron z indykiem w passacie z mozzarellą', 'DgNVbztNEUK', 'reel'),
    items: [
      {
        ingredient: 'turkeyFillet',
        grams: 800,
        measure: say('800 g piersi z indyka', '800 g turkey breast'),
      },
      {
        ingredient: 'wholemealPasta',
        grams: 300,
        measure: say('300 g makaronu', '300 g pasta'),
      },
      {
        ingredient: 'passata',
        grams: 500,
        measure: say('500 ml passaty', '500 ml passata'),
      },
      {
        ingredient: 'onion',
        grams: 150,
        measure: say('150 g cebuli', '150 g onion'),
      },
      {
        ingredient: 'garlic',
        grams: 12,
        measure: say('4 ząbki czosnku', '4 cloves garlic'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 125,
        measure: say('125 g mozzarelli light', '125 g light mozzarella'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 50,
        measure: say('50 g serka lekkiego do smarowania', '50 g light cream cheese'),
      },
      {
        ingredient: 'spices',
        grams: 10,
        measure: say(
          'przyprawa do mięsa, pomidorki w ziołach, ostra papryka',
          'meat seasoning, herbed tomatoes, hot paprika',
        ),
      },
      {
        ingredient: 'saltPepper',
        grams: 3,
        measure: say('do smaku', 'to taste'),
      },
    ],
    steps: [
      say(
        'Ugotuj makaron al dente. Pokrój indyka w kostkę, dopraw i usmaż.',
        'Cook the pasta al dente. Dice the turkey, season and fry.',
      ),
      say('Dodaj cebulę i czosnek, smaż kilka minut.', 'Add the onion and garlic and fry a few minutes.'),
      say(
        'Wlej passatę, dodaj serek i duś kilka minut, aż sos się połączy.',
        'Pour in the passata, add the cream cheese and simmer a few minutes until smooth.',
      ),
      say(
        'Wymieszaj z makaronem, posyp mozzarellą i poczekaj, aż się rozpuści.',
        'Toss with the pasta, sprinkle with mozzarella and let it melt.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-tortille-z-kurczakiem-i-brokulem-na-wynos',
    name: say('Tortille z kurczakiem i brokułem na wynos', 'Chicken and broccoli tortillas to take away'),
    kind: 'obiad',
    minutes: 40,
    servings: 8,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Kurczak z brokułami i dwoma serami zwinięty w tortille z czosnkowym sosem skyrowym – osiem porcji do pudełek.',
      'Chicken with broccoli and two cheeses rolled in tortillas with a garlic skyr sauce – eight portions for boxes.',
    ),
    inspiredBy: instagram('Tortille na wynos z kurczakiem i brokułem', 'DfSOi0INkHy', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 800,
        measure: say('800 g piersi z kurczaka', '800 g chicken breast'),
      },
      {
        ingredient: 'broccoli',
        grams: 700,
        measure: say('700 g świeżych brokułów', '700 g fresh broccoli'),
      },
      {
        ingredient: 'milk',
        grams: 50,
        measure: say('50 ml mleka', '50 ml milk'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 100,
        measure: say('100 g serka do kanapek', '100 g sandwich cream cheese'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 100,
        measure: say('100 g sera proteinowego', '100 g protein cheese'),
      },
      {
        ingredient: 'wholemealTortilla',
        grams: 480,
        measure: say('8 tortilli (po 60 g – założenie)', '8 tortillas (60 g each – assumed)'),
      },
      {
        ingredient: 'skyr',
        grams: 300,
        measure: say('300 g skyru', '300 g skyr'),
      },
      {
        ingredient: 'lightMayo',
        grams: 40,
        measure: say('40 g majonezu light', '40 g light mayonnaise'),
      },
      {
        ingredient: 'garlic',
        grams: 6,
        measure: say('2 ząbki czosnku', '2 cloves garlic'),
      },
      {
        ingredient: 'spices',
        grams: 10,
        measure: say(
          'ostra papryka, czosnek, przyprawa do kurczaka, pomidorki w ziołach',
          'hot paprika, garlic, chicken seasoning, herbed tomatoes',
        ),
      },
      {
        ingredient: 'chives',
        grams: 10,
        measure: say('szczypiorek', 'chives'),
      },
    ],
    steps: [
      say(
        'Pokrój kurczaka, dopraw i usmaż. Dodaj ugotowane brokuły.',
        'Cut the chicken, season and fry. Add the cooked broccoli.',
      ),
      say(
        'Wlej mleko, wmieszaj serek i starty ser, aż powstanie gęsty farsz.',
        'Add the milk and stir in the cream cheese and grated cheese until you have a thick filling.',
      ),
      say(
        'Zrób sos ze skyru, majonezu, czosnku i szczypiorku.',
        'Make a sauce from the skyr, mayonnaise, garlic and chives.',
      ),
      say(
        'Nałóż farsz i sos na tortille, zwiń i podziel na osiem porcji.',
        'Put the filling and sauce on the tortillas, roll up and divide into eight portions.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-tortilla-z-jajecznica-i-szynka',
    name: say('Tortilla ze śniadaniową jajecznicą i szynką', 'Breakfast scrambled egg and ham tortilla'),
    kind: 'slone',
    minutes: 10,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Jajecznica z szynką, serem, papryką i cebulą zwinięta w tortillę. Ilość ketchupu i wielkość tortilli (60 g) są założone.',
      'Scrambled eggs with ham, cheese, peppers and onion in a tortilla. The ketchup amount and a 60 g tortilla are assumed.',
    ),
    inspiredBy: instagram('Tortilla z jajkami (śniadanie)', 'DfPi-BVN7A1', 'reel'),
    items: [
      { ingredient: 'egg', grams: 150, measure: say('3 jajka', '3 eggs') },
      {
        ingredient: 'chicken',
        grams: 40,
        measure: say('40 g szynki z piersi kurczaka', '40 g chicken breast ham'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 30,
        measure: say('30 g sera proteinowego', '30 g protein cheese'),
      },
      {
        ingredient: 'pepper',
        grams: 50,
        measure: say('50 g papryki', '50 g pepper'),
      },
      {
        ingredient: 'onion',
        grams: 30,
        measure: say('30 g cebuli', '30 g onion'),
      },
      {
        ingredient: 'wholemealTortilla',
        grams: 60,
        measure: say('1 tortilla (60 g – założenie)', '1 tortilla (60 g – assumed)'),
      },
      {
        ingredient: 'ketchup',
        grams: 20,
        measure: say('ketchup (20 g – założenie)', 'ketchup (20 g – assumed)'),
      },
      {
        ingredient: 'saltPepper',
        grams: 2,
        measure: say('sól, pieprz', 'salt, pepper'),
      },
    ],
    steps: [
      say('Podsmaż cebulę z papryką i szynką.', 'Fry the onion with the pepper and ham.'),
      say(
        'Wlej roztrzepane jajka i mieszaj, aż się zetną; dopraw.',
        'Pour in the beaten eggs and stir until set; season.',
      ),
      say(
        'Wymieszaj z serem, nałóż na tortillę, dodaj ketchup i zwiń.',
        'Stir in the cheese, put it on the tortilla, add ketchup and roll up.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-pasta-jajeczno-twarogowa',
    name: say('Pasta jajeczno-twarogowa z papryką', 'Egg and quark spread with pepper'),
    kind: 'slone',
    minutes: 20,
    servings: 1,
    tool: say('Garnek i miska', 'Pot and bowl'),
    description: say(
      'Gęsta pasta do bułki albo chleba z jajek na twardo, chudego twarogu i papryki.',
      'A thick spread for a roll or bread from hard-boiled eggs, low-fat quark and pepper.',
    ),
    inspiredBy: instagram('Pasta jajeczno-twarogowa (80 g białka)', 'DeZglMJNjG0', 'reel'),
    items: [
      { ingredient: 'egg', grams: 250, measure: say('5 jajek', '5 eggs') },
      {
        ingredient: 'quark',
        grams: 250,
        measure: say('250 g chudego twarogu', '250 g low-fat quark'),
      },
      {
        ingredient: 'pepper',
        grams: 150,
        measure: say('1 papryka czerwona', '1 red pepper'),
      },
      {
        ingredient: 'lightMayo',
        grams: 30,
        measure: say('30 g majonezu light', '30 g light mayonnaise'),
      },
      {
        ingredient: 'chives',
        grams: 10,
        measure: say('szczypiorek', 'chives'),
      },
      {
        ingredient: 'spices',
        grams: 2,
        measure: say('pieprz ziołowy', 'herb pepper'),
      },
    ],
    steps: [
      say('Ugotuj jajka na twardo, ostudź i obierz.', 'Hard-boil the eggs, cool and peel them.'),
      say('Rozgnieć jajka widelcem z twarogiem.', 'Mash the eggs with the quark using a fork.'),
      say(
        'Dodaj posiekaną paprykę, szczypiorek i majonez, dopraw solą i pieprzem ziołowym.',
        'Add the chopped pepper, chives and mayonnaise, season with salt and herb pepper.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-omlet-z-serkiem-wiejskim-i-szynka',
    name: say('Omlet z serkiem wiejskim i szynką', 'Omelette with cottage cheese and ham'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Gruby omlet z mąki, jajka i serka wiejskiego z cebulą, szynką i serem, podany z ketchupem.',
      'A thick omelette of flour, egg and cottage cheese with onion, ham and cheese, served with ketchup.',
    ),
    inspiredBy: instagram('Omlet proteinowy z serkiem wiejskim i szynką', 'DeCGmu2tRzN', 'reel'),
    items: [
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'cottage',
        grams: 200,
        measure: say('200 g serka wiejskiego', '200 g cottage cheese'),
      },
      {
        ingredient: 'flour',
        grams: 50,
        measure: say('50 g mąki pszennej', '50 g wheat flour'),
      },
      {
        ingredient: 'onion',
        grams: 50,
        measure: say('50 g cebuli', '50 g onion'),
      },
      {
        ingredient: 'chicken',
        grams: 50,
        measure: say('50 g szynki', '50 g ham'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 50,
        measure: say('50 g sera light w wiórkach', '50 g light grated cheese'),
      },
      {
        ingredient: 'ketchup',
        grams: 30,
        measure: say('30 g ketchupu', '30 g ketchup'),
      },
      {
        ingredient: 'spices',
        grams: 3,
        measure: say('czosnek, pieprz, oregano', 'garlic, pepper, oregano'),
      },
      { ingredient: 'saltPepper', grams: 1, measure: say('sól', 'salt') },
    ],
    steps: [
      say(
        'Wymieszaj jajko z serkiem, mąką, posiekaną cebulą i przyprawami.',
        'Mix the egg with the cottage cheese, flour, chopped onion and seasoning.',
      ),
      say(
        'Wylej ciasto na patelnię, wyłóż szynkę i ser na połowę.',
        'Pour the batter in a pan and put the ham and cheese on one half.',
      ),
      say(
        'Smaż pod przykryciem z obu stron, złóż na pół i podaj z ketchupem.',
        'Fry covered on both sides, fold in half and serve with ketchup.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-kurczak-z-serami-do-tortilli',
    name: say('Kurczak z papryką i dwoma serami do tortilli', 'Chicken with peppers and two cheeses for tortillas'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Farsz do tortilli z kurczaka, papryki i cebuli w sosie z serka i sera. Same tortille nie mają w poście podanej ilości, więc nie są liczone.',
      'A tortilla filling of chicken, peppers and onion in a cream cheese and cheese sauce. The post gives no amount of tortillas, so they are not counted.',
    ),
    inspiredBy: instagram('Gymrat pockets', 'DdRXLyEtUH8', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 900,
        measure: say('900 g piersi z kurczaka', '900 g chicken breast'),
      },
      {
        ingredient: 'onion',
        grams: 200,
        measure: say('200 g cebuli', '200 g onion'),
      },
      {
        ingredient: 'pepper',
        grams: 200,
        measure: say('200 g papryki czerwonej', '200 g red pepper'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 150,
        measure: say('150 g serka lekkiego do smarowania', '150 g light cream cheese'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 150,
        measure: say('150 g sera żółtego light', '150 g light yellow cheese'),
      },
      {
        ingredient: 'spices',
        grams: 10,
        measure: say('przyprawa do kurczaka, pomidorki w ziołach', 'chicken seasoning, herbed tomatoes'),
      },
    ],
    steps: [
      say('Pokrój kurczaka w kostkę, dopraw i usmaż.', 'Dice the chicken, season and fry.'),
      say('Dodaj pokrojone warzywa i duś, aż zmiękną.', 'Add the chopped vegetables and cook until soft.'),
      say(
        'Wmieszaj serek i starty ser, aż się rozpuszczą.',
        'Stir in the cream cheese and grated cheese until melted.',
      ),
      say(
        'Nałóż ciepły farsz do tortilli (np. po jednej lub dwie na porcję) i zwiń lub złóż kieszonki.',
        'Put the warm filling in tortillas (e.g. one or two per serving) and roll up or fold into pockets.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-makaron-z-kurczakiem-w-pomidorach-z-jednej-patelni',
    name: say(
      'Makaron z kurczakiem w pomidorach i serze z jednej patelni',
      'One-pan chicken pasta in tomatoes and cheese',
    ),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Duża patelnia z pokrywką', 'Large pan with a lid'),
    description: say(
      'Makaron gotuje się prosto w sosie pomidorowym z kurczakiem, a na końcu rozpuszczają się w nim serek i mozzarella. Liczba porcji jest założona.',
      'The pasta cooks straight in the tomato sauce with chicken, and a cream cheese and mozzarella melt into it at the end. The number of servings is assumed.',
    ),
    inspiredBy: instagram('Makaron kurczak w pomidorach i serze (jedna patelnia)', 'DdEV-Cktp01', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 800,
        measure: say('800 g piersi z kurczaka', '800 g chicken breast'),
      },
      {
        ingredient: 'oil',
        grams: 10,
        measure: say('10 ml oleju', '10 ml oil'),
      },
      {
        ingredient: 'pepper',
        grams: 150,
        measure: say('150 g papryki', '150 g pepper'),
      },
      {
        ingredient: 'onion',
        grams: 100,
        measure: say('100 g cebuli', '100 g onion'),
      },
      {
        ingredient: 'cannedTomatoes',
        grams: 400,
        measure: say('400 g pomidorów z puszki', '400 g tinned tomatoes'),
      },
      {
        ingredient: 'wholemealPasta',
        grams: 300,
        measure: say('300 g suchego makaronu', '300 g dry pasta'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 100,
        measure: say('100 g serka lekkiego do smarowania', '100 g light cream cheese'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 100,
        measure: say('100 g mozzarelli light', '100 g light mozzarella'),
      },
      {
        ingredient: 'water',
        grams: 400,
        measure: say('400 ml wody', '400 ml water'),
      },
      {
        ingredient: 'spices',
        grams: 8,
        measure: say('papryka słodka i ostra, czosnek, chili', 'sweet and hot paprika, garlic, chilli'),
      },
      {
        ingredient: 'chives',
        grams: 10,
        measure: say('szczypiorek', 'chives'),
      },
    ],
    steps: [
      say(
        'Pokrój kurczaka w kostkę, przysmaż z przyprawami i odłóż.',
        'Dice the chicken, brown it with the spices and set aside.',
      ),
      say(
        'Na tej samej patelni podsmaż paprykę i cebulę, wlej pomidory i wodę, zagotuj.',
        'In the same pan fry the pepper and onion, add the tomatoes and water and bring to the boil.',
      ),
      say(
        'Dodaj makaron, przykryj i gotuj 10–13 minut, mieszając.',
        'Add the pasta, cover and cook 10–13 minutes, stirring.',
      ),
      say(
        'Wróć z kurczakiem, dodaj serek i mozzarellę, wymieszaj i posyp szczypiorkiem.',
        'Return the chicken, add the cream cheese and mozzarella, stir and sprinkle with chives.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-proteinowe-muffinki-z-serka-wiejskiego-bez-pieczenia',
    name: say('Muffinki z serka wiejskiego i czekolady bez pieczenia', 'No-bake cottage cheese and chocolate muffins'),
    kind: 'miska',
    minutes: 30,
    servings: 6,
    tool: say('Blender i foremki na muffinki', 'Blender and muffin tins'),
    description: say(
      'Zblendowany serek wiejski z kakao i żelatyną, z kawałkami gorzkiej czekolady, schładzany w foremkach. Liczba muffinek (6) jest założona; schładzanie trwa 3–4 godziny.',
      'Blended cottage cheese with cocoa and gelatine plus dark chocolate, chilled in tins. Six muffins is an assumption; chilling takes 3–4 hours.',
    ),
    inspiredBy: instagram('Proteinowe muffinki bez pieczenia', 'DcldS9HtPjq', 'reel'),
    items: [
      {
        ingredient: 'cottage',
        grams: 600,
        measure: say('600 g serka wiejskiego', '600 g cottage cheese'),
      },
      {
        ingredient: 'sweetener',
        grams: 1,
        measure: say('10 tabletek słodzika', '10 sweetener tablets'),
      },
      {
        ingredient: 'cocoa',
        grams: 20,
        measure: say('20 g ciemnego kakao', '20 g dark cocoa'),
      },
      {
        ingredient: 'milk',
        grams: 100,
        measure: say('100 ml mleka', '100 ml milk'),
      },
      {
        ingredient: 'gelatin',
        grams: 22,
        measure: say('22 g żelatyny', '22 g gelatine'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 60,
        measure: say('60 g gorzkiej czekolady', '60 g dark chocolate'),
      },
    ],
    steps: [
      say(
        'Zblenduj serek ze słodzikiem, kakao i mlekiem.',
        'Blend the cottage cheese with the sweetener, cocoa and milk.',
      ),
      say(
        'Rozpuść żelatynę według opakowania i roztop czekoladę.',
        'Dissolve the gelatine as the pack says and melt the chocolate.',
      ),
      say('Dodaj oba do masy i znów zblenduj.', 'Add both to the mixture and blend again.'),
      say(
        'Przełóż do foremek, udekoruj owocami i schładzaj 3–4 godziny.',
        'Spoon into tins, decorate with fruit and chill 3–4 hours.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-tortille-z-kurczakiem-i-mozzarella-z-piekarnika',
    name: say('Tortille z kurczakiem i mozzarellą z piekarnika', 'Oven chicken and mozzarella tortillas'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Piekarnik i patelnia', 'Oven and frying pan'),
    description: say(
      'Farsz z kurczaka, papryki i cebuli zapieczony, potem tortille z mozzarellą zrumienione na patelni, z sosem skyrowym.',
      'A filling of chicken, peppers and onion baked, then tortillas with mozzarella browned in a pan, with a skyr sauce.',
    ),
    inspiredBy: instagram('Tortille z kurczakiem i mozzarellą z piekarnika', 'DcL8aWYtmch', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 600,
        measure: say('600 g piersi z kurczaka', '600 g chicken breast'),
      },
      {
        ingredient: 'pepper',
        grams: 200,
        measure: say('200 g papryki czerwonej', '200 g red pepper'),
      },
      {
        ingredient: 'onion',
        grams: 200,
        measure: say('200 g czerwonej cebuli', '200 g red onion'),
      },
      {
        ingredient: 'oil',
        grams: 4,
        measure: say('4 ml oliwy', '4 ml olive oil'),
      },
      {
        ingredient: 'wholemealTortilla',
        grams: 240,
        measure: say('4 placki tortilli (po 60 g – założenie)', '4 tortillas (60 g each – assumed)'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 100,
        measure: say('100 g mozzarelli w wiórkach', '100 g grated mozzarella'),
      },
      {
        ingredient: 'skyr',
        grams: 150,
        measure: say('150 g skyru naturalnego', '150 g plain skyr'),
      },
      {
        ingredient: 'lightMayo',
        grams: 20,
        measure: say('20 g majonezu light', '20 g light mayonnaise'),
      },
      {
        ingredient: 'spices',
        grams: 10,
        measure: say(
          'przyprawa do kurczaka, papryka, czosnek, pieprz ziołowy',
          'chicken seasoning, paprika, garlic, herb pepper',
        ),
      },
      {
        ingredient: 'chives',
        grams: 10,
        measure: say('szczypiorek', 'chives'),
      },
    ],
    steps: [
      say(
        'Pokrój kurczaka, paprykę i cebulę, wymieszaj z oliwą i przyprawami.',
        'Cut the chicken, pepper and onion and mix with the oil and seasoning.',
      ),
      say('Piecz 15 minut w 200°C z termoobiegiem.', 'Bake 15 minutes at 200°C with the fan.'),
      say(
        'Wymieszaj skyr z majonezem, czosnkiem i szczypiorkiem.',
        'Mix the skyr with the mayonnaise, garlic and chives.',
      ),
      say(
        'Na tortilli ułóż farsz i mozzarellę, złóż i podsmaż na patelni, aż ser się roztopi. Podaj z sosem.',
        'Put filling and mozzarella on a tortilla, fold and brown in a pan until the cheese melts. Serve with the sauce.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-kurczak-z-makaronem-w-sosie-bbq-z-mozzarella',
    name: say('Kurczak z makaronem w sosie BBQ z mozzarellą', 'Chicken pasta in BBQ sauce with mozzarella'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Duża patelnia z pokrywką', 'Large pan with a lid'),
    description: say(
      'Danie z jednej patelni: makaron gotowany w bulionie z kurczakiem, warzywami i sosem BBQ, na końcu skyr i mozzarella. Sezam na wierzch jest pominięty.',
      'A one-pan dish: pasta cooked in stock with chicken, vegetables and BBQ sauce, with skyr and mozzarella at the end. The sesame topping is left out.',
    ),
    inspiredBy: instagram('Kurczak z makaronem w sosie BBQ z mozzarellą', 'Db3AbUXNpv-', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 700,
        measure: say('700 g piersi z kurczaka', '700 g chicken breast'),
      },
      {
        ingredient: 'wholemealPasta',
        grams: 250,
        measure: say('250 g makaronu', '250 g pasta'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 125,
        measure: say('125 g mozzarelli light', '125 g light mozzarella'),
      },
      {
        ingredient: 'pepper',
        grams: 140,
        measure: say('140 g papryki czerwonej', '140 g red pepper'),
      },
      {
        ingredient: 'onion',
        grams: 130,
        measure: say('130 g cebuli', '130 g onion'),
      },
      {
        ingredient: 'skyr',
        grams: 100,
        measure: say('100 g skyru naturalnego', '100 g plain skyr'),
      },
      {
        ingredient: 'oil',
        grams: 10,
        measure: say('10 ml oliwy', '10 ml olive oil'),
      },
      {
        ingredient: 'bbqSauce',
        grams: 60,
        measure: say('60 g sosu BBQ', '60 g BBQ sauce'),
      },
      {
        ingredient: 'water',
        grams: 500,
        measure: say('500 ml wrzątku z bulionem', '500 ml boiling water with stock'),
      },
      {
        ingredient: 'spices',
        grams: 10,
        measure: say('przyprawa do kurczaka, pomidorki w ziołach', 'chicken seasoning, herbed tomatoes'),
      },
      { ingredient: 'chives', grams: 5, measure: say('szczypiorek', 'chives') },
    ],
    steps: [
      say('Usmaż pokrojonego kurczaka z przyprawami na oliwie.', 'Fry the diced chicken with the spices in the oil.'),
      say(
        'Dodaj paprykę i cebulę, po kilku minutach makaron, sos BBQ i bulion.',
        'Add the pepper and onion, then after a few minutes the pasta, BBQ sauce and stock.',
      ),
      say(
        'Gotuj pod przykryciem do miękkości makaronu, mieszając.',
        'Cook covered until the pasta is tender, stirring.',
      ),
      say(
        'Wymieszaj ze skyrem, posyp mozzarellą i szczypiorkiem.',
        'Stir in the skyr, then sprinkle with mozzarella and chives.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-zapiekanka-ziemniaczana-z-kurczakiem-bbq',
    name: say(
      'Zapiekanka ziemniaczana z kurczakiem BBQ w sosie skyrowo-pomidorowym',
      'Potato bake with BBQ chicken in a skyr and tomato sauce',
    ),
    kind: 'obiad',
    minutes: 60,
    servings: 4,
    tool: say('Piekarnik i naczynie żaroodporne', 'Oven and a baking dish'),
    description: say(
      'Plastry ziemniaków pod marynowanym kurczakiem, sosem ze skyru i passaty oraz serem. Liczba porcji jest założona.',
      'Potato slices under marinated chicken, a skyr and passata sauce and cheese. The number of servings is assumed.',
    ),
    inspiredBy: instagram(
      'Zapiekanka ziemniaczana z kurczakiem BBQ w sosie skyrowo-pomidorowym',
      'Dba2s0SteaC',
      'reel',
    ),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 500,
        measure: say('500 g piersi z kurczaka', '500 g chicken breast'),
      },
      {
        ingredient: 'skyr',
        grams: 250,
        measure: say('100 g skyru do marynaty i 150 g do sosu', '100 g skyr for the marinade and 150 g for the sauce'),
      },
      {
        ingredient: 'bbqSauce',
        grams: 30,
        measure: say('30 g sosu BBQ', '30 g BBQ sauce'),
      },
      {
        ingredient: 'oil',
        grams: 8,
        measure: say('3 ml oliwy do marynaty i 5 ml do smażenia', '3 ml oil in the marinade and 5 ml for frying'),
      },
      {
        ingredient: 'potato',
        grams: 800,
        measure: say('800 g ziemniaków', '800 g potatoes'),
      },
      {
        ingredient: 'passata',
        grams: 175,
        measure: say('175 g passaty', '175 g passata'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 150,
        measure: say('150 g sera piórko odtłuszczonego', '150 g low-fat cheese'),
      },
      { ingredient: 'garlic', grams: 6, measure: say('czosnek', 'garlic') },
      {
        ingredient: 'spices',
        grams: 10,
        measure: say(
          'papryka, chili, przyprawa do kurczaka, pomidorki w ziołach',
          'paprika, chilli, chicken seasoning, herbed tomatoes',
        ),
      },
    ],
    steps: [
      say(
        'Wymieszaj kurczaka z skyrem, BBQ, oliwą i przyprawami i marynuj 1–2 godziny.',
        'Mix the chicken with skyr, BBQ, oil and spices and marinate 1–2 hours.',
      ),
      say('Usmaż kurczaka na patelni.', 'Fry the chicken in a pan.'),
      say(
        'Ułóż w naczyniu plastry ziemniaków, na nich kurczaka, polej sosem ze skyru, passaty i przypraw.',
        'Layer potato slices in a dish, put the chicken on top and pour over the sauce of skyr, passata and spices.',
      ),
      say(
        'Posyp serem i oregano, piecz 20–25 minut w 200°C.',
        'Sprinkle with cheese and oregano and bake 20–25 minutes at 200°C.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-pasta-jajeczna-z-serkiem-wiejskim',
    name: say('Pasta jajeczna z serkiem wiejskim', 'Egg spread with cottage cheese'),
    kind: 'slone',
    minutes: 20,
    servings: 1,
    tool: say('Garnek i miska', 'Pot and bowl'),
    description: say(
      'Jajka na twardo rozgniecione z serkiem wiejskim i odrobiną majonezu, na świeżą bułkę. Porcja jest założona jako jedna.',
      'Hard-boiled eggs mashed with cottage cheese and a little mayonnaise for a fresh roll. One serving is assumed.',
    ),
    inspiredBy: instagram('Pasta jajeczna z serkiem wiejskim', 'DbYx9rjt95h', 'reel'),
    items: [
      { ingredient: 'egg', grams: 200, measure: say('4 jajka', '4 eggs') },
      {
        ingredient: 'cottage',
        grams: 200,
        measure: say('200 g serka wiejskiego', '200 g cottage cheese'),
      },
      {
        ingredient: 'lightMayo',
        grams: 3,
        measure: say('pół łyżeczki majonezu light', 'half a teaspoon light mayonnaise'),
      },
      {
        ingredient: 'chives',
        grams: 10,
        measure: say('szczypiorek', 'chives'),
      },
      {
        ingredient: 'spices',
        grams: 2,
        measure: say('pieprz ziołowy', 'herb pepper'),
      },
    ],
    steps: [
      say('Ugotuj jajka na twardo (6–8 minut), obierz i pokrój.', 'Hard-boil the eggs (6–8 minutes), peel and chop.'),
      say('Wymieszaj z serkiem, majonezem i szczypiorkiem.', 'Mix with the cottage cheese, mayonnaise and chives.'),
      say(
        'Dopraw solą i pieprzem ziołowym; podaj na świeżej bułce.',
        'Season with salt and herb pepper; serve on a fresh roll.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-zapiekane-burgery-z-szarpanym-kurczakiem',
    name: say('Zapiekane burgery z szarpanym kurczakiem', 'Baked pulled-chicken burgers'),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Garnek, patelnia i piekarnik', 'Pot, frying pan and oven'),
    description: say(
      'Szarpany kurczak w passacie z papryką na bułkach z serem, sosem i kapustą pekińską, zapieczone krótko. Wielkość bułek (60 g) i plastra sera (20 g) jest założona.',
      'Pulled chicken in passata with peppers on rolls with cheese, sauce and Chinese cabbage, briefly baked. The roll size (60 g) and a cheese slice (20 g) are assumed.',
    ),
    inspiredBy: instagram('Zapiekane burgery z szarpanym kurczakiem', 'DbBaiL6tAQg', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 600,
        measure: say('600 g piersi z kurczaka', '600 g chicken breast'),
      },
      {
        ingredient: 'pepper',
        grams: 200,
        measure: say('200 g papryki', '200 g pepper'),
      },
      {
        ingredient: 'onion',
        grams: 100,
        measure: say('100 g czerwonej cebuli', '100 g red onion'),
      },
      {
        ingredient: 'oil',
        grams: 8,
        measure: say('8 ml oliwy', '8 ml olive oil'),
      },
      {
        ingredient: 'passata',
        grams: 100,
        measure: say('100 ml passaty', '100 ml passata'),
      },
      {
        ingredient: 'roll',
        grams: 240,
        measure: say(
          '4 bułki mleczne (po 60 g – założenie, bułka zwykła)',
          '4 milk rolls (60 g each – assumed, plain roll)',
        ),
      },
      {
        ingredient: 'cheeseLight',
        grams: 120,
        measure: say(
          '6 plasterków sera proteinowego (po 20 g – założenie)',
          '6 slices protein cheese (20 g each – assumed)',
        ),
      },
      {
        ingredient: 'ketchup',
        grams: 80,
        measure: say('80 g ketchupu', '80 g ketchup'),
      },
      {
        ingredient: 'lightMayo',
        grams: 40,
        measure: say('40 g majonezu', '40 g mayonnaise'),
      },
      {
        ingredient: 'brinedCucumber',
        grams: 60,
        measure: say('60 g ogórków konserwowych', '60 g pickled cucumbers'),
      },
      {
        ingredient: 'pekingCabbage',
        grams: 120,
        measure: say('120 g kapusty pekińskiej', '120 g Chinese cabbage'),
      },
      {
        ingredient: 'spices',
        grams: 8,
        measure: say('ulubione przyprawy', 'your favourite seasoning'),
      },
      { ingredient: 'chives', grams: 5, measure: say('szczypiorek', 'chives') },
    ],
    steps: [
      say(
        'Ugotuj kurczaka w osolonej wodzie 20–30 minut i rozszarp na włókna.',
        'Boil the chicken in salted water for 20–30 minutes and shred it.',
      ),
      say(
        'Podsmaż paprykę z cebulą na oliwie, dodaj kurczaka, passatę i przyprawy.',
        'Fry the pepper and onion in oil, add the chicken, passata and spices.',
      ),
      say(
        'Zmieszaj ketchup, majonez i posiekane ogórki na sos.',
        'Mix the ketchup, mayonnaise and chopped pickles into a sauce.',
      ),
      say(
        'Na spodach bułek ułóż ser, farsz, sos, kapustę i szczypiorek, przykryj górą i zapiekaj kilka minut w 180°C.',
        'Put cheese, filling, sauce, cabbage and chives on the roll bases, cover and bake a few minutes at 180°C.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-pizza-twarogowa-na-sniadanie',
    name: say('Pizza twarogowa na śniadanie z szynką i serem', 'Quark breakfast pizza with ham and cheese'),
    kind: 'slone',
    minutes: 35,
    servings: 1,
    tool: say('Piekarnik i forma', 'Oven and baking dish'),
    description: say(
      'Masa z twarogu, jajka i odrobiny mąki z szynką, serem i papryką, z ketchupem na wierzchu. Rodzaj sera (cheddar) i ilość ketchupu (20 g) są założone.',
      'A base of quark, egg and a little flour with ham, cheese and pepper, topped with ketchup. The cheese (cheddar) and 20 g of ketchup are assumed.',
    ),
    inspiredBy: instagram('Pizza twarogowa na śniadanie', 'Da3DV3htREq', 'reel'),
    items: [
      {
        ingredient: 'quark',
        grams: 150,
        measure: say('150 g chudego twarogu', '150 g low-fat quark'),
      },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'flour',
        grams: 20,
        measure: say('20 g mąki', '20 g flour'),
      },
      {
        ingredient: 'chicken',
        grams: 70,
        measure: say('40 g szynki do masy i 30 g na górę', '40 g ham in the mix and 30 g on top'),
      },
      {
        ingredient: 'cheddar',
        grams: 70,
        measure: say('40 g sera do masy i 30 g na górę', '40 g cheese in the mix and 30 g on top'),
      },
      {
        ingredient: 'pepper',
        grams: 70,
        measure: say('40 g papryki do masy i 30 g na górę', '40 g pepper in the mix and 30 g on top'),
      },
      {
        ingredient: 'ketchup',
        grams: 20,
        measure: say('ketchup na górę (20 g – założenie)', 'ketchup on top (20 g – assumed)'),
      },
      {
        ingredient: 'spices',
        grams: 4,
        measure: say('czosnek, papryka słodka, oregano', 'garlic, sweet paprika, oregano'),
      },
    ],
    steps: [
      say(
        'Wymieszaj twaróg z jajkiem, mąką, połową szynki, sera i papryki oraz przyprawami.',
        'Mix the quark with the egg, flour, half of the ham, cheese and pepper, and the seasoning.',
      ),
      say(
        'Wyłóż masę na papier w formie i wyrównij na kształt pizzy.',
        'Spread the mixture on paper in a dish in a pizza shape.',
      ),
      say('Posmaruj ketchupem i ułóż resztę dodatków.', 'Brush with ketchup and add the remaining toppings.'),
      say('Piecz 25 minut w 200°C (góra-dół).', 'Bake 25 minutes at 200°C (top and bottom heat).'),
    ],
  },
  {
    id: 'ig-xgrabekk-burger-z-kurczaka',
    name: say('Burger z mielonego kurczaka z cheddarem', 'Chicken burger with cheddar'),
    kind: 'slone',
    minutes: 20,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Kotlet z mielonej piersi z plastrem cheddara w bułce z sosami i warzywami. Ilości warzyw i sosów (BBQ 15 g, majonez 10 g) są założone.',
      'A patty of minced breast with a slice of cheddar in a bun with sauces and vegetables. The vegetable and sauce amounts (BBQ 15 g, mayonnaise 10 g) are assumed.',
    ),
    inspiredBy: instagram('Burger z kurczaka (1 sztuka)', 'DZsDMdeNhHC', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 200,
        measure: say('200 g mielonej piersi z kurczaka', '200 g minced chicken breast'),
      },
      {
        ingredient: 'roll',
        grams: 60,
        measure: say('1 bułka (60 g)', '1 bun (60 g)'),
      },
      {
        ingredient: 'cheddar',
        grams: 33,
        measure: say('33 g cheddara w plastrach', '33 g sliced cheddar'),
      },
      {
        ingredient: 'brinedCucumber',
        grams: 20,
        measure: say('ogórek konserwowy (20 g – założenie)', 'pickled cucumber (20 g – assumed)'),
      },
      {
        ingredient: 'tomato',
        grams: 40,
        measure: say('pomidor (40 g – założenie)', 'tomato (40 g – assumed)'),
      },
      {
        ingredient: 'bbqSauce',
        grams: 15,
        measure: say('sos BBQ (15 g – założenie)', 'BBQ sauce (15 g – assumed)'),
      },
      {
        ingredient: 'lightMayo',
        grams: 10,
        measure: say('majonez light (10 g – założenie)', 'light mayonnaise (10 g – assumed)'),
      },
      {
        ingredient: 'pekingCabbage',
        grams: 15,
        measure: say('sałata (15 g – kapusta pekińska)', 'lettuce (15 g – Chinese cabbage)'),
      },
    ],
    steps: [
      say('Dopraw mielonego kurczaka i uformuj kotlet.', 'Season the minced chicken and shape a patty.'),
      say(
        'Smaż na patelni po kilka minut z każdej strony, pod koniec połóż cheddar.',
        'Fry a few minutes per side and add the cheddar at the end.',
      ),
      say(
        'Przekrój bułkę, posmaruj sosami, dodaj sałatę, pomidor i ogórka.',
        'Halve the bun, spread with sauces and add lettuce, tomato and pickle.',
      ),
      say('Włóż kotlet i podaj od razu.', 'Put in the patty and serve right away.'),
    ],
  },
  {
    id: 'ig-xgrabekk-kurczak-z-serem-i-pomidorami-w-bulionie',
    name: say('Kurczak z serem i pomidorami w bulionie', 'Chicken with cheese and tomatoes in stock'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Garnek lub głęboka patelnia', 'Pot or deep pan'),
    description: say(
      'Kurczak duszony z pomidorami w bulionie, z serkiem i serem na koniec. Post podaje tylko składniki; kroki i liczba porcji są dopisane.',
      'Chicken simmered with tomatoes in stock, with cream cheese and cheese at the end. The post gives only ingredients; the steps and number of servings are filled in.',
    ),
    inspiredBy: instagram('Obiad z kurczakiem, serem i pomidorami w bulionie', 'DYMdqDzNgNm', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 900,
        measure: say('900 g kurczaka', '900 g chicken'),
      },
      {
        ingredient: 'tomato',
        grams: 350,
        measure: say('350 g pomidorów', '350 g tomatoes'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 100,
        measure: say('100 g serka kanapkowego light', '100 g light sandwich cream cheese'),
      },
      {
        ingredient: 'cheddar',
        grams: 100,
        measure: say('100 g sera (rodzaj nie podany – cheddar)', '100 g cheese (type not given – cheddar)'),
      },
      {
        ingredient: 'water',
        grams: 700,
        measure: say('700 ml bulionu', '700 ml stock'),
      },
      {
        ingredient: 'spices',
        grams: 6,
        measure: say('sól, pieprz, zioła', 'salt, pepper, herbs'),
      },
    ],
    steps: [
      say('Pokrój kurczaka w kostkę i przysmaż w garnku.', 'Dice the chicken and brown it in the pot.'),
      say(
        'Dodaj pokrojone pomidory i wlej bulion, gotuj pod przykryciem do miękkości mięsa.',
        'Add the chopped tomatoes and pour in the stock; cook covered until the meat is tender.',
      ),
      say(
        'Wmieszaj serek i starty ser, aż się rozpuszczą, i dopraw.',
        'Stir in the cream cheese and grated cheese until melted and season.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-salatka-z-kurczakiem-i-orzo',
    name: say('Sałatka z kurczakiem, jajkami i makaronem orzo', 'Chicken, egg and orzo salad'),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Garnek i patelnia', 'Pot and frying pan'),
    description: say(
      'Pokrojony kurczak, jajka na twardo i warzywa z odrobiną makaronu w sosie ze skyru i majonezu. Makaron to 200 g ugotowanego, czyli ok. 80 g suchego; por zastąpiony cebulą, a liczba porcji jest założona.',
      'Chopped chicken, hard-boiled eggs and vegetables with a little pasta in a skyr and mayonnaise dressing. The pasta is 200 g cooked, about 80 g dry; the leek is replaced by onion and the number of servings is assumed.',
    ),
    inspiredBy: instagram('Sałatka wielkanocna z kurczakiem i orzo', 'DWgwIZJDd_4', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 800,
        measure: say('800 g piersi z kurczaka', '800 g chicken breast'),
      },
      {
        ingredient: 'egg',
        grams: 200,
        measure: say('4 jajka na twardo', '4 hard-boiled eggs'),
      },
      {
        ingredient: 'pepper',
        grams: 200,
        measure: say('1 duża papryka czerwona', '1 large red pepper'),
      },
      {
        ingredient: 'onion',
        grams: 100,
        measure: say('1 por (cebula)', '1 leek (onion)'),
      },
      {
        ingredient: 'brinedCucumber',
        grams: 150,
        measure: say('150 g ogórków konserwowych', '150 g pickled cucumbers'),
      },
      {
        ingredient: 'wholemealPasta',
        grams: 80,
        measure: say('200 g ugotowanego makaronu (ok. 80 g suchego)', '200 g cooked pasta (about 80 g dry)'),
      },
      {
        ingredient: 'cornCanned',
        grams: 140,
        measure: say('140 g kukurydzy', '140 g sweetcorn'),
      },
      {
        ingredient: 'skyr',
        grams: 150,
        measure: say('150 g skyru naturalnego', '150 g plain skyr'),
      },
      {
        ingredient: 'lightMayo',
        grams: 50,
        measure: say('50 g majonezu light', '50 g light mayonnaise'),
      },
      { ingredient: 'garlic', grams: 5, measure: say('czosnek', 'garlic') },
      {
        ingredient: 'spices',
        grams: 10,
        measure: say('przyprawa do kurczaka, chili, pieprz', 'chicken seasoning, chilli, pepper'),
      },
      {
        ingredient: 'chives',
        grams: 15,
        measure: say('15 g szczypiorku', '15 g chives'),
      },
    ],
    steps: [
      say(
        'Dopraw kurczaka i usmaż lub upiecz, ostudź i pokrój. Ugotuj jajka na twardo i makaron.',
        'Season the chicken, fry or roast it, cool and dice. Hard-boil the eggs and cook the pasta.',
      ),
      say('Pokrój jajka, paprykę, por i ogórki.', 'Chop the eggs, pepper, leek and pickles.'),
      say(
        'Zrób sos ze skyru, majonezu, czosnku, soli i pieprzu.',
        'Make a dressing from skyr, mayonnaise, garlic, salt and pepper.',
      ),
      say(
        'Wymieszaj wszystko z kukurydzą i szczypiorkiem i schłodź.',
        'Mix everything with the sweetcorn and chives and chill.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-zapiekane-mielone-z-indyka-z-ziemniakami',
    name: say(
      'Zapiekane mielone z indyka z ziemniakami i sosem skyrowym',
      'Baked turkey mince with potatoes and a skyr sauce',
    ),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Piekarnik i naczynie żaroodporne', 'Oven and a baking dish'),
    description: say(
      'Ziemniaki zapieczone z mielonym indykiem, jajkami i serem, podane z sosem skyrowo-czosnkowym. Liczba porcji jest założona.',
      'Potatoes baked with turkey mince, eggs and cheese, served with a skyr and garlic sauce. The number of servings is assumed.',
    ),
    inspiredBy: instagram('Zapiekane mielone z indyka z ziemniakami i sosem skyrowym', 'DWT_SoNDfRN', 'reel'),
    items: [
      {
        ingredient: 'potato',
        grams: 450,
        measure: say('450 g ziemniaków', '450 g potatoes'),
      },
      {
        ingredient: 'turkeyMince',
        grams: 400,
        measure: say('400 g mielonego indyka', '400 g turkey mince'),
      },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      {
        ingredient: 'cheeseLight',
        grams: 70,
        measure: say('70 g sera piórko', '70 g light cheese'),
      },
      {
        ingredient: 'skyr',
        grams: 330,
        measure: say('330 g skyru do sosu', '330 g skyr for the sauce'),
      },
      {
        ingredient: 'lightMayo',
        grams: 5,
        measure: say('łyżeczka majonezu light', 'a teaspoon of light mayonnaise'),
      },
      {
        ingredient: 'garlic',
        grams: 10,
        measure: say('3 ząbki czosnku', '3 cloves garlic'),
      },
      {
        ingredient: 'spices',
        grams: 10,
        measure: say(
          'łyżeczka musztardy, papryka, przyprawa do kurczaka, pieprz ziołowy',
          'a teaspoon of mustard, paprika, chicken seasoning, herb pepper',
        ),
      },
    ],
    steps: [
      say('Wymieszaj indyka z jajkami i przyprawami.', 'Mix the turkey with the eggs and seasoning.'),
      say(
        'Ułóż w naczyniu ziemniaki, na nich mięso i ser.',
        'Put the potatoes in a dish, then the meat and cheese on top.',
      ),
      say('Piecz 25 minut w 200°C.', 'Bake 25 minutes at 200°C.'),
      say(
        'Zmieszaj skyr z musztardą, majonezem, czosnkiem i przyprawami i podaj do zapiekanki.',
        'Mix the skyr with mustard, mayonnaise, garlic and spices and serve with the bake.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-kurczak-z-frytkami-i-sosem',
    name: say('Kurczak z frytkami z piekarnika, serem i surówką', 'Chicken with oven chips, cheese and slaw'),
    kind: 'obiad',
    minutes: 35,
    servings: 1,
    tool: say('Piekarnik i patelnia', 'Oven and frying pan'),
    description: say(
      'Kurczak z lekkim cheddarem, frytki i surówka z kapusty pekińskiej z pomidorkami, do tego sos ketchupowo-majonezowy. Frytki policzone jak ziemniaki, a porcja jest założona jako jedna.',
      'Chicken with light cheddar, chips and a Chinese cabbage and tomato slaw with a ketchup and mayonnaise sauce. The chips are counted as potatoes and one serving is assumed.',
    ),
    inspiredBy: instagram('Kurczak z frytkami i sosem', 'DVbPT9NDQ7d', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 300,
        measure: say('300 g piersi z kurczaka', '300 g chicken breast'),
      },
      {
        ingredient: 'potato',
        grams: 300,
        measure: say('300 g frytek (jak ziemniaki)', '300 g chips (counted as potatoes)'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 70,
        measure: say('70 g cheddara niskotłuszczowego', '70 g low-fat cheddar'),
      },
      {
        ingredient: 'pekingCabbage',
        grams: 150,
        measure: say('150 g kapusty pekińskiej', '150 g Chinese cabbage'),
      },
      {
        ingredient: 'tomato',
        grams: 120,
        measure: say('120 g pomidorków', '120 g cherry tomatoes'),
      },
      {
        ingredient: 'lightMayo',
        grams: 20,
        measure: say('20 g majonezu light', '20 g light mayonnaise'),
      },
      {
        ingredient: 'ketchup',
        grams: 40,
        measure: say('40 g ketchupu', '40 g ketchup'),
      },
      {
        ingredient: 'brinedCucumber',
        grams: 50,
        measure: say('1 ogórek konserwowy', '1 pickled cucumber'),
      },
      {
        ingredient: 'water',
        grams: 20,
        measure: say('20 ml wody z ogórków', '20 ml pickle water'),
      },
      {
        ingredient: 'spices',
        grams: 5,
        measure: say('przyprawy do kurczaka', 'chicken seasoning'),
      },
    ],
    steps: [
      say('Upiecz frytki według opakowania.', 'Bake the chips as the pack says.'),
      say(
        'Dopraw kurczaka, usmaż i pod koniec posyp serem, aż się rozpuści.',
        'Season the chicken, fry it and sprinkle with cheese at the end until melted.',
      ),
      say(
        'Zmieszaj majonez, ketchup, wodę z ogórków i pokrojonego ogórka na sos.',
        'Mix mayonnaise, ketchup, pickle water and the chopped pickle into a sauce.',
      ),
      say(
        'Pokrój kapustę i pomidorki na surówkę i podaj wszystko razem.',
        'Chop the cabbage and tomatoes into a slaw and serve it all together.',
      ),
    ],
  },
  {
    id: 'ig-xgrabekk-mielony-kurczak-w-pomidorach-z-ryzem-i-serami',
    name: say('Mielony kurczak w pomidorach z ryżem i serami', 'Minced chicken in tomatoes with rice and cheeses'),
    kind: 'obiad',
    minutes: 40,
    servings: 3,
    tool: say('Patelnia i garnek', 'Frying pan and pot'),
    description: say(
      'Mielona pierś z jajkiem w sosie z pomidorów, z dwoma serami i serkiem, podana z ryżem. Liczba porcji jest założona.',
      'Minced breast with an egg in a tomato sauce, with two cheeses and a cream cheese, served with rice. The number of servings is assumed.',
    ),
    inspiredBy: instagram('Kurczak mielony w pomidorach z ryżem i serami', 'DVYm05xDUg7', 'reel'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 400,
        measure: say('400 g mielonego mięsa z kurczaka', '400 g minced chicken'),
      },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'cheeseLight',
        grams: 110,
        measure: say('60 g sera proteinowego i 50 g cheddara light', '60 g protein cheese and 50 g light cheddar'),
      },
      {
        ingredient: 'cannedTomatoes',
        grams: 400,
        measure: say('400 g pomidorów z puszki', '400 g tinned tomatoes'),
      },
      {
        ingredient: 'oil',
        grams: 5,
        measure: say('kapka oliwy', 'a drop of oil'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 50,
        measure: say('50 g serka lekkiego do smarowania', '50 g light cream cheese'),
      },
      {
        ingredient: 'rice',
        grams: 150,
        measure: say('150 g ryżu (suchego)', '150 g rice (dry)'),
      },
      {
        ingredient: 'spices',
        grams: 8,
        measure: say(
          'przyprawa do kurczaka, wędzona papryka, czosnek, zioła prowansalskie',
          'chicken seasoning, smoked paprika, garlic, Provence herbs',
        ),
      },
    ],
    steps: [
      say(
        'Wymieszaj mielonego kurczaka z jajkiem i przyprawami, uformuj kulki.',
        'Mix the minced chicken with the egg and seasoning and shape balls.',
      ),
      say(
        'Obsmaż na oliwie, wlej pomidory i duś kilkanaście minut.',
        'Brown them in the oil, pour in the tomatoes and simmer for a dozen minutes.',
      ),
      say(
        'Wmieszaj serek i połowę sera, a resztą posyp wierzch.',
        'Stir in the cream cheese and half of the cheese and sprinkle the rest on top.',
      ),
      say('Ugotuj ryż i podaj z mięsem.', 'Cook the rice and serve it with the meat.'),
    ],
  },
  {
    id: 'ig-xgrabekk-omlet-w-tortilli-z-szynka-i-serem',
    name: say('Omlet w tortilli z szynką i serem', 'Omelette in a tortilla with ham and cheese'),
    kind: 'slone',
    minutes: 10,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Omlet z trzech jajek i białka z szynką i serem, zawinięty w tortillę z serkiem wiejskim. Serek (50 g) i wielkość tortilli (60 g) są założone.',
      'An omelette of three eggs and a white with ham and cheese, rolled in a tortilla with cottage cheese. The cottage cheese (50 g) and a 60 g tortilla are assumed.',
    ),
    inspiredBy: instagram('Omlet w tortilli z szynką i serem', 'DSKvL1XjeWJ', 'reel'),
    items: [
      { ingredient: 'egg', grams: 150, measure: say('3 jajka', '3 eggs') },
      {
        ingredient: 'eggWhites',
        grams: 33,
        measure: say('1 białko jaja', '1 egg white'),
      },
      {
        ingredient: 'wholemealTortilla',
        grams: 60,
        measure: say('1 tortilla (60 g – założenie)', '1 tortilla (60 g – assumed)'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 40,
        measure: say('40 g sera odtłuszczonego', '40 g fat-free cheese'),
      },
      {
        ingredient: 'chicken',
        grams: 40,
        measure: say('40 g szynki z piersi kurczaka', '40 g chicken breast ham'),
      },
      {
        ingredient: 'cottage',
        grams: 50,
        measure: say('serek wiejski lekki (50 g – założenie)', 'light cottage cheese (50 g – assumed)'),
      },
      {
        ingredient: 'saltPepper',
        grams: 2,
        measure: say('sól i pieprz', 'salt and pepper'),
      },
    ],
    steps: [
      say(
        'Roztrzep jajka z białkiem, dopraw i wylej na patelnię.',
        'Beat the eggs with the white, season and pour into a pan.',
      ),
      say(
        'Gdy się zetną, połóż szynkę i ser, daj im chwilę się ogrzać.',
        'When set, add the ham and cheese and let them warm for a moment.',
      ),
      say('Zawiń omlet w tortillę z serkiem wiejskim.', 'Roll the omelette in a tortilla with the cottage cheese.'),
    ],
  },
];
