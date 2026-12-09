import { say } from '../../../i18n';
import type { Recipe } from '../catalog';

/** Dinners: hot dishes, often for several servings or a few days of boxes. */
export const OWN_DINNERS: Recipe[] = [
  {
    id: 'pulpety-z-serkiem-wiejskim',
    name: say('Pulpety z indyka i serka wiejskiego', 'Turkey and cottage cheese meatballs'),
    kind: 'obiad',
    minutes: 40,
    servings: 3,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Serek wiejski w masie mięsnej zamiast bułki: pulpety wychodzą soczyste, a białka jest jeszcze więcej.',
      'Cottage cheese in the mince instead of bread: the meatballs stay juicy and carry even more protein.',
    ),
    items: [
      { ingredient: 'turkeyMince', grams: 500, measure: say('500 g (indyk albo kurczak)', '500 g (turkey or chicken)') },
      { ingredient: 'cottage', grams: 200, measure: say('1 opakowanie', '1 tub') },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'spices', grams: 4, measure: say('papryka słodka, bazylia, szczypta cayenne', 'sweet paprika, basil, a pinch of cayenne') },
      { ingredient: 'saltPepper', grams: 2, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Odsącz serek wiejski z nadmiaru śmietanki. Wymieszaj z mięsem, jajkiem i przyprawami.',
        'Drain the excess cream off the cottage cheese. Mix it with the mince, the egg and the spices.',
      ),
      say(
        'Mokrymi dłońmi uformuj kulki wielkości orzecha włoskiego i ułóż na blasze wyłożonej papierem.',
        'With wet hands, roll walnut-sized balls and set them on a lined baking tray.',
      ),
      say(
        'Piecz 20–25 minut w 190°C, aż się zrumienią. Podawaj z warzywami albo sosem pomidorowym.',
        'Bake for 20–25 minutes at 190°C until browned. Serve with vegetables or a tomato sauce.',
      ),
    ],
  },
  {
    id: 'piers-z-mozzarella-i-pomidorem',
    name: say('Pierś z kurczaka zapiekana z pomidorem i mozzarellą', 'Chicken breast baked with tomato and mozzarella'),
    kind: 'obiad',
    minutes: 30,
    tool: say('Patelnia i piekarnik', 'Frying pan and oven'),
    description: say(
      'Obsmażona pierś pod plastrami pomidora i mozzarelli light, zapieczona jak w restauracji.',
      'A seared chicken breast under slices of tomato and light mozzarella, baked restaurant-style.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 250, measure: say('1 duży filet', '1 large fillet') },
      { ingredient: 'tomato', grams: 100, measure: say('1 pomidor', '1 tomato') },
      { ingredient: 'mozzarellaLight', grams: 60, measure: say('pół kulki', 'half a ball') },
      { ingredient: 'oil', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'spices', grams: 2, measure: say('bazylia, oregano', 'basil, oregano') },
      { ingredient: 'saltPepper', grams: 1, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Przekrój filet poziomo na dwa cienkie płaty, dopraw solą, pieprzem i ziołami.',
        'Slice the fillet horizontally into two thin pieces and season with salt, pepper and herbs.',
      ),
      say(
        'Obsmaż na oliwie po 2 minuty z każdej strony i przełóż do naczynia żaroodpornego.',
        'Sear in the oil for 2 minutes on each side and move to an ovenproof dish.',
      ),
      say(
        'Przykryj plastrami pomidora i mozzarelli i zapiekaj 12–15 minut w 200°C, aż ser się roztopi.',
        'Cover with slices of tomato and mozzarella and bake for 12–15 minutes at 200°C until the cheese melts.',
      ),
    ],
  },
  {
    id: 'pizza-na-spodzie-z-twarogu',
    name: say('Pizza na spodzie z twarogu', 'Pizza on a quark base'),
    kind: 'obiad',
    minutes: 45,
    tool: say('Miska, blacha i piekarnik', 'Bowl, baking tray and oven'),
    description: say(
      'Spód z chudego twarogu, jajek i odrobiny mąki, a na nim passata, pieczarki, papryka, wędlina drobiowa i mozzarella.',
      'A base of low-fat quark, eggs and a little flour, topped with passata, mushrooms, pepper, sliced chicken and mozzarella.',
    ),
    items: [
      { ingredient: 'quark', grams: 250, measure: say('1 kostka', '1 pack') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'flour', grams: 45, measure: say('3 łyżki', '3 tbsp') },
      { ingredient: 'passata', grams: 80, measure: say('4 łyżki', '4 tbsp') },
      { ingredient: 'mushrooms', grams: 100, measure: say('4–5 pieczarek', '4–5 mushrooms') },
      { ingredient: 'pepper', grams: 70, measure: say('pół papryki', 'half a pepper') },
      { ingredient: 'chicken', grams: 50, measure: say('3 plastry', '3 slices') },
      { ingredient: 'mozzarellaLight', grams: 60, measure: say('pół kulki', 'half a ball') },
      { ingredient: 'spices', grams: 3, measure: say('oregano, szczypta soli', 'oregano, a pinch of salt') },
    ],
    steps: [
      say(
        'Zblenduj twaróg z jajkami, mąką i szczyptą soli na gęstą masę.',
        'Blend the quark with the eggs, the flour and a pinch of salt into a thick batter.',
      ),
      say(
        'Rozsmaruj ją cienko na blasze wyłożonej papierem i podpiecz 15 minut w 200°C.',
        'Spread it thinly on a lined baking tray and pre-bake for 15 minutes at 200°C.',
      ),
      say(
        'Posmaruj passatą, rozłóż pokrojone pieczarki, paprykę, wędlinę i mozzarellę, posyp oregano i piecz jeszcze 12–15 minut.',
        'Spread with passata, top with the sliced mushrooms, pepper, chicken and mozzarella, sprinkle with oregano and bake for another 12–15 minutes.',
      ),
    ],
  },
  {
    id: 'stripsy-w-platkach-kukurydzianych',
    name: say('Stripsy z kurczaka w płatkach kukurydzianych', 'Chicken strips in corn flakes'),
    kind: 'obiad',
    minutes: 35,
    servings: 3,
    tool: say('Miska i piekarnik (albo airfryer)', 'Bowl and oven (or air fryer)'),
    description: say(
      'Chrupiące paski kurczaka z piekarnika: marynata ze skyru, panierka z płatków kukurydzianych i dip ze skyru z ziołami.',
      'Crispy oven-baked chicken strips: a skyr marinade, a corn flake coating and a herby skyr dip.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 450, measure: say('2 filety', '2 fillets') },
      { ingredient: 'skyr', grams: 225, measure: say('1 kubek i pół małego', '1½ pots') },
      { ingredient: 'cornFlakes', grams: 60, measure: say('2 garście', '2 handfuls') },
      { ingredient: 'oil', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'spices', grams: 5, measure: say('papryka słodka, czosnek granulowany', 'sweet paprika, garlic granules') },
      { ingredient: 'saltPepper', grams: 2, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Pokrój filety w podłużne paski i wymieszaj z jedną trzecią skyru, oliwą, solą i przyprawami.',
        'Cut the fillets into long strips and mix them with a third of the skyr, the oil, salt and the spices.',
      ),
      say(
        'Pokrusz płatki w dłoniach i obtocz w nich każdy pasek, mocno dociskając.',
        'Crush the flakes in your hands and press each strip firmly into them.',
      ),
      say(
        'Piecz na blasze z papierem 15–20 minut w 200°C (albo w airfryerze 12 minut w 190°C), w połowie obróć.',
        'Bake on a lined tray for 15–20 minutes at 200°C (or 12 minutes at 190°C in an air fryer), turning halfway.',
      ),
      say(
        'Resztę skyru wymieszaj z papryką, solą i pieprzem – to dip.',
        'Mix the rest of the skyr with paprika, salt and pepper for the dip.',
      ),
    ],
  },
  {
    id: 'rolada-z-drobiu-z-mozzarella',
    name: say('Rolada z mielonego drobiu z mozzarellą i pomidorami', 'Minced poultry roll with mozzarella and tomatoes'),
    kind: 'obiad',
    minutes: 60,
    servings: 3,
    tool: say('Papier do pieczenia i piekarnik', 'Baking paper and oven'),
    description: say(
      'Płat mielonego indyka posmarowany skyrem, zwinięty z wędliną, mozzarellą, pomidorem i czerwoną cebulą. Kroi się w plastry, na ciepło i na zimno.',
      'A sheet of minced turkey spread with skyr and rolled up with sliced chicken, mozzarella, tomato and red onion. Slice it warm or cold.',
    ),
    items: [
      { ingredient: 'turkeyMince', grams: 500, measure: say('500 g (indyk albo kurczak)', '500 g (turkey or chicken)') },
      { ingredient: 'skyr', grams: 100, measure: say('4 łyżki', '4 tbsp') },
      { ingredient: 'chicken', grams: 60, measure: say('4 plastry', '4 slices') },
      { ingredient: 'mozzarellaLight', grams: 80, measure: say('2/3 kulki', '2/3 of a ball') },
      { ingredient: 'tomato', grams: 150, measure: say('garść koktajlowych', 'a handful of cherry tomatoes') },
      { ingredient: 'onion', grams: 50, measure: say('pół czerwonej cebuli', 'half a red onion') },
      { ingredient: 'spices', grams: 4, measure: say('papryka słodka, czosnek, zioła', 'sweet paprika, garlic, herbs') },
      { ingredient: 'saltPepper', grams: 2, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Dopraw mięso solą, pieprzem i przyprawami i rozpłaszcz na papierze w prostokąt grubości ok. 1 cm.',
        'Season the mince with salt, pepper and the spices and press it out on baking paper into a rectangle about 1 cm thick.',
      ),
      say(
        'Posmaruj skyrem, ułóż wędlinę, plastry mozzarelli, pokrojone pomidorki i cebulę, zostawiając wolny brzeg.',
        'Spread with skyr and lay on the chicken slices, mozzarella, sliced tomatoes and onion, leaving a clear edge.',
      ),
      say(
        'Zwiń ciasno z pomocą papieru, zawiń końce i piecz 35–40 minut w 190°C. Odczekaj 10 minut przed krojeniem.',
        'Roll it up tightly using the paper, twist the ends and bake for 35–40 minutes at 190°C. Rest for 10 minutes before slicing.',
      ),
    ],
  },
  {
    id: 'pizza-na-spodzie-z-kalafiora',
    name: say('Pizza na spodzie z kalafiora', 'Pizza on a cauliflower base'),
    kind: 'obiad',
    minutes: 60,
    tool: say('Blender, ściereczka i piekarnik', 'Blender, tea towel and oven'),
    description: say(
      'Spód bez mąki – kalafior, serek wiejski i jajka – a na nim passata, papryka, wędlina drobiowa i mozzarella.',
      'A flourless base – cauliflower, cottage cheese and eggs – topped with passata, pepper, sliced chicken and mozzarella.',
    ),
    items: [
      { ingredient: 'cauliflower', grams: 600, measure: say('1 mały kalafior', '1 small cauliflower') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'cottage', grams: 200, measure: say('1 opakowanie', '1 tub') },
      { ingredient: 'passata', grams: 100, measure: say('5 łyżek', '5 tbsp') },
      { ingredient: 'pepper', grams: 80, measure: say('pół papryki', 'half a pepper') },
      { ingredient: 'chicken', grams: 80, measure: say('5 plastrów', '5 slices') },
      { ingredient: 'mozzarellaLight', grams: 80, measure: say('2/3 kulki', '2/3 of a ball') },
      { ingredient: 'spices', grams: 3, measure: say('oregano, sól', 'oregano, salt') },
    ],
    steps: [
      say(
        'Zmiel kalafior na drobną kaszkę, zalej wrzątkiem na 5 minut, odcedź i mocno odciśnij w ściereczce.',
        'Blitz the cauliflower into fine crumbs, cover with boiling water for 5 minutes, drain and squeeze hard in a tea towel.',
      ),
      say(
        'Wymieszaj z jajkami, odsączonym serkiem i solą, rozłóż na papierze w okrągły placek i piecz 25 minut w 200°C.',
        'Mix with the eggs, the drained cottage cheese and salt, spread into a round on baking paper and bake for 25 minutes at 200°C.',
      ),
      say(
        'Posmaruj passatą, rozłóż paprykę, wędlinę i mozzarellę, posyp oregano i piecz jeszcze 10–12 minut.',
        'Spread with passata, add the pepper, chicken and mozzarella, sprinkle with oregano and bake for 10–12 more minutes.',
      ),
    ],
  },
  {
    id: 'pizza-na-spodzie-ze-skyru',
    name: say('Pizza na spodzie ze skyru', 'Pizza on a skyr base'),
    kind: 'obiad',
    minutes: 35,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Ciasto z dwóch składników – skyru i mąki – bez drożdży i czekania, z wędliną drobiową, pomidorami i mozzarellą.',
      'A two-ingredient dough – skyr and flour – with no yeast and no waiting, topped with sliced chicken, tomatoes and mozzarella.',
    ),
    items: [
      { ingredient: 'skyr', grams: 200, measure: say('1 kubek i 1/3', '1⅓ pots') },
      { ingredient: 'flour', grams: 70, measure: say('pół szklanki (może być orkiszowa)', 'half a cup (spelt works too)') },
      { ingredient: 'passata', grams: 80, measure: say('4 łyżki', '4 tbsp') },
      { ingredient: 'chicken', grams: 100, measure: say('6 plastrów', '6 slices') },
      { ingredient: 'mozzarellaLight', grams: 125, measure: say('1 kulka', '1 ball') },
      { ingredient: 'tomato', grams: 100, measure: say('garść koktajlowych', 'a handful of cherry tomatoes') },
      { ingredient: 'oil', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'spices', grams: 3, measure: say('bazylia, sól, szczypta proszku do pieczenia', 'basil, salt, a pinch of baking powder') },
    ],
    steps: [
      say(
        'Zagnieć skyr z mąką, oliwą, solą i proszkiem do pieczenia. Jeśli się klei, dosyp łyżkę mąki.',
        'Knead the skyr with the flour, oil, salt and baking powder. If it is sticky, add a spoonful of flour.',
      ),
      say(
        'Rozwałkuj cienko na papierze i podpiecz 8 minut w 220°C.',
        'Roll out thinly on baking paper and pre-bake for 8 minutes at 220°C.',
      ),
      say(
        'Posmaruj passatą, rozłóż wędlinę, przekrojone pomidorki i mozzarellę, posyp bazylią i piecz jeszcze 10 minut.',
        'Spread with passata, add the chicken, halved tomatoes and mozzarella, sprinkle with basil and bake for another 10 minutes.',
      ),
    ],
  },
  {
    id: 'makaron-jednogarnkowy-z-indykiem',
    name: say('Makaron jednogarnkowy z indykiem i pomidorami', 'One-pot pasta with turkey and tomatoes'),
    kind: 'obiad',
    minutes: 30,
    servings: 2,
    tool: say('Duża patelnia albo garnek', 'Large frying pan or pot'),
    description: say(
      'Mielony indyk, pomidory, papryka i pełnoziarnisty makaron gotowane razem w jednym garnku, z parmezanem na wierzchu.',
      'Minced turkey, tomatoes, pepper and wholemeal pasta cooked together in one pot, finished with parmesan.',
    ),
    items: [
      { ingredient: 'turkeyMince', grams: 350, measure: say('350 g', '350 g') },
      { ingredient: 'wholemealPasta', grams: 100, measure: say('1 szklanka penne', '1 cup of penne') },
      { ingredient: 'cannedTomatoes', grams: 400, measure: say('1 puszka', '1 tin') },
      { ingredient: 'pepper', grams: 120, measure: say('1 mała papryka', '1 small pepper') },
      { ingredient: 'onion', grams: 70, measure: say('1 mała cebula', '1 small onion') },
      { ingredient: 'water', grams: 250, measure: say('1 szklanka (albo bulion)', '1 cup (or stock)') },
      { ingredient: 'oil', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'parmesan', grams: 30, measure: say('2 łyżki tartego', '2 tbsp grated') },
      { ingredient: 'spices', grams: 4, measure: say('oregano, papryka, sól', 'oregano, paprika, salt') },
    ],
    steps: [
      say(
        'Zeszklij cebulę na oleju, dodaj mięso i smaż, aż się zrumieni. Dodaj pokrojoną paprykę i przyprawy.',
        'Soften the onion in the oil, add the mince and fry until browned. Add the chopped pepper and the spices.',
      ),
      say(
        'Wsyp suchy makaron, wlej pomidory i wodę, zamieszaj i gotuj pod przykryciem 12–14 minut, mieszając co jakiś czas.',
        'Add the dry pasta, pour in the tomatoes and water, stir and simmer covered for 12–14 minutes, stirring now and then.',
      ),
      say('Podawaj posypany parmezanem.', 'Serve sprinkled with parmesan.'),
    ],
  },
  {
    id: 'kurczak-z-brukselka-w-parmezanie',
    name: say('Kurczak z ziemniakami i brukselką w parmezanie', 'Chicken with potatoes and parmesan Brussels sprouts'),
    kind: 'obiad',
    minutes: 40,
    tool: say('Blacha i piekarnik (albo grill)', 'Baking tray and oven (or grill)'),
    description: say(
      'Pierś z czosnkiem i ziołami, pieczone ziemniaki z koperkiem i brukselka zapieczona z parmezanem – cały obiad z jednej blachy.',
      'Chicken breast with garlic and herbs, roast potatoes with dill and Brussels sprouts baked with parmesan – a whole dinner from one tray.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 200, measure: say('1 filet', '1 fillet') },
      { ingredient: 'potato', grams: 180, measure: say('2 ziemniaki', '2 potatoes') },
      { ingredient: 'brusselsSprouts', grams: 160, measure: say('garść', 'a handful') },
      { ingredient: 'parmesan', grams: 15, measure: say('1 łyżka tartego', '1 tbsp grated') },
      { ingredient: 'oil', grams: 8, measure: say('2 łyżeczki', '2 tsp') },
      { ingredient: 'garlic', grams: 5, measure: say('1 ząbek', '1 clove') },
      { ingredient: 'spices', grams: 2, measure: say('zioła prowansalskie, sól', 'herbes de Provence, salt') },
      { ingredient: 'dill', grams: 5, measure: say('kilka gałązek', 'a few sprigs') },
    ],
    steps: [
      say(
        'Pokrój ziemniaki w ćwiartki, a brukselkę na połówki. Wymieszaj z połową oliwy i solą i piecz 15 minut w 210°C.',
        'Quarter the potatoes and halve the sprouts. Toss with half the oil and salt and roast for 15 minutes at 210°C.',
      ),
      say(
        'Natrzyj kurczaka resztą oliwy, czosnkiem i ziołami, połóż na blasze i piecz razem jeszcze 18–20 minut.',
        'Rub the chicken with the rest of the oil, the garlic and herbs, add it to the tray and roast everything for another 18–20 minutes.',
      ),
      say(
        'Na ostatnie 5 minut posyp brukselkę parmezanem. Ziemniaki posyp koperkiem.',
        'Sprinkle the sprouts with parmesan for the last 5 minutes. Scatter the dill over the potatoes.',
      ),
    ],
  },
  {
    id: 'zupa-gulaszowa-z-wolowina',
    name: say('Zupa gulaszowa z wołowiną', 'Beef goulash soup'),
    kind: 'obiad',
    minutes: 90,
    servings: 2,
    tool: say('Garnek z grubym dnem', 'Heavy-based pot'),
    description: say(
      'Rozgrzewająca zupa z chudą wołowiną, papryką i ziemniakami, na słodkiej papryce, kminku i odrobinie chili.',
      'A warming soup of lean beef, peppers and potatoes, with sweet paprika, caraway and a little chilli.',
    ),
    items: [
      { ingredient: 'leanBeef', grams: 400, measure: say('400 g, np. udziec', '400 g, e.g. topside') },
      { ingredient: 'onion', grams: 100, measure: say('1 cebula', '1 onion') },
      { ingredient: 'garlic', grams: 10, measure: say('2 ząbki', '2 cloves') },
      { ingredient: 'pepper', grams: 240, measure: say('2 papryki', '2 peppers') },
      { ingredient: 'potato', grams: 350, measure: say('3 ziemniaki', '3 potatoes') },
      { ingredient: 'passata', grams: 100, measure: say('5 łyżek', '5 tbsp') },
      { ingredient: 'oil', grams: 15, measure: say('1,5 łyżki', '1.5 tbsp') },
      {
        ingredient: 'spices',
        grams: 6,
        measure: say('papryka słodka, kminek, imbir, chili', 'sweet paprika, caraway, ginger, chilli'),
      },
      { ingredient: 'water', grams: 1000, measure: say('1 litr', '1 litre') },
    ],
    steps: [
      say(
        'Pokrój wołowinę w małą kostkę i obsmaż na oleju. Dodaj cebulę, czosnek i przyprawy i smaż jeszcze minutę.',
        'Cut the beef into small cubes and brown in the oil. Add the onion, garlic and spices and fry for another minute.',
      ),
      say(
        'Zalej wodą i gotuj pod przykryciem 50 minut, aż mięso zmięknie.',
        'Add the water and simmer covered for 50 minutes until the meat is tender.',
      ),
      say(
        'Dodaj pokrojone ziemniaki, paprykę i passatę i gotuj jeszcze 20 minut. Dopraw solą i pieprzem.',
        'Add the diced potatoes, peppers and passata and simmer for another 20 minutes. Season with salt and pepper.',
      ),
    ],
  },
  {
    id: 'kotleciki-siekane-z-kurczaka',
    name: say('Siekane kotleciki z kurczaka z cukinią', 'Chopped chicken patties with courgette'),
    kind: 'obiad',
    minutes: 30,
    servings: 2,
    tool: say('Deska, miska i patelnia', 'Chopping board, bowl and frying pan'),
    description: say(
      'Drobno siekana pierś z cukinią i papryką, związana jajkiem – soczyste kotleciki bez mielenia.',
      'Finely chopped chicken breast with courgette and pepper, bound with egg – juicy patties with no mincer.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 300, measure: say('1 duży filet', '1 large fillet') },
      { ingredient: 'zucchini', grams: 100, measure: say('pół małej cukinii', 'half a small courgette') },
      { ingredient: 'pepper', grams: 60, measure: say('pół papryki', 'half a pepper') },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'flour', grams: 35, measure: say('2 łyżki', '2 tbsp') },
      { ingredient: 'oil', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'spices', grams: 3, measure: say('papryka, czosnek, curry, sól', 'paprika, garlic, curry, salt') },
    ],
    steps: [
      say(
        'Posiekaj mięso i paprykę w drobną kostkę. Cukinię zetrzyj i mocno odciśnij z soku.',
        'Finely dice the chicken and the pepper. Grate the courgette and squeeze out the juice.',
      ),
      say(
        'Wymieszaj wszystko z jajkiem, mąką i przyprawami.',
        'Mix everything with the egg, flour and spices.',
      ),
      say(
        'Nakładaj łyżką na rozgrzany olej i smaż kotleciki po 3–4 minuty z każdej strony.',
        'Spoon onto the hot oil and fry the patties for 3–4 minutes on each side.',
      ),
    ],
  },
  {
    id: 'stek-z-chimichurri',
    name: say('Stek wołowy z sosem chimichurri i sałatką', 'Beef steak with chimichurri and salad'),
    kind: 'obiad',
    minutes: 20,
    tool: say('Patelnia grillowa', 'Griddle pan'),
    description: say(
      'Chudy stek z patelni z ostrym ziołowym sosem z natki, czosnku i cytryny oraz sałatką z pomidora i ogórka.',
      'A lean pan-fried steak with a sharp herb sauce of parsley, garlic and lemon, and a tomato and cucumber salad.',
    ),
    items: [
      { ingredient: 'leanBeef', grams: 200, measure: say('1 stek, np. z polędwicy', '1 steak, e.g. tenderloin') },
      { ingredient: 'oil', grams: 15, measure: say('1,5 łyżki', '1.5 tbsp') },
      { ingredient: 'tomato', grams: 80, measure: say('garść koktajlowych', 'a handful of cherry tomatoes') },
      { ingredient: 'cucumber', grams: 60, measure: say('kawałek ogórka', 'a piece of cucumber') },
      { ingredient: 'onion', grams: 15, measure: say('kawałek cebuli', 'a piece of onion') },
      { ingredient: 'garlic', grams: 4, measure: say('1 ząbek', '1 clove') },
      { ingredient: 'lemon', grams: 10, measure: say('sok z ćwiartki', 'juice of a quarter') },
      { ingredient: 'spices', grams: 2, measure: say('pęczek natki, płatki chili, sól', 'a bunch of parsley, chilli flakes, salt') },
    ],
    steps: [
      say(
        'Posiekaj natkę i czosnek, wymieszaj z 2/3 oliwy, sokiem z cytryny, chili i solą – to chimichurri.',
        'Chop the parsley and garlic and mix with two thirds of the oil, the lemon juice, chilli and salt – that is the chimichurri.',
      ),
      say(
        'Stek w temperaturze pokojowej natrzyj resztą oliwy i smaż na mocno rozgrzanej patelni po 2–4 minuty z każdej strony. Odpocznij 5 minut.',
        'Rub the room-temperature steak with the rest of the oil and sear in a very hot pan for 2–4 minutes on each side. Rest for 5 minutes.',
      ),
      say(
        'Pokrój pomidorki, ogórek i cebulę na sałatkę. Podawaj stek polany sosem.',
        'Slice the tomatoes, cucumber and onion for the salad. Serve the steak with the sauce over it.',
      ),
    ],
  },
  {
    id: 'paluszki-rybne-domowe',
    name: say('Domowe paluszki rybne z dipem ze skyru', 'Homemade fish fingers with a skyr dip'),
    kind: 'obiad',
    minutes: 35,
    servings: 2,
    tool: say('Blacha i piekarnik', 'Baking tray and oven'),
    description: say(
      'Dorsz albo mintaj w chrupiącej panierce z płatków kukurydzianych, pieczony zamiast smażony, z koperkowym dipem.',
      'Cod or pollock in a crunchy corn flake coating, baked rather than fried, with a dill dip.',
    ),
    items: [
      { ingredient: 'whiteFish', grams: 450, measure: say('450 g filetów', '450 g of fillets') },
      { ingredient: 'cornFlakes', grams: 50, measure: say('2 garście', '2 handfuls') },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'oil', grams: 15, measure: say('1,5 łyżki', '1.5 tbsp') },
      { ingredient: 'skyr', grams: 150, measure: say('1 mały kubek', '1 small pot') },
      { ingredient: 'dill', grams: 5, measure: say('kilka gałązek', 'a few sprigs') },
      { ingredient: 'spices', grams: 3, measure: say('papryka, curry, czosnek, sól', 'paprika, curry, garlic, salt') },
    ],
    steps: [
      say(
        'Pokrusz płatki z przyprawami. Pokrój rybę w paski, obtocz w roztrzepanym jajku, a potem w płatkach.',
        'Crush the flakes with the spices. Cut the fish into strips, dip in the beaten egg and then in the flakes.',
      ),
      say(
        'Ułóż na blasze z papierem, skrop olejem i piecz 15–18 minut w 200°C.',
        'Lay on a lined tray, drizzle with the oil and bake for 15–18 minutes at 200°C.',
      ),
      say('Skyr wymieszaj z koperkiem, solą i czosnkiem.', 'Mix the skyr with the dill, salt and garlic.'),
    ],
  },
  {
    id: 'indyk-z-batatami-w-pomidorach',
    name: say('Jednogarnkowy indyk z batatami w pomidorach', 'One-pot turkey with sweet potatoes in tomatoes'),
    kind: 'obiad',
    minutes: 40,
    servings: 2,
    tool: say('Duża patelnia z pokrywką', 'Large frying pan with a lid'),
    description: say(
      'Mielony indyk duszony z batatami, papryką i pomidorami, z mozzarellą roztopioną na wierzchu i limonką.',
      'Minced turkey braised with sweet potatoes, peppers and tomatoes, with mozzarella melted on top and a squeeze of lime.',
    ),
    items: [
      { ingredient: 'turkeyMince', grams: 350, measure: say('350 g', '350 g') },
      { ingredient: 'sweetPotato', grams: 200, measure: say('1 mały batat', '1 small sweet potato') },
      { ingredient: 'cannedTomatoes', grams: 400, measure: say('1 puszka', '1 tin') },
      { ingredient: 'onion', grams: 80, measure: say('1 czerwona cebula', '1 red onion') },
      { ingredient: 'pepper', grams: 150, measure: say('1 papryka', '1 pepper') },
      { ingredient: 'garlic', grams: 8, measure: say('2 ząbki', '2 cloves') },
      { ingredient: 'oil', grams: 15, measure: say('1,5 łyżki', '1.5 tbsp') },
      { ingredient: 'mozzarellaLight', grams: 60, measure: say('pół kulki', 'half a ball') },
      { ingredient: 'spices', grams: 4, measure: say('papryka, oregano, tymianek, chili', 'paprika, oregano, thyme, chilli') },
      { ingredient: 'lemon', grams: 10, measure: say('limonka do podania', 'lime to serve') },
    ],
    steps: [
      say(
        'Podsmaż cebulę, paprykę i czosnek na oliwie, dodaj mięso i przyprawy i smaż, aż się zrumieni.',
        'Fry the onion, pepper and garlic in the oil, add the mince and spices and cook until browned.',
      ),
      say(
        'Dodaj batata w kostce i pomidory, przykryj i duś 20 minut, aż batat zmięknie.',
        'Add the diced sweet potato and the tomatoes, cover and simmer for 20 minutes until the sweet potato is soft.',
      ),
      say(
        'Rozłóż mozzarellę, przykryj na 2–3 minuty, żeby się roztopiła. Podawaj z limonką.',
        'Lay the mozzarella on top and cover for 2–3 minutes to melt. Serve with lime.',
      ),
    ],
  },
  {
    id: 'kotleciki-z-lososia',
    name: say('Kotleciki z łososia z papryką i koperkiem', 'Salmon patties with pepper and dill'),
    kind: 'obiad',
    minutes: 25,
    servings: 2,
    tool: say('Blender i patelnia', 'Blender and frying pan'),
    description: say(
      'Świeży łosoś krótko zmiksowany z koperkiem i czosnkiem, z chrupiącą papryką – kotleciki gotowe w kwadrans.',
      'Fresh salmon pulsed with dill and garlic, with crunchy pepper – patties ready in a quarter of an hour.',
    ),
    items: [
      { ingredient: 'salmonFillet', grams: 350, measure: say('350 g bez skóry', '350 g, skinned') },
      { ingredient: 'pepper', grams: 120, measure: say('1 mała papryka', '1 small pepper') },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'dill', grams: 10, measure: say('pęczek', 'a bunch') },
      { ingredient: 'garlic', grams: 6, measure: say('2 ząbki', '2 cloves') },
      { ingredient: 'oil', grams: 10, measure: say('1 łyżka', '1 tbsp') },
    ],
    steps: [
      say(
        'Zmiksuj krótko pokrojonego łososia z jajkiem, koperkiem, czosnkiem, solą i pieprzem – zostaw kawałki.',
        'Pulse the chopped salmon briefly with the egg, dill, garlic, salt and pepper – keep some texture.',
      ),
      say(
        'Wmieszaj drobno pokrojoną paprykę i uformuj 6 płaskich kotlecików.',
        'Stir in the finely diced pepper and shape 6 flat patties.',
      ),
      say(
        'Smaż na rozgrzanym oleju po 3 minuty z każdej strony.',
        'Fry in the hot oil for 3 minutes on each side.',
      ),
    ],
  },
  {
    id: 'lodeczki-z-lososiem',
    name: say('Łódeczki z łososiem i warzywami', 'Salmon parcels with vegetables'),
    kind: 'obiad',
    minutes: 40,
    servings: 2,
    tool: say('Papier do pieczenia i piekarnik', 'Baking paper and oven'),
    description: say(
      'Łosoś w musztardowo-cytrynowej marynacie upieczony na cukinii, pieczarkach i papryce w łódeczkach z papieru.',
      'Salmon in a mustard and lemon marinade, baked on courgette, mushrooms and pepper in baking paper boats.',
    ),
    items: [
      { ingredient: 'salmonFillet', grams: 350, measure: say('2 kawałki', '2 pieces') },
      { ingredient: 'zucchini', grams: 200, measure: say('1 mała cukinia', '1 small courgette') },
      { ingredient: 'mushrooms', grams: 150, measure: say('6 pieczarek', '6 mushrooms') },
      { ingredient: 'pepper', grams: 100, measure: say('pół dużej papryki', 'half a large pepper') },
      { ingredient: 'oil', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'lemon', grams: 10, measure: say('sok z ćwiartki', 'juice of a quarter') },
      { ingredient: 'garlic', grams: 6, measure: say('2 ząbki', '2 cloves') },
      { ingredient: 'spices', grams: 3, measure: say('łyżeczka musztardy, sól, pieprz', 'a teaspoon of mustard, salt, pepper') },
    ],
    steps: [
      say(
        'Uformuj z papieru dwie łódeczki, rozłóż w nich pokrojone warzywa, skrop połową oliwy i dopraw.',
        'Fold two boats out of baking paper, fill them with the sliced vegetables, drizzle with half the oil and season.',
      ),
      say(
        'Wymieszaj resztę oliwy z musztardą, cytryną i czosnkiem, posmaruj łososia i połóż na warzywach.',
        'Mix the rest of the oil with the mustard, lemon and garlic, brush it over the salmon and lay it on the vegetables.',
      ),
      say('Piecz 22–25 minut w 190°C.', 'Bake for 22–25 minutes at 190°C.'),
    ],
  },
  {
    id: 'proteinowa-pizza-na-ciescie-z-serka-wiejskiego',
    name: say('Proteinowa pizza na cieście z serka wiejskiego', 'Protein pizza on a cottage cheese base'),
    kind: 'obiad',
    minutes: 40,
    tool: say('Piekarnik i blender', 'Oven and blender'),
    description: say(
      'Cienkie ciasto z serka wiejskiego i jajka, z sosem pomidorowym, wędliną z kurczaka i lekkim serem.',
      'A thin base of cottage cheese and egg, topped with tomato sauce, chicken ham and light cheese.',
    ),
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
          'ok. 3 łyżki sosu (albo do smaku)',
          'about 3 tbsp sauce (or to taste)',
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
          '30 g sera light (np. ser piórko)',
          '30 g light cheese (e.g. a light slicing cheese)',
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
    id: 'strogonow-z-makaronem-z-ciecierzycy',
    name: say('Strogonow z makaronem z ciecierzycy', 'Chickpea-pasta beef stroganoff meal prep'),
    kind: 'obiad',
    minutes: 50,
    servings: 5,
    tool: say('Duży rondel', 'Large pot'),
    description: say(
      'Chuda wołowina z pieczarkami w kremowym sosie ze skyru, podana z makaronem z ciecierzycy – na pięć pudełek.',
      'Lean beef and mushrooms in a creamy skyr sauce over chickpea pasta – enough for five boxes.',
    ),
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
    id: 'kurczak-alfredo-z-brokulem',
    name: say('Kurczak alfredo z brokułem', 'Chicken alfredo with broccoli meal prep'),
    kind: 'obiad',
    minutes: 40,
    servings: 5,
    tool: say('Patelnia i garnek', 'Pan and pot'),
    description: say(
      'Pierś z kurczaka w lekkim sosie z mleka, serka i twarogu, z makaronem i brokułami – pięć pudełek.',
      'Chicken breast in a light sauce of milk, cream cheese and cottage cheese, with pasta and broccoli – five boxes.',
    ),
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
    id: 'nalesnikowa-lazania-ze-szpinakiem',
    name: say('Naleśnikowa lazania ze szpinakiem', 'Crepe lasagna with spinach and beef'),
    kind: 'obiad',
    minutes: 100,
    servings: 12,
    tool: say('Piekarnik i patelnia', 'Oven and pan'),
    description: say(
      'Białkowe naleśniki przełożone sosem z chudej wołowiny i trzema serami ze szpinakiem, zapiekane pod mozzarellą.',
      'Protein crepes layered with lean beef sauce and a three-cheese spinach filling, baked under mozzarella.',
    ),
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
  {
    id: 'calzone-z-kurczaka-ze-szpinakiem-i-serkiem',
    name: say('Calzone z kurczaka ze szpinakiem i serkiem', 'Chicken spinach cottage calzone'),
    kind: 'obiad',
    minutes: 45,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Zamiast ciasta spód z mielonego kurczaka, składany nad szpinakiem i serkiem wiejskim.',
      'Minced chicken in place of dough, folded over spinach and cottage cheese.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 200, measure: say('mielona pierś', 'minced breast') },
      {
        ingredient: 'spices',
        grams: 6,
        measure: say('cebula i czosnek granulowane, włoskie zioła', 'onion and garlic powder, Italian herbs'),
      },
      { ingredient: 'parmesan', grams: 15 },
      { ingredient: 'oil', grams: 1 },
      { ingredient: 'garlic', grams: 6, measure: say('2 ząbki', '2 cloves') },
      { ingredient: 'spinach', grams: 60, measure: say('2 garście', '2 handfuls') },
      { ingredient: 'lemon', grams: 10, measure: say('sok z cytryny', 'lemon juice') },
      { ingredient: 'cottage', grams: 180 },
      { ingredient: 'passata', grams: 50, measure: say('sos pomidorowy do maczania', 'tomato sauce for dipping') },
      { ingredient: 'saltPepper', grams: 2 },
    ],
    steps: [
      say(
        'Wymieszaj mięso z przyprawami i parmezanem, uformuj płaski placek na blasze.',
        'Mix the mince with the seasoning and parmesan and press into a flat round on a tray.',
      ),
      say(
        'Podsmaż czosnek na oleju, dodaj szpinak i sok z cytryny, przestudź i wymieszaj z serkiem.',
        'Soften the garlic in the oil, add the spinach and lemon juice, cool and fold in the cottage cheese.',
      ),
      say(
        'Nałóż nadzienie na połowę placka, złóż drugą połową i dociśnij brzegi.',
        'Pile the filling on half the round, fold over and press the edge shut.',
      ),
      say(
        'Piecz 25–30 minut w 200°C. Podawaj z sosem pomidorowym.',
        'Bake 25–30 minutes at 200°C. Serve with the tomato sauce.',
      ),
    ],
  },
  {
    id: 'pizza-na-spodzie-z-mielonego-kurczaka',
    name: say('Pizza na spodzie z mielonego kurczaka', 'Chicken crust pizza'),
    kind: 'obiad',
    minutes: 50,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Spód z mięsa, jajek i parmezanu zamiast ciasta, z sosem i serem na wierzchu.',
      'A base of mince, egg and parmesan instead of dough, topped with sauce and cheese.',
    ),
    items: [
      { ingredient: 'turkeyMince', grams: 450, measure: say('mielony kurczak lub indyk', 'minced chicken or turkey') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'parmesan', grams: 50 },
      {
        ingredient: 'spices',
        grams: 4,
        measure: say('czosnek granulowany, włoskie zioła', 'garlic powder, Italian herbs'),
      },
      { ingredient: 'saltPepper', grams: 3 },
      { ingredient: 'passata', grams: 120, measure: say('sos do pizzy', 'pizza sauce') },
      { ingredient: 'mozzarellaLight', grams: 100 },
    ],
    steps: [
      say(
        'Wymieszaj mięso z jajkami, parmezanem i przyprawami.',
        'Mix the mince with the eggs, parmesan and seasoning.',
      ),
      say(
        'Rozprowadź cienko na blasze z papierem i piecz 25 minut w 200°C.',
        'Press thin on a lined tray and bake 25 minutes at 200°C.',
      ),
      say('Posmaruj sosem, posyp mozzarellą.', 'Spread with the sauce and scatter the mozzarella.'),
      say('Piecz jeszcze 10 minut w 220°C.', 'Bake 10 more minutes at 220°C.'),
    ],
  },
  {
    id: 'makaron-z-kurczakiem-fajita-z-jednej-blachy',
    name: say('Makaron z kurczakiem fajita z jednej blachy', 'One-tray creamy chicken fajita pasta'),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Naczynie do zapiekania i piekarnik', 'Baking dish and oven'),
    description: say(
      'Makaron, kurczak, papryka i serek w sosie pomidorowym zapiekane razem, na koniec z mozzarellą.',
      'Pasta, chicken, peppers and cream cheese in a tomato sauce baked together and finished with mozzarella.',
    ),
    items: [
      {
        ingredient: 'wholemealPasta',
        grams: 200,
        measure: say('200 g makaronu (pełnoziarnisty)', '200 g pasta (wholemeal)'),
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
      { ingredient: 'onion', grams: 110, measure: say('1 cebula', '1 onion') },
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
        grams: 12,
        measure: say('4 łyżeczki czosnku z pasty', '4 tsp garlic paste'),
      },
      {
        ingredient: 'cannedTomatoes',
        grams: 400,
        measure: say('1 puszka pomidorów', '1 tin chopped tomatoes'),
      },
      {
        ingredient: 'water',
        grams: 100,
        measure: say('100 ml wody', '100 ml water'),
      },
    ],
    steps: [
      say(
        'Pokrój kurczaka, cebulę i paprykę, wymieszaj w naczyniu z przyprawą fajita.',
        'Cut the chicken, onion and peppers and toss them in a dish with fajita seasoning.',
      ),
      say(
        'Dodaj surowy makaron, pomidory, wodę, czosnek i serek, wymieszaj i przykryj.',
        'Add the dry pasta, tomatoes, water, garlic and cream cheese, stir and cover.',
      ),
      say(
        'Piecz w 190°C, aż makaron i kurczak będą gotowe, mniej więcej 35 minut.',
        'Bake at 190°C until the pasta and chicken are done, roughly 35 minutes.',
      ),
      say(
        'Posyp mozzarellą i zapiekaj jeszcze kilka minut.',
        'Scatter the mozzarella over and bake a few minutes more.',
      ),
    ],
  },
  {
    id: 'ziemniaczana-miska-z-kurczakiem-i-jajkami',
    name: say('Ziemniaczana miska z kurczakiem i jajkami', 'Potato bowl with chicken and eggs'),
    kind: 'obiad',
    minutes: 40,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Rozgnieciony ziemniak jako spód, a na nim kurczak, warzywa, jajka i ser – całość z jednej miski.',
      'Mashed potato as the base, topped with chicken, vegetables, eggs and cheese – all from one bowl.',
    ),
    items: [
      { ingredient: 'potato', grams: 200 },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'chickenFillet', grams: 100, measure: say('100 g surowego', '100 g raw') },
      { ingredient: 'onion', grams: 40 },
      {
        ingredient: 'tomato',
        grams: 75,
        measure: say('garść pomidorków koktajlowych', 'a handful of cherry tomatoes'),
      },
      { ingredient: 'mozzarellaLight', grams: 25, measure: say('mozzarella (lekka)', 'mozzarella (light)') },
      { ingredient: 'saltPepper', grams: 1 },
    ],
    steps: [
      say(
        'Ziemniaki w kostce podgrzewaj w mikrofalówce około 8 minut, aż będą miękkie, i rozgnieć w żaroodpornej misce.',
        'Microwave the diced potatoes for about 8 minutes until soft, then mash them in an ovenproof bowl.',
      ),
      say(
        'Dodaj pokrojonego kurczaka, cebulę i pomidorki, dopraw solą i pieprzem.',
        'Add the diced chicken, onion and tomatoes and season.',
      ),
      say(
        'Wbij jajka, posyp serem i piecz w 190°C około 25 minut, aż kurczak będzie ugotowany.',
        'Crack in the eggs, scatter the cheese and bake at 190°C for about 25 minutes until the chicken is cooked through.',
      ),
    ],
  },
  {
    id: 'kieszonka-pizzowa-z-kurczaka',
    name: say('Kieszonka pizzowa z kurczaka', 'Chicken pizza pocket'),
    kind: 'obiad',
    minutes: 30,
    tool: say('Piekarnik', 'Oven'),
    description: say(
      'Spód z mielonej piersi kurczaka zamiast ciasta, z sosem i serem złożony w kieszonkę.',
      'A ground chicken crust instead of dough, folded over sauce and cheese into a pocket.',
    ),
    items: [
      { ingredient: 'chickenFillet', grams: 225, measure: say('225 g mielonej piersi', '225 g ground breast') },
      {
        ingredient: 'spices',
        grams: 3,
        measure: say('czosnek granulowany, włoskie zioła', 'garlic powder, Italian herbs'),
      },
      { ingredient: 'saltPepper', grams: 1 },
      { ingredient: 'passata', grams: 60, measure: say('60 ml', '60 ml') },
      { ingredient: 'mozzarellaLight', grams: 35, measure: say('lekka mozzarella', 'light mozzarella') },
      { ingredient: 'parmesan', grams: 25 },
      { ingredient: 'oil', grams: 3, measure: say('½ łyżeczki', '½ tsp') },
    ],
    steps: [
      say('Wymieszaj mięso z przyprawami, solą i pieprzem.', 'Mix the meat with the seasonings, salt and pepper.'),
      say(
        'Rozprowadź cienko na blasze z papierem natłuszczonym olejem i piecz w 200°C około 10 minut, aż spód stężeje.',
        'Spread it thin on an oiled, lined tray and bake at 200°C for about 10 minutes until the base sets.',
      ),
      say(
        'Posmaruj połowę passatą, posyp serami i piecz jeszcze 5 minut.',
        'Spread half with passata, add the cheeses and bake 5 minutes more.',
      ),
      say('Złóż drugą połowę na wierzch jak kieszonkę i pokrój.', 'Fold the other half over like a pocket and slice.'),
    ],
  },
  {
    id: 'miska-tzatziki-z-kurczakiem',
    name: say('Miska tzatziki z kurczakiem', 'Chicken tzatziki bowl'),
    kind: 'obiad',
    minutes: 20,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Domowe tzatziki ze skyru, ogórek, cebula i kurczak – lekki posiłek z dużą porcją białka.',
      'Homemade skyr tzatziki, cucumber, onion and chicken – a light meal with plenty of protein.',
    ),
    items: [
      { ingredient: 'cucumber', grams: 250, measure: say('1 ogórek', '1 cucumber') },
      { ingredient: 'onion', grams: 60, measure: say('½ czerwonej cebuli', '½ red onion') },
      { ingredient: 'skyr', grams: 160 },
      { ingredient: 'garlic', grams: 5, measure: say('1 ząbek', '1 clove') },
      { ingredient: 'lemon', grams: 15, measure: say('sok z cytryny', 'lemon juice') },
      { ingredient: 'oil', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      {
        ingredient: 'chickenFillet',
        grams: 200,
        measure: say('ok. 150 g ugotowanej piersi', 'about 150 g cooked breast'),
      },
      { ingredient: 'saltPepper', grams: 1 },
    ],
    steps: [
      say('Ugotuj lub upiecz pierś z kurczaka i pokrój ją w kostkę.', 'Cook or roast the chicken breast and dice it.'),
      say(
        'Wymieszaj skyr z przeciśniętym czosnkiem, sokiem z cytryny, oliwą, solą i pieprzem – to tzatziki.',
        'Stir the skyr with crushed garlic, lemon juice, oil, salt and pepper to make the tzatziki.',
      ),
      say(
        'Ułóż w misce ogórek, cebulę i kurczaka, polej tzatziki.',
        'Arrange the cucumber, onion and chicken in a bowl and spoon the tzatziki over.',
      ),
    ],
  },
  {
    id: 'miska-sniadaniowa-z-batatem-i-kurczakiem',
    name: say('Miska śniadaniowa z batatem i kurczakiem', 'Sweet potato brunch bowl'),
    kind: 'obiad',
    minutes: 35,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Rozgnieciony batat jako spód, na nim jajka, serek wiejski, kurczak i warzywa, zapieczone razem.',
      'Mashed sweet potato as the base with eggs, cottage cheese, chicken and vegetables baked together.',
    ),
    items: [
      { ingredient: 'sweetPotato', grams: 170 },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'cottage', grams: 75 },
      {
        ingredient: 'chickenFillet',
        grams: 80,
        measure: say('ok. 60 g ugotowanego kurczaka', 'about 60 g cooked chicken'),
      },
      { ingredient: 'onion', grams: 20, measure: say('czerwona cebula', 'red onion') },
      { ingredient: 'spinach', grams: 20 },
      { ingredient: 'pepper', grams: 20, measure: say('czerwona papryka', 'red pepper') },
      { ingredient: 'mozzarellaLight', grams: 10, measure: say('lekki ser żółty', 'light cheese') },
    ],
    steps: [
      say(
        'Podgrzej batata w mikrofalówce do miękkości i rozgnieć w żaroodpornej misce.',
        'Microwave the sweet potato until soft and mash it in an ovenproof bowl.',
      ),
      say(
        'Dodaj jajka, serek, kurczaka i drobno pokrojone warzywa, dopraw czosnkiem, solą i pieprzem.',
        'Add the eggs, cottage cheese, chicken and finely chopped vegetables, and season with garlic, salt and pepper.',
      ),
      say('Posyp serem i piecz w 180°C około 20 minut.', 'Top with the cheese and bake at 180°C for about 20 minutes.'),
    ],
  },
  {
    id: 'wrapy-caesar-z-kurczakiem',
    name: say('Wrapy Caesar z kurczakiem', 'Chopped chicken Caesar wraps'),
    kind: 'obiad',
    minutes: 30,
    tool: say('Frytkownica', 'Air fryer'),
    servings: 4,
    description: say(
      'Siekany kurczak z chrupiącym bekonem i sałatą w jogurtowym sosie Caesar.',
      'Chopped chicken with crisp bacon and lettuce in a yoghurt Caesar sauce.',
    ),
    items: [
      {
        ingredient: 'wholemealTortilla',
        grams: 200,
        measure: say('4 wrapy', '4 wraps'),
      },
      {
        ingredient: 'chicken',
        grams: 500,
        measure: say('500 g ugotowanego kurczaka', '500 g cooked chicken'),
      },
      {
        ingredient: 'turkeyBacon',
        grams: 160,
        measure: say('8 medalionów z bekonu (ok. 160 g)', '8 bacon medallions (about 160 g)'),
      },
      {
        ingredient: 'pekingCabbage',
        grams: 200,
        measure: say('200 g sałaty (zamiennik: kapusta pekińska)', '200 g lettuce (stand-in: Chinese cabbage)'),
      },
      { ingredient: 'tomato', grams: 150 },
      {
        ingredient: 'skyr',
        grams: 150,
        measure: say('jogurt grecki 0%', 'fat-free Greek yoghurt'),
      },
      { ingredient: 'lightMayo', grams: 25 },
      {
        ingredient: 'lemon',
        grams: 10,
        measure: say('sok z cytryny', 'lemon juice'),
      },
      {
        ingredient: 'soySauce',
        grams: 10,
        measure: say('sos Worcestershire (zamiennik: sos sojowy)', 'Worcestershire (stand-in: soy sauce)'),
      },
      {
        ingredient: 'spices',
        grams: 3,
        measure: say('czosnek granulowany, sól, pieprz', 'garlic powder, salt, pepper'),
      },
    ],
    steps: [
      say('Upiecz kurczaka i bekon we frytkownicy do zrumienienia.', 'Air-fry the chicken and bacon until browned.'),
      say('Posiekaj je razem z sałatą i pomidorami.', 'Chop them together with the lettuce and tomatoes.'),
      say(
        'Wymieszaj jogurt z majonezem, sokiem z cytryny i sosem oraz przyprawami.',
        'Stir the yoghurt with the mayo, lemon juice, sauce and seasonings.',
      ),
      say('Połącz z sosem i zawiń w 4 wrapy.', 'Toss with the sauce and roll into 4 wraps.'),
    ],
  },
  {
    id: 'zapiekany-kurczak-pesto-z-ryzem',
    name: say('Zapiekany kurczak pesto z ryżem', 'Creamy pesto chicken and rice bake'),
    kind: 'obiad',
    minutes: 50,
    tool: say('Piekarnik', 'Oven'),
    description: say(
      'Kurczak, ryż i szpinak zapieczone w jogurtowo-pesto sosie z suszonymi pomidorami.',
      'Chicken, rice and spinach baked in a yoghurt-pesto sauce with sun-dried tomatoes.',
    ),
    items: [
      { ingredient: 'chicken', grams: 200 },
      {
        ingredient: 'rice',
        grams: 50,
        measure: say('ryż długoziarnisty', 'long grain rice'),
      },
      {
        ingredient: 'oil',
        grams: 6,
        measure: say('ok. 15 g pesto: oliwa + parmezan', 'about 15 g pesto: oil + parmesan'),
      },
      { ingredient: 'parmesan', grams: 3 },
      {
        ingredient: 'skyr',
        grams: 60,
        measure: say('jogurt grecki light', 'low-fat Greek yoghurt'),
      },
      {
        ingredient: 'sundriedTomato',
        grams: 15,
        measure: say('3 suszone pomidory', '3 sun-dried tomatoes'),
      },
      {
        ingredient: 'spinach',
        grams: 40,
        measure: say('garść szpinaku', 'a handful of spinach'),
      },
      {
        ingredient: 'onion',
        grams: 40,
        measure: say('½ małej czerwonej cebuli', '½ small red onion'),
      },
      {
        ingredient: 'water',
        grams: 80,
        measure: say('80 ml bulionu', '80 ml stock'),
      },
    ],
    steps: [
      say('Wymieszaj jogurt z pesto i bulionem.', 'Mix the yoghurt with the pesto and stock.'),
      say(
        'W naczyniu do zapiekania połącz kurczaka, ryż, cebulę, szpinak i suszone pomidory.',
        'In a baking dish combine the chicken, rice, onion, spinach and sun-dried tomatoes.',
      ),
      say('Polej sosem i przykryj folią.', 'Pour over the sauce and cover with foil.'),
      say(
        'Piecz w 180°C przez 40–50 minut, aż ryż zmięknie, a kurczak będzie ugotowany.',
        'Bake at 180°C for 40–50 minutes until the rice is tender and the chicken cooked.',
      ),
    ],
  },
  {
    id: 'kurczak-pesto-z-ryzem-na-kilka-dni',
    name: say('Kurczak pesto z ryżem na kilka dni', 'Chicken pesto meal-prep bowl'),
    kind: 'obiad',
    minutes: 60,
    tool: say('Piekarnik', 'Oven'),
    servings: 4,
    description: say(
      'Kurczak i ryż w jogurtowo-pesto sosie ze szpinakiem, upieczone w jednym naczyniu.',
      'Chicken and rice in a yoghurt-pesto sauce with spinach, baked in one dish.',
    ),
    items: [
      { ingredient: 'rice', grams: 250 },
      {
        ingredient: 'chicken',
        grams: 1000,
        measure: say('1 kg kurczaka w kostce', '1 kg diced chicken'),
      },
      {
        ingredient: 'oil',
        grams: 40,
        measure: say('100 g pesto: oliwa, parmezan i orzechy', '100 g pesto: oil, parmesan and nuts'),
      },
      { ingredient: 'parmesan', grams: 20 },
      { ingredient: 'nuts', grams: 8 },
      {
        ingredient: 'skyr',
        grams: 320,
        measure: say('jogurt grecki light', 'low-fat Greek yoghurt'),
      },
      { ingredient: 'spinach', grams: 140 },
      {
        ingredient: 'onion',
        grams: 100,
        measure: say('1 czerwona cebula', '1 red onion'),
      },
      {
        ingredient: 'water',
        grams: 500,
        measure: say('500 ml bulionu', '500 ml stock'),
      },
      {
        ingredient: 'sundriedTomato',
        grams: 150,
        measure: say('na wierzch', 'for the top'),
      },
    ],
    steps: [
      say('Wymieszaj jogurt z pesto i bulionem.', 'Mix the yoghurt with the pesto and stock.'),
      say(
        'W głębokim naczyniu połącz ryż, kurczaka, szpinak i cebulę, polej sosem.',
        'In a deep dish combine the rice, chicken, spinach and onion and pour over the sauce.',
      ),
      say(
        'Ułóż na wierzchu suszone pomidory i przykryj folią.',
        'Top with the sun-dried tomatoes and cover with foil.',
      ),
      say(
        'Piecz w 180°C około 45 minut, potem odkryj i dopiecz 10–15 minut.',
        'Bake at 180°C for about 45 minutes, then uncover and bake another 10–15 minutes.',
      ),
    ],
  },
  {
    id: 'domowy-kebab-z-mielonej-wolowiny',
    name: say('Domowy kebab z mielonej wołowiny', 'Homemade oven doner'),
    kind: 'obiad',
    minutes: 50,
    servings: 4,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Mięso zblendowane na gładką masę i upieczone w bloku, które kroi się w cienkie plastry jak w budce.',
      'Mince blended into a smooth paste, baked as a block and sliced thin like at a kebab stand.',
    ),
    items: [
      {
        ingredient: 'leanBeef',
        grams: 500,
        measure: say('500 g mielonej wołowiny', '500 g beef mince'),
      },
      { ingredient: 'onion', grams: 150, measure: say('1 cebula', '1 onion') },
      { ingredient: 'skyr', grams: 15, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'oil', grams: 14, measure: say('1 łyżka', '1 tbsp') },
    ],
    steps: [
      say(
        'Zetrzyj cebulę i zblenduj ją z mięsem, jogurtem, olejem i przyprawami na gładką pastę.',
        'Grate the onion and blend it with the mince, yoghurt, oil and spices into a smooth paste.',
      ),
      say('Uformuj z masy zbity wałek lub bochenek.', 'Shape the paste into a tight loaf.'),
      say('Piecz w mocno nagrzanym piekarniku, aż się całkiem zetnie.', 'Bake in a hot oven until fully set.'),
      say(
        'Pokrój w bardzo cienkie plastry i podaj z surówką i sosem.',
        'Slice very thin and serve with salad and sauce.',
      ),
    ],
  },
  {
    id: 'szaszlyki-z-kurczaka-w-tortilli-z-tzatziki',
    name: say('Szaszłyki z kurczaka w tortilli z tzatziki', 'Chicken tortilla skewers with tzatziki'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Miska i frytkownica powietrzna', 'Bowl and air fryer'),
    description: say(
      'Mielony kurczak z jogurtem rozsmarowany na tortilli, zwinięty i upieczony na patyku.',
      'Minced chicken with yoghurt spread on a tortilla, rolled up and cooked on a skewer.',
    ),
    items: [
      {
        ingredient: 'turkeyMince',
        grams: 454,
        measure: say('ok. 450 g mielonego mięsa drobiowego', 'about 450 g minced poultry'),
      },
      {
        ingredient: 'ketoTortilla',
        grams: 180,
        measure: say('4 tortille niskowęglowodanowe', '4 low-carb tortillas'),
      },
      {
        ingredient: 'carrot',
        grams: 80,
        measure: say('1 marchewka', '1 carrot'),
      },
      {
        ingredient: 'onion',
        grams: 105,
        measure: say('½ cebuli do mięsa i trochę do sosu', '½ onion for the meat and a little for the sauce'),
      },
      { ingredient: 'garlic', grams: 9, measure: say('1 łyżka', '1 tbsp') },
      {
        ingredient: 'skyr',
        grams: 240,
        measure: say('połowa do mięsa, połowa do sosu', 'half for the meat, half for the sauce'),
      },
      {
        ingredient: 'cucumber',
        grams: 100,
        measure: say('starty ogórek', 'grated cucumber'),
      },
      {
        ingredient: 'lemon',
        grams: 10,
        measure: say('odrobina soku', 'a squeeze of juice'),
      },
    ],
    steps: [
      say(
        'Wymieszaj mięso z jogurtem, startą marchewką, cebulą, czosnkiem, koperkiem i przyprawami.',
        'Mix the meat with half the yoghurt, grated carrot, onion, garlic, dill and spices.',
      ),
      say(
        'Rozsmaruj masę cienko na tortillach i ciasno zwiń.',
        'Spread the mixture thinly over the tortillas and roll up tightly.',
      ),
      say(
        'Nadzieje rolki na patyki i piecz we frytkownicy, aż mięso się zetnie.',
        'Skewer the rolls and air fry until the meat is cooked through.',
      ),
      say(
        'Do sosu wymieszaj resztę jogurtu z ogórkiem, cebulą, cytryną i czosnkiem.',
        'For the sauce, stir the remaining yoghurt with the cucumber, onion, lemon and garlic.',
      ),
    ],
  },
  {
    id: 'zapiekany-makaron-z-feta-i-kurczakiem',
    name: say('Zapiekany makaron z fetą i kurczakiem', 'Feta and chicken pasta bake'),
    kind: 'obiad',
    minutes: 50,
    servings: 4,
    tool: say('Blacha i garnek', 'Baking tray and pot'),
    description: say(
      'Pomidorki, feta i kurczak pieką się razem na blasze, a potem wszystko trafia do makaronu.',
      'Tomatoes, feta and chicken roast together on one tray, then everything is tossed through the pasta.',
    ),
    items: [
      { ingredient: 'oil', grams: 28, measure: say('30 ml', '30 ml') },
      {
        ingredient: 'tomato',
        grams: 500,
        measure: say('pomidorki koktajlowe', 'cherry tomatoes'),
      },
      { ingredient: 'feta', grams: 200, measure: say('1 kostka', '1 block') },
      {
        ingredient: 'chickenFillet',
        grams: 600,
        measure: say('3 piersi', '3 breasts'),
      },
      { ingredient: 'garlic', grams: 20, measure: say('pół główki', '½ head') },
      {
        ingredient: 'wholemealPasta',
        grams: 200,
        measure: say('suchy', 'dry'),
      },
      { ingredient: 'parmesan', grams: 70, measure: say('starty', 'grated') },
    ],
    steps: [
      say(
        'Na blasze ułóż pomidorki, fetę, kurczaka i czosnek, polej oliwą i dopraw solą, pieprzem i wędzoną papryką.',
        'On a tray put the tomatoes, feta, chicken and garlic, drizzle with oil and season with salt, pepper and smoked paprika.',
      ),
      say(
        'Piecz, aż kurczak będzie gotowy, a pomidorki popękają.',
        'Roast until the chicken is cooked and the tomatoes burst.',
      ),
      say('Ugotuj makaron al dente.', 'Cook the pasta al dente.'),
      say(
        'Rozdrobnij kurczaka i fetę, wymieszaj z makaronem, bazylią i parmezanem.',
        'Shred the chicken, mash the feta and toss with the pasta, basil and parmesan.',
      ),
    ],
  },
  {
    id: 'kapusta-jak-makaron-w-kremowym-sosie',
    name: say('Kapusta „jak makaron” w kremowym sosie', 'Creamy cabbage pasta'),
    kind: 'obiad',
    minutes: 20,
    servings: 1,
    tool: say('Patelnia', 'Pan'),
    description: say(
      'Paski kapusty udają makaron, a sos z białek, jajka i jogurtu robi z nich kremowe danie.',
      'Cabbage ribbons stand in for pasta, and a sauce of whites, egg and yoghurt makes it creamy.',
    ),
    items: [
      {
        ingredient: 'whiteCabbage',
        grams: 280,
        measure: say('mała kapusta', 'a small cabbage'),
      },
      { ingredient: 'eggWhites', grams: 100 },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'skyr',
        grams: 90,
        measure: say('jogurt grecki 0%', '0% Greek yoghurt'),
      },
    ],
    steps: [
      say(
        'Pokrój kapustę w cienkie paski i gotuj lub smaż, aż zmięknie.',
        'Slice the cabbage into thin ribbons and cook until soft.',
      ),
      say(
        'Zdejmij z ognia i wlej białka z jajkiem, mieszając, żeby się zetnęły w sos.',
        'Take off the heat and stir in the whites and egg so they set into a sauce.',
      ),
      say(
        'Wmieszaj jogurt, dopraw solą i pieprzem, ewentualnie posyp parmezanem.',
        'Stir in the yoghurt, season and add parmesan if you like.',
      ),
    ],
  },
  {
    id: 'lazania-z-batatow-z-indykiem',
    name: say('Lazania z batatów z indykiem', 'Sweet potato and turkey lasagna'),
    kind: 'obiad',
    minutes: 90,
    servings: 8,
    tool: say('Naczynie do zapiekania', 'Baking dish'),
    description: say(
      'Cienkie plastry batata zamiast makaronu, między nimi mięsny sos i krem z serka wiejskiego.',
      'Thin sweet potato slices instead of pasta, layered with a meaty sauce and a cottage cheese cream.',
    ),
    items: [
      {
        ingredient: 'sweetPotato',
        grams: 450,
        measure: say('2 duże', '2 large'),
      },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'cottage', grams: 450 },
      { ingredient: 'parmesan', grams: 100 },
      {
        ingredient: 'turkeyMince',
        grams: 907,
        measure: say('ok. 900 g', 'about 900 g'),
      },
      { ingredient: 'onion', grams: 200, measure: say('1 duża', '1 large') },
      {
        ingredient: 'tomato',
        grams: 500,
        measure: say('4 pomidory', '4 tomatoes'),
      },
      { ingredient: 'garlic', grams: 10, measure: say('3 ząbki', '3 cloves') },
      { ingredient: 'mushrooms', grams: 185 },
    ],
    steps: [
      say(
        'Usmaż mięso z cebulą, czosnkiem i pieczarkami, dodaj pomidory i przyprawy i duś do zgęstnienia.',
        'Brown the meat with the onion, garlic and mushrooms, add the tomatoes and spices and simmer until thick.',
      ),
      say(
        'Zmiksuj serek wiejski z jajkami i połową parmezanu.',
        'Blend the cottage cheese with the eggs and half the parmesan.',
      ),
      say(
        'Układaj warstwami: bataty, sos mięsny, krem, i tak dalej, na koniec posyp resztą parmezanu.',
        'Layer sweet potato, meat sauce and cream, repeating, and finish with the rest of the parmesan.',
      ),
      say('Piecz pod przykryciem, potem odkryj, żeby się zarumieniło.', 'Bake covered, then uncovered to brown.'),
    ],
  },
  {
    id: 'kurczak-z-feta-i-batatami-z-piekarnika',
    name: say('Kurczak z fetą i batatami z piekarnika', 'Baked feta chicken with sweet potato'),
    kind: 'obiad',
    minutes: 55,
    servings: 4,
    tool: say('Blacha do pieczenia', 'Baking tray'),
    description: say(
      'Pierś z kurczaka, bataty, brokuły i ciecierzyca pieczone razem pod kruszoną fetą – obiad na kilka dni.',
      'Chicken breast, sweet potato, broccoli and chickpeas roasted together under crumbled feta – dinner for several days.',
    ),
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
    id: 'kremowy-makaron-bbq-z-kurczakiem-z-jednej-blachy',
    name: say('Kremowy makaron BBQ z kurczakiem z jednej blachy', 'One-tray creamy BBQ chicken pasta'),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Blacha lub naczynie do zapiekania', 'Baking tray or dish'),
    description: say(
      'Makaron, kurczak i warzywa w sosie pomidorowo-BBQ z serkiem light, zapiekane pod mozzarellą.',
      'Pasta, chicken and vegetables in a tomato and BBQ sauce with light cream cheese, baked under mozzarella.',
    ),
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
    id: 'zapiekany-makaron-z-kurczakiem-jedna-porcja',
    name: say('Zapiekany makaron z kurczakiem (jedna porcja)', 'High-protein mac and cheese bake (single serving)'),
    kind: 'obiad',
    minutes: 30,
    servings: 1,
    tool: say('Małe naczynie żaroodporne', 'Small ovenproof dish'),
    description: say(
      'Mała porcja makaronu z kurczakiem w kremowym sosie z serka light, zapieczona pod mozzarellą.',
      'A single portion of pasta and chicken in a creamy light-cheese sauce, baked under mozzarella.',
    ),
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
    id: 'lazania-z-wolowina-i-warzywami',
    name: say('Lazania z wołowiną i warzywami', 'Loaded beef and veggie lasagna'),
    kind: 'obiad',
    minutes: 70,
    servings: 4,
    tool: say('Naczynie do zapiekania', 'Baking dish'),
    description: say(
      'Warstwy sosu z chudą wołowiną, cukinią i pieczarkami oraz kremu z serka wiejskiego i parmezanu.',
      'Layers of lean beef, courgette and mushroom sauce and a cottage cheese and parmesan cream.',
    ),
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
    id: 'duszona-kapusta-z-mielona-wolowina',
    name: say('Duszona kapusta z mieloną wołowiną', 'Viral dirty cabbage'),
    kind: 'obiad',
    minutes: 40,
    servings: 4,
    tool: say('Duża patelnia lub garnek', 'Large pan or pot'),
    description: say(
      'Mielona wołowina duszona z kapustą, papryką i koncentratem w bulionie – sycący obiad z jednego garnka.',
      'Beef mince stewed with cabbage, peppers and tomato paste in broth – a filling one-pot dinner.',
    ),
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
        measure: say('1 łyżka mąki ziemniaczanej', '1 tbsp potato starch'),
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
    id: 'nuggetsy-z-kurczaka-w-platkach-kukurydzianych',
    name: say('Nuggetsy z kurczaka w płatkach kukurydzianych', 'Chicken nuggets in a corn flake crust'),
    kind: 'obiad',
    minutes: 35,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Paski piersi w skyrze z jajkiem i chrupiącej skorupce z płatków – pieczone, bez smażenia.',
      'Chicken strips in a skyr-and-egg coat and a crunchy flake crust – baked, not fried.',
    ),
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
    id: 'pizza-na-spodzie-z-serka-wiejskiego-z-kurczakiem',
    name: say('Pizza na spodzie z serka wiejskiego z kurczakiem', 'Cottage cheese pizza with chicken'),
    kind: 'obiad',
    minutes: 60,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Spód z serka wiejskiego, jajek i odrobiny mąki, na nim kurczak, przecier i dwa sery – duża blacha białka.',
      'A base of cottage cheese, eggs and a little flour topped with chicken, passata and two cheeses – a tray of protein.',
    ),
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
    id: 'salatka-z-kurczakiem-i-dressingiem-z-awokado',
    name: say('Sałatka z kurczakiem i dressingiem z awokado', 'Chicken salad with avocado dressing'),
    kind: 'obiad',
    minutes: 20,
    tool: say('Patelnia lub air fryer, miska', 'Pan or air fryer, bowl'),
    description: say(
      'Kurczak z warzywami, fasolą i kukurydzą pod kremowym dressingiem z awokado i jogurtu.',
      'Chicken with vegetables, beans and sweetcorn under a creamy avocado-and-yoghurt dressing.',
    ),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 150,
        measure: say('150 g piersi', '150 g breast'),
      },
      {
        ingredient: 'tomato',
        grams: 150,
        measure: say('150 g pomidora', '150 g tomato'),
      },
      {
        ingredient: 'cucumber',
        grams: 200,
        measure: say('200 g ogórka', '200 g cucumber'),
      },
      {
        ingredient: 'beans',
        grams: 100,
        measure: say('100 g fasoli z puszki', '100 g canned beans'),
      },
      {
        ingredient: 'cornCanned',
        grams: 60,
        measure: say('60 g kukurydzy', '60 g sweetcorn'),
      },
      {
        ingredient: 'pepper',
        grams: 100,
        measure: say('100 g papryki', '100 g pepper'),
      },
      {
        ingredient: 'pekingCabbage',
        grams: 40,
        measure: say(
          '2 garście sałaty (liczone jak kapusta pekińska)',
          '2 handfuls of lettuce (counted as Chinese cabbage)',
        ),
      },
      {
        ingredient: 'avocado',
        grams: 50,
        measure: say('50 g awokado', '50 g avocado'),
      },
      {
        ingredient: 'skyr',
        grams: 30,
        measure: say('30 g jogurtu (liczone jak skyr)', '30 g yoghurt (counted as skyr)'),
      },
    ],
    steps: [
      say(
        'Pokrój kurczaka w kostkę, dopraw papryką i solą, po czym usmaż lub upiecz.',
        'Dice the chicken, season with paprika and salt and fry or bake it.',
      ),
      say(
        'Pokrój warzywa w kostkę i wymieszaj z fasolą, kukurydzą i sałatą.',
        'Dice the vegetables and toss with the beans, sweetcorn and lettuce.',
      ),
      say(
        'Rozgnieć awokado z jogurtem, solą i pieprzem na dressing.',
        'Mash the avocado with the yoghurt, salt and pepper into a dressing.',
      ),
      say(
        'Ułóż kurczaka na warzywach i polej dressingiem.',
        'Put the chicken on the vegetables and spoon over the dressing.',
      ),
    ],
  },
  {
    id: 'makaron-z-kurczakiem-cukinia-i-szpinakiem',
    name: say('Makaron z kurczakiem, cukinią i szpinakiem', 'Pasta with chicken, courgette and spinach'),
    kind: 'obiad',
    minutes: 30,
    tool: say('Garnek i patelnia', 'Pot and pan'),
    description: say(
      'Mała porcja makaronu z kurczakiem, cukinią i szpinakiem w lekkim serkowym sosie.',
      'A small portion of pasta with chicken, courgette and spinach in a light cheesy sauce.',
    ),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 120,
        measure: say('120 g piersi', '120 g breast'),
      },
      {
        ingredient: 'wholemealPasta',
        grams: 50,
        measure: say('50 g makaronu (sucha waga)', '50 g dry pasta'),
      },
      {
        ingredient: 'zucchini',
        grams: 200,
        measure: say('200 g cukinii', '200 g courgette'),
      },
      {
        ingredient: 'spinach',
        grams: 100,
        measure: say('100 g szpinaku mrożonego', '100 g frozen spinach'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 50,
        measure: say('50 g lekkiego serka', '50 g light cream cheese'),
      },
      {
        ingredient: 'oil',
        grams: 5,
        measure: say('5 g oliwy', '5 g olive oil'),
      },
    ],
    steps: [
      say('Ugotuj makaron al dente.', 'Cook the pasta al dente.'),
      say(
        'Podsmaż kurczaka z cukinią na oliwie, aż mięso się zrumieni.',
        'Fry the chicken with the courgette in the oil until the meat browns.',
      ),
      say(
        'Dodaj szpinak i serek i mieszaj, aż powstanie sos.',
        'Add the spinach and cream cheese and stir into a sauce.',
      ),
      say('Połącz z makaronem, dopraw solą i pieprzem.', 'Toss with the pasta and season with salt and pepper.'),
    ],
  },
  {
    id: 'makaron-z-kurczakiem-i-cukinia-w-kremowym-sosie',
    name: say('Makaron z kurczakiem i cukinią w kremowym sosie', 'Creamy pasta with chicken and courgette'),
    kind: 'obiad',
    minutes: 35,
    tool: say('Piekarnik lub air fryer, garnek', 'Oven or air fryer, pot'),
    description: say(
      'Pieczony kurczak z cukinią i makaronem w sosie z serka kremowego.',
      'Roasted chicken and courgette with pasta in a cream-cheese sauce.',
    ),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 175,
        measure: say('175 g piersi', '175 g breast'),
      },
      {
        ingredient: 'zucchini',
        grams: 300,
        measure: say('300 g cukinii', '300 g courgette'),
      },
      {
        ingredient: 'wholemealPasta',
        grams: 60,
        measure: say('60 g makaronu', '60 g pasta'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 90,
        measure: say(
          '90 g serka kremowego (liczone jak serek light)',
          '90 g cream cheese (counted as light cream cheese)',
        ),
      },
    ],
    steps: [
      say(
        'Pokrój kurczaka i cukinię w kostkę i dopraw solą i pieprzem.',
        'Dice the chicken and courgette and season with salt and pepper.',
      ),
      say(
        'Piecz kurczaka około 20 minut w 190°C w piekarniku lub air fryerze, cukinię dołóż pod koniec.',
        'Roast the chicken about 20 minutes at 190°C in the oven or air fryer, adding the courgette near the end.',
      ),
      say(
        'Ugotuj makaron i wymieszaj z kurczakiem, cukinią i serkiem, aż powstanie kremowy sos.',
        'Cook the pasta and stir it with the chicken, courgette and cream cheese into a creamy sauce.',
      ),
    ],
  },
  {
    id: 'nuggetsy-z-kurczaka-z-ziemniakami-i-szparagami',
    name: say('Nuggetsy z kurczaka z ziemniakami i szparagami', 'Chicken nuggets with potatoes and asparagus'),
    kind: 'obiad',
    minutes: 90,
    servings: 4,
    tool: say('Piekarnik i dwie blachy', 'Oven and two trays'),
    description: say(
      'Kawałki piersi w chrupiącej panierce z płatków, do tego pieczone ziemniaki i szparagi – obiad na cztery porcje.',
      'Chicken breast pieces in a crunchy flake coating, with roasted potatoes and asparagus – dinner for four.',
    ),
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
    id: 'kurczak-ze-szpinakiem-w-sosie-skyrowym',
    name: say('Kurczak ze szpinakiem w sosie skyrowym', 'Chicken with spinach in a skyr sauce'),
    kind: 'obiad',
    minutes: 30,
    servings: 4,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Kawałki piersi duszone ze szpinakiem i cebulą, zalane skyrem zamiast śmietany.',
      'Chicken pieces simmered with spinach and onion, with skyr instead of cream.',
    ),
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
    id: 'zapiekanka-z-indykiem-ziemniakami-i-pieczarkami',
    name: say('Zapiekanka z indykiem, ziemniakami i pieczarkami', 'Turkey, potato and mushroom bake'),
    kind: 'obiad',
    minutes: 50,
    servings: 4,
    tool: say('Piekarnik i naczynie żaroodporne', 'Oven and a baking dish'),
    description: say(
      'Ziemniaki z mielonym indykiem i pieczarkami zapieczone pod sosem ze skyru, serka i śmietanki.',
      'Potatoes with turkey mince and mushrooms baked under a sauce of skyr, cream cheese and cream.',
    ),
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
    id: 'tortille-z-indykiem-papryka-i-sosem-skyrowym',
    name: say('Tortille z indykiem, papryką i sosem skyrowym', 'Turkey and pepper tortillas with a skyr sauce'),
    kind: 'obiad',
    minutes: 40,
    servings: 8,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Osiem zwijanych tortilli z indykiem, papryką i kukurydzą oraz sosem z skyru i serka – do spakowania na kilka dni. Ostrzej wyjdzie ze srirachą zamiast sweet chilli.',
      'Eight rolled tortillas with turkey, peppers and corn and a skyr and cream cheese sauce, for packing for several days. For more heat use sriracha instead of sweet chilli.',
    ),
    items: [
      {
        ingredient: 'turkeyFillet',
        grams: 1000,
        measure: say('1 kg piersi z indyka', '1 kg turkey breast'),
      },
      {
        ingredient: 'wholemealTortilla',
        grams: 480,
        measure: say('8 tortilli (po 60 g)', '8 tortillas (60 g each)'),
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
    id: 'makaron-z-indykiem-w-passacie-z-mozzarella',
    name: say('Makaron z indykiem w passacie z mozzarellą', 'Pasta with turkey in passata and mozzarella'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Duża patelnia lub garnek', 'Large pan or pot'),
    description: say(
      'Indyk z cebulą i czosnkiem w sosie z passaty, z makaronem, serkiem i mozzarellą.',
      'Turkey with onion and garlic in a passata sauce, with pasta, cream cheese and mozzarella.',
    ),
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
    id: 'tortille-z-kurczakiem-i-brokulem-na-wynos',
    name: say('Tortille z kurczakiem i brokułem na wynos', 'Chicken and broccoli tortillas to take away'),
    kind: 'obiad',
    minutes: 40,
    servings: 8,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Kurczak z brokułami i dwoma serami zwinięty w tortille z czosnkowym sosem skyrowym – osiem porcji do pudełek.',
      'Chicken with broccoli and two cheeses rolled in tortillas with a garlic skyr sauce – eight portions for boxes.',
    ),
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
        measure: say('8 tortilli (po 60 g)', '8 tortillas (60 g each)'),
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
    id: 'kurczak-z-papryka-i-dwoma-serami-do-tortilli',
    name: say('Kurczak z papryką i dwoma serami do tortilli', 'Chicken with peppers and two cheeses for tortillas'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Farsz do tortilli z kurczaka, papryki i cebuli w sosie z serka i sera. Tortille nie są wliczone w wartości – dolicz je osobno.',
      'A tortilla filling of chicken, peppers and onion in a cream cheese and cheese sauce. Tortillas are not included in the numbers – add them separately.',
    ),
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
    id: 'makaron-z-kurczakiem-w-pomidorach-i-serze-z-jednej-patelni',
    name: say(
      'Makaron z kurczakiem w pomidorach i serze z jednej patelni',
      'One-pan chicken pasta in tomatoes and cheese',
    ),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Duża patelnia z pokrywką', 'Large pan with a lid'),
    description: say(
      'Makaron gotuje się prosto w sosie pomidorowym z kurczakiem, a na końcu rozpuszczają się w nim serek i mozzarella.',
      'The pasta cooks straight in the tomato sauce with chicken, and a cream cheese and mozzarella melt into it at the end.',
    ),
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
    id: 'tortille-z-kurczakiem-i-mozzarella-z-piekarnika',
    name: say('Tortille z kurczakiem i mozzarellą z piekarnika', 'Oven chicken and mozzarella tortillas'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Piekarnik i patelnia', 'Oven and frying pan'),
    description: say(
      'Farsz z kurczaka, papryki i cebuli zapieczony, potem tortille z mozzarellą zrumienione na patelni, z sosem skyrowym.',
      'A filling of chicken, peppers and onion baked, then tortillas with mozzarella browned in a pan, with a skyr sauce.',
    ),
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
        measure: say('4 placki tortilli (po 60 g)', '4 tortillas (60 g each)'),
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
    id: 'kurczak-z-makaronem-w-sosie-bbq-z-mozzarella',
    name: say('Kurczak z makaronem w sosie BBQ z mozzarellą', 'Chicken pasta in BBQ sauce with mozzarella'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Duża patelnia z pokrywką', 'Large pan with a lid'),
    description: say(
      'Danie z jednej patelni: makaron gotowany w bulionie z kurczakiem, warzywami i sosem BBQ, na końcu skyr i mozzarella. Sezam na wierzch jest pominięty.',
      'A one-pan dish: pasta cooked in stock with chicken, vegetables and BBQ sauce, with skyr and mozzarella at the end. The sesame topping is left out.',
    ),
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
    id: 'zapiekanka-ziemniaczana-z-kurczakiem-bbq-w-sosie-skyrowo-pomidorowym',
    name: say(
      'Zapiekanka ziemniaczana z kurczakiem BBQ w sosie skyrowo-pomidorowym',
      'Potato bake with BBQ chicken in a skyr and tomato sauce',
    ),
    kind: 'obiad',
    minutes: 60,
    servings: 4,
    tool: say('Piekarnik i naczynie żaroodporne', 'Oven and a baking dish'),
    description: say(
      'Plastry ziemniaków pod marynowanym kurczakiem, sosem ze skyru i passaty oraz serem.',
      'Potato slices under marinated chicken, a skyr and passata sauce and cheese.',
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
    id: 'zapiekane-burgery-z-szarpanym-kurczakiem',
    name: say('Zapiekane burgery z szarpanym kurczakiem', 'Baked pulled-chicken burgers'),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Garnek, patelnia i piekarnik', 'Pot, frying pan and oven'),
    description: say(
      'Szarpany kurczak w passacie z papryką na bułkach z serem, sosem i kapustą pekińską, zapieczone krótko.',
      'Pulled chicken in passata with peppers on rolls with cheese, sauce and Chinese cabbage, briefly baked.',
    ),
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
          '4 bułki mleczne (po 60 g, mogą być zwykłe)',
          '4 milk rolls (60 g each, plain ones work too)',
        ),
      },
      {
        ingredient: 'cheeseLight',
        grams: 120,
        measure: say(
          '6 plasterków sera proteinowego (po 20 g)',
          '6 slices protein cheese (20 g each)',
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
    id: 'kurczak-z-serem-i-pomidorami-w-bulionie',
    name: say('Kurczak z serem i pomidorami w bulionie', 'Chicken with cheese and tomatoes in stock'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Garnek lub głęboka patelnia', 'Pot or deep pan'),
    description: say(
      'Kurczak duszony z pomidorami w bulionie, z serkiem i serem na koniec.',
      'Chicken simmered with tomatoes in stock, with cream cheese and cheese at the end.',
    ),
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
        measure: say('100 g sera (np. cheddar)', '100 g cheese (e.g. cheddar)'),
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
    id: 'salatka-z-kurczakiem-jajkami-i-makaronem-orzo',
    name: say('Sałatka z kurczakiem, jajkami i makaronem orzo', 'Chicken, egg and orzo salad'),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Garnek i patelnia', 'Pot and frying pan'),
    description: say(
      'Pokrojony kurczak, jajka na twardo i warzywa z odrobiną makaronu w sosie ze skyru i majonezu. Makaron to 200 g ugotowanego, czyli ok. 80 g suchego.',
      'Chopped chicken, hard-boiled eggs and vegetables with a little pasta in a skyr and mayonnaise dressing. The pasta is 200 g cooked, about 80 g dry.',
    ),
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
    id: 'zapiekane-mielone-z-indyka-z-ziemniakami-i-sosem-skyrowym',
    name: say(
      'Zapiekane mielone z indyka z ziemniakami i sosem skyrowym',
      'Baked turkey mince with potatoes and a skyr sauce',
    ),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Piekarnik i naczynie żaroodporne', 'Oven and a baking dish'),
    description: say(
      'Ziemniaki zapieczone z mielonym indykiem, jajkami i serem, podane z sosem skyrowo-czosnkowym.',
      'Potatoes baked with turkey mince, eggs and cheese, served with a skyr and garlic sauce.',
    ),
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
    id: 'kurczak-z-frytkami-z-piekarnika-serem-i-surowka',
    name: say('Kurczak z frytkami z piekarnika, serem i surówką', 'Chicken with oven chips, cheese and slaw'),
    kind: 'obiad',
    minutes: 35,
    servings: 1,
    tool: say('Piekarnik i patelnia', 'Oven and frying pan'),
    description: say(
      'Kurczak z lekkim cheddarem, frytki i surówka z kapusty pekińskiej z pomidorkami, do tego sos ketchupowo-majonezowy. Frytki policzone jak ziemniaki.',
      'Chicken with light cheddar, chips and a Chinese cabbage and tomato slaw with a ketchup and mayonnaise sauce. The chips are counted as potatoes.',
    ),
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
    id: 'mielony-kurczak-w-pomidorach-z-ryzem-i-serami',
    name: say('Mielony kurczak w pomidorach z ryżem i serami', 'Minced chicken in tomatoes with rice and cheeses'),
    kind: 'obiad',
    minutes: 40,
    servings: 3,
    tool: say('Patelnia i garnek', 'Frying pan and pot'),
    description: say(
      'Mielona pierś z jajkiem w sosie z pomidorów, z dwoma serami i serkiem, podana z ryżem.',
      'Minced breast with an egg in a tomato sauce, with two cheeses and a cream cheese, served with rice.',
    ),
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
];
