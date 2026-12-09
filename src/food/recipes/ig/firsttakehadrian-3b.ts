import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Dishes from the Instagram series "Hype or Hoax" (firsttakehadrian), batch 3, second pass: dishes
 * that were left out earlier for lack of an ingredient the catalogue has since gained. Amounts
 * follow the posts (US measures converted to grams); only dishes that pass THE RULE on typical
 * values are here. Every word is written here.
 */
export const IG_FIRSTTAKEHADRIAN_3B_RECIPES: Recipe[] = [
  {
    id: 'ig-firsttake-3-kurczak-feta-bataty-meal-prep',
    name: say('Kurczak z fetą i batatami z piekarnika', 'Baked feta chicken with sweet potato'),
    kind: 'obiad',
    minutes: 55,
    servings: 4,
    tool: say('Blacha do pieczenia', 'Baking tray'),
    description: say(
      'Pierś z kurczaka, bataty, brokuły i ciecierzyca pieczone razem pod kruszoną fetą – obiad na kilka dni.',
      'Chicken breast, sweet potato, broccoli and chickpeas roasted together under crumbled feta – dinner for several days.',
    ),
    inspiredBy: instagram('Easy High-Protein Baked Feta Chicken & Sweet Potato Meal Prep', 'DcT2By3CgXW'),
    items: [
      {
        ingredient: 'sweetPotato',
        grams: 500,
        measure: say('500 g batatów', '500 g sweet potato'),
      },
      {
        ingredient: 'chickenFillet',
        grams: 500,
        measure: say('500 g piersi z kurczaka', '500 g chicken breast'),
      },
      {
        ingredient: 'feta',
        grams: 150,
        measure: say('150 g fety', '150 g feta'),
      },
      {
        ingredient: 'chickpeasCanned',
        grams: 240,
        measure: say('1 puszka, odsączona', '1 tin, drained'),
      },
      {
        ingredient: 'broccoli',
        grams: 200,
        measure: say('200 g brokułów', '200 g broccoli'),
      },
      {
        ingredient: 'onion',
        grams: 200,
        measure: say('2 cebule', '2 onions'),
      },
      {
        ingredient: 'oil',
        grams: 4,
        measure: say('1 łyżeczka', '1 tsp'),
      },
    ],
    steps: [
      say(
        'Pokrój bataty, cebulę i kurczaka w kostkę, brokuł podziel na różyczki.',
        'Cube the sweet potato, onion and chicken, and break the broccoli into florets.',
      ),
      say(
        'Wymieszaj z ciecierzycą, oliwą, solą, czosnkiem i ziołami i rozłóż na blasze.',
        'Toss with the chickpeas, oil, salt, garlic and herbs and spread on a tray.',
      ),
      say(
        'Posyp pokruszoną fetą i piecz w 200°C, aż kurczak się zetnie, a bataty zmiękną.',
        'Scatter the crumbled feta on top and bake at 200°C until the chicken is cooked and the sweet potato soft.',
      ),
      say('Podziel na cztery pudełka.', 'Divide into four boxes.'),
    ],
  },
  {
    id: 'ig-firsttake-3-makaron-fajita-z-blachy',
    name: say('Kremowy makaron fajita z jednej blachy', 'One-tray creamy chicken fajita pasta'),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Blacha lub naczynie do zapiekania', 'Baking tray or dish'),
    description: say(
      'Kurczak, papryka i makaron zapiekane w sosie pomidorowym z serkiem śmietankowym light.',
      'Chicken, peppers and pasta baked in a tomato sauce with light cream cheese.',
    ),
    inspiredBy: instagram('1 Tray Creamy Chicken Fajita Pasta', 'Dcl1hQBiIrf'),
    items: [
      {
        ingredient: 'wholemealPasta',
        grams: 200,
        measure: say('200 g suchego makaronu', '200 g dry pasta'),
      },
      {
        ingredient: 'chickenFillet',
        grams: 650,
        measure: say('650 g piersi z kurczaka', '650 g chicken breast'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 80,
        measure: say('80 g mozzarelli', '80 g mozzarella'),
      },
      {
        ingredient: 'onion',
        grams: 150,
        measure: say('1 duża cebula', '1 large onion'),
      },
      {
        ingredient: 'pepper',
        grams: 300,
        measure: say('2 papryki', '2 peppers'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 200,
        measure: say('200 g serka śmietankowego light', '200 g light cream cheese'),
      },
      {
        ingredient: 'garlic',
        grams: 20,
        measure: say('4 łyżeczki czosnku', '4 tsp garlic'),
      },
      {
        ingredient: 'cannedTomatoes',
        grams: 400,
        measure: say('1 puszka', '1 tin'),
      },
    ],
    steps: [
      say(
        'Wymieszaj na blasze surowy makaron, pokrojonego kurczaka, cebulę, paprykę i czosnek.',
        'Mix the dry pasta, diced chicken, onion, peppers and garlic on a tray.',
      ),
      say(
        'Dodaj pomidory z puszki, serek, przyprawę fajita i szklankę wody, dokładnie wymieszaj i szczelnie przykryj folią.',
        'Add the tinned tomatoes, cream cheese, fajita seasoning and a cup of water, stir well and cover tightly with foil.',
      ),
      say(
        'Piecz w 200°C około 30 minut, zdejmij folię, posyp mozzarellą i zapiekaj, aż się zrumieni.',
        'Bake at 200°C for about 30 minutes, remove the foil, add the mozzarella and bake until golden.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-makaron-bbq-z-blachy',
    name: say('Kremowy makaron BBQ z kurczakiem z jednej blachy', 'One-tray creamy BBQ chicken pasta'),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Blacha lub naczynie do zapiekania', 'Baking tray or dish'),
    description: say(
      'Makaron, kurczak i warzywa w sosie pomidorowo-BBQ z serkiem light, zapiekane pod mozzarellą.',
      'Pasta, chicken and vegetables in a tomato and BBQ sauce with light cream cheese, baked under mozzarella.',
    ),
    inspiredBy: instagram('1 Tray Creamy BBQ Chicken Pasta', 'DecRxwjiVqg'),
    items: [
      {
        ingredient: 'wholemealPasta',
        grams: 200,
        measure: say('200 g suchego makaronu', '200 g dry pasta'),
      },
      {
        ingredient: 'chickenFillet',
        grams: 600,
        measure: say('600 g piersi z kurczaka', '600 g chicken breast'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 80,
        measure: say('80 g mozzarelli', '80 g mozzarella'),
      },
      {
        ingredient: 'onion',
        grams: 150,
        measure: say('1 cebula', '1 onion'),
      },
      {
        ingredient: 'pepper',
        grams: 300,
        measure: say('2 papryki', '2 peppers'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 200,
        measure: say('200 g serka śmietankowego light', '200 g light cream cheese'),
      },
      {
        ingredient: 'garlic',
        grams: 20,
        measure: say('4 łyżeczki czosnku', '4 tsp garlic'),
      },
      {
        ingredient: 'cannedTomatoes',
        grams: 400,
        measure: say('1 puszka', '1 tin'),
      },
      {
        ingredient: 'bbqSauce',
        grams: 50,
        measure: say('50 g sosu BBQ', '50 g BBQ sauce'),
      },
    ],
    steps: [
      say(
        'Wymieszaj na blasze surowy makaron, kurczaka w kostce, cebulę, paprykę i czosnek.',
        'Mix the dry pasta, diced chicken, onion, peppers and garlic on a tray.',
      ),
      say(
        'Dodaj pomidory z puszki, serek, sos BBQ, przyprawę i szklankę wody, wymieszaj i szczelnie przykryj folią.',
        'Add the tinned tomatoes, cream cheese, BBQ sauce, seasoning and a cup of water, stir and cover tightly with foil.',
      ),
      say(
        'Piecz w 200°C około 30 minut, zdejmij folię, posyp mozzarellą i zapiekaj do zrumienienia.',
        'Bake at 200°C for about 30 minutes, uncover, add the mozzarella and bake until golden.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-makaron-zapiekany-single',
    name: say('Zapiekany makaron z kurczakiem (jedna porcja)', 'High-protein mac and cheese bake (single serving)'),
    kind: 'obiad',
    minutes: 30,
    servings: 1,
    tool: say('Małe naczynie żaroodporne', 'Small ovenproof dish'),
    description: say(
      'Mała porcja makaronu z kurczakiem w kremowym sosie z serka light, zapieczona pod mozzarellą.',
      'A single portion of pasta and chicken in a creamy light-cheese sauce, baked under mozzarella.',
    ),
    inspiredBy: instagram('High Protein Mac & Cheese Bake', 'DctjWWtC0e-'),
    items: [
      {
        ingredient: 'wholemealPasta',
        grams: 55,
        measure: say('55 g suchego makaronu', '55 g dry pasta'),
      },
      {
        ingredient: 'chickenFillet',
        grams: 115,
        measure: say('115 g surowej piersi', '115 g raw chicken breast'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 40,
        measure: say('40 g serka śmietankowego light', '40 g light cream cheese'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 35,
        measure: say('35 g mozzarelli', '35 g mozzarella'),
      },
    ],
    steps: [
      say(
        'Wsyp makaron do naczynia, dodaj pokrojonego kurczaka i serek.',
        'Put the pasta in the dish with the diced chicken and the cream cheese.',
      ),
      say(
        'Zalej 110 ml bulionu, dopraw solą i pieprzem, przykryj folią i piecz w 200°C około 25 minut.',
        'Pour in 110 ml of stock, season with salt and pepper, cover with foil and bake at 200°C for about 25 minutes.',
      ),
      say(
        'Zdejmij folię, posyp mozzarellą i zapiecz do zrumienienia.',
        'Uncover, top with the mozzarella and bake until golden.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-tacos-big-mac',
    name: say('Taco Big Mac', 'Big Mac tacos'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Chuda wołowina i ser w niskokalorycznej tortilli, polane sosem z jogurtu, majonezu i ketchupu.',
      'Lean beef and cheese in a low-calorie tortilla, topped with a yoghurt, mayo and ketchup sauce.',
    ),
    inspiredBy: instagram('Big Mac Tacos', 'DcytgDOi707'),
    items: [
      {
        ingredient: 'groundBeefLean',
        grams: 90,
        measure: say('90 g mielonej wołowiny', '90 g lean beef mince'),
      },
      {
        ingredient: 'ketoTortilla',
        grams: 40,
        measure: say('1 tortilla low-cal', '1 low-cal tortilla'),
      },
      {
        ingredient: 'cheddar',
        grams: 20,
        measure: say('1 plasterek', '1 slice'),
      },
      {
        ingredient: 'skyr',
        grams: 120,
        measure: say('½ szklanki jogurtu greckiego', '½ cup Greek yoghurt'),
      },
      {
        ingredient: 'lightMayo',
        grams: 30,
        measure: say('2 łyżki', '2 tbsp'),
      },
      {
        ingredient: 'ketchup',
        grams: 15,
        measure: say('1 łyżka', '1 tbsp'),
      },
    ],
    steps: [
      say('Wymieszaj jogurt z majonezem i ketchupem na sos.', 'Stir the yoghurt, mayo and ketchup into a sauce.'),
      say(
        'Wołowinę przypraw solą, pieprzem i czosnkiem i usmaż na rozgrzanej patelni.',
        'Season the beef with salt, pepper and garlic and brown it in a hot pan.',
      ),
      say(
        'Połóż mięso i ser na tortilli i podgrzej, aż ser się rozpuści.',
        'Lay the meat and cheese on the tortilla and heat until the cheese melts.',
      ),
      say('Złóż w pół i podaj z sosem.', 'Fold in half and serve with the sauce.'),
    ],
  },
  {
    id: 'ig-firsttake-3-wrap-kukurydziany-xxl',
    name: say('Wrap kukurydziany z tuńczykiem XXL', 'XXL high-protein corn wrap'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia i miska', 'Pan and bowl'),
    description: say(
      'Duży placek z kukurydzy i jajek zwinięty z tuńczykiem, serem i majonezem light.',
      'A big sweetcorn-and-egg flatbread rolled around tuna, light cheese and light mayo.',
    ),
    inspiredBy: instagram('XXL High Protein Corn Wrap', 'Dc1RwLoi4bu'),
    items: [
      {
        ingredient: 'cornCanned',
        grams: 285,
        measure: say('1 puszka kukurydzy', '1 tin sweetcorn'),
      },
      {
        ingredient: 'egg',
        grams: 100,
        measure: say('2 jajka', '2 eggs'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 100,
        measure: say('100 g sera light', '100 g light cheese'),
      },
      {
        ingredient: 'tuna',
        grams: 150,
        measure: say('150 g tuńczyka', '150 g tuna'),
      },
      {
        ingredient: 'lightMayo',
        grams: 25,
        measure: say('25 g majonezu light', '25 g light mayo'),
      },
      {
        ingredient: 'onion',
        grams: 50,
        measure: say('1 mała czerwona cebula', '1 small red onion'),
      },
    ],
    steps: [
      say(
        'Zblenduj kukurydzę z jajkami na gładką masę i usmaż z niej duży placek na suchej patelni.',
        'Blend the corn with the eggs into a smooth batter and fry one big flatbread in a dry pan.',
      ),
      say(
        'Posyp go startym serem i podgrzej, aż się rozpuści.',
        'Sprinkle with grated cheese and heat until it melts.',
      ),
      say(
        'Wymieszaj tuńczyka z majonezem i cebulą, rozłóż na placku, dodaj sałatę i zwiń.',
        'Mix the tuna with the mayo and onion, spread over the flatbread, add salad leaves and roll up.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-muffinki-ziemniaczane-z-jajkiem',
    name: say('Muffinki z jajkiem na ziemniakach', 'Smashed potato egg muffin bites'),
    kind: 'slone',
    minutes: 50,
    servings: 6,
    tool: say('Forma do muffinek i piekarnik', 'Muffin tin and oven'),
    description: say(
      'Spłaszczone mini ziemniaki w formie wypełnione jajkami z serkiem wiejskim, bekonem z indyka i parmezanem.',
      'Smashed mini potatoes in a muffin tin filled with eggs, cottage cheese, turkey bacon and parmesan.',
    ),
    inspiredBy: instagram('Smashed Potato Protein Egg Muffin Bites', 'Dc_l031itu2'),
    items: [
      {
        ingredient: 'potato',
        grams: 360,
        measure: say('12 małych ziemniaków (ok. 30 g)', '12 mini potatoes (about 30 g each)'),
      },
      {
        ingredient: 'egg',
        grams: 400,
        measure: say('8 jajek', '8 eggs'),
      },
      {
        ingredient: 'cottage',
        grams: 225,
        measure: say('1 szklanka serka wiejskiego', '1 cup cottage cheese'),
      },
      {
        ingredient: 'turkeyBacon',
        grams: 120,
        measure: say('8 plasterków', '8 strips'),
      },
      {
        ingredient: 'pepper',
        grams: 75,
        measure: say('½ szklanki czerwonej papryki', '½ cup red pepper'),
      },
      {
        ingredient: 'chives',
        grams: 25,
        measure: say('¼ szklanki zielonej cebuli', '¼ cup green onion'),
      },
      {
        ingredient: 'parmesan',
        grams: 100,
        measure: say('1 szklanka startego parmezanu', '1 cup grated parmesan'),
      },
    ],
    steps: [
      say(
        'Ugotuj ziemniaki do miękkości, spłaszcz każdy w oczku wysmarowanej formy do muffinek i dopraw.',
        'Boil the potatoes until soft, press one flat into each well of a greased muffin tin and season.',
      ),
      say(
        'Podsmaż i pokrusz bekon, wymieszaj z jajkami, serkiem, papryką, szczypiorkiem i połową parmezanu.',
        'Crisp and crumble the bacon, then mix with the eggs, cottage cheese, pepper, chives and half the parmesan.',
      ),
      say(
        'Rozlej masę na ziemniaki, posyp resztą parmezanu i piecz w 190°C około 20 minut.',
        'Pour the mixture over the potatoes, top with the rest of the parmesan and bake at 190°C for about 20 minutes.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-wrap-serek-wiejski-bekon',
    name: say('Wrap z serka wiejskiego i jajek z bekonem', 'Viral cottage cheese wrap with bacon'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Blender i patelnia', 'Blender and pan'),
    description: say(
      'Zblendowany serek wiejski z jajkami zapieczony w cienki placek i zwinięty z bekonem, szpinakiem i pomidorkami.',
      'Blended cottage cheese and eggs baked into a thin wrap and rolled with bacon, spinach and tomatoes.',
    ),
    inspiredBy: instagram('Viral High-Protein Cottage Cheese Wrap', 'Ddb7iSeqMKY'),
    items: [
      {
        ingredient: 'cottage',
        grams: 225,
        measure: say('225 g serka wiejskiego', '225 g cottage cheese'),
      },
      {
        ingredient: 'egg',
        grams: 100,
        measure: say('2 jajka', '2 eggs'),
      },
      {
        ingredient: 'turkeyBacon',
        grams: 60,
        measure: say('2 medaliony bekonu (ok. 60 g)', '2 bacon medallions (about 60 g)'),
      },
      {
        ingredient: 'parmesan',
        grams: 10,
        measure: say('odrobina parmezanu', 'a little parmesan'),
      },
      {
        ingredient: 'spinach',
        grams: 30,
        measure: say('garść szpinaku', 'a handful of spinach'),
      },
      {
        ingredient: 'tomato',
        grams: 50,
        measure: say('kilka pomidorków koktajlowych', 'a few cherry tomatoes'),
      },
    ],
    steps: [
      say(
        'Zblenduj serek z jajkami i przyprawami na gładką masę.',
        'Blend the cottage cheese with the eggs and seasoning until smooth.',
      ),
      say(
        'Wylej cienko na wyłożoną papierem blachę i piecz w 180°C do ścięcia, około 15 minut.',
        'Spread thinly on a lined tray and bake at 180°C until set, about 15 minutes.',
      ),
      say(
        'Usmaż bekon, połóż go na placku ze szpinakiem, pomidorkami i parmezanem i zwiń.',
        'Fry the bacon, lay it on the wrap with the spinach, tomatoes and parmesan and roll up.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-salatka-jajeczna-chipotle',
    name: say('Pikantna sałatka jajeczna chipotle', 'Spicy chipotle egg salad'),
    kind: 'slone',
    minutes: 25,
    servings: 2,
    tool: say('Garnek i miska', 'Pot and bowl'),
    description: say(
      'Jajka na twardo z serkiem wiejskim i pastą chipotle, do chleba, wafla albo prosto z miski.',
      'Hard-boiled eggs with cottage cheese and chipotle paste, for bread, a rice cake or straight from the bowl.',
    ),
    inspiredBy: instagram('Spicy Chipotle Egg Salad', 'Dd1kbbbK0a2'),
    items: [
      {
        ingredient: 'egg',
        grams: 300,
        measure: say('6 jajek', '6 eggs'),
      },
      {
        ingredient: 'cottage',
        grams: 100,
        measure: say('100 g serka wiejskiego', '100 g cottage cheese'),
      },
      {
        ingredient: 'lightMayo',
        grams: 30,
        measure: say('30 g majonezu light', '30 g light mayo'),
      },
      {
        ingredient: 'pepper',
        grams: 100,
        measure: say('1 pieczona czerwona papryka', '1 roasted red pepper'),
      },
      {
        ingredient: 'lemon',
        grams: 15,
        measure: say('sok z ½ cytryny', 'juice of ½ lemon'),
      },
      {
        ingredient: 'chives',
        grams: 10,
        measure: say('2 łyżki szczypiorku', '2 tbsp chives'),
      },
    ],
    steps: [
      say('Ugotuj jajka na twardo, ostudź i obierz.', 'Hard-boil the eggs, cool and peel them.'),
      say(
        'Zblenduj serek z majonezem, papryką, pastą chipotle, sokiem z cytryny i przyprawami na gładki krem.',
        'Blend the cottage cheese with the mayo, pepper, chipotle paste, lemon juice and spices into a smooth cream.',
      ),
      say(
        'Rozgnieć jajka widelcem, wymieszaj z kremem i posyp szczypiorkiem.',
        'Mash the eggs with a fork, fold in the cream and top with chives.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-spirala-big-mac-papier-ryzowy',
    name: say('Spirala Big Mac z papieru ryżowego', 'Rice paper Big Mac spiral'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Patelnia lub frytkownica powietrzna', 'Pan or air fryer'),
    description: say(
      'Papier ryżowy z jajkiem, mięsem mielonym, mozzarellą i ogórkiem kiszonym, zwinięty w spiralę i opieczony.',
      'Rice paper layered with egg, beef, mozzarella and pickles, rolled into a spiral and crisped.',
    ),
    inspiredBy: instagram('Rice Paper Big Mac Spiral', 'Dd_-J5Aiazx'),
    items: [
      {
        ingredient: 'ricePaper',
        grams: 36,
        measure: say('3 arkusze', '3 sheets'),
      },
      {
        ingredient: 'egg',
        grams: 100,
        measure: say('2 jajka', '2 eggs'),
      },
      {
        ingredient: 'leanBeef',
        grams: 150,
        measure: say('1 szklanka ugotowanej chudej wołowiny', '1 cup cooked lean beef'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 56,
        measure: say('½ szklanki mozzarelli', '½ cup light mozzarella'),
      },
      {
        ingredient: 'onion',
        grams: 40,
        measure: say('¼ szklanki cebuli', '¼ cup diced onion'),
      },
      {
        ingredient: 'brinedCucumber',
        grams: 40,
        measure: say('¼ szklanki ogórków', '¼ cup pickles'),
      },
    ],
    steps: [
      say(
        'Zmocz arkusze papieru ryżowego i ułóż je zachodzące na siebie na blacie.',
        'Soak the rice paper sheets and lay them overlapping on the counter.',
      ),
      say(
        'Rozmieszaj jajka z mięsem, serem, cebulą, ogórkami i przyprawami i rozłóż wzdłuż brzegu.',
        'Beat the eggs with the beef, cheese, onion, pickles and spices and spread along the edge.',
      ),
      say(
        'Zwiń w spiralę, posyp sezamem i piecz lub smaż na złoto z obu stron.',
        'Roll into a spiral, sprinkle with sesame and bake or fry until golden on both sides.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-bialkowa-rolka-cynamonowa',
    name: say('Białkowa rolka cynamonowa', 'Fat loss protein cinnamon roll'),
    kind: 'miska',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Cienki omlet z białek zwinięty z kremem z serka i jogurtu z cynamonem.',
      'A thin egg-white omelette rolled around a cinnamon cream of cream cheese and yoghurt.',
    ),
    inspiredBy: instagram('Fat Loss Protein Cinnamon Roll', 'DeZttCEiO6H'),
    items: [
      {
        ingredient: 'eggWhites',
        grams: 225,
        measure: say('225 g białek', '225 g egg whites'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 50,
        measure: say('50 g serka śmietankowego light', '50 g light cream cheese'),
      },
      {
        ingredient: 'skyr',
        grams: 50,
        measure: say('50 g jogurtu greckiego 0%', '50 g 0% Greek yoghurt'),
      },
      {
        ingredient: 'sweetener',
        grams: 20,
        measure: say(
          'ok. 20 g słodzika (5 g do ciasta, 15 g do kremu)',
          'about 20 g sweetener (5 g in the batter, 15 g in the cream)',
        ),
      },
      {
        ingredient: 'cinnamon',
        grams: 2,
        measure: say('1 łyżeczka', '1 tsp'),
      },
    ],
    steps: [
      say(
        'Wymieszaj białka z wanilią, odrobiną słodzika i cynamonu i usmaż cienki placek na natłuszczonej patelni.',
        'Mix the egg whites with vanilla, a little sweetener and cinnamon and fry a thin sheet in a greased pan.',
      ),
      say(
        'Zmiksuj serek z jogurtem, wanilią, słodzikiem, cynamonem i szczyptą soli.',
        'Whisk the cream cheese with the yoghurt, vanilla, sweetener, cinnamon and a pinch of salt.',
      ),
      say(
        'Posmaruj ostudzony placek kremem, zwiń ciasno i pokrój w roladki.',
        'Spread the cooled sheet with the cream, roll up tightly and cut into slices.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-lazania-z-serkiem-wiejskim',
    name: say('Lazania z wołowiną i warzywami', 'Loaded beef and veggie lasagna'),
    kind: 'obiad',
    minutes: 70,
    servings: 4,
    tool: say('Naczynie do zapiekania', 'Baking dish'),
    description: say(
      'Warstwy sosu z chudą wołowiną, cukinią i pieczarkami oraz kremu z serka wiejskiego i parmezanu.',
      'Layers of lean beef, courgette and mushroom sauce and a cottage cheese and parmesan cream.',
    ),
    inspiredBy: instagram('Bikini Bod Loaded Beef & Veggie Lasagna', 'DemiW3mNkpD'),
    items: [
      {
        ingredient: 'cottage',
        grams: 400,
        measure: say('400 g serka wiejskiego', '400 g cottage cheese'),
      },
      {
        ingredient: 'egg',
        grams: 50,
        measure: say('1 jajko', '1 egg'),
      },
      {
        ingredient: 'parmesan',
        grams: 55,
        measure: say('25 g do kremu i 30 g na wierzch', '25 g in the cream and 30 g on top'),
      },
      {
        ingredient: 'groundBeefLean',
        grams: 400,
        measure: say('400 g chudej mielonej wołowiny', '400 g extra-lean beef mince'),
      },
      {
        ingredient: 'mushrooms',
        grams: 250,
        measure: say('250 g pieczarek', '250 g mushrooms'),
      },
      {
        ingredient: 'zucchini',
        grams: 250,
        measure: say('250 g cukinii', '250 g courgette'),
      },
      {
        ingredient: 'onion',
        grams: 100,
        measure: say('100 g cebuli', '100 g onion'),
      },
      {
        ingredient: 'passata',
        grams: 400,
        measure: say('400 ml passaty', '400 ml passata'),
      },
      {
        ingredient: 'tomatoPaste',
        grams: 30,
        measure: say('30 g koncentratu', '30 g tomato paste'),
      },
      {
        ingredient: 'wholemealPasta',
        grams: 80,
        measure: say('80 g płatów lasagne', '80 g lasagne sheets'),
      },
    ],
    steps: [
      say(
        'Wymieszaj serek wiejski z jajkiem, 25 g parmezanu, czosnkiem i bazylią.',
        'Mix the cottage cheese with the egg, 25 g of parmesan, garlic powder and basil.',
      ),
      say(
        'Podsmaż cebulę z mięsem, dodaj pokrojone pieczarki i cukinię, passatę i koncentrat i duś kilkanaście minut.',
        'Brown the onion with the beef, add the chopped mushrooms and courgette, passata and paste and simmer for a quarter of an hour.',
      ),
      say(
        'Układaj w naczyniu warstwami: sos, płaty, krem – i powtórz.',
        'Build up in a dish in layers: sauce, sheets, cream – and repeat.',
      ),
      say(
        'Posyp resztą parmezanu i piecz w 190°C przez około 30 minut.',
        'Top with the remaining parmesan and bake at 190°C for about 30 minutes.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-kulki-kurczak-srodziemnomorskie',
    name: say('Śródziemnomorskie kulki z kurczaka', 'Mediterranean chicken poppers'),
    kind: 'slone',
    minutes: 35,
    servings: 3,
    tool: say('Frytkownica powietrzna lub piekarnik', 'Air fryer or oven'),
    description: say(
      'Przyprawione kulki z mielonego kurczaka w chrupiącym papierze ryżowym, z dipem jogurtowym z koperkiem.',
      'Spiced chicken mince balls in crispy rice paper, with a yoghurt and dill dip.',
    ),
    inspiredBy: instagram('Mediterranean Chicken Poppers', 'Derr7mBi9Pt'),
    items: [
      {
        ingredient: 'turkeyMince',
        grams: 448,
        measure: say('448 g mielonego drobiu', '448 g ground chicken'),
      },
      {
        ingredient: 'ricePaper',
        grams: 43,
        measure: say('4 arkusze', '4 sheets'),
      },
      {
        ingredient: 'spices',
        grams: 27,
        measure: say(
          '2 łyżki kminu, po 1 łyżce ziela angielskiego i kolendry, ½ łyżki cayenne',
          '2 tbsp cumin, 1 tbsp each allspice and coriander, ½ tbsp cayenne',
        ),
      },
      {
        ingredient: 'garlic',
        grams: 6,
        measure: say('2 ząbki', '2 cloves'),
      },
      {
        ingredient: 'skyr',
        grams: 85,
        measure: say('85 g jogurtu greckiego do dipu', '85 g Greek yoghurt for the dip'),
      },
      {
        ingredient: 'dill',
        grams: 5,
        measure: say('koperek do dipu', 'dill for the dip'),
      },
    ],
    steps: [
      say(
        'Wymieszaj mięso z przyprawami, czosnkiem i natką i uformuj małe kulki.',
        'Mix the mince with the spices, garlic and parsley and shape small balls.',
      ),
      say(
        'Każdą kulkę zawiń w kawałek zmoczonego papieru ryżowego.',
        'Wrap each ball in a piece of softened rice paper.',
      ),
      say(
        'Piecz w 200°C, obracając, aż będą chrupiące, około 15 minut.',
        'Cook at 200°C, turning, until crisp, about 15 minutes.',
      ),
      say(
        'Wymieszaj jogurt z octem jabłkowym i koperkiem i podaj jako dip.',
        'Stir the yoghurt with cider vinegar and dill and serve as a dip.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-muffinki-jajeczne-bekon',
    name: say('Białkowe muffinki jajeczne z bekonem', 'High-protein egg muffin bites'),
    kind: 'slone',
    minutes: 30,
    servings: 6,
    tool: say('Forma do muffinek i piekarnik', 'Muffin tin and oven'),
    description: say(
      'Dwanaście jajecznych babeczek z serkiem wiejskim, papryką i bekonem z indyka – po dwie na porcję.',
      'Twelve egg cups with cottage cheese, pepper and turkey bacon – two per serving.',
    ),
    inspiredBy: instagram('High Protein Egg Muffin Bites', 'DeuS5VRNsSg'),
    items: [
      {
        ingredient: 'egg',
        grams: 600,
        measure: say('12 jajek', '12 eggs'),
      },
      {
        ingredient: 'cottage',
        grams: 110,
        measure: say('½ szklanki serka wiejskiego', '½ cup cottage cheese'),
      },
      {
        ingredient: 'parmesan',
        grams: 10,
        measure: say('10 g parmezanu', '10 g parmesan'),
      },
      {
        ingredient: 'pepper',
        grams: 100,
        measure: say('1 mała papryka (ilość nieznana, założona)', '1 small pepper (amount assumed)'),
      },
      {
        ingredient: 'turkeyBacon',
        grams: 60,
        measure: say('ok. 4 plasterki bekonu (założone)', 'about 4 bacon strips (assumed)'),
      },
    ],
    steps: [
      say(
        'Zmiksuj jajka z serkiem, parmezanem i przyprawami.',
        'Blend the eggs with the cottage cheese, parmesan and seasoning.',
      ),
      say(
        'Do wysmarowanej formy wsyp posiekaną paprykę i bekon.',
        'Put the diced pepper and bacon into a greased muffin tin.',
      ),
      say(
        'Zalej masą jajeczną i piecz w 180°C do ścięcia, około 20 minut.',
        'Pour in the egg mixture and bake at 180°C until set, about 20 minutes.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-zupa-kurczak-brokul-cheddar',
    name: say('Zupa kurczak, brokuł i ser jak w Panerze', 'Chicken, broccoli and cheddar soup'),
    kind: 'slone',
    minutes: 20,
    servings: 1,
    tool: say('Garnek i blender', 'Pot and blender'),
    description: say(
      'Kremowa zupa z brokułów, kurczaka i sera, zagęszczona serkiem wiejskim zamiast śmietany.',
      'A creamy soup of broccoli, chicken and cheese, thickened with cottage cheese instead of cream.',
    ),
    inspiredBy: instagram('High-Protein Panera-Style Chicken Broccoli Cheddar Soup', 'DgalHmxNWmX'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 70,
        measure: say('70 g ugotowanego kurczaka', '70 g cooked chicken breast'),
      },
      {
        ingredient: 'cheeseLight',
        grams: 35,
        measure: say('35 g sera cheddar light', '35 g reduced-fat cheddar'),
      },
      {
        ingredient: 'cottage',
        grams: 50,
        measure: say('50 g serka wiejskiego', '50 g cottage cheese'),
      },
      {
        ingredient: 'broccoli',
        grams: 75,
        measure: say('75 g brokułów', '75 g broccoli'),
      },
      {
        ingredient: 'carrot',
        grams: 30,
        measure: say('30 g startej marchewki', '30 g shredded carrot'),
      },
    ],
    steps: [
      say(
        'Ugotuj brokuł i marchew w 210 ml bulionu do miękkości.',
        'Simmer the broccoli and carrot in 210 ml of stock until soft.',
      ),
      say('Dodaj serek wiejski i zblenduj na gładki krem.', 'Add the cottage cheese and blend until smooth.'),
      say(
        'Wmieszaj porwanego kurczaka i ser i podgrzewaj, aż się rozpuści.',
        'Stir in the shredded chicken and cheese and warm until the cheese melts.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-brudna-kapusta-z-wolowina',
    name: say('Duszona kapusta z mieloną wołowiną', 'Viral dirty cabbage'),
    kind: 'obiad',
    minutes: 40,
    servings: 4,
    tool: say('Duża patelnia lub garnek', 'Large pan or pot'),
    description: say(
      'Mielona wołowina duszona z kapustą, papryką i koncentratem w bulionie – sycący obiad z jednego garnka.',
      'Beef mince stewed with cabbage, peppers and tomato paste in broth – a filling one-pot dinner.',
    ),
    inspiredBy: instagram('Viral Dirty Cabbage', 'DgdKWDUM-5W'),
    items: [
      {
        ingredient: 'groundBeefLean',
        grams: 600,
        measure: say('600 g chudej mielonej wołowiny', '600 g lean beef mince'),
      },
      {
        ingredient: 'whiteCabbage',
        grams: 800,
        measure: say('1 duża kapusta', '1 large cabbage'),
      },
      {
        ingredient: 'onion',
        grams: 100,
        measure: say('1 mała cebula', '1 small onion'),
      },
      {
        ingredient: 'pepper',
        grams: 300,
        measure: say('1 zielona i 1 czerwona papryka', '1 green and 1 red pepper'),
      },
      {
        ingredient: 'tomatoPaste',
        grams: 30,
        measure: say('2 łyżki koncentratu', '2 tbsp tomato paste'),
      },
      {
        ingredient: 'garlic',
        grams: 9,
        measure: say('3 ząbki', '3 cloves'),
      },
      {
        ingredient: 'potatoStarch',
        grams: 8,
        measure: say('1 łyżka (założona) mąki ziemniaczanej', '1 tbsp (assumed) potato starch'),
      },
    ],
    steps: [
      say(
        'Podsmaż mięso z cebulą, papryką i czosnkiem na dużej patelni.',
        'Brown the mince with the onion, peppers and garlic in a large pan.',
      ),
      say(
        'Wmieszaj koncentrat, Worcestershire i przyprawy.',
        'Stir in the tomato paste, Worcestershire sauce and spices.',
      ),
      say(
        'Dodaj poszatkowaną kapustę i szklankę bulionu i duś pod przykryciem do zmięknięcia.',
        'Add the shredded cabbage and a cup of broth and stew covered until tender.',
      ),
      say('Zagęść mąką rozmieszaną w odrobinie wody.', 'Thicken with the starch stirred into a little water.'),
    ],
  },
  {
    id: 'ig-firsttake-3-gigantyczne-reeses-bialkowe',
    name: say("Gigantyczne białkowe Reese's", "Giant protein Reese's"),
    kind: 'miska',
    minutes: 5,
    servings: 1,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Gęsta masa z jogurtu, odżywki i masła orzechowego w proszku, przykryta czekoladą – jak wielki batonik.',
      'A thick mix of yoghurt, protein powder and peanut powder topped with chocolate – like a giant candy bar.',
    ),
    inspiredBy: instagram("Giant Protein Reese's", 'DgfurUlsam-'),
    items: [
      {
        ingredient: 'skyr',
        grams: 60,
        measure: say('⅓ szklanki jogurtu greckiego', '⅓ cup Greek yoghurt'),
      },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('1 miarka waniliowej odżywki', '1 scoop vanilla protein powder'),
      },
      {
        ingredient: 'peanutPowder',
        grams: 32,
        measure: say('¼ szklanki masła orzechowego w proszku', '¼ cup peanut butter powder'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 14,
        measure: say('1 łyżka kropli czekolady', '1 tbsp chocolate chips'),
      },
    ],
    steps: [
      say(
        'Wymieszaj jogurt z odżywką i masłem w proszku na gęstą masę.',
        'Mix the yoghurt, protein powder and peanut powder into a thick dough.',
      ),
      say('Wyłóż ją w kształt dużego kubeczka i schłódź.', 'Press it into a big cup shape and chill.'),
      say('Roztop czekoladę i polej wierzch.', 'Melt the chocolate and spoon it over the top.'),
    ],
  },
  {
    id: 'ig-firsttake-3-nuggetsy-papier-ryzowy-ranch',
    name: say('Nuggetsy z kurczaka w papierze ryżowym z dipem ranch', 'Rice paper chicken nuggets with ranch dip'),
    kind: 'slone',
    minutes: 35,
    servings: 2,
    tool: say('Frytkownica powietrzna lub piekarnik', 'Air fryer or oven'),
    description: say(
      'Chude kulki z kurczaka i marchewki w chrupiącym papierze ryżowym, z dipem jogurtowo-koperkowym.',
      'Lean chicken and carrot bites in crispy rice paper with a yoghurt and dill dip.',
    ),
    inspiredBy: instagram('High-protein chicken nuggets (rice paper) with ranch dip', 'DgkW4cFtOgSA'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 450,
        measure: say('450 g chudego mielonego kurczaka', '450 g lean chicken mince'),
      },
      {
        ingredient: 'carrot',
        grams: 100,
        measure: say('1 marchewka', '1 carrot'),
      },
      {
        ingredient: 'ricePaper',
        grams: 90,
        measure: say('9 arkuszy (ok. 10 g każdy)', '9 sheets (about 10 g each)'),
      },
      {
        ingredient: 'skyr',
        grams: 150,
        measure: say('150 g jogurtu greckiego 0% do dipu', '150 g 0% Greek yoghurt for the dip'),
      },
      {
        ingredient: 'garlic',
        grams: 5,
        measure: say('1 ząbek', '1 clove'),
      },
      {
        ingredient: 'dill',
        grams: 5,
        measure: say('1 łyżka koperku', '1 tbsp dill'),
      },
      {
        ingredient: 'lemon',
        grams: 10,
        measure: say('odrobina soku z cytryny', 'a squeeze of lemon'),
      },
    ],
    steps: [
      say('Wymieszaj mięso ze startą marchewką i przyprawami.', 'Mix the mince with the grated carrot and seasoning.'),
      say(
        'Uformuj nuggetsy i owiń każdy zmoczonym papierem ryżowym.',
        'Shape nuggets and wrap each in softened rice paper.',
      ),
      say(
        'Spryskaj olejem i piecz w 200°C do chrupkości, około 15 minut.',
        'Spray with oil and cook at 200°C until crisp, about 15 minutes.',
      ),
      say(
        'Wymieszaj jogurt z koperkiem, czosnkiem i cytryną na dip.',
        'Stir the yoghurt with the dill, garlic and lemon into a dip.',
      ),
    ],
  },
];
