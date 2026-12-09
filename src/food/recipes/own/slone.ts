import { say } from '../../../i18n';
import type { Recipe } from '../catalog';

/** Savoury dishes: snacks, spreads, salads, omelettes, toasts and pizzas. */
export const OWN_SAVOURY: Recipe[] = [
  {
    id: 'tortilla-z-tunczykiem-i-twarogiem',
    name: say('Tortilla z tuńczykiem i twarożkiem', 'Tortilla with tuna and quark'),
    kind: 'slone',
    minutes: 10,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Pełnoziarnisty placek z pastą z tuńczyka, twarogu i skyru, chrupiącą papryką i ogórkiem.',
      'A wholemeal wrap with a spread of tuna, quark and skyr, crunchy pepper and cucumber.',
    ),
    items: [
      { ingredient: 'wholemealTortilla', grams: 60, measure: say('1 placek', '1 wrap') },
      { ingredient: 'tuna', grams: 100, measure: say('1 mała puszka, odsączona', '1 small tin, drained') },
      { ingredient: 'quark', grams: 100, measure: say('pół kostki', 'half a pack') },
      { ingredient: 'skyr', grams: 50, measure: say('2 łyżki', '2 tbsp') },
      { ingredient: 'pepper', grams: 80, measure: say('pół papryki', 'half a pepper') },
      { ingredient: 'cucumber', grams: 50, measure: say('kawałek ogórka', 'a piece of cucumber') },
      { ingredient: 'lemon', grams: 5, measure: say('kilka kropel', 'a few drops') },
      { ingredient: 'saltPepper', grams: 1, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Rozgnieć twaróg ze skyrem, dodaj odsączonego tuńczyka, sok z cytryny, sól i pieprz.',
        'Mash the quark with the skyr, then add the drained tuna, the lemon juice, salt and pepper.',
      ),
      say(
        'Posmaruj tortillę pastą, ułóż paski papryki i ogórka i ciasno zwiń.',
        'Spread the paste over the tortilla, lay strips of pepper and cucumber on top and roll it up tightly.',
      ),
    ],
  },
  {
    id: 'wrap-ze-szpinaku-i-serka',
    name: say('Wrap ze szpinaku i serka wiejskiego', 'Spinach and cottage cheese wrap'),
    kind: 'slone',
    minutes: 30,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Placek pieczony ze szpinaku, serka wiejskiego i jajek, zwinięty z mozzarellą, wędliną drobiową i papryką.',
      'A baked sheet of spinach, cottage cheese and eggs, rolled up with mozzarella, sliced chicken and pepper.',
    ),
    items: [
      { ingredient: 'spinach', grams: 100, measure: say('2 garście', '2 handfuls') },
      { ingredient: 'cottage', grams: 200, measure: say('1 opakowanie', '1 tub') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'mozzarellaLight', grams: 40, measure: say('kilka plastrów', 'a few slices') },
      { ingredient: 'chicken', grams: 40, measure: say('2–3 plastry', '2–3 slices') },
      { ingredient: 'pepper', grams: 50, measure: say('ćwiartka papryki', 'a quarter of a pepper') },
      { ingredient: 'saltPepper', grams: 1, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Zblenduj szpinak z odsączonym serkiem, jajkami, solą i pieprzem.',
        'Blend the spinach with the drained cottage cheese, the eggs, salt and pepper.',
      ),
      say(
        'Wylej cienko na blachę wyłożoną papierem i piecz 18–20 minut w 180°C, aż się zetnie.',
        'Pour thinly onto a lined baking tray and bake for 18–20 minutes at 180°C until set.',
      ),
      say(
        'Przestudzony placek obłóż mozzarellą, wędliną i paskami papryki, zwiń ciasno i pokrój na pół.',
        'Once it has cooled a little, top with the mozzarella, chicken and pepper strips, roll up tightly and cut in half.',
      ),
    ],
  },
  {
    id: 'jajecznica-z-serkiem-wiejskim',
    name: say('Jajecznica z serkiem wiejskim i pomidorkami', 'Scrambled eggs with cottage cheese and tomatoes'),
    kind: 'slone',
    minutes: 10,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Serek wiejski wmieszany w jajecznicę pod koniec smażenia: kremowa, z dwa razy większą porcją białka. Z pomidorkami i kromką pieczywa.',
      'Cottage cheese stirred into scrambled eggs at the end: creamy, with twice the protein. With tomatoes and a slice of bread.',
    ),
    items: [
      { ingredient: 'egg', grams: 150, measure: say('3 jajka', '3 eggs') },
      { ingredient: 'cottage', grams: 150, measure: say('3/4 opakowania', '3/4 of a tub') },
      { ingredient: 'tomato', grams: 100, measure: say('garść koktajlowych', 'a handful of cherry tomatoes') },
      { ingredient: 'roll', grams: 40, measure: say('1 kromka żytniego albo pół bułki', '1 slice of rye or half a roll') },
      { ingredient: 'oil', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'chives', grams: 5, measure: say('kilka źdźbeł', 'a few stems') },
    ],
    steps: [
      say(
        'Roztrzep jajka z solą i pieprzem i wlej na rozgrzaną, natłuszczoną patelnię.',
        'Beat the eggs with salt and pepper and pour into a hot, oiled pan.',
      ),
      say(
        'Mieszaj na małym ogniu, a gdy jajka zaczną się ścinać, dodaj serek i podgrzewaj jeszcze chwilę.',
        'Stir over a low heat and, as the eggs begin to set, add the cottage cheese and warm through.',
      ),
      say(
        'Posyp szczypiorkiem, podawaj z pomidorkami i pieczywem.',
        'Sprinkle with chives and serve with the tomatoes and bread.',
      ),
    ],
  },
  {
    id: 'placuszki-z-serka-z-mozzarella',
    name: say('Wytrawne placuszki z serka wiejskiego z mozzarellą', 'Savoury cottage cheese pancakes with mozzarella'),
    kind: 'slone',
    minutes: 20,
    tool: say('Miska i patelnia', 'Bowl and frying pan'),
    description: say(
      'Placuszki z serka wiejskiego z roztopioną mozzarellą w środku, podane z pomidorem i ogórkiem.',
      'Cottage cheese pancakes with melted mozzarella inside, served with tomato and cucumber.',
    ),
    items: [
      { ingredient: 'cottage', grams: 200, measure: say('1 opakowanie', '1 tub') },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'flour', grams: 40, measure: say('3 łyżki', '3 tbsp') },
      { ingredient: 'mozzarellaLight', grams: 60, measure: say('pół kulki', 'half a ball') },
      { ingredient: 'tomato', grams: 80, measure: say('1 mały pomidor', '1 small tomato') },
      { ingredient: 'cucumber', grams: 60, measure: say('kawałek ogórka', 'a piece of cucumber') },
      { ingredient: 'spices', grams: 1, measure: say('bazylia, sól, pieprz', 'basil, salt, pepper') },
    ],
    steps: [
      say(
        'Wymieszaj odsączony serek z jajkiem, mąką, przyprawami i szczyptą proszku do pieczenia. Dodaj pokrojoną w kostkę mozzarellę.',
        'Mix the drained cottage cheese with the egg, flour, spices and a pinch of baking powder. Add the diced mozzarella.',
      ),
      say(
        'Smaż łyżką małe placuszki na suchej albo lekko natłuszczonej patelni, po 2–3 minuty z każdej strony.',
        'Fry spoonfuls as small pancakes in a dry or lightly oiled pan for 2–3 minutes on each side.',
      ),
      say('Podawaj z pomidorem i ogórkiem.', 'Serve with the tomato and cucumber.'),
    ],
  },
  {
    id: 'wrap-grecki-z-kurczakiem',
    name: say('Grecki wrap z kurczakiem i fetą', 'Greek wrap with chicken and feta'),
    kind: 'slone',
    minutes: 20,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Pełnoziarnista tortilla z kurczakiem z oregano, fetą, sosem ze skyru, pomidorem i papryką.',
      'A wholemeal tortilla with oregano chicken, feta, a skyr sauce, tomato and pepper.',
    ),
    items: [
      { ingredient: 'wholemealTortilla', grams: 60, measure: say('1 placek', '1 wrap') },
      { ingredient: 'chickenFillet', grams: 150, measure: say('mały filet', 'a small fillet') },
      { ingredient: 'feta', grams: 30, measure: say('plaster', 'a slice') },
      { ingredient: 'skyr', grams: 40, measure: say('2 łyżki', '2 tbsp') },
      { ingredient: 'tomato', grams: 80, measure: say('1 mały pomidor', '1 small tomato') },
      { ingredient: 'pepper', grams: 70, measure: say('pół papryki', 'half a pepper') },
      { ingredient: 'oil', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'spices', grams: 1, measure: say('oregano, sól, pieprz', 'oregano, salt, pepper') },
    ],
    steps: [
      say(
        'Pokrój kurczaka w paski, dopraw oregano, solą i pieprzem i usmaż na oliwie, 6–7 minut.',
        'Cut the chicken into strips, season with oregano, salt and pepper and fry in the oil for 6–7 minutes.',
      ),
      say(
        'Posmaruj tortillę skyrem, ułóż kurczaka, pokruszoną fetę, pomidora i paprykę, zwiń i przekrój.',
        'Spread the tortilla with skyr, add the chicken, crumbled feta, tomato and pepper, roll up and cut in half.',
      ),
    ],
  },
  {
    id: 'salatka-grecka-z-kurczakiem',
    name: say('Sałatka grecka z kurczakiem', 'Greek salad with chicken'),
    kind: 'slone',
    minutes: 20,
    tool: say('Patelnia i miska', 'Frying pan and bowl'),
    description: say(
      'Klasyczna sałatka z pomidorem, ogórkiem, papryką i fetą, z ciepłym kurczakiem z patelni.',
      'The classic salad of tomato, cucumber, pepper and feta, with warm pan-fried chicken.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 160, measure: say('mały filet', 'a small fillet') },
      { ingredient: 'feta', grams: 40, measure: say('plaster', 'a slice') },
      { ingredient: 'tomato', grams: 160, measure: say('1 duży pomidor', '1 large tomato') },
      { ingredient: 'cucumber', grams: 100, measure: say('pół ogórka', 'half a cucumber') },
      { ingredient: 'pepper', grams: 70, measure: say('pół papryki', 'half a pepper') },
      { ingredient: 'onion', grams: 20, measure: say('kilka piórek czerwonej', 'a few slices of red onion') },
      { ingredient: 'oil', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'spices', grams: 1, measure: say('oregano, sól, pieprz', 'oregano, salt, pepper') },
    ],
    steps: [
      say(
        'Usmaż kurczaka na połowie oliwy z solą i oregano, 5–6 minut z każdej strony, i pokrój w paski.',
        'Fry the chicken in half the oil with salt and oregano, 5–6 minutes on each side, and slice into strips.',
      ),
      say(
        'Pokrój warzywa w dużą kostkę, dodaj fetę, resztę oliwy i oregano, wymieszaj i połóż na wierzchu kurczaka.',
        'Cut the vegetables into large chunks, add the feta, the rest of the oil and the oregano, toss, and top with the chicken.',
      ),
    ],
  },
  {
    id: 'pasztet-drobiowy-z-watrobka',
    name: say('Pasztet drobiowy z wątróbką', 'Chicken and liver pâté loaf'),
    kind: 'slone',
    minutes: 100,
    servings: 8,
    tool: say('Blender, keksówka i piekarnik', 'Blender, loaf tin and oven'),
    description: say(
      'Domowy pasztet do kanapek z piersi kurczaka i wątróbki z marchewką, bez boczku i smalcu. Pieczony w keksówce, kroi się na zimno.',
      'A homemade sandwich pâté of chicken breast and livers with carrot, with no bacon or lard. Baked in a loaf tin and sliced cold.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 500, measure: say('2 duże filety', '2 large fillets') },
      { ingredient: 'chickenLiver', grams: 250, measure: say('250 g', '250 g') },
      { ingredient: 'carrot', grams: 150, measure: say('2 marchewki', '2 carrots') },
      { ingredient: 'onion', grams: 100, measure: say('1 cebula', '1 onion') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'roll', grams: 25, measure: say('pół kajzerki, namoczonej', 'half a roll, soaked') },
      { ingredient: 'oil', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      {
        ingredient: 'spices',
        grams: 6,
        measure: say('majeranek, gałka muszkatołowa, ziele angielskie', 'marjoram, nutmeg, allspice'),
      },
      { ingredient: 'saltPepper', grams: 4, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Zeszklij cebulę na oleju, dodaj oczyszczoną wątróbkę i smaż 3–4 minuty. Marchew zetrzyj na drobnych oczkach.',
        'Soften the onion in the oil, add the trimmed livers and fry for 3–4 minutes. Finely grate the carrots.',
      ),
      say(
        'Zmiel albo zblenduj surowe filety z wątróbką, cebulą, marchwią, odciśniętą bułką, jajkami i przyprawami na gładką masę.',
        'Mince or blend the raw fillets with the livers, onion, carrot, squeezed-out roll, eggs and spices into a smooth paste.',
      ),
      say(
        'Przełóż do keksówki wyłożonej papierem i piecz 70 minut w 170°C. Wystudź i schłódź przed krojeniem.',
        'Spoon into a lined loaf tin and bake for 70 minutes at 170°C. Cool and chill before slicing.',
      ),
    ],
  },
  {
    id: 'zapiekanka-z-serka-wiejskiego',
    name: say('Zapiekanka z serka wiejskiego z warzywami', 'Cottage cheese and vegetable bake'),
    kind: 'slone',
    minutes: 30,
    tool: say('Naczynie żaroodporne i piekarnik', 'Ovenproof dish and oven'),
    description: say(
      'Serek wiejski z jajkami, pomidorkami, papryką i wędliną drobiową zapiekany pod mozzarellą – jak omlet, tylko bez pilnowania.',
      'Cottage cheese with eggs, cherry tomatoes, pepper and sliced chicken baked under mozzarella – like an omelette, with no watching.',
    ),
    items: [
      { ingredient: 'cottage', grams: 200, measure: say('1 opakowanie', '1 tub') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'tomato', grams: 100, measure: say('garść koktajlowych', 'a handful of cherry tomatoes') },
      { ingredient: 'pepper', grams: 40, measure: say('ćwiartka papryki', 'a quarter of a pepper') },
      { ingredient: 'onion', grams: 25, measure: say('ćwiartka czerwonej cebuli', 'a quarter of a red onion') },
      { ingredient: 'chicken', grams: 30, measure: say('2 plastry', '2 slices') },
      { ingredient: 'mozzarellaLight', grams: 20, measure: say('garść tartej', 'a handful, grated') },
      { ingredient: 'chives', grams: 5, measure: say('kilka źdźbeł', 'a few stems') },
    ],
    steps: [
      say(
        'Pokrój warzywa i wędlinę. Wymieszaj z serkiem, jajkami, solą, pieprzem i papryką słodką.',
        'Chop the vegetables and the chicken. Mix with the cottage cheese, eggs, salt, pepper and sweet paprika.',
      ),
      say(
        'Przełóż do naczynia, posyp mozzarellą i piecz 20–25 minut w 200°C. Posyp szczypiorkiem.',
        'Tip into the dish, sprinkle with the mozzarella and bake for 20–25 minutes at 200°C. Scatter with chives.',
      ),
    ],
  },
  {
    id: 'muffiny-jajeczne-z-warzywami',
    name: say('Muffiny jajeczne z warzywami i mozzarellą', 'Egg muffins with vegetables and mozzarella'),
    kind: 'slone',
    minutes: 35,
    servings: 4,
    tool: say('Forma do muffinek i piekarnik', 'Muffin tin and oven'),
    description: say(
      'Osiem jajek, szpinak, cukinia, papryka i mozzarella upieczone w foremkach – śniadanie na kilka dni.',
      'Eight eggs, spinach, courgette, pepper and mozzarella baked in muffin cups – breakfast for several days.',
    ),
    items: [
      { ingredient: 'egg', grams: 400, measure: say('8 jajek', '8 eggs') },
      { ingredient: 'spinach', grams: 50, measure: say('garść', 'a handful') },
      { ingredient: 'zucchini', grams: 150, measure: say('pół cukinii', 'half a courgette') },
      { ingredient: 'mozzarellaLight', grams: 70, measure: say('pół kulki', 'half a ball') },
      { ingredient: 'pepper', grams: 80, measure: say('pół papryki', 'half a pepper') },
      { ingredient: 'chives', grams: 10, measure: say('pęczek', 'a bunch') },
      { ingredient: 'saltPepper', grams: 2, measure: say('sól, pieprz, czosnek granulowany', 'salt, pepper, garlic granules') },
    ],
    steps: [
      say(
        'Zetrzyj cukinię i odciśnij, paprykę pokrój w kostkę, szpinak i szczypiorek posiekaj, mozzarellę pokrój.',
        'Grate and squeeze the courgette, dice the pepper, chop the spinach and chives, and dice the mozzarella.',
      ),
      say(
        'Roztrzep jajka z przyprawami, wymieszaj z warzywami i serem i rozlej do 10 natłuszczonych foremek.',
        'Beat the eggs with the seasoning, stir in the vegetables and cheese and pour into 10 greased cups.',
      ),
      say(
        'Piecz 20–22 minuty w 180°C. W lodówce wytrzymają 3–4 dni.',
        'Bake for 20–22 minutes at 180°C. They keep for 3–4 days in the fridge.',
      ),
    ],
  },
  {
    id: 'omlet-ze-szparagami',
    name: say('Omlet ze szparagami, pomidorkami i mozzarellą', 'Asparagus omelette with cherry tomatoes and mozzarella'),
    kind: 'slone',
    minutes: 15,
    tool: say('Patelnia z pokrywką', 'Frying pan with a lid'),
    description: say(
      'Wiosenny omlet: podsmażone zielone szparagi, pomidorki i mozzarella, ścięte pod przykryciem. Dodatkowe białka jaj dokładają białka.',
      'A spring omelette: sautéed green asparagus, cherry tomatoes and mozzarella, set under a lid. Extra egg whites add protein.',
    ),
    items: [
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'eggWhites', grams: 60, measure: say('białka z 2 jajek', 'whites of 2 eggs') },
      { ingredient: 'asparagus', grams: 150, measure: say('8–10 szparagów', '8–10 spears') },
      { ingredient: 'tomato', grams: 60, measure: say('6 pomidorków', '6 cherry tomatoes') },
      { ingredient: 'mozzarellaLight', grams: 60, measure: say('pół kulki', 'half a ball') },
      { ingredient: 'oil', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'chives', grams: 5, measure: say('kilka źdźbeł', 'a few stems') },
    ],
    steps: [
      say(
        'Odłam twarde końce szparagów, pokrój je i podsmaż na oleju z solą 3–4 minuty.',
        'Snap off the woody ends of the asparagus, cut it up and sauté in the oil with salt for 3–4 minutes.',
      ),
      say(
        'Wlej roztrzepane jajka z białkami, rozłóż przekrojone pomidorki i mozzarellę.',
        'Pour in the eggs beaten with the whites and scatter over the halved tomatoes and the mozzarella.',
      ),
      say(
        'Smaż pod przykryciem na małym ogniu, aż wierzch się zetnie, bez obracania. Posyp szczypiorkiem.',
        'Cook covered over a low heat until the top sets, without turning. Sprinkle with chives.',
      ),
    ],
  },
  {
    id: 'szakszuka',
    name: say('Szakszuka – jajka w pomidorach', 'Shakshuka – eggs in tomatoes'),
    kind: 'slone',
    minutes: 25,
    servings: 2,
    tool: say('Patelnia z pokrywką', 'Frying pan with a lid'),
    description: say(
      'Pięć jajek ściętych w gęstym sosie z pomidorów, cebuli i czosnku. Z jednej patelni, na śniadanie albo kolację.',
      'Five eggs set in a thick sauce of tomatoes, onion and garlic. One pan, for breakfast or supper.',
    ),
    items: [
      { ingredient: 'egg', grams: 250, measure: say('5 jajek', '5 eggs') },
      { ingredient: 'cannedTomatoes', grams: 400, measure: say('1 puszka', '1 tin') },
      { ingredient: 'onion', grams: 60, measure: say('1 mała cebula', '1 small onion') },
      { ingredient: 'garlic', grams: 6, measure: say('2 ząbki', '2 cloves') },
      { ingredient: 'oil', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'chives', grams: 5, measure: say('szczypiorek albo bazylia', 'chives or basil') },
      { ingredient: 'spices', grams: 2, measure: say('sól, pieprz, ostra papryka', 'salt, pepper, hot paprika') },
    ],
    steps: [
      say(
        'Zeszklij cebulę i czosnek na oleju, wlej pomidory, dopraw i gotuj 8–10 minut, aż sos zgęstnieje.',
        'Soften the onion and garlic in the oil, add the tomatoes, season and simmer for 8–10 minutes until the sauce thickens.',
      ),
      say(
        'Zrób w sosie 5 dołków, wbij w nie jajka i gotuj pod przykryciem 5–7 minut, aż białka się zetną.',
        'Make 5 hollows in the sauce, crack the eggs into them and cook covered for 5–7 minutes until the whites set.',
      ),
      say('Posyp ziołami.', 'Scatter with herbs.'),
    ],
  },
  {
    id: 'tacos-z-serka-wiejskiego',
    name: say('Tacos z serka wiejskiego z jajecznicą i awokado', 'Cottage cheese tacos with scrambled eggs and avocado'),
    kind: 'slone',
    minutes: 25,
    tool: say('Blender, blacha i patelnia', 'Blender, baking tray and frying pan'),
    description: say(
      'Placki upieczone z samego serka wiejskiego i białka jajka zamiast tortilli, z jajecznicą, awokado i pomidorem.',
      'Shells baked from nothing but cottage cheese and egg white instead of tortillas, filled with scrambled egg, avocado and tomato.',
    ),
    items: [
      { ingredient: 'cottage', grams: 150, measure: say('3/4 opakowania', '3/4 of a tub') },
      { ingredient: 'eggWhites', grams: 30, measure: say('białko z 1 jajka', 'white of 1 egg') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'tomato', grams: 70, measure: say('1 mały pomidor', '1 small tomato') },
      { ingredient: 'avocado', grams: 50, measure: say('ćwiartka', 'a quarter') },
      { ingredient: 'lemon', grams: 5, measure: say('kilka kropel', 'a few drops') },
      { ingredient: 'oil', grams: 3, measure: say('do posmarowania papieru', 'to brush the paper') },
    ],
    steps: [
      say(
        'Zblenduj serek z białkiem, solą i pieprzem. Wylej na natłuszczony papier 3 cienkie placki i piecz 15 minut w 180°C.',
        'Blend the cottage cheese with the egg white, salt and pepper. Spread 3 thin rounds on oiled baking paper and bake for 15 minutes at 180°C.',
      ),
      say(
        'Rozgnieć awokado z sokiem z cytryny, pokrój pomidora, usmaż jajecznicę.',
        'Mash the avocado with the lemon juice, dice the tomato and scramble the eggs.',
      ),
      say(
        'Na lekko przestudzone placki nałóż awokado, jajecznicę i pomidora, złóż jak tacos.',
        'Top the slightly cooled shells with the avocado, eggs and tomato and fold like tacos.',
      ),
    ],
  },
  {
    id: 'pasta-jajeczna-z-twarogiem-i-awokado',
    name: say('Pasta jajeczna z twarogiem i awokado', 'Egg, quark and avocado spread'),
    kind: 'slone',
    minutes: 25,
    servings: 2,
    tool: say('Garnek i miska', 'Pot and bowl'),
    description: say(
      'Gotowane jajka rozgniecione z kostką chudego twarogu i awokado, doprawione curry – na kanapki albo do chrupkiego pieczywa.',
      'Boiled eggs mashed with a block of low-fat quark and avocado, seasoned with curry – for sandwiches or crispbread.',
    ),
    items: [
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'quark', grams: 250, measure: say('1 kostka twarogu chudego', '1 block of low-fat quark') },
      { ingredient: 'avocado', grams: 70, measure: say('pół awokado', 'half an avocado') },
      { ingredient: 'curry', grams: 3, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'saltPepper', grams: 2, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say('Ugotuj jajka na twardo, ostudź i obierz.', 'Hard-boil the eggs, cool and peel them.'),
      say(
        'Rozgnieć jajka widelcem razem z twarogiem i awokado, aż powstanie gęsta pasta.',
        'Mash the eggs with the quark and avocado using a fork until you have a thick spread.',
      ),
      say(
        'Dopraw curry, pieprzem, solą i odrobiną sosu sojowego.',
        'Season with curry, pepper, salt and a dash of soy sauce.',
      ),
      say('Podawaj na pieczywie albo z warzywami.', 'Serve on bread or with vegetables.'),
    ],
  },
  {
    id: 'pizza-na-spodzie-z-serka-wiejskiego',
    name: say('Pizza na spodzie z serka wiejskiego', 'Cottage cheese base pizza'),
    kind: 'slone',
    minutes: 40,
    servings: 2,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Spód z jajek i serka wiejskiego zamiast mąki, z passatą i mozzarellą light; dodatki dobierasz sam.',
      'A base of eggs and cottage cheese instead of flour, with passata and light mozzarella; choose your own toppings.',
    ),
    items: [
      { ingredient: 'egg', grams: 200, measure: say('4 jajka (M)', '4 eggs (M)') },
      { ingredient: 'cottage', grams: 300, measure: say('300 g serka wiejskiego', '300 g cottage cheese') },
      { ingredient: 'passata', grams: 120, measure: say('ok. 6 łyżek z ziołami', 'about 6 tbsp with herbs') },
      { ingredient: 'mozzarellaLight', grams: 125, measure: say('1 kulka', '1 ball') },
    ],
    steps: [
      say(
        'Zblenduj serek wiejski, dodaj ubite jajka, szczyptę soli i łyżeczkę proszku do pieczenia.',
        'Blend the cottage cheese, then mix in the beaten eggs, a pinch of salt and a teaspoon of baking powder.',
      ),
      say(
        'Wylej dwa okrągłe placki na blachę z papierem i piecz w 180°C, aż się zetną.',
        'Pour two round discs onto a lined tray and bake at 180°C until set.',
      ),
      say(
        'Posmaruj passatą, rozłóż mozzarellę i ulubione dodatki.',
        'Spread with passata, add the mozzarella and any toppings you like.',
      ),
      say('Zapiekaj jeszcze 5–7 minut, aż ser się rozpuści.', 'Bake another 5–7 minutes until the cheese melts.'),
    ],
  },
  {
    id: 'blacha-bananowo-czekoladowa-z-serka-wiejskiego',
    name: say('Blacha bananowo-czekoladowa z serka wiejskiego', 'Banana-chocolate cottage cheese tray bake'),
    kind: 'slone',
    minutes: 30,
    servings: 4,
    tool: say('Blender i frytkownica beztłuszczowa (lub piekarnik)', 'Blender and air fryer (or oven)'),
    description: say(
      'Miękkie ciasto z serka wiejskiego, banana i białka w proszku, z kawałkami gorzkiej czekolady.',
      'A soft bake of cottage cheese, banana and protein powder, studded with dark chocolate.',
    ),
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
    id: 'jednoporcjowa-lava-cake-proteinowa',
    name: say('Jednoporcjowa lava cake proteinowa', 'Single-serve protein lava cake'),
    kind: 'slone',
    minutes: 15,
    tool: say('Piekarnik i kubek lub ramekin', 'Oven and a mug or ramekin'),
    description: say(
      'Czekoladowe ciastko z białka w proszku, kakao i mleka, z płynnym środkiem po upieczeniu.',
      'A chocolate cake of protein powder, cocoa and milk with a molten middle.',
    ),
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
        measure: say('słodzik do smaku', 'sweetener to taste'),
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
  {
    id: 'dip-blt-na-skyrze',
    name: say('Dip BLT na skyrze', 'BLT dip on skyr'),
    kind: 'slone',
    minutes: 30,
    servings: 13,
    tool: say('Patelnia i miska', 'Frying pan and bowl'),
    description: say(
      'Chrupiący boczek, pomidor i serek w gęstej bazie ze skyru – lekka alternatywa dla majonezowego dipu.',
      'Crisp bacon, tomato and cream cheese in a thick skyr base – a light stand-in for a mayo-heavy dip.',
    ),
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
    id: 'tzatziki-z-skyru',
    name: say('Tzatziki z skyru', 'Skyr tzatziki'),
    kind: 'slone',
    minutes: 30,
    servings: 20,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Gęsty sos z jogurtu, ogórka i sera – 30 g porcji prawie bez kalorii, na całe tygodnie kanapek i misek.',
      'A thick yoghurt, cucumber and cheese sauce – a 30 g portion for next to no calories, for a week of wraps and bowls.',
    ),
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
        measure: say('84 g sera feta (najlepiej light)', '84 g feta (fat-free if you can get it)'),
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
    id: 'chlebek-z-tunczyka-i-jajek',
    name: say('Chlebek z tuńczyka i jajek', 'Tuna and egg protein bread'),
    kind: 'slone',
    minutes: 25,
    servings: 2,
    tool: say('Blender i frytkownica lub piekarnik', 'Blender and air fryer or oven'),
    description: say(
      'Dwa składniki zmiksowane na masę i upieczone w placek, który zastępuje pieczywo do kanapki.',
      'Two ingredients blended and baked into a slab that stands in for sandwich bread.',
    ),
    items: [
      { ingredient: 'tuna', grams: 224, measure: say('2 puszki, odsączone', '2 cans, drained') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
    ],
    steps: [
      say('Dokładnie odsącz tuńczyka.', 'Drain the tuna well.'),
      say(
        'Zmiksuj z jajkami i łyżeczką proszku do pieczenia na jednolitą masę.',
        'Blend with the eggs and a teaspoon of baking powder into a smooth batter.',
      ),
      say(
        'Wylej do formy z papierem i piecz 15 minut w 180°C.',
        'Pour into a lined dish and bake 15 minutes at 180°C.',
      ),
      say('Pokrój w kromki, gdy przestygnie.', 'Slice once cooled.'),
    ],
  },
  {
    id: 'chipsy-z-serka-wiejskiego',
    name: say('Chipsy z serka wiejskiego', 'Cottage cheese chips'),
    kind: 'slone',
    minutes: 30,
    tool: say('Piekarnik', 'Oven'),
    description: say(
      'Kopczyki serka wiejskiego zapieczone na chrupko, przyprawione jak ulubiona przekąska.',
      'Little mounds of cottage cheese baked crisp and seasoned like a favourite snack.',
    ),
    items: [
      { ingredient: 'cottage', grams: 140 },
      { ingredient: 'spices', grams: 2, measure: say('ulubiona przyprawa', 'seasoning of choice') },
    ],
    steps: [
      say('Odsącz serek z nadmiaru płynu.', 'Drain the excess liquid from the cheese.'),
      say(
        'Nałóż małe kupki na blachę z papierem i spłaszcz je.',
        'Place small mounds on a lined tray and flatten them.',
      ),
      say('Posyp przyprawą.', 'Sprinkle with seasoning.'),
      say(
        'Piecz w 200°C, aż brzegi się zrumienią i stwardnieją, około 20–25 minut.',
        'Bake at 200°C until the edges brown and firm up, about 20–25 minutes.',
      ),
    ],
  },
  {
    id: 'chrupiace-krazki-cebuli-z-parmezanem',
    name: say('Chrupiące krążki cebuli z parmezanem', 'Crispy onion-parmesan chips'),
    kind: 'slone',
    minutes: 35,
    tool: say('Piekarnik', 'Oven'),
    description: say(
      'Cienkie krążki cebuli na płacie z parmezanu, zapieczone do chrupkości.',
      'Thin onion rings laid on a sheet of parmesan and baked crisp.',
    ),
    items: [
      { ingredient: 'onion', grams: 100 },
      { ingredient: 'parmesan', grams: 50 },
      { ingredient: 'spices', grams: 2 },
      { ingredient: 'oil', grams: 1, measure: say('trochę w sprayu', 'a light spray') },
    ],
    steps: [
      say(
        'Rozsyp starty parmezan cienką warstwą na papierze do pieczenia.',
        'Spread the grated parmesan in a thin layer on baking paper.',
      ),
      say(
        'Ułóż na nim cienkie krążki cebuli, skrop olejem i dopraw.',
        'Lay thin onion rings on top, spritz with oil and season.',
      ),
      say('Piecz 20–25 minut w 200°C.', 'Bake 20–25 minutes at 200°C.'),
      say('Ostudź kilka minut, aż stwardnieje.', 'Cool a few minutes until it crisps.'),
    ],
  },
  {
    id: 'wrap-z-serka-wiejskiego-i-jajek',
    name: say('Wrap z serka wiejskiego i jajek', 'Cottage cheese and egg wrap'),
    kind: 'slone',
    minutes: 40,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Placek z serka i jajek, który po upieczeniu zwija się jak tortilla.',
      'A sheet of cottage cheese and egg that rolls like a tortilla once baked.',
    ),
    items: [
      { ingredient: 'cottage', grams: 225 },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'spices', grams: 2, measure: say('przyprawy do smaku', 'seasoning to taste') },
    ],
    steps: [
      say(
        'Zmiksuj serek z jajkami i przyprawami na gładką masę.',
        'Blend the cheese, eggs and seasoning until smooth.',
      ),
      say('Wylej cienko do formy wyłożonej papierem.', 'Pour thinly into a lined dish.'),
      say('Piecz 25 minut w 180°C.', 'Bake 25 minutes at 180°C.'),
      say(
        'Odczekaj 5–10 minut, zdejmij z papieru i nadziewaj jak tortillę.',
        'Wait 5–10 minutes, peel off the paper and fill like a tortilla.',
      ),
    ],
  },
  {
    id: 'chipsy-z-kurczaka',
    name: say('Chipsy z kurczaka', 'Chicken chips'),
    kind: 'slone',
    minutes: 30,
    servings: 2,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zmielony kurczak rozsmarowany cienko i upieczony na chrupiące płaty.',
      'Minced chicken spread paper-thin and baked into crisp sheets.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 500 },
      { ingredient: 'spices', grams: 6, measure: say('przyprawy do smaku', 'seasoning to taste') },
    ],
    steps: [
      say(
        'Zmiel pierś z przyprawami i 2 łyżkami sody oczyszczonej na jednolitą masę.',
        'Mince the breast with the seasoning and 2 tbsp baking soda into a uniform paste.',
      ),
      say('Rozsmaruj bardzo cienko na blasze z papierem.', 'Spread very thinly on a lined tray.'),
      say('Piecz, aż będą suche i chrupiące, i połam na kawałki.', 'Bake until dry and crisp, then break into pieces.'),
    ],
  },
  {
    id: 'mala-miska-z-kurczakiem-i-tzatziki',
    name: say('Mała miska z kurczakiem i tzatziki', 'Small chicken tzatziki bowl'),
    kind: 'slone',
    minutes: 10,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Chłodna miska z ogórka, kurczaka i gęstego sosu jogurtowo-czosnkowego.',
      'A cold bowl of cucumber, chicken and a thick yoghurt-garlic sauce.',
    ),
    items: [
      { ingredient: 'cucumber', grams: 150 },
      { ingredient: 'onion', grams: 50 },
      { ingredient: 'garlic', grams: 3 },
      { ingredient: 'skyr', grams: 100 },
      { ingredient: 'lemon', grams: 10, measure: say('sok z cytryny', 'lemon juice') },
      { ingredient: 'oil', grams: 2 },
      { ingredient: 'chicken', grams: 100, measure: say('gotowany kurczak w kostkę', 'cooked chicken, diced') },
      { ingredient: 'saltPepper', grams: 2 },
    ],
    steps: [
      say('Pokrój ogórek, cebulę i kurczaka w drobną kostkę.', 'Dice the cucumber, onion and chicken small.'),
      say(
        'Wymieszaj skyr z czosnkiem, sokiem z cytryny, olejem, solą i pieprzem.',
        'Stir the skyr with the garlic, lemon juice, oil, salt and pepper.',
      ),
      say('Połącz wszystko w misce i jedz na zimno.', 'Combine everything in a bowl and eat cold.'),
    ],
  },
  {
    id: 'kulki-z-parmezanu-i-bialek',
    name: say('Kulki z parmezanu i białek', 'Parmesan egg white bites'),
    kind: 'slone',
    minutes: 25,
    servings: 2,
    tool: say('Miska i frytkownica', 'Bowl and air fryer'),
    description: say(
      'Parmezan zlepiony białkiem w kulki, zamrożone i zapieczone na chrupko.',
      'Parmesan bound with egg white into balls, frozen and baked crisp.',
    ),
    items: [
      { ingredient: 'parmesan', grams: 170, measure: say('drobno starty', 'finely grated') },
      { ingredient: 'eggWhites', grams: 65 },
    ],
    steps: [
      say('Wymieszaj parmezan z białkami na lepką masę.', 'Mix the parmesan with the egg whites into a sticky mass.'),
      say(
        'Formuj kulki wielkości 2,5 cm i zamroź na kilka godzin.',
        'Roll balls about 2.5 cm wide and freeze for a few hours.',
      ),
      say('Piecz we frytkownicy w 180°C, aż się zrumienią.', 'Cook in the air fryer at 180°C until browned.'),
    ],
  },
  {
    id: 'czosnkowe-pieczywo-z-bialek-i-sera',
    name: say('Czosnkowe pieczywo z białek i sera', 'Egg white garlic bread'),
    kind: 'slone',
    minutes: 30,
    servings: 5,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Ubite białka z serem i czosnkiem, upieczone w pięciu lekkich porcjach.',
      'Whipped egg whites with cheese and garlic, baked in five light portions.',
    ),
    items: [
      { ingredient: 'eggWhites', grams: 200 },
      { ingredient: 'mozzarellaLight', grams: 100, measure: say('ser tarty', 'shredded cheese') },
      { ingredient: 'spices', grams: 2, measure: say('czosnek granulowany', 'garlic powder') },
      { ingredient: 'saltPepper', grams: 1 },
    ],
    steps: [
      say('Ubij białka na sztywną pianę.', 'Beat the egg whites to stiff peaks.'),
      say('Delikatnie wmieszaj ser, czosnek i sól.', 'Fold in the cheese, garlic and salt gently.'),
      say('Nałóż pięć porcji na blachę z papierem.', 'Spoon five portions onto a lined tray.'),
      say('Piecz w 180°C do lekkiego zezłocenia.', 'Bake at 180°C until lightly golden.'),
    ],
  },
  {
    id: 'parmezanowe-babeczki-z-bialek',
    name: say('Parmezanowe babeczki z białek', 'Parmesan egg white crisps'),
    kind: 'slone',
    minutes: 20,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Białka z parmezanem i przyprawami zapieczone w foremkach na muffinki.',
      'Egg whites with parmesan and seasoning baked in muffin moulds.',
    ),
    items: [
      { ingredient: 'eggWhites', grams: 165, measure: say('5 białek', '5 egg whites') },
      { ingredient: 'parmesan', grams: 40 },
      {
        ingredient: 'spices',
        grams: 3,
        measure: say('cebula i czosnek granulowane, zioła', 'onion and garlic powder, herbs'),
      },
      { ingredient: 'saltPepper', grams: 1 },
    ],
    steps: [
      say('Wymieszaj białka z parmezanem i przyprawami.', 'Mix the egg whites with the parmesan and seasoning.'),
      say('Rozlej do foremek na muffinki.', 'Pour into muffin moulds.'),
      say('Piecz 10–13 minut w 200°C.', 'Bake 10–13 minutes at 200°C.'),
    ],
  },
  {
    id: 'zapiekanka-ze-szpinakiem-i-serkiem',
    name: say('Zapiekanka ze szpinakiem i serkiem', 'Spinach cheesy bake'),
    kind: 'slone',
    minutes: 40,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Jajka, serek wiejski i szpinak wymieszane w jednej misce i zapieczone pod serem.',
      'Eggs, cottage cheese and spinach mixed in one bowl and baked under cheese.',
    ),
    items: [
      { ingredient: 'spinach', grams: 60 },
      { ingredient: 'egg', grams: 150, measure: say('3 jajka', '3 eggs') },
      { ingredient: 'cottage', grams: 200 },
      { ingredient: 'spices', grams: 7, measure: say('1 łyżka papryki', '1 tbsp paprika') },
      { ingredient: 'mozzarellaLight', grams: 30, measure: say('lekki ser żółty', 'light cheese') },
    ],
    steps: [
      say(
        'Wymieszaj w misce szpinak, jajka, serek wiejski i paprykę.',
        'Mix the spinach, eggs, cottage cheese and paprika in a bowl.',
      ),
      say('Przełóż do naczynia żaroodpornego i posyp serem.', 'Pour into an ovenproof dish and scatter the cheese.'),
      say('Piecz 30 minut w 180°C.', 'Bake 30 minutes at 180°C.'),
    ],
  },
  {
    id: 'szybki-quiche-z-tortilli-szpinakiem-i-feta',
    name: say('Szybki quiche z tortilli, szpinakiem i fetą', 'Quick tortilla quiche with spinach and feta'),
    kind: 'slone',
    minutes: 35,
    tool: say('Naczynie i piekarnik', 'Dish and oven'),
    description: say(
      'Tortilla zamiast ciasta, a w środku szpinak, jajka i feta.',
      'A wrap in place of pastry, filled with spinach, eggs and feta.',
    ),
    items: [
      { ingredient: 'wholemealTortilla', grams: 60, measure: say('1 tortilla', '1 wrap') },
      { ingredient: 'spinach', grams: 40 },
      { ingredient: 'egg', grams: 150, measure: say('3 jajka', '3 eggs') },
      { ingredient: 'feta', grams: 45 },
      { ingredient: 'saltPepper', grams: 2 },
    ],
    steps: [
      say('Wciśnij tortillę w małe naczynie żaroodporne.', 'Press the wrap into a small ovenproof dish.'),
      say('Włóż szpinak i pokruszoną fetę.', 'Add the spinach and crumbled feta.'),
      say('Zalej roztrzepanymi jajkami z solą i pieprzem.', 'Pour over the beaten eggs with salt and pepper.'),
      say('Piecz około 25 minut w 180°C, aż jajka się zetną.', 'Bake about 25 minutes at 180°C until the egg sets.'),
    ],
  },
  {
    id: 'kurczak-w-chrupiacym-papierze-ryzowym',
    name: say('Kurczak w chrupiącym papierze ryżowym', 'Crispy rice paper chicken bites'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Frytkownica', 'Air fryer'),
    description: say(
      'Kawałki kurczaka z przyprawami zawinięte w mokry papier ryżowy i podpieczone na chrupko.',
      'Seasoned chicken pieces wrapped in wet rice paper and air fried crisp.',
    ),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 250,
        measure: say('250 g piersi z kurczaka', '250 g chicken breast'),
      },
      {
        ingredient: 'ricePaper',
        grams: 14,
        measure: say('2 arkusze, ok. 7 g każdy', '2 sheets, about 7 g each'),
      },
    ],
    steps: [
      say(
        'Pokrój kurczaka w kostki i wymieszaj z chilli, solą i kolendrą.',
        'Dice the chicken and toss with chilli powder, salt and coriander.',
      ),
      say(
        'Namocz arkusze papieru ryżowego i podziel na kawałki.',
        'Soak the rice paper sheets and cut them into pieces.',
      ),
      say('Zawiń kurczaka w papier, formując małe paczuszki.', 'Wrap the chicken in the paper to make small parcels.'),
      say(
        'Piecz we frytkownicy do chrupkości, w razie potrzeby obracając.',
        'Air fry until crisp, turning once if needed.',
      ),
    ],
  },
  {
    id: 'salatka-z-ogorka-i-wolowiny',
    name: say('Sałatka z ogórka i wołowiny', 'Cucumber beef salad'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Ogórek z mieloną wołowiną w pikantnym sosie ze skyru, sojowego i słodkiego chilli.',
      'Cucumber with minced beef in a spicy sauce of skyr, soy and sweet chilli.',
    ),
    items: [
      {
        ingredient: 'cucumber',
        grams: 300,
        measure: say('1 ogórek', '1 cucumber'),
      },
      {
        ingredient: 'skyr',
        grams: 30,
        measure: say('2 łyżki skyru', '2 tbsp skyr'),
      },
      {
        ingredient: 'pepper',
        grams: 10,
        measure: say('10 g jalapeño', '10 g jalapeños'),
      },
      {
        ingredient: 'sweetChili',
        grams: 10,
        measure: say('10 g, w miejsce sriracha', '10 g, standing in for sriracha'),
      },
      {
        ingredient: 'soySauce',
        grams: 15,
        measure: say('15 ml sosu sojowego', '15 ml soy sauce'),
      },
      {
        ingredient: 'groundBeefLean',
        grams: 100,
        measure: say('100 g chudej mielonej wołowiny, usmażonej', '100 g lean minced beef, cooked'),
      },
    ],
    steps: [
      say('Usmaż mieloną wołowinę do zarumienienia i ostudź.', 'Fry the minced beef until browned and let it cool.'),
      say(
        'Wymieszaj skyr, sos sojowy, chilli i posiekane jalapeño na sos.',
        'Stir the skyr, soy sauce, chilli sauce and chopped jalapeños into a dressing.',
      ),
      say('Pokrój ogórek w półplasterki.', 'Slice the cucumber into half-moons.'),
      say('Wymieszaj ogórek z mięsem i sosem.', 'Toss the cucumber with the beef and dressing.'),
    ],
  },
  {
    id: 'taco-cheeseburgerowe',
    name: say('Taco cheeseburgerowe', 'Cheeseburger tacos'),
    kind: 'slone',
    minutes: 15,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Mielona wołowina wciśnięta w małą tortillę, z serem i sosem – smak cheeseburgera bez bułki.',
      'Lean beef pressed onto a small tortilla, with cheese and sauce – a cheeseburger without the bun.',
    ),
    items: [
      { ingredient: 'leanBeef', grams: 80, measure: say('80 g chudej mielonej wołowiny', '80 g lean beef mince') },
      { ingredient: 'wholemealTortilla', grams: 30, measure: say('1 mała tortilla', '1 mini tortilla') },
      {
        ingredient: 'mozzarellaLight',
        grams: 20,
        measure: say('1 plasterek lekkiego sera', '1 slice of light cheese'),
      },
      { ingredient: 'zeroSauce', grams: 10, measure: say('1 łyżeczka lekkiego sosu', '1 tsp light sauce') },
    ],
    steps: [
      say(
        'Dopraw mięso solą i pieprzem i rozprowadź cienko na całej tortilli.',
        'Season the mince and spread it thinly over the whole tortilla.',
      ),
      say(
        'Połóż mięsem do dołu na rozgrzanej patelni i smaż, aż się zrumieni.',
        'Lay it mince-side down in a hot pan and fry until browned.',
      ),
      say('Odwróć, połóż ser i poczekaj, aż się roztopi.', 'Flip it, add the cheese and let it melt.'),
      say(
        'Dodaj sos i sałatę, jeśli masz, złóż na pół jak taco.',
        'Add the sauce and some lettuce if you like, then fold like a taco.',
      ),
    ],
  },
  {
    id: 'chrupiace-paski-z-kurczaka',
    name: say('Chrupiące paski z kurczaka', 'Crispy chicken strips'),
    kind: 'slone',
    minutes: 25,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zmiksowana pierś z jajkami uformowana w paski – bardzo dużo białka i prawie zero węglowodanów.',
      'Chicken breast blended with eggs and shaped into strips – very high in protein, almost no carbs.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 300, measure: say('2 piersi', '2 breasts') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'spices', grams: 4, measure: say('ulubione przyprawy', 'your favourite seasoning') },
    ],
    steps: [
      say(
        'Pokrój kurczaka w kawałki i zmiksuj z jajkami i przyprawami na gęstą pastę.',
        'Cut the chicken up and blend it with the eggs and seasoning into a thick paste.',
      ),
      say(
        'Uformuj paski albo nuggetsy na blasze z papierem lub w frytkownicy.',
        'Shape into strips or nuggets on a lined tray or in an air fryer.',
      ),
      say(
        'Piecz w 200°C około 15 minut, odwracając w połowie, aż będą rumiane.',
        'Cook at 200°C for about 15 minutes, turning halfway, until golden.',
      ),
    ],
  },
  {
    id: 'pasta-jajeczna-ze-skyrem-i-awokado',
    name: say('Pasta jajeczna ze skyrem i awokado', 'Egg salad spread with skyr and avocado'),
    kind: 'slone',
    minutes: 20,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Gotowane jajka rozgniecione z awokado i skyrem – gęsta pasta na kanapkę albo do łyżki.',
      'Boiled eggs mashed with avocado and skyr – a thick spread for sandwiches or the spoon.',
    ),
    items: [
      { ingredient: 'egg', grams: 200, measure: say('4 jajka', '4 eggs') },
      { ingredient: 'avocado', grams: 100, measure: say('1 awokado', '1 avocado') },
      { ingredient: 'skyr', grams: 450 },
      { ingredient: 'onion', grams: 50, measure: say('czerwona cebula', 'red onion') },
      { ingredient: 'cucumber', grams: 50 },
      { ingredient: 'lemon', grams: 40, measure: say('sok z 1 cytryny', 'juice of 1 lemon') },
      { ingredient: 'spices', grams: 15, measure: say('1 łyżka musztardy dijon', '1 tbsp Dijon mustard') },
      { ingredient: 'saltPepper', grams: 1 },
    ],
    steps: [
      say('Ugotuj jajka na twardo, ostudź i obierz.', 'Boil the eggs hard, cool and peel.'),
      say('Rozgnieć jajka z awokado widelcem.', 'Mash the eggs with the avocado using a fork.'),
      say(
        'Dodaj skyr, musztardę, sok z cytryny, drobno pokrojoną cebulę i ogórek, dopraw.',
        'Stir in the skyr, mustard, lemon juice, finely chopped onion and cucumber, and season.',
      ),
      say(
        'Dla ostrości dolej kilka kropel tabasco i schłodź przed jedzeniem.',
        'For heat add a few drops of Tabasco and chill before eating.',
      ),
    ],
  },
  {
    id: 'kremowa-salatka-z-ogorka-i-jogurtu',
    name: say('Kremowa sałatka z ogórka i jogurtu', 'Creamy cucumber yoghurt salad'),
    kind: 'slone',
    minutes: 5,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Skyr z czosnkiem, cytryną i koperkiem na chrupiącym ogórku – lekka przekąska prawie bez tłuszczu.',
      'Skyr with garlic, lemon and dill over crunchy cucumber – a light snack with almost no fat.',
    ),
    items: [
      { ingredient: 'skyr', grams: 180, measure: say('¾ szklanki', '¾ cup') },
      { ingredient: 'lemon', grams: 20, measure: say('sok i skórka z cytryny', 'lemon juice and zest') },
      { ingredient: 'garlic', grams: 8, measure: say('1,5 ząbka', '1½ cloves') },
      { ingredient: 'dill', grams: 5 },
      { ingredient: 'cucumber', grams: 150, measure: say('½ dużego ogórka', '½ large cucumber') },
      { ingredient: 'spices', grams: 1, measure: say('płatki chili', 'chilli flakes') },
      { ingredient: 'saltPepper', grams: 1 },
    ],
    steps: [
      say('Pokrój ogórek w cienkie paski.', 'Cut the cucumber into thin strips.'),
      say(
        'Wymieszaj skyr z czosnkiem, cytryną, koperkiem, chili i solą.',
        'Stir the skyr with the garlic, lemon, dill, chilli and salt.',
      ),
      say(
        'Wymieszaj z ogórkiem i podaj od razu, żeby był chrupiący.',
        'Toss with the cucumber and serve right away so it stays crunchy.',
      ),
    ],
  },
  {
    id: 'quiche-w-tortilli-z-serkiem-wiejskim',
    name: say('Quiche w tortilli z serkiem wiejskim', 'Tortilla quiche with cottage cheese'),
    kind: 'slone',
    minutes: 40,
    servings: 4,
    tool: say('Forma i piekarnik', 'Tin and oven'),
    description: say(
      'Jajka z serkiem wiejskim, fetą i warzywami w tortilli – cztery porcje na kilka dni.',
      'Eggs with cottage cheese, feta and vegetables in a tortilla crust – four portions for the next few days.',
    ),
    items: [
      { ingredient: 'wholemealTortilla', grams: 60, measure: say('1 średnia tortilla', '1 medium tortilla') },
      { ingredient: 'egg', grams: 200, measure: say('4 jajka', '4 eggs') },
      { ingredient: 'cottage', grams: 75 },
      { ingredient: 'mozzarellaLight', grams: 30, measure: say('lekki ser żółty', 'light cheese') },
      { ingredient: 'parmesan', grams: 30 },
      { ingredient: 'feta', grams: 50 },
      { ingredient: 'tomato', grams: 100, measure: say('pomidorki koktajlowe', 'cherry tomatoes') },
      { ingredient: 'spinach', grams: 40, measure: say('garść', 'a handful') },
      { ingredient: 'saltPepper', grams: 2 },
    ],
    steps: [
      say(
        'Wciśnij tortillę w formę lub patelnię żaroodporną, by utworzyć spód.',
        'Press the tortilla into a tin or ovenproof pan to form the base.',
      ),
      say(
        'Roztrzep jajka z serkiem, serem żółtym, parmezanem i fetą, dopraw.',
        'Whisk the eggs with the cottage cheese, light cheese, parmesan and feta, and season.',
      ),
      say(
        'Na spód połóż szpinak i pokrojone pomidorki, zalej masą jajeczną.',
        'Put the spinach and halved tomatoes on the base and pour the egg mixture over.',
      ),
      say(
        'Piecz w 180°C około 25–30 minut, aż całość się zetnie. Podziel na cztery.',
        'Bake at 180°C for 25–30 minutes until set. Cut into four.',
      ),
    ],
  },
  {
    id: 'pudelko-z-ogorkiem-i-chrupiacym-bekonem',
    name: say('Pudełko z ogórkiem i chrupiącym bekonem', 'Spicy bacon cucumber snack box'),
    kind: 'slone',
    minutes: 15,
    tool: say('Piekarnik na gorące powietrze', 'Air fryer'),
    description: say(
      'Chrupiący bekon z indyka, ogórek i pikantny jogurtowy sos w jednym pojemniku.',
      'Crisp turkey bacon, cucumber and a spicy yoghurt dressing in one box.',
    ),
    items: [
      {
        ingredient: 'cucumber',
        grams: 200,
        measure: say('1 ogórek w plasterkach', '1 cucumber, sliced'),
      },
      { ingredient: 'skyr', grams: 60 },
      {
        ingredient: 'pepper',
        grams: 10,
        measure: say('ok. 10 g papryczki jalapeño (zamiennik: papryka)', 'about 10 g jalapeños (stand-in: pepper)'),
      },
      {
        ingredient: 'zeroSauce',
        grams: 10,
        measure: say('ok. 10 g sosu sriracha (zamiennik: sos zero)', 'about 10 g sriracha (stand-in: zero sauce)'),
      },
      {
        ingredient: 'turkeyBacon',
        grams: 80,
        measure: say('4 medaliony z bekonu (ok. 80 g)', '4 bacon medallions (about 80 g)'),
      },
      { ingredient: 'parmesan', grams: 8 },
      {
        ingredient: 'spices',
        grams: 3,
        measure: say('cajun, czosnek granulowany', 'cajun, garlic powder'),
      },
    ],
    steps: [
      say(
        'Rozłóż bekon w koszu frytkownicy i piecz około 6 minut, aż będzie chrupiący.',
        'Lay the bacon in the air fryer basket and cook about 6 minutes until crisp.',
      ),
      say('Pokrój bekon na kawałki i ostudź.', 'Cut the bacon into pieces and let it cool.'),
      say('Wymieszaj jogurt z sosem sriracha i przyprawami.', 'Stir the yoghurt with the sriracha and spices.'),
      say(
        'Wrzuć ogórek, papryczkę i bekon do pojemnika, polej sosem i posyp parmezanem.',
        'Put the cucumber, peppers and bacon in a box, pour over the sauce and sprinkle with parmesan.',
      ),
    ],
  },
  {
    id: 'chrupiaca-salatka-taco-z-kurczakiem',
    name: say('Chrupiąca sałatka taco z kurczakiem', 'Crunchy chicken taco salad'),
    kind: 'slone',
    minutes: 30,
    tool: say('Miska i frytkownica', 'Bowl and air fryer'),
    servings: 3,
    description: say(
      'Kurczak, chrupiące warzywa, ciecierzyca i kukurydza z jogurtowym dressingiem taco.',
      'Chicken, crunchy vegetables, chickpeas and corn with a yoghurt taco dressing.',
    ),
    items: [
      {
        ingredient: 'chicken',
        grams: 600,
        measure: say('ok. 600 g ugotowanej piersi', 'about 600 g cooked breast'),
      },
      {
        ingredient: 'cucumber',
        grams: 200,
        measure: say('1 ogórek', '1 cucumber'),
      },
      {
        ingredient: 'onion',
        grams: 50,
        measure: say('czerwona cebula', 'red onion'),
      },
      {
        ingredient: 'pepper',
        grams: 150,
        measure: say('1 papryka', '1 bell pepper'),
      },
      {
        ingredient: 'tomato',
        grams: 150,
        measure: say('pomidorki koktajlowe', 'cherry tomatoes'),
      },
      {
        ingredient: 'chickpeasCanned',
        grams: 100,
        measure: say('ciecierzyca z frytkownicy', 'air-fried chickpeas'),
      },
      {
        ingredient: 'cornCanned',
        grams: 100,
        measure: say('kukurydza z frytkownicy', 'air-fried corn'),
      },
      {
        ingredient: 'skyr',
        grams: 150,
        measure: say('jogurt grecki 0%', '0% Greek yoghurt'),
      },
      {
        ingredient: 'spices',
        grams: 5,
        measure: say('przyprawa taco', 'taco seasoning'),
      },
      {
        ingredient: 'lemon',
        grams: 20,
        measure: say('sok z limonki', 'lime juice'),
      },
      { ingredient: 'honey', grams: 10, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'oil', grams: 10, measure: say('1 łyżka', '1 tbsp') },
    ],
    steps: [
      say(
        'Upiecz ciecierzycę i kukurydzę we frytkownicy do chrupkości.',
        'Air-fry the chickpeas and corn until crunchy.',
      ),
      say(
        'Pokrój kurczaka, ogórek, cebulę, paprykę i pomidorki.',
        'Chop the chicken, cucumber, onion, pepper and tomatoes.',
      ),
      say(
        'Wymieszaj jogurt z przyprawą taco, sokiem z limonki, oliwą i miodem.',
        'Mix the yoghurt with the taco seasoning, lime juice, oil and honey.',
      ),
      say(
        'Połącz wszystko w dużej misce, polej dressingiem i podziel na 3 porcje.',
        'Combine everything in a large bowl, add the dressing and split into 3 portions.',
      ),
    ],
  },
  {
    id: 'bialkowa-salatka-z-kurczakiem-i-ogorkiem',
    name: say('Białkowa sałatka z kurczakiem i ogórkiem', 'High-protein chicken cucumber salad'),
    kind: 'slone',
    minutes: 30,
    tool: say('Frytkownica', 'Air fryer'),
    servings: 2,
    description: say(
      'Szarpany kurczak z frytkownicy w kremowym dressingu z jogurtu, koperku i cytryny.',
      'Shredded air-fried chicken in a creamy yoghurt, dill and lemon dressing.',
    ),
    items: [
      { ingredient: 'chicken', grams: 370 },
      {
        ingredient: 'spices',
        grams: 5,
        measure: say('1 łyżka przyprawy sól-pieprz-czosnek', '1 tbsp salt-pepper-garlic seasoning'),
      },
      {
        ingredient: 'cucumber',
        grams: 250,
        measure: say('1 duży ogórek', '1 large cucumber'),
      },
      {
        ingredient: 'onion',
        grams: 60,
        measure: say('½ czerwonej cebuli', '½ red onion'),
      },
      { ingredient: 'garlic', grams: 5, measure: say('1 ząbek', '1 clove') },
      { ingredient: 'lightMayo', grams: 30, measure: say('2 łyżki', '2 tbsp') },
      {
        ingredient: 'skyr',
        grams: 120,
        measure: say('½ szklanki jogurtu greckiego', '½ cup Greek yoghurt'),
      },
      { ingredient: 'dill', grams: 10, measure: say('2–3 łyżki', '2–3 tbsp') },
      {
        ingredient: 'lemon',
        grams: 30,
        measure: say('sok z 1 cytryny', 'juice of 1 lemon'),
      },
    ],
    steps: [
      say(
        'Natrzyj kurczaka przyprawą i piecz we frytkownicy w 195°C przez 15 minut.',
        'Rub the chicken with the seasoning and air-fry at 195°C for 15 minutes.',
      ),
      say('Odstaw na kilka minut, potem poszarp widelcami.', 'Rest it for a few minutes, then shred with forks.'),
      say(
        'Wymieszaj majonez, jogurt, koperek, czosnek i sok z cytryny.',
        'Mix the mayo, yoghurt, dill, garlic and lemon juice.',
      ),
      say(
        'Połącz kurczaka z ogórkiem, cebulą i dressingiem; podziel na 2 porcje.',
        'Toss the chicken with the cucumber, onion and dressing; split into 2 portions.',
      ),
    ],
  },
  {
    id: 'kremowy-kurczak-buffalo',
    name: say('Kremowy kurczak buffalo', 'Creamy buffalo chicken'),
    kind: 'slone',
    minutes: 30,
    tool: say('Garnek', 'Pot'),
    servings: 2,
    description: say(
      'Szarpany kurczak w sosie z serka wiejskiego, ostrego sosu i cheddara.',
      'Shredded chicken in a cottage cheese, hot sauce and cheddar mix.',
    ),
    items: [
      { ingredient: 'chicken', grams: 300 },
      {
        ingredient: 'cottage',
        grams: 250,
        measure: say('serek wiejski light', 'low-fat cottage cheese'),
      },
      {
        ingredient: 'spices',
        grams: 3,
        measure: say(
          'ostry sos / chili i czosnek granulowany',
          'hot sauce / chilli and garlic powder',
        ),
      },
      { ingredient: 'onion', grams: 30, measure: say('¼ cebuli', '¼ onion') },
      { ingredient: 'cheddar', grams: 30 },
    ],
    steps: [
      say(
        'Ugotuj kurczaka w osolonej wodzie lub upiecz, a potem poszarp.',
        'Poach or bake the chicken, then shred it.',
      ),
      say('Wymieszaj serek wiejski z ostrym sosem i czosnkiem.', 'Mix the cottage cheese with hot sauce and garlic.'),
      say(
        'Dodaj kurczaka, drobno posiekaną cebulę (i seler naciowy, jeśli masz) i starty cheddar.',
        'Add the chicken, finely chopped onion (and celery if you have it) and grated cheddar.',
      ),
      say('Podgrzej całość i podziel na 2 porcje.', 'Warm it through and divide into 2 portions.'),
    ],
  },
  {
    id: 'miska-z-kurczakiem-w-ostrym-sosie-orzechowym',
    name: say('Miska z kurczakiem w ostrym sosie orzechowym', 'Peanut butter chilli chicken bowl'),
    kind: 'slone',
    minutes: 15,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Ugotowany kurczak z ogórkiem i kapustą w sosie z masła orzechowego, sojowego i chilli.',
      'Cooked chicken with cucumber and cabbage in a peanut butter, soy and chilli sauce.',
    ),
    items: [
      { ingredient: 'cucumber', grams: 125 },
      { ingredient: 'peanutButter', grams: 18 },
      { ingredient: 'honey', grams: 10 },
      { ingredient: 'garlic', grams: 4, measure: say('1 łyżeczka', '1 tsp') },
      {
        ingredient: 'oil',
        grams: 12,
        measure: say('olej chilli', 'chilli oil'),
      },
      { ingredient: 'soySauce', grams: 15, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'lemon', grams: 15, measure: say('½ limonki', '½ lime') },
      {
        ingredient: 'whiteCabbage',
        grams: 50,
        measure: say('kapusta', 'cabbage'),
      },
      {
        ingredient: 'chicken',
        grams: 150,
        measure: say('ugotowany kurczak', 'cooked chicken'),
      },
    ],
    steps: [
      say('Ugotuj lub upiecz kurczaka dowolnie i pokrój.', 'Cook the chicken any way you like and slice it.'),
      say(
        'Wymieszaj masło orzechowe, miód, czosnek, olej chilli, sos sojowy i sok z limonki.',
        'Whisk the peanut butter, honey, garlic, chilli oil, soy sauce and lime juice.',
      ),
      say(
        'Wrzuć ogórek, kapustę i kurczaka do miski i polej sosem.',
        'Toss the cucumber, cabbage and chicken with the sauce.',
      ),
      say('Posyp sezamem, jeśli masz.', 'Sprinkle with sesame if you have it.'),
    ],
  },
  {
    id: 'salatka-z-tunczykiem-i-jajkiem',
    name: say('Sałatka z tuńczykiem i jajkiem', 'Tuna egg salad'),
    kind: 'slone',
    minutes: 10,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Tuńczyk, jajka i warzywa w lekkim dressingu z jogurtu i majonezu.',
      'Tuna, eggs and vegetables in a light yoghurt and mayo dressing.',
    ),
    items: [
      { ingredient: 'lightMayo', grams: 15 },
      {
        ingredient: 'skyr',
        grams: 80,
        measure: say('jogurt grecki', 'Greek yoghurt'),
      },
      { ingredient: 'tuna', grams: 100 },
      { ingredient: 'cucumber', grams: 75 },
      {
        ingredient: 'onion',
        grams: 50,
        measure: say('czerwona cebula', 'red onion'),
      },
      {
        ingredient: 'cornCanned',
        grams: 40,
        measure: say('kukurydza', 'corn'),
      },
      {
        ingredient: 'brinedCucumber',
        grams: 30,
        measure: say('korniszony', 'pickles'),
      },
      {
        ingredient: 'egg',
        grams: 100,
        measure: say('2 jajka na twardo', '2 hard-boiled eggs'),
      },
    ],
    steps: [
      say('Ugotuj jajka na twardo i obierz.', 'Hard-boil and peel the eggs.'),
      say(
        'Wymieszaj majonez i jogurt (opcjonalnie z łyżką musztardy Dijon).',
        'Whisk the mayo and yoghurt (optionally with a spoon of Dijon mustard).',
      ),
      say(
        'Rozdrobnij tuńczyka i dodaj ogórek, cebulę, kukurydzę i korniszony.',
        'Flake in the tuna and add cucumber, onion, corn and pickles.',
      ),
      say('Dodaj pokrojone jajka, dopraw solą i pieprzem.', 'Add the chopped eggs and season with salt and pepper.'),
    ],
  },
  {
    id: 'bialkowa-pasta-z-kurczaka',
    name: say('Białkowa pasta z kurczaka', 'High-protein chicken spread'),
    kind: 'slone',
    minutes: 25,
    tool: say('Miska', 'Bowl'),
    servings: 4,
    description: say(
      'Szarpany kurczak z jogurtem, warzywami i pastą sezamową, do kanapek lub na sałatę.',
      'Shredded chicken with yoghurt, vegetables and a sesame paste for sandwiches or on lettuce.',
    ),
    items: [
      {
        ingredient: 'chicken',
        grams: 350,
        measure: say('350 g ugotowanego, szarpanego kurczaka', '350 g cooked, shredded chicken'),
      },
      {
        ingredient: 'skyr',
        grams: 200,
        measure: say('jogurt naturalny (zamiennik: skyr)', 'natural yoghurt (stand-in: skyr)'),
      },
      { ingredient: 'cucumber', grams: 60 },
      {
        ingredient: 'onion',
        grams: 60,
        measure: say('czerwona cebula', 'red onion'),
      },
      {
        ingredient: 'pepper',
        grams: 60,
        measure: say('czerwona papryka', 'red pepper'),
      },
      {
        ingredient: 'peanutButter',
        grams: 15,
        measure: say('1 łyżka tahini (zamiennik: masło orzechowe)', '1 tbsp tahini (stand-in: peanut butter)'),
      },
      { ingredient: 'garlic', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      {
        ingredient: 'spices',
        grams: 3,
        measure: say(
          'wędzona papryka, sól, pieprz (musztarda Dijon opcjonalnie)',
          'smoked paprika, salt, pepper (Dijon optional)',
        ),
      },
    ],
    steps: [
      say('Ugotuj kurczaka i poszarp go na drobne włókna.', 'Cook the chicken and shred it finely.'),
      say(
        'Wymieszaj jogurt z pastą sezamową, czosnkiem i przyprawami.',
        'Stir the yoghurt with the sesame paste, garlic and spices.',
      ),
      say(
        'Dodaj drobno pokrojone warzywa i kurczaka, wymieszaj.',
        'Add the finely chopped vegetables and chicken and mix.',
      ),
      say('Schłodź 10 minut i podziel na 4 porcje.', 'Chill for 10 minutes and divide into 4 portions.'),
    ],
  },
  {
    id: 'bialkowa-salatka-ogorkowa-z-tunczykiem',
    name: say('Białkowa sałatka ogórkowa z tuńczykiem', 'High-protein cucumber tuna salad'),
    kind: 'slone',
    minutes: 5,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Ogórek i tuńczyk w gęstym sosie jogurtowo-sojowym.',
      'Cucumber and tuna in a thick yoghurt and soy dressing.',
    ),
    items: [
      {
        ingredient: 'cucumber',
        grams: 100,
        measure: say('½ ogórka', '½ cucumber'),
      },
      { ingredient: 'onion', grams: 30, measure: say('⅓ cebuli', '⅓ onion') },
      { ingredient: 'tuna', grams: 120, measure: say('1 puszka', '1 tin') },
      { ingredient: 'soySauce', grams: 30, measure: say('2 łyżki', '2 tbsp') },
      {
        ingredient: 'skyr',
        grams: 150,
        measure: say('jogurt grecki 0%', '0% Greek yoghurt'),
      },
      { ingredient: 'lightMayo', grams: 30 },
      {
        ingredient: 'lemon',
        grams: 10,
        measure: say('sok z cytryny', 'lemon juice'),
      },
    ],
    steps: [
      say('Pokrój ogórek i cebulę.', 'Slice the cucumber and onion.'),
      say('Dodaj tuńczyka z puszki.', 'Add the tinned tuna.'),
      say(
        'Wymieszaj z jogurtem, majonezem, sosem sojowym i sokiem z cytryny.',
        'Mix with the yoghurt, mayo, soy sauce and lemon juice.',
      ),
    ],
  },
  {
    id: 'zapiekanka-jajeczna-z-kurczakiem-i-warzywami',
    name: say('Zapiekanka jajeczna z kurczakiem i warzywami', 'Egg, chicken and veggie bake'),
    kind: 'slone',
    minutes: 35,
    tool: say('Piekarnik', 'Oven'),
    servings: 4,
    description: say(
      'Jajka zalane na tortilli z kurczakiem, warzywami i trzema serami.',
      'Eggs poured over a tortilla base with chicken, vegetables and three cheeses.',
    ),
    items: [
      {
        ingredient: 'wholemealTortilla',
        grams: 60,
        measure: say('1 średni wrap', '1 medium wrap'),
      },
      { ingredient: 'egg', grams: 200, measure: say('4 jajka', '4 eggs') },
      {
        ingredient: 'chicken',
        grams: 100,
        measure: say('kurczak z rożna', 'rotisserie chicken'),
      },
      {
        ingredient: 'tomato',
        grams: 100,
        measure: say('pomidorki koktajlowe', 'cherry tomatoes'),
      },
      { ingredient: 'spinach', grams: 100 },
      {
        ingredient: 'mushrooms',
        grams: 100,
        measure: say('pieczarki', 'mushrooms'),
      },
      {
        ingredient: 'sundriedTomato',
        grams: 40,
        measure: say('suszone pomidory', 'sun-dried tomatoes'),
      },
      { ingredient: 'feta', grams: 30 },
      {
        ingredient: 'mozzarellaLight',
        grams: 50,
        measure: say('kulka mozzarelli', 'a ball of mozzarella'),
      },
      { ingredient: 'parmesan', grams: 20 },
    ],
    steps: [
      say('Wyłóż dno naczynia do zapiekania wrapem.', 'Line the bottom of a baking dish with the wrap.'),
      say(
        'Dodaj pokrojone warzywa, suszone pomidory i kurczaka.',
        'Add the chopped vegetables, sun-dried tomatoes and chicken.',
      ),
      say('Zalej roztrzepanymi jajkami i posyp serami.', 'Pour over the whisked eggs and top with the cheeses.'),
      say(
        'Piecz w 180°C około 25 minut, aż jajka się zetną.',
        'Bake at 180°C for about 25 minutes until the eggs set.',
      ),
    ],
  },
  {
    id: 'sniadaniowe-bajgle-z-papieru-ryzowego',
    name: say('Śniadaniowe bajgle z papieru ryżowego', 'Rice paper breakfast bagel'),
    kind: 'slone',
    minutes: 10,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Papier ryżowy zanurzony w jajku i złożony w bajgla z bekonem i serem.',
      'Rice paper dipped in egg and shaped into a bagel with bacon and cheese.',
    ),
    items: [
      {
        ingredient: 'egg',
        grams: 60,
        measure: say('1 jajko (część na jajecznicę, część do zanurzenia)', '1 egg (some scrambled, some for dipping)'),
      },
      {
        ingredient: 'turkeyBacon',
        grams: 25,
        measure: say('1 medalion z bekonu', '1 bacon medallion'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 15,
        measure: say('szczypta sera', 'a sprinkle of cheese'),
      },
      {
        ingredient: 'ricePaper',
        grams: 8,
        measure: say('1 arkusz', '1 sheet'),
      },
    ],
    steps: [
      say('Usmaż jajecznicę i bekon.', 'Scramble the egg and fry the bacon.'),
      say('Zanurz papier ryżowy w jajku i połóż na patelni.', 'Dip the rice paper in egg and lay it in the pan.'),
      say(
        'Ułóż na nim jajecznicę, bekon i ser, złóż w kształt bajgla.',
        'Pile on the scramble, bacon and cheese and fold into a bagel shape.',
      ),
      say('Podsmaż z obu stron do zrumienienia.', 'Fry both sides until golden.'),
    ],
  },
  {
    id: 'pasta-jajeczna-z-tunczykiem-i-serkiem',
    name: say('Pasta jajeczna z tuńczykiem i serkiem', 'High-protein egg and tuna salad'),
    kind: 'slone',
    minutes: 25,
    tool: say('Miska', 'Bowl'),
    servings: 2,
    description: say(
      'Tuńczyk, jajka na twardo i serek śmietankowy z korniszonami i koperkiem.',
      'Tuna, hard-boiled eggs and cream cheese with gherkins and dill.',
    ),
    items: [
      { ingredient: 'tuna', grams: 240, measure: say('2 puszki', '2 tins') },
      {
        ingredient: 'egg',
        grams: 200,
        measure: say('4 jajka na twardo', '4 hard-boiled eggs'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 100,
        measure: say('serek śmietankowy light', 'light cream cheese'),
      },
      {
        ingredient: 'brinedCucumber',
        grams: 50,
        measure: say('korniszony', 'gherkins'),
      },
      {
        ingredient: 'onion',
        grams: 50,
        measure: say('czerwona cebula', 'red onion'),
      },
      { ingredient: 'dill', grams: 5 },
      {
        ingredient: 'lemon',
        grams: 30,
        measure: say('sok z cytryny', 'lemon juice'),
      },
    ],
    steps: [
      say('Ugotuj jajka na twardo, ostudź i obierz.', 'Hard-boil the eggs, cool and peel.'),
      say('Rozgnieć jajka widelcem z serkiem.', 'Mash the eggs with the cream cheese.'),
      say(
        'Dodaj tuńczyka, pokrojone korniszony, cebulę, koperek i sok z cytryny.',
        'Add the tuna, chopped gherkins, onion, dill and lemon juice.',
      ),
      say(
        'Podawaj na kanapkach, na ziemniaku lub tostach; podziel na 2 porcje.',
        'Serve in sandwiches, on potato or toast; split into 2 portions.',
      ),
    ],
  },
  {
    id: 'salatka-z-lososiem-i-awokado',
    name: say('Sałatka z łososiem i awokado', 'Salmon and avocado salad'),
    kind: 'slone',
    minutes: 10,
    servings: 1,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Rozdrobniony łosoś w kremowym sosie jogurtowym z cytryną, awokado i ogórkiem.',
      'Flaked salmon in a creamy lemon yoghurt dressing with avocado and cucumber.',
    ),
    items: [
      {
        ingredient: 'salmonFillet',
        grams: 240,
        measure: say('240 g ugotowanego łososia', '240 g cooked salmon'),
      },
      {
        ingredient: 'avocado',
        grams: 70,
        measure: say('½ małego awokado', '½ small avocado'),
      },
      { ingredient: 'skyr', grams: 80, measure: say('4 łyżki', '4 tbsp') },
      {
        ingredient: 'lemon',
        grams: 40,
        measure: say('sok z 1 cytryny', 'juice of 1 lemon'),
      },
      {
        ingredient: 'cucumber',
        grams: 100,
        measure: say('ok. ½ ogórka', 'about ½ cucumber'),
      },
    ],
    steps: [
      say('Pokrój awokado i ogórek w kostkę.', 'Dice the avocado and cucumber.'),
      say(
        'Wrzuć wszystko do miski i rozgnieć łososia widelcem.',
        'Put everything in a bowl and break up the salmon with a fork.',
      ),
      say(
        'Dopraw solą, pieprzem, koperkiem i ostrym sosem, jeśli lubisz.',
        'Season with salt, pepper, dill and hot sauce if you like.',
      ),
    ],
  },
  {
    id: 'zapiekanka-z-lososiem-szpinakiem-i-jajkami',
    name: say('Zapiekanka z łososiem, szpinakiem i jajkami', 'Salmon, spinach and egg bake'),
    kind: 'slone',
    minutes: 30,
    servings: 1,
    tool: say('Naczynie do zapiekania', 'Baking dish'),
    description: say(
      'Pojedyncza porcja łososia ze szpinakiem zalana jajkami z mlekiem i upieczona.',
      'A single portion of salmon and spinach set in an egg and milk custard and baked.',
    ),
    items: [
      { ingredient: 'spinach', grams: 50 },
      { ingredient: 'salmonFillet', grams: 100 },
      { ingredient: 'egg', grams: 150, measure: say('3 jajka', '3 eggs') },
      { ingredient: 'milk', grams: 50, measure: say('50 ml', '50 ml') },
      { ingredient: 'parmesan', grams: 10 },
    ],
    steps: [
      say('Wyłóż szpinak i pokrojonego łososia do naczynia.', 'Put the spinach and chopped salmon in a dish.'),
      say(
        'Roztrzep jajka z mlekiem, parmezanem, natką, solą i pieprzem.',
        'Whisk the eggs with the milk, parmesan, parsley, salt and pepper.',
      ),
      say('Zalej całość i piecz w 160 °C, aż masa się zetnie.', 'Pour over and bake at 160 °C until set.'),
    ],
  },
  {
    id: 'kremowa-zupa-brokulowa-z-jogurtem',
    name: say('Kremowa zupa brokułowa z jogurtem', 'Creamy broccoli yoghurt soup'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Garnek i blender', 'Pot and blender'),
    description: say(
      'Brokuły z cebulą zblendowane na gładko z jogurtem greckim, cytryną i odrobiną musztardy.',
      'Broccoli and onion blended smooth with Greek yoghurt, lemon and a touch of mustard.',
    ),
    items: [
      { ingredient: 'broccoli', grams: 400 },
      {
        ingredient: 'skyr',
        grams: 150,
        measure: say('jogurt grecki 0%', '0% Greek yoghurt'),
      },
      {
        ingredient: 'water',
        grams: 200,
        measure: say('200 ml bulionu', '200 ml stock'),
      },
      { ingredient: 'onion', grams: 25 },
      {
        ingredient: 'lemon',
        grams: 20,
        measure: say('1–2 łyżki soku', '1–2 tbsp juice'),
      },
      {
        ingredient: 'parmesan',
        grams: 15,
        measure: say('na wierzch', 'on top'),
      },
    ],
    steps: [
      say('Ugotuj brokuły z cebulą w bulionie, aż zmiękną.', 'Simmer the broccoli and onion in stock until soft.'),
      say(
        'Zblenduj z jogurtem, łyżeczką musztardy Dijon, cytryną i czosnkiem granulowanym.',
        'Blend with the yoghurt, a teaspoon of Dijon, lemon and garlic powder.',
      ),
      say(
        'Podgrzej bez gotowania, dopraw i posyp parmezanem i płatkami chili.',
        'Warm without boiling, season and top with parmesan and chilli flakes.',
      ),
    ],
  },
  {
    id: 'kremowa-zupa-z-feta-i-warzywami',
    name: say('Kremowa zupa z fetą i warzywami', 'Creamy feta and vegetable soup'),
    kind: 'slone',
    minutes: 35,
    servings: 4,
    tool: say('Garnek i blender', 'Pot and blender'),
    description: say(
      'Warzywa ugotowane w bulionie i zblendowane z serkiem wiejskim i fetą do kremowej konsystencji.',
      'Vegetables simmered in stock and blended with cottage cheese and feta until creamy.',
    ),
    items: [
      { ingredient: 'feta', grams: 100 },
      { ingredient: 'cottage', grams: 200 },
      { ingredient: 'broccoli', grams: 150 },
      { ingredient: 'cauliflower', grams: 150 },
      { ingredient: 'carrot', grams: 150 },
      { ingredient: 'onion', grams: 150 },
      { ingredient: 'garlic', grams: 20, measure: say('6 ząbków', '6 cloves') },
      {
        ingredient: 'water',
        grams: 600,
        measure: say('600 ml bulionu', '600 ml stock'),
      },
      {
        ingredient: 'lemon',
        grams: 30,
        measure: say('sok z limonki', 'lime juice'),
      },
      { ingredient: 'spinach', grams: 100 },
    ],
    steps: [
      say(
        'Ugotuj brokuły, kalafior, marchew, cebulę i czosnek w bulionie z tymiankiem.',
        'Simmer the broccoli, cauliflower, carrot, onion and garlic in stock with thyme.',
      ),
      say('Dodaj szpinak na końcu, żeby tylko zwiądł.', 'Add the spinach at the end so it just wilts.'),
      say(
        'Zblenduj z serkiem wiejskim, fetą i sokiem z limonki.',
        'Blend with the cottage cheese, feta and lime juice.',
      ),
      say('Dopraw solą i pieprzem i podgrzej.', 'Season with salt and pepper and reheat.'),
    ],
  },
  {
    id: 'szybka-szakszuka-z-bialkami',
    name: say('Szybka szakszuka z białkami', 'Quick shakshuka with egg whites'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Pan'),
    description: say(
      'Pomidory duszone z cebulą i papryką, zalane jajkami i białkami i posypane serem.',
      'Tomatoes stewed with onion and pepper, set with eggs and whites and topped with cheese.',
    ),
    items: [
      {
        ingredient: 'tomato',
        grams: 480,
        measure: say('4 średnie', '4 medium'),
      },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'eggWhites', grams: 40 },
      { ingredient: 'onion', grams: 60, measure: say('½ cebuli', '½ onion') },
      { ingredient: 'pepper', grams: 150, measure: say('1 czerwona', '1 red') },
      {
        ingredient: 'mozzarellaLight',
        grams: 30,
        measure: say('lekki ser', 'light cheese'),
      },
    ],
    steps: [
      say(
        'Podduś cebulę i paprykę na patelni, dodaj pokrojone pomidory i przyprawy.',
        'Soften the onion and pepper in a pan, add the chopped tomatoes and spices.',
      ),
      say(
        'Gdy sos zgęstnieje, zrób wgłębienia i wlej jajka z białkami.',
        'When the sauce thickens, make wells and pour in the eggs and whites.',
      ),
      say('Posyp serem, przykryj i gotuj do ścięcia jajek.', 'Top with cheese, cover and cook until the eggs set.'),
    ],
  },
  {
    id: 'chrupiace-kieszonki-pizzowe-z-tortilli',
    name: say('Chrupiące kieszonki pizzowe z tortilli', 'Crispy tortilla pizza pockets'),
    kind: 'slone',
    minutes: 25,
    servings: 4,
    tool: say('Frytkownica lub piekarnik', 'Air fryer or oven'),
    description: say(
      'Cienka tortilla złożona z sosem, wędliną i mozzarellą, zapieczona na chrupko.',
      'Thin tortilla folded around sauce, deli meat and mozzarella and baked crisp.',
    ),
    items: [
      {
        ingredient: 'ketoTortilla',
        grams: 120,
        measure: say('2 duże tortille niskowęglowodanowe', '2 large low-carb wraps'),
      },
      {
        ingredient: 'plantDeli',
        grams: 60,
        measure: say('chuda szynka lub pepperoni', 'lean ham or pepperoni'),
      },
      {
        ingredient: 'passata',
        grams: 40,
        measure: say('sos pizza', 'pizza sauce'),
      },
      { ingredient: 'mozzarellaLight', grams: 110 },
    ],
    steps: [
      say('Przetnij tortille na ćwiartki i posmaruj sosem.', 'Cut the wraps into quarters and spread with sauce.'),
      say(
        'Połóż wędlinę i mozzarellę, posyp włoskimi ziołami i złóż w kieszonki.',
        'Add the meat and mozzarella, sprinkle with Italian herbs and fold into pockets.',
      ),
      say('Spryskaj olejem i piecz do chrupkości.', 'Spray with oil and bake until crisp.'),
    ],
  },
  {
    id: 'kremowa-zupa-kalafiorowa-z-jogurtem',
    name: say('Kremowa zupa kalafiorowa z jogurtem', 'Creamy cauliflower yoghurt soup'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Garnek i blender', 'Pot and blender'),
    description: say(
      'Kalafior z cebulą i czosnkiem zblendowany z grecką bazą jogurtową na gęstą porcję.',
      'Cauliflower with onion and garlic blended with a thick Greek-yoghurt base for one big bowl.',
    ),
    items: [
      {
        ingredient: 'cauliflower',
        grams: 375,
        measure: say('1 mały kalafior', '1 small cauliflower'),
      },
      {
        ingredient: 'water',
        grams: 450,
        measure: say('bulion, ok. 450 ml', 'stock, about 450 ml'),
      },
      { ingredient: 'onion', grams: 60, measure: say('½ cebuli', '½ onion') },
      {
        ingredient: 'garlic',
        grams: 14,
        measure: say('3–4 ząbki', '3–4 cloves'),
      },
      {
        ingredient: 'skyr',
        grams: 240,
        measure: say('1 szklanka jogurtu 0%', '1 cup 0% yoghurt'),
      },
    ],
    steps: [
      say(
        'Ugotuj kalafior z cebulą i czosnkiem w bulionie do miękkości.',
        'Simmer the cauliflower with the onion and garlic in stock until soft.',
      ),
      say(
        'Zblenduj na gładko, wmieszaj jogurt i podgrzej bez gotowania.',
        'Blend smooth, stir in the yoghurt and warm without boiling.',
      ),
      say('Dopraw solą, pieprzem i płatkami chili.', 'Season with salt, pepper and chilli flakes.'),
    ],
  },
  {
    id: 'chrupiace-chipsy-z-brokulu-i-parmezanu',
    name: say('Chrupiące chipsy z brokułu i parmezanu', 'Crispy parmesan broccoli chips'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Blacha i piekarnik', 'Tray and oven'),
    description: say(
      'Różyczki brokułu w parmezanie, zapieczone do chrupkości.',
      'Broccoli florets coated in parmesan and roasted until crisp.',
    ),
    items: [
      {
        ingredient: 'broccoli',
        grams: 300,
        measure: say('różyczki', 'florets'),
      },
      { ingredient: 'parmesan', grams: 24 },
    ],
    steps: [
      say(
        'Podziel brokuł na drobne różyczki i spryskaj olejem.',
        'Break the broccoli into small florets and spray with oil.',
      ),
      say('Obtocz w parmezanie i ulubionych przyprawach.', 'Toss in the parmesan and your favourite seasonings.'),
      say('Piecz w gorącym piekarniku, aż brzegi będą chrupkie.', 'Roast in a hot oven until the edges are crisp.'),
    ],
  },
  {
    id: 'wrap-z-bialek-z-kurczakiem-i-sosem-koperkowym',
    name: say('Wrap z białek z kurczakiem i sosem koperkowym', 'Egg-white chicken wrap with dill sauce'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Pan'),
    description: say(
      'Zamiast tortilli cienki omlet z białek, zawinięty z kurczakiem, warzywami i jogurtowym sosem.',
      'A thin egg-white omelette stands in for the tortilla, wrapped around chicken, veg and yoghurt sauce.',
    ),
    items: [
      { ingredient: 'eggWhites', grams: 230, measure: say('225 ml', '225 ml') },
      { ingredient: 'oil', grams: 2.5, measure: say('½ łyżeczki', '½ tsp') },
      {
        ingredient: 'chickenFillet',
        grams: 100,
        measure: say('ugotowany', 'cooked'),
      },
      { ingredient: 'tomato', grams: 100 },
      { ingredient: 'cucumber', grams: 60 },
      { ingredient: 'onion', grams: 30, measure: say('czerwona', 'red') },
      {
        ingredient: 'spinach',
        grams: 20,
        measure: say('zamiast rukoli', 'instead of rocket'),
      },
      { ingredient: 'parmesan', grams: 15 },
      {
        ingredient: 'skyr',
        grams: 70,
        measure: say('jogurt grecki 0%', '0% Greek yoghurt'),
      },
      { ingredient: 'dill', grams: 3, measure: say('1 łyżka', '1 tbsp') },
      {
        ingredient: 'lemon',
        grams: 15,
        measure: say('1 łyżka soku', '1 tbsp juice'),
      },
    ],
    steps: [
      say(
        'Wlej białka z ziołami i solą na natłuszczoną patelnię i smaż cienki placek, aż się zetnie.',
        'Pour the whites with herbs and salt onto a greased pan and cook a thin sheet until set.',
      ),
      say(
        'Wymieszaj jogurt z koperkiem, czosnkiem granulowanym i cytryną.',
        'Stir the yoghurt with dill, garlic powder and lemon.',
      ),
      say(
        'Nałóż sos, kurczaka, warzywa i parmezan, zwiń i przekrój.',
        'Add the sauce, chicken, veg and parmesan, roll up and halve.',
      ),
    ],
  },
  {
    id: 'taco-big-mac',
    name: say('Taco Big Mac', 'Big Mac tacos'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Chuda wołowina i ser w niskokalorycznej tortilli, polane sosem z jogurtu, majonezu i ketchupu.',
      'Lean beef and cheese in a low-calorie tortilla, topped with a yoghurt, mayo and ketchup sauce.',
    ),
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
    id: 'wrap-kukurydziany-z-tunczykiem-xxl',
    name: say('Wrap kukurydziany z tuńczykiem XXL', 'XXL high-protein corn wrap'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia i miska', 'Pan and bowl'),
    description: say(
      'Duży placek z kukurydzy i jajek zwinięty z tuńczykiem, serem i majonezem light.',
      'A big sweetcorn-and-egg flatbread rolled around tuna, light cheese and light mayo.',
    ),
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
    id: 'muffinki-z-jajkiem-na-ziemniakach',
    name: say('Muffinki z jajkiem na ziemniakach', 'Smashed potato egg muffin bites'),
    kind: 'slone',
    minutes: 50,
    servings: 6,
    tool: say('Forma do muffinek i piekarnik', 'Muffin tin and oven'),
    description: say(
      'Spłaszczone mini ziemniaki w formie wypełnione jajkami z serkiem wiejskim, bekonem z indyka i parmezanem.',
      'Smashed mini potatoes in a muffin tin filled with eggs, cottage cheese, turkey bacon and parmesan.',
    ),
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
    id: 'wrap-z-serka-wiejskiego-i-jajek-z-bekonem',
    name: say('Wrap z serka wiejskiego i jajek z bekonem', 'Viral cottage cheese wrap with bacon'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Blender i patelnia', 'Blender and pan'),
    description: say(
      'Zblendowany serek wiejski z jajkami zapieczony w cienki placek i zwinięty z bekonem, szpinakiem i pomidorkami.',
      'Blended cottage cheese and eggs baked into a thin wrap and rolled with bacon, spinach and tomatoes.',
    ),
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
    id: 'pikantna-salatka-jajeczna-chipotle',
    name: say('Pikantna sałatka jajeczna chipotle', 'Spicy chipotle egg salad'),
    kind: 'slone',
    minutes: 25,
    servings: 2,
    tool: say('Garnek i miska', 'Pot and bowl'),
    description: say(
      'Jajka na twardo z serkiem wiejskim i pastą chipotle, do chleba, wafla albo prosto z miski.',
      'Hard-boiled eggs with cottage cheese and chipotle paste, for bread, a rice cake or straight from the bowl.',
    ),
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
    id: 'spirala-big-mac-z-papieru-ryzowego',
    name: say('Spirala Big Mac z papieru ryżowego', 'Rice paper Big Mac spiral'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Patelnia lub frytkownica powietrzna', 'Pan or air fryer'),
    description: say(
      'Papier ryżowy z jajkiem, mięsem mielonym, mozzarellą i ogórkiem kiszonym, zwinięty w spiralę i opieczony.',
      'Rice paper layered with egg, beef, mozzarella and pickles, rolled into a spiral and crisped.',
    ),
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
    id: 'srodziemnomorskie-kulki-z-kurczaka',
    name: say('Śródziemnomorskie kulki z kurczaka', 'Mediterranean chicken poppers'),
    kind: 'slone',
    minutes: 35,
    servings: 3,
    tool: say('Frytkownica powietrzna lub piekarnik', 'Air fryer or oven'),
    description: say(
      'Przyprawione kulki z mielonego kurczaka w chrupiącym papierze ryżowym, z dipem jogurtowym z koperkiem.',
      'Spiced chicken mince balls in crispy rice paper, with a yoghurt and dill dip.',
    ),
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
    id: 'bialkowe-muffinki-jajeczne-z-bekonem',
    name: say('Białkowe muffinki jajeczne z bekonem', 'High-protein egg muffin bites'),
    kind: 'slone',
    minutes: 30,
    servings: 6,
    tool: say('Forma do muffinek i piekarnik', 'Muffin tin and oven'),
    description: say(
      'Dwanaście jajecznych babeczek z serkiem wiejskim, papryką i bekonem z indyka – po dwie na porcję.',
      'Twelve egg cups with cottage cheese, pepper and turkey bacon – two per serving.',
    ),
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
        measure: say('1 mała papryka', '1 small pepper'),
      },
      {
        ingredient: 'turkeyBacon',
        grams: 60,
        measure: say('ok. 4 plasterki bekonu', 'about 4 bacon strips'),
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
    id: 'zupa-kurczak-brokul-i-ser-jak-w-panerze',
    name: say('Zupa kurczak, brokuł i ser jak w Panerze', 'Chicken, broccoli and cheddar soup'),
    kind: 'slone',
    minutes: 20,
    servings: 1,
    tool: say('Garnek i blender', 'Pot and blender'),
    description: say(
      'Kremowa zupa z brokułów, kurczaka i sera, zagęszczona serkiem wiejskim zamiast śmietany.',
      'A creamy soup of broccoli, chicken and cheese, thickened with cottage cheese instead of cream.',
    ),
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
    id: 'nuggetsy-z-kurczaka-w-papierze-ryzowym-z-dipem-ranch',
    name: say('Nuggetsy z kurczaka w papierze ryżowym z dipem ranch', 'Rice paper chicken nuggets with ranch dip'),
    kind: 'slone',
    minutes: 35,
    servings: 2,
    tool: say('Frytkownica powietrzna lub piekarnik', 'Air fryer or oven'),
    description: say(
      'Chude kulki z kurczaka i marchewki w chrupiącym papierze ryżowym, z dipem jogurtowo-koperkowym.',
      'Lean chicken and carrot bites in crispy rice paper with a yoghurt and dill dip.',
    ),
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
  {
    id: 'mala-pizza-na-spodzie-z-twarogu',
    name: say('Mała pizza na spodzie z twarogu', 'Small quark-base pizza'),
    kind: 'slone',
    minutes: 30,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Mały spód z twarogu, jajka i odrobiny mąki, pod ketchupem i mozzarellą – pizza bez drożdży.',
      'A small base of quark, egg and a little flour under ketchup and mozzarella – a pizza with no yeast.',
    ),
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
    id: 'omlet-w-tortilli-z-sosem-skyrowo-ketchupowym',
    name: say('Omlet w tortilli z sosem skyrowo-ketchupowym', 'Omelette in a tortilla with a skyr-ketchup sauce'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Omlet z szynką i serem zawinięty w tortillę, do tego gęsty sos ze skyru.',
      'Omelette with ham and cheese rolled in a tortilla, with a thick skyr sauce.',
    ),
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
        measure: say('1 placek tortilli (60 g)', '1 tortilla (60 g)'),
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
    id: 'tortilla-ze-sniadaniowa-jajecznica-i-szynka',
    name: say('Tortilla ze śniadaniową jajecznicą i szynką', 'Breakfast scrambled egg and ham tortilla'),
    kind: 'slone',
    minutes: 10,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Jajecznica z szynką, serem, papryką i cebulą zwinięta w tortillę.',
      'Scrambled eggs with ham, cheese, peppers and onion in a tortilla.',
    ),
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
        measure: say('1 placek tortilli (60 g)', '1 tortilla (60 g)'),
      },
      {
        ingredient: 'ketchup',
        grams: 20,
        measure: say('20 g ketchupu', '20 g ketchup'),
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
    id: 'pasta-jajeczno-twarogowa-z-papryka',
    name: say('Pasta jajeczno-twarogowa z papryką', 'Egg and quark spread with pepper'),
    kind: 'slone',
    minutes: 20,
    servings: 1,
    tool: say('Garnek i miska', 'Pot and bowl'),
    description: say(
      'Gęsta pasta do bułki albo chleba z jajek na twardo, chudego twarogu i papryki.',
      'A thick spread for a roll or bread from hard-boiled eggs, low-fat quark and pepper.',
    ),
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
    id: 'omlet-z-serkiem-wiejskim-i-szynka',
    name: say('Omlet z serkiem wiejskim i szynką', 'Omelette with cottage cheese and ham'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Gruby omlet z mąki, jajka i serka wiejskiego z cebulą, szynką i serem, podany z ketchupem.',
      'A thick omelette of flour, egg and cottage cheese with onion, ham and cheese, served with ketchup.',
    ),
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
    id: 'pasta-jajeczna-z-serkiem-wiejskim',
    name: say('Pasta jajeczna z serkiem wiejskim', 'Egg spread with cottage cheese'),
    kind: 'slone',
    minutes: 20,
    servings: 1,
    tool: say('Garnek i miska', 'Pot and bowl'),
    description: say(
      'Jajka na twardo rozgniecione z serkiem wiejskim i odrobiną majonezu, na świeżą bułkę.',
      'Hard-boiled eggs mashed with cottage cheese and a little mayonnaise for a fresh roll.',
    ),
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
    id: 'pizza-twarogowa-na-sniadanie-z-szynka-i-serem',
    name: say('Pizza twarogowa na śniadanie z szynką i serem', 'Quark breakfast pizza with ham and cheese'),
    kind: 'slone',
    minutes: 35,
    servings: 1,
    tool: say('Piekarnik i forma', 'Oven and baking dish'),
    description: say(
      'Masa z twarogu, jajka i odrobiny mąki z szynką, serem i papryką, z ketchupem na wierzchu.',
      'A base of quark, egg and a little flour with ham, cheese and pepper, topped with ketchup.',
    ),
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
        measure: say('ketchup na górę (20 g)', 'ketchup on top (20 g)'),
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
    id: 'burger-z-mielonego-kurczaka-z-cheddarem',
    name: say('Burger z mielonego kurczaka z cheddarem', 'Chicken burger with cheddar'),
    kind: 'slone',
    minutes: 20,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Kotlet z mielonej piersi z plastrem cheddara w bułce z sosami i warzywami.',
      'A patty of minced breast with a slice of cheddar in a bun with sauces and vegetables.',
    ),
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
        measure: say('ogórek konserwowy (20 g)', 'pickled cucumber (20 g)'),
      },
      {
        ingredient: 'tomato',
        grams: 40,
        measure: say('pomidor (40 g)', 'tomato (40 g)'),
      },
      {
        ingredient: 'bbqSauce',
        grams: 15,
        measure: say('sos BBQ (15 g)', 'BBQ sauce (15 g)'),
      },
      {
        ingredient: 'lightMayo',
        grams: 10,
        measure: say('majonez light (10 g)', 'light mayonnaise (10 g)'),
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
    id: 'omlet-w-tortilli-z-szynka-i-serem',
    name: say('Omlet w tortilli z szynką i serem', 'Omelette in a tortilla with ham and cheese'),
    kind: 'slone',
    minutes: 10,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Omlet z trzech jajek i białka z szynką i serem, zawinięty w tortillę z serkiem wiejskim.',
      'An omelette of three eggs and a white with ham and cheese, rolled in a tortilla with cottage cheese.',
    ),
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
        measure: say('1 placek tortilli (60 g)', '1 tortilla (60 g)'),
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
        measure: say('serek wiejski lekki (50 g)', 'light cottage cheese (50 g)'),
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
