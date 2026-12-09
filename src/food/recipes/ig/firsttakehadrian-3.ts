import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Dishes from the Instagram series "Hype or Hoax" (firsttakehadrian), batch 3. Amounts follow the
 * posts (US measures converted to grams) and are mapped to this app's ingredients; only dishes that
 * pass THE RULE on typical values are here. Every word is written here.
 */
export const IG_FIRSTTAKEHADRIAN_3_RECIPES: Recipe[] = [
  {
    id: 'ig-firsttake-3-doner-z-piekarnika',
    name: say('Domowy kebab z mielonej wołowiny', 'Homemade oven doner'),
    kind: 'obiad',
    minutes: 50,
    servings: 4,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Mięso zblendowane na gładką masę i upieczone w bloku, które kroi się w cienkie plastry jak w budce.',
      'Mince blended into a smooth paste, baked as a block and sliced thin like at a kebab stand.',
    ),
    inspiredBy: instagram('Homemade Doner Kebab', 'DcbiPhlCbPD'),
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
    id: 'ig-firsttake-3-szaszlyki-kurczak-tzatziki',
    name: say('Szaszłyki z kurczaka w tortilli z tzatziki', 'Chicken tortilla skewers with tzatziki'),
    kind: 'obiad',
    minutes: 35,
    servings: 4,
    tool: say('Miska i frytkownica powietrzna', 'Bowl and air fryer'),
    description: say(
      'Mielony kurczak z jogurtem rozsmarowany na tortilli, zwinięty i upieczony na patyku.',
      'Minced chicken with yoghurt spread on a tortilla, rolled up and cooked on a skewer.',
    ),
    inspiredBy: instagram('Air-Fryer Chicken Skewers with Tzatziki', 'DcgsffaimDt'),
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
    id: 'ig-firsttake-3-salatka-z-lososiem',
    name: say('Sałatka z łososiem i awokado', 'Salmon and avocado salad'),
    kind: 'slone',
    minutes: 10,
    servings: 1,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Rozdrobniony łosoś w kremowym sosie jogurtowym z cytryną, awokado i ogórkiem.',
      'Flaked salmon in a creamy lemon yoghurt dressing with avocado and cucumber.',
    ),
    inspiredBy: instagram('High Protein Salmon Salad', 'Dcoa9nTifSn'),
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
    id: 'ig-firsttake-3-makaron-z-fety-kurczak',
    name: say('Zapiekany makaron z fetą i kurczakiem', 'Feta and chicken pasta bake'),
    kind: 'obiad',
    minutes: 50,
    servings: 4,
    tool: say('Blacha i garnek', 'Baking tray and pot'),
    description: say(
      'Pomidorki, feta i kurczak pieką się razem na blasze, a potem wszystko trafia do makaronu.',
      'Tomatoes, feta and chicken roast together on one tray, then everything is tossed through the pasta.',
    ),
    inspiredBy: instagram('Easy High Protein Feta & Chicken Pasta Bake', 'DcrAGkcNKpg'),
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
    id: 'ig-firsttake-3-zapiekanka-losos-jajka',
    name: say('Zapiekanka z łososiem, szpinakiem i jajkami', 'Salmon, spinach and egg bake'),
    kind: 'slone',
    minutes: 30,
    servings: 1,
    tool: say('Naczynie do zapiekania', 'Baking dish'),
    description: say(
      'Pojedyncza porcja łososia ze szpinakiem zalana jajkami z mlekiem i upieczona.',
      'A single portion of salmon and spinach set in an egg and milk custard and baked.',
    ),
    inspiredBy: instagram('Simple Salmon Bake', 'DdRoVxaqlXW'),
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
    id: 'ig-firsttake-3-chlebek-z-tunczyka',
    name: say('Chlebek z tuńczyka i jajek', 'Tuna and egg loaf'),
    kind: 'slone',
    minutes: 40,
    servings: 2,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Prawie sam tuńczyk: z jajkami i odrobiną proszku do pieczenia tworzy zwarty chlebek na kanapki.',
      'Almost pure tuna: with eggs and a little baking powder it sets into a firm sandwich loaf.',
    ),
    inspiredBy: instagram('Protein Tuna Bread', 'Ddoy-oHCKlH'),
    items: [
      {
        ingredient: 'tuna',
        grams: 224,
        measure: say('2 puszki, odsączone', '2 cans, drained'),
      },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
    ],
    steps: [
      say(
        'Zblenduj tuńczyka z jajkami i łyżeczką proszku do pieczenia.',
        'Blend the tuna with the eggs and a teaspoon of baking powder.',
      ),
      say('Przelej do małej formy wyłożonej papierem.', 'Pour into a small lined tin.'),
      say(
        'Piecz, aż będzie jędrny i lekko zrumieniony, ostudź i pokrój.',
        'Bake until firm and lightly golden, cool and slice.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-cytrynowe-nalesniki',
    name: say('Cytrynowe naleśniki proteinowe', 'Lemon protein pancakes'),
    kind: 'miska',
    minutes: 20,
    servings: 1,
    tool: say('Blender i patelnia', 'Blender and pan'),
    description: say(
      'Płatki, serek wiejski i białka zblendowane z cytryną, podane z kremem jogurtowym.',
      'Oats, cottage cheese and egg whites blended with lemon, served with a yoghurt cream.',
    ),
    inspiredBy: instagram('Lemon Protein Pancakes', 'DdrWldSqLe3'),
    items: [
      { ingredient: 'oats', grams: 40 },
      { ingredient: 'cottage', grams: 150 },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'eggWhites', grams: 40 },
      {
        ingredient: 'lemon',
        grams: 15,
        measure: say('skórka i sok', 'zest and juice'),
      },
      {
        ingredient: 'skyr',
        grams: 125,
        measure: say('do kremu na wierzch', 'for the topping cream'),
      },
    ],
    steps: [
      say(
        'Zblenduj płatki, serek, jajko, białka, 1,5 łyżeczki proszku do pieczenia, wanilię i cytrynę.',
        'Blend the oats, cottage cheese, egg, whites, 1½ tsp baking powder, vanilla and lemon.',
      ),
      say('Smaż małe placki na suchej patelni po obu stronach.', 'Fry small pancakes on a dry pan on both sides.'),
      say(
        'Wymieszaj jogurt ze skórką, wanilią i słodzikiem i nałóż na placki.',
        'Stir the yoghurt with zest, vanilla and sweetener and spoon over the pancakes.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-zupa-brokulowa',
    name: say('Kremowa zupa brokułowa z jogurtem', 'Creamy broccoli yoghurt soup'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Garnek i blender', 'Pot and blender'),
    description: say(
      'Brokuły z cebulą zblendowane na gładko z jogurtem greckim, cytryną i odrobiną musztardy.',
      'Broccoli and onion blended smooth with Greek yoghurt, lemon and a touch of mustard.',
    ),
    inspiredBy: instagram('Fat Loss Broccoli Protein Soup', 'Dd9YJKhij-2'),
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
    id: 'ig-firsttake-3-pizza-na-kurczaku',
    name: say('Pizza na spodzie z mielonego kurczaka', 'Chicken-crust pizza'),
    kind: 'obiad',
    minutes: 40,
    servings: 1,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Spód z mielonego mięsa, jajek i parmezanu zamiast ciasta, z sosem i mozzarellą na wierzchu.',
      'A base of minced meat, eggs and parmesan instead of dough, topped with sauce and mozzarella.',
    ),
    inspiredBy: instagram('Chicken Crust Pizza', 'DeMzlH4iVdj'),
    items: [
      {
        ingredient: 'turkeyMince',
        grams: 450,
        measure: say('ok. 450 g mielonego kurczaka', 'about 450 g minced chicken'),
      },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      {
        ingredient: 'parmesan',
        grams: 50,
        measure: say('½ szklanki', '½ cup'),
      },
      {
        ingredient: 'passata',
        grams: 120,
        measure: say('sos pizza, ½ szklanki', 'pizza sauce, ½ cup'),
      },
      {
        ingredient: 'mozzarellaLight',
        grams: 110,
        measure: say('1 szklanka startej', '1 cup grated'),
      },
    ],
    steps: [
      say(
        'Wymieszaj mięso z jajkami, parmezanem, czosnkiem granulowanym i włoskimi ziołami.',
        'Mix the meat with the eggs, parmesan, garlic powder and Italian herbs.',
      ),
      say(
        'Rozciągnij masę cienko na papierze w kształt koła i podpiecz.',
        'Press the mixture thin into a round on baking paper and pre-bake.',
      ),
      say(
        'Posmaruj sosem, posyp mozzarellą i ewentualnie dodatkami.',
        'Spread with sauce, sprinkle with mozzarella and any extra toppings.',
      ),
      say('Zapiecz do roztopienia sera.', 'Bake until the cheese melts.'),
    ],
  },
  {
    id: 'ig-firsttake-3-zupa-feta-warzywa',
    name: say('Kremowa zupa z fetą i warzywami', 'Creamy feta and vegetable soup'),
    kind: 'slone',
    minutes: 35,
    servings: 4,
    tool: say('Garnek i blender', 'Pot and blender'),
    description: say(
      'Warzywa ugotowane w bulionie i zblendowane z serkiem wiejskim i fetą do kremowej konsystencji.',
      'Vegetables simmered in stock and blended with cottage cheese and feta until creamy.',
    ),
    inspiredBy: instagram('Creamy High-Protein Feta & Veg Soup', 'Dee1xz0CCLA'),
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
    id: 'ig-firsttake-3-miska-ogorek-kurczak',
    name: say('Miska z ogórkiem, kurczakiem i jogurtem', 'Cucumber, chicken and yoghurt bowl'),
    kind: 'slone',
    minutes: 10,
    servings: 1,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Chrupiący ogórek z cebulą w czosnkowym jogurcie i dużą porcją kurczaka, gotowa do zabrania do pracy.',
      'Crunchy cucumber and onion in garlicky yoghurt with a big portion of chicken, ready to take to work.',
    ),
    inspiredBy: instagram('Cucumber chicken yogurt meal-prep bowl', 'DekAkKwCTtX'),
    items: [
      {
        ingredient: 'cucumber',
        grams: 250,
        measure: say('1 ogórek', '1 cucumber'),
      },
      {
        ingredient: 'onion',
        grams: 60,
        measure: say('½ czerwonej cebuli', '½ red onion'),
      },
      {
        ingredient: 'skyr',
        grams: 160,
        measure: say('jogurt grecki', 'Greek yoghurt'),
      },
      { ingredient: 'garlic', grams: 3, measure: say('1 ząbek', '1 clove') },
      { ingredient: 'lemon', grams: 15, measure: say('sok', 'juice') },
      { ingredient: 'oil', grams: 5.5, measure: say('6 ml', '6 ml') },
      {
        ingredient: 'chickenFillet',
        grams: 150,
        measure: say('ugotowana pierś', 'cooked breast'),
      },
    ],
    steps: [
      say('Pokrój ogórek i cebulę w kostkę.', 'Dice the cucumber and onion.'),
      say(
        'Wymieszaj jogurt z czosnkiem, cytryną, oliwą, solą i pieprzem.',
        'Stir the yoghurt with garlic, lemon, oil, salt and pepper.',
      ),
      say(
        'Połącz z warzywami i pokrojonym kurczakiem w misce.',
        'Combine with the vegetables and sliced chicken in a bowl.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-chipsy-z-cebuli',
    name: say('Chipsy z cebuli i parmezanu', 'Onion and parmesan chips'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Blacha i piekarnik', 'Tray and oven'),
    description: say(
      'Plastry cebuli oblepione parmezanem, pieczone na chrupko.',
      'Onion rings coated in parmesan and baked crisp.',
    ),
    inspiredBy: instagram('2-Ingredient Onion Ring Chips', 'DfAda0hNJk2'),
    items: [
      {
        ingredient: 'onion',
        grams: 150,
        measure: say('1 biała cebula', '1 white onion'),
      },
      { ingredient: 'parmesan', grams: 40 },
    ],
    steps: [
      say('Pokrój cebulę w cienkie krążki i rozdziel je.', 'Slice the onion into thin rings and separate them.'),
      say(
        'Obtocz w parmezanie z czosnkiem granulowanym, solą i pieprzem.',
        'Coat in parmesan with garlic powder, salt and pepper.',
      ),
      say(
        'Ułóż na blasze, spryskaj olejem i piecz do chrupkości.',
        'Spread on a tray, spray with oil and bake until crisp.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-szakszuka-szybka',
    name: say('Szybka szakszuka z białkami', 'Quick shakshuka with egg whites'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Pan'),
    description: say(
      'Pomidory duszone z cebulą i papryką, zalane jajkami i białkami i posypane serem.',
      'Tomatoes stewed with onion and pepper, set with eggs and whites and topped with cheese.',
    ),
    inspiredBy: instagram('10-Minute Shakshuka (tomato and egg skillet)', 'DfDBXw-txfe'),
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
    id: 'ig-firsttake-3-kieszonki-pizzowe',
    name: say('Chrupiące kieszonki pizzowe z tortilli', 'Crispy tortilla pizza pockets'),
    kind: 'slone',
    minutes: 25,
    servings: 4,
    tool: say('Frytkownica lub piekarnik', 'Air fryer or oven'),
    description: say(
      'Cienka tortilla złożona z sosem, wędliną i mozzarellą, zapieczona na chrupko.',
      'Thin tortilla folded around sauce, deli meat and mozzarella and baked crisp.',
    ),
    inspiredBy: instagram('Crispy Tortilla Pizza Pockets', 'DfVB_OgNbD8'),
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
    id: 'ig-firsttake-3-brownie-proteinowe',
    name: say('Blaszka brownie na białkach', 'Egg-white protein brownies'),
    kind: 'miska',
    minutes: 30,
    servings: 1,
    tool: say('Mikser i piekarnik', 'Mixer and oven'),
    description: say(
      'Ubite białka z kakao i odżywką czekoladową dają wilgotne brownie niemal bez tłuszczu.',
      'Whipped egg whites with cocoa and chocolate protein powder make a moist, nearly fat-free brownie.',
    ),
    inspiredBy: instagram('Whole Sheet Pan Brownies', 'DfcxjsfNRrw'),
    items: [
      {
        ingredient: 'eggWhites',
        grams: 200,
        measure: say('6 białek', '6 whites'),
      },
      { ingredient: 'cocoa', grams: 25 },
      {
        ingredient: 'whey',
        grams: 60,
        measure: say('czekoladowa odżywka', 'chocolate protein powder'),
      },
      { ingredient: 'milk', grams: 22, measure: say('1–2 łyżki', '1–2 tbsp') },
    ],
    steps: [
      say(
        'Ubij białka z kroplą soku z cytryny na sztywną pianę.',
        'Whip the whites with a few drops of lemon juice to stiff peaks.',
      ),
      say(
        'Delikatnie wmieszaj kakao, odżywkę, słodzik, proszek do pieczenia, mleko i wanilię.',
        'Fold in the cocoa, protein powder, sweetener, baking powder, milk and vanilla.',
      ),
      say('Wylej na blaszkę i piecz, aż środek się zetnie.', 'Pour into a tray and bake until the centre sets.'),
    ],
  },
  {
    id: 'ig-firsttake-3-chipsy-z-serka-wiejskiego',
    name: say('Chipsy z serka wiejskiego', 'Cottage cheese chips'),
    kind: 'slone',
    minutes: 40,
    servings: 2,
    tool: say('Blacha i piekarnik', 'Tray and oven'),
    description: say(
      'Serek wiejski rozsmarowany w kółka i upieczony na chrupkie chipsy.',
      'Cottage cheese spooned into rounds and baked into crisp chips.',
    ),
    inspiredBy: instagram('High-Protein Cottage Cheese Chips', 'Dfh5koaNeNz'),
    items: [{ ingredient: 'cottage', grams: 300 }],
    steps: [
      say('Wymieszaj serek z ulubionymi przyprawami.', 'Stir the cottage cheese with your favourite seasonings.'),
      say(
        'Nakładaj małe kopczyki na papier i spłaszcz w cienkie krążki.',
        'Spoon small mounds onto baking paper and flatten into thin rounds.',
      ),
      say(
        'Piecz, aż brzegi się zarumienią i chipsy staną się chrupkie.',
        'Bake until the edges brown and the chips turn crisp.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-3-makaron-z-kapusta',
    name: say('Kapusta „jak makaron” w kremowym sosie', 'Creamy cabbage pasta'),
    kind: 'obiad',
    minutes: 20,
    servings: 1,
    tool: say('Patelnia', 'Pan'),
    description: say(
      'Paski kapusty udają makaron, a sos z białek, jajka i jogurtu robi z nich kremowe danie.',
      'Cabbage ribbons stand in for pasta, and a sauce of whites, egg and yoghurt makes it creamy.',
    ),
    inspiredBy: instagram('Creamy Cabbage Pasta', 'DfuzfPpt9mw'),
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
    id: 'ig-firsttake-3-zupa-kalafiorowa-z-jogurtem',
    name: say('Kremowa zupa kalafiorowa z jogurtem', 'Creamy cauliflower yoghurt soup'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Garnek i blender', 'Pot and blender'),
    description: say(
      'Kalafior z cebulą i czosnkiem zblendowany z grecką bazą jogurtową na gęstą porcję.',
      'Cauliflower with onion and garlic blended with a thick Greek-yoghurt base for one big bowl.',
    ),
    inspiredBy: instagram('Creamy High-Protein Cauliflower Soup', 'DgA1T4_NkJD'),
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
    id: 'ig-firsttake-3-lazania-z-batatow',
    name: say('Lazania z batatów z indykiem', 'Sweet potato and turkey lasagna'),
    kind: 'obiad',
    minutes: 90,
    servings: 8,
    tool: say('Naczynie do zapiekania', 'Baking dish'),
    description: say(
      'Cienkie plastry batata zamiast makaronu, między nimi mięsny sos i krem z serka wiejskiego.',
      'Thin sweet potato slices instead of pasta, layered with a meaty sauce and a cottage cheese cream.',
    ),
    inspiredBy: instagram('Sweet Potato Lasagna', 'DgNuigFqxok'),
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
    id: 'ig-firsttake-3-chipsy-z-brokula',
    name: say('Chrupiące chipsy z brokułu i parmezanu', 'Crispy parmesan broccoli chips'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Blacha i piekarnik', 'Tray and oven'),
    description: say(
      'Różyczki brokułu w parmezanie, zapieczone do chrupkości.',
      'Broccoli florets coated in parmesan and roasted until crisp.',
    ),
    inspiredBy: instagram('Crispy Parmesan Broccoli Chips', 'DgQMN30N30S'),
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
    id: 'ig-firsttake-3-wrap-z-bialek-kurczak',
    name: say('Wrap z białek z kurczakiem i sosem koperkowym', 'Egg-white chicken wrap with dill sauce'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Pan'),
    description: say(
      'Zamiast tortilli cienki omlet z białek, zawinięty z kurczakiem, warzywami i jogurtowym sosem.',
      'A thin egg-white omelette stands in for the tortilla, wrapped around chicken, veg and yoghurt sauce.',
    ),
    inspiredBy: instagram('70g Protein Egg-White Chicken Wrap', 'DgVZNM-tgrt'),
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
];
