import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Dishes reworked from @firsttakehadrian's "Hype or Hoax" series (batch 2). The dish and its idea
 * come from the posts; the gram amounts (US measures converted), the swaps to this app's
 * ingredients and every word are written here.
 */
export const IG_FIRSTTAKEHADRIAN_2_RECIPES: Recipe[] = [
  {
    id: 'ig-firsttake-2-cheeseburger-tacos',
    name: say('Taco cheeseburgerowe', 'Cheeseburger tacos'),
    kind: 'slone',
    minutes: 15,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Mielona wołowina wciśnięta w małą tortillę, z serem i sosem – smak cheeseburgera bez bułki.',
      'Lean beef pressed onto a small tortilla, with cheese and sauce – a cheeseburger without the bun.',
    ),
    inspiredBy: instagram('Cheeseburger Tacos', 'DZxn1oQNIJR'),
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
    id: 'ig-firsttake-2-chipsy-z-serka',
    name: say('Chipsy z serka wiejskiego', 'Cottage cheese chips'),
    kind: 'slone',
    minutes: 30,
    tool: say('Piekarnik', 'Oven'),
    description: say(
      'Odsączony serek wiejski upieczony w chrupiące krążki o smaku soli i octu.',
      'Drained cottage cheese baked into crisp discs with a salt-and-vinegar edge.',
    ),
    inspiredBy: instagram('Salt & Vinegar Cottage Cheese Chips', 'DZz2PU1NPkb'),
    items: [
      { ingredient: 'cottage', grams: 200, measure: say('1 opakowanie', '1 tub') },
      { ingredient: 'chives', grams: 3, measure: say('garść szczypiorku', 'a pinch of chives') },
      { ingredient: 'saltPepper', grams: 1, measure: say('szczypta soli', 'a pinch of salt') },
    ],
    steps: [
      say(
        'Dokładnie odsącz serek na sitku, najlepiej dociskając papierowym ręcznikiem.',
        'Drain the cottage cheese well in a sieve, pressing with kitchen paper.',
      ),
      say(
        'Nakładaj łyżką małe krążki na blachę wyłożoną papierem i lekko spłaszcz.',
        'Spoon small rounds onto a lined tray and flatten them slightly.',
      ),
      say(
        'Piecz w 170°C, aż brzegi staną się złote i chrupiące, około 20 minut.',
        'Bake at 170°C until the edges are golden and crisp, about 20 minutes.',
      ),
      say(
        'Skrop odrobiną octu balsamicznego (opcjonalnie), posyp solą i szczypiorkiem.',
        'Drizzle with a little balsamic vinegar (optional), then add salt and chives.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-2-marchewkowe-ciasto-miska',
    name: say('Marchewkowa miska z piekarnika', 'Baked carrot cake bowl'),
    kind: 'miska',
    minutes: 30,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Białkowe ciasto marchewkowe w jednej formie, z jogurtem i orzechem na wierzchu.',
      'A protein carrot cake baked in one dish, topped with yoghurt and a nut.',
    ),
    inspiredBy: instagram('Protein Carrot Cake Bowls', 'DaDR2srCirh'),
    items: [
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'carrot', grams: 20, measure: say('2 łyżki startej marchewki', '2 tbsp grated carrot') },
      { ingredient: 'cinnamon', grams: 1, measure: say('½ łyżeczki', '½ tsp') },
      { ingredient: 'spices', grams: 1, measure: say('szczypta gałki muszkatołowej', 'a pinch of nutmeg') },
      { ingredient: 'skyr', grams: 50 },
      { ingredient: 'milk', grams: 35, measure: say('35 ml', '35 ml') },
      { ingredient: 'oats', grams: 35, measure: say('35 g zmielonych płatków', '35 g blitzed oats') },
      { ingredient: 'whey', grams: 25, measure: say('1 miarka wanilii', '1 scoop, vanilla') },
      { ingredient: 'zeroSyrup', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'proteinYogurt', grams: 50, measure: say('na wierzch', 'for the top') },
      { ingredient: 'nuts', grams: 3, measure: say('1 orzech', '1 nut') },
    ],
    steps: [
      say('Zmiel płatki w blenderze na mąkę.', 'Blitz the oats to a flour.'),
      say(
        'Wymieszaj jajko, skyr, mleko, przyprawy i syrop, potem dodaj mąkę owsianą i odżywkę.',
        'Mix the egg, skyr, milk, spices and syrup, then add the oat flour and the protein.',
      ),
      say(
        'Wlej ciasto do naczynia, wmieszaj połowę marchewki i piecz w 180°C około 20 minut.',
        'Pour the batter into a dish, stir in half the carrot and bake at 180°C for about 20 minutes.',
      ),
      say(
        'Po przestudzeniu posmaruj jogurtem, posyp resztą marchewki i połóż orzech.',
        'Once cooled, top with the yoghurt, the rest of the carrot and the nut.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-2-sernik-baskijski-skyr',
    name: say('Sernik baskijski ze skyru', 'Skyr Basque cheesecake'),
    kind: 'miska',
    minutes: 60,
    servings: 8,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Gładka masa ze skyru i jajek, upieczona na ciemno – trzy kawałki zamiast jednego ciężkiego sernika.',
      'A smooth skyr-and-egg batter baked dark – a light slice rather than a heavy cheesecake.',
    ),
    inspiredBy: instagram('3-Ingredient Basque Cheesecake', 'DZ75JbwMYq-'),
    items: [
      { ingredient: 'skyr', grams: 335, measure: say('335 g', '335 g') },
      { ingredient: 'egg', grams: 200, measure: say('4 jajka', '4 eggs') },
      { ingredient: 'potatoStarch', grams: 35, measure: say('35 g skrobi', '35 g starch') },
      { ingredient: 'raspberries', grams: 60, measure: say('garść owoców', 'a handful of berries') },
      { ingredient: 'zeroSyrup', grams: 30, measure: say('30 ml karmelu bez cukru', '30 ml sugar-free caramel') },
    ],
    steps: [
      say('Zmiksuj skyr, jajka i skrobię na gładką masę.', 'Blend the skyr, eggs and starch into a smooth batter.'),
      say(
        'Wlej do formy wyłożonej papierem do pieczenia, tak by brzegi papieru wystawały.',
        'Pour into a tin lined with baking paper, letting the paper stand above the rim.',
      ),
      say(
        'Piecz w 200°C około 30–35 minut, aż góra mocno się zrumieni, a środek jeszcze drży.',
        'Bake at 200°C for about 30–35 minutes, until the top is deeply brown and the centre still wobbles.',
      ),
      say('Wystudź, podawaj z owocami i karmelem bez cukru.', 'Cool, then serve with berries and sugar-free caramel.'),
    ],
  },
  {
    id: 'ig-firsttake-2-mus-czekoladowy-serek',
    name: say('Czekoladowy mus z serka wiejskiego', 'Cottage cheese chocolate mousse'),
    kind: 'miska',
    minutes: 5,
    tool: say('Blender', 'Blender'),
    description: say(
      'Serek wiejski zmiksowany z kakao na gładki mus – deser w pięć minut.',
      'Cottage cheese blended with cocoa into a smooth mousse – dessert in five minutes.',
    ),
    inspiredBy: instagram('Cottage Cheese Chocolate Mousse', 'DaN5PeOCeHq'),
    items: [
      { ingredient: 'cottage', grams: 175, measure: say('175 g', '175 g') },
      { ingredient: 'cocoa', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'sweetener', grams: 3, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Zmiksuj serek z kakao i słodzikiem, dolewając łyżkę mleka, jeśli masa jest za gęsta.',
        'Blend the cheese with the cocoa and sweetener, adding a spoonful of milk if too thick.',
      ),
      say('Miksuj do zupełnej gładkości – bez grudek.', 'Blend until completely smooth, with no lumps.'),
      say(
        'Przełóż do miseczki i schłódź. Na wierzch możesz położyć plasterki banana.',
        'Spoon into a bowl and chill. Banana slices on top are optional.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-2-chrupiace-paski-z-kurczaka',
    name: say('Chrupiące paski z kurczaka', 'Crispy chicken strips'),
    kind: 'slone',
    minutes: 25,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zmiksowana pierś z jajkami uformowana w paski – bardzo dużo białka i prawie zero węglowodanów.',
      'Chicken breast blended with eggs and shaped into strips – very high in protein, almost no carbs.',
    ),
    inspiredBy: instagram('Crispy High Protein Chicken Snack', 'DaSxempCdrj'),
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
    id: 'ig-firsttake-2-miska-nalesnikowa',
    name: say('Białkowa miska naleśnikowa', 'Protein pancake bowl'),
    kind: 'miska',
    minutes: 35,
    tool: say('Naczynie żaroodporne', 'Baking dish'),
    description: say(
      'Ciasto naleśnikowe z odżywką i skyrem, upieczone z owocami w jednym naczyniu.',
      'A pancake batter with protein powder and skyr, baked with fruit in a single dish.',
    ),
    inspiredBy: instagram('High Protein Pancake Bowl', 'DaVSG9Nih9L'),
    items: [
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'raspberries', grams: 100, measure: say('100 g owoców', '100 g berries') },
      { ingredient: 'skyr', grams: 100 },
      { ingredient: 'whey', grams: 30, measure: say('1 miarka', '1 scoop') },
      { ingredient: 'flour', grams: 30 },
      { ingredient: 'milk', grams: 70, measure: say('70 ml', '70 ml') },
    ],
    steps: [
      say(
        'Wymieszaj jajko, skyr, mleko, odżywkę, mąkę i pół łyżeczki proszku do pieczenia.',
        'Whisk the egg, skyr, milk, protein, flour and half a teaspoon of baking powder.',
      ),
      say('Wlej do naczynia i wmieszaj połowę owoców.', 'Pour into a dish and fold in half of the fruit.'),
      say('Piecz w 180°C około 25 minut.', 'Bake at 180°C for about 25 minutes.'),
      say('Połóż resztę owoców na wierzchu i jedz na ciepło.', 'Top with the remaining fruit and eat warm.'),
    ],
  },
  {
    id: 'ig-firsttake-2-miska-ziemniaczana-z-kurczakiem',
    name: say('Ziemniaczana miska z kurczakiem i jajkami', 'Potato bowl with chicken and eggs'),
    kind: 'obiad',
    minutes: 40,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Rozgnieciony ziemniak jako spód, a na nim kurczak, warzywa, jajka i ser – całość z jednej miski.',
      'Mashed potato as the base, topped with chicken, vegetables, eggs and cheese – all from one bowl.',
    ),
    inspiredBy: instagram('High Protein Potato & Chicken Bowl', 'DaseE1JioQF'),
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
    id: 'ig-firsttake-2-pizza-kieszonka-z-kurczaka',
    name: say('Kieszonka pizzowa z kurczaka', 'Chicken pizza pocket'),
    kind: 'obiad',
    minutes: 30,
    tool: say('Piekarnik', 'Oven'),
    description: say(
      'Spód z mielonej piersi kurczaka zamiast ciasta, z sosem i serem złożony w kieszonkę.',
      'A ground chicken crust instead of dough, folded over sauce and cheese into a pocket.',
    ),
    inspiredBy: instagram('Bikini Bod Pizza Pocket', 'DbOYnYoCCtk'),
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
    id: 'ig-firsttake-2-pasta-jajeczna-z-awokado',
    name: say('Pasta jajeczna ze skyrem i awokado', 'Egg salad spread with skyr and avocado'),
    kind: 'slone',
    minutes: 20,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Gotowane jajka rozgniecione z awokado i skyrem – gęsta pasta na kanapkę albo do łyżki.',
      'Boiled eggs mashed with avocado and skyr – a thick spread for sandwiches or the spoon.',
    ),
    inspiredBy: instagram('High Protein Egg Salad Spread', 'DbTeTuxCmIx'),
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
    id: 'ig-firsttake-2-miska-tzatziki-z-kurczakiem',
    name: say('Miska tzatziki z kurczakiem', 'Chicken tzatziki bowl'),
    kind: 'obiad',
    minutes: 20,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Domowe tzatziki ze skyru, ogórek, cebula i kurczak – lekki posiłek z dużą porcją białka.',
      'Homemade skyr tzatziki, cucumber, onion and chicken – a light meal with plenty of protein.',
    ),
    inspiredBy: instagram('Chicken Tzatziki Bowl', 'DbWCFt9iYUc'),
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
    id: 'ig-firsttake-2-shake-kawowy-waniliowy',
    name: say('Kawowy shake waniliowy', 'Vanilla coffee protein shake'),
    kind: 'shake',
    minutes: 3,
    tool: say('Blender', 'Blender'),
    description: say(
      'Mleko, waniliowy jogurt, odżywka i mocna kawa – zimny shake na śniadanie albo po treningu.',
      'Milk, vanilla yoghurt, protein and strong coffee – a cold shake for breakfast or after training.',
    ),
    inspiredBy: instagram('French Vanilla Coffee Protein Shake', 'DbdUiGACCsM'),
    items: [
      { ingredient: 'milk', grams: 240, measure: say('1 szklanka', '1 cup') },
      {
        ingredient: 'proteinYogurt',
        grams: 150,
        measure: say('1 kubeczek waniliowego jogurtu', '1 pot of vanilla yoghurt'),
      },
      { ingredient: 'whey', grams: 30, measure: say('1 miarka waniliowa', '1 vanilla scoop') },
      {
        ingredient: 'coffee',
        grams: 30,
        measure: say('2 łyżki kawy rozpuszczalnej (lub mocne espresso)', '2 tbsp instant coffee (or strong espresso)'),
      },
      { ingredient: 'ice', grams: 100, measure: say('garść lodu', 'a handful of ice') },
    ],
    steps: [
      say('Wsyp wszystko do blendera.', 'Put everything in the blender.'),
      say(
        'Miksuj około pół minuty, aż lód się rozdrobni i shake będzie gładki.',
        'Blend for about half a minute until the ice breaks down and it is smooth.',
      ),
      say('Przelej do szklanki i pij od razu.', 'Pour into a glass and drink straight away.'),
    ],
  },
  {
    id: 'ig-firsttake-2-salatka-ogorkowa-jogurtowa',
    name: say('Kremowa sałatka z ogórka i jogurtu', 'Creamy cucumber yoghurt salad'),
    kind: 'slone',
    minutes: 5,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Skyr z czosnkiem, cytryną i koperkiem na chrupiącym ogórku – lekka przekąska prawie bez tłuszczu.',
      'Skyr with garlic, lemon and dill over crunchy cucumber – a light snack with almost no fat.',
    ),
    inspiredBy: instagram('The Ultimate Creamy Crunchy Cucumber Salad', 'DboDhBQCgOx'),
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
    id: 'ig-firsttake-2-szpinakowa-quiche-z-feta',
    name: say('Szybka quiche ze szpinakiem i fetą', 'Quick spinach and feta quiche'),
    kind: 'slone',
    minutes: 25,
    tool: say('Naczynie żaroodporne', 'Baking dish'),
    description: say(
      'Tortilla zamiast ciasta, na niej szpinak, jajka i feta – jedna porcja prosto z piekarnika.',
      'A tortilla instead of pastry, with spinach, eggs and feta – one serving straight from the oven.',
    ),
    inspiredBy: instagram('Spinach & Feta Cheats Quiche', 'Db_NRITCH2Z'),
    items: [
      { ingredient: 'wholemealTortilla', grams: 50, measure: say('1 tortilla', '1 tortilla') },
      { ingredient: 'spinach', grams: 40, measure: say('garść młodego szpinaku', 'a handful of baby spinach') },
      { ingredient: 'egg', grams: 150, measure: say('3 jajka', '3 eggs') },
      { ingredient: 'feta', grams: 45 },
      { ingredient: 'saltPepper', grams: 1 },
    ],
    steps: [
      say('Wyłóż naczynie tortillą, tak by tworzyła miseczkę.', 'Line a dish with the tortilla so it forms a shell.'),
      say('Włóż szpinak, wbij jajka i posól, popieprz.', 'Add the spinach, crack in the eggs and season.'),
      say(
        'Pokrusz fetę na wierzch i piecz w 180°C około 15–20 minut, aż białko się zetnie.',
        'Crumble the feta on top and bake at 180°C for 15–20 minutes until the whites set.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-2-quiche-w-tortilli',
    name: say('Quiche w tortilli z serkiem wiejskim', 'Tortilla quiche with cottage cheese'),
    kind: 'slone',
    minutes: 40,
    servings: 4,
    tool: say('Forma i piekarnik', 'Tin and oven'),
    description: say(
      'Jajka z serkiem wiejskim, fetą i warzywami w tortilli – cztery porcje na kilka dni.',
      'Eggs with cottage cheese, feta and vegetables in a tortilla crust – four portions for the next few days.',
    ),
    inspiredBy: instagram('High Protein Tortilla Quiche', 'Da-gSo8iAhd'),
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
    id: 'ig-firsttake-2-miska-z-batatem-i-kurczakiem',
    name: say('Miska śniadaniowa z batatem i kurczakiem', 'Sweet potato brunch bowl'),
    kind: 'obiad',
    minutes: 35,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Rozgnieciony batat jako spód, na nim jajka, serek wiejski, kurczak i warzywa, zapieczone razem.',
      'Mashed sweet potato as the base with eggs, cottage cheese, chicken and vegetables baked together.',
    ),
    inspiredBy: instagram('Sweet Potato Brunch Bowls', 'DcOp46JClNQ'),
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
];
