import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Dishes reworked from the Instagram account firsttakehadrian (2026-03 .. 2026-05). Amounts are
 * the post's, converted to grams for the WHOLE recipe; each dish is tested on the app's typical
 * values, nothing was tuned to pass. Optional garnishes without an amount are left out of the
 * numbers. Every word is written here.
 */
export const IG_FIRSTTAKEHADRIAN_1_RECIPES: Recipe[] = [
  {
    id: 'ig-firsttake-1-banana-protein-cookies',
    name: say('Ciastka białkowe z bananem i masłem orzechowym w proszku', 'Banana peanut-powder protein cookies'),
    kind: 'miska',
    minutes: 25,
    servings: 6,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Trzy składniki i jedna blacha: banan wiąże masę, odżywka i masło w proszku robią z niej ciastka.',
      'Three ingredients and one tray: the banana binds the dough, protein powder and peanut powder turn it into cookies.',
    ),
    inspiredBy: instagram('3 Ingredient High-Protein Cookies', 'DXfB9JeCcGM'),
    items: [
      { ingredient: 'banana', grams: 80, measure: say('1 mały dojrzały banan', '1 small ripe banana') },
      { ingredient: 'peanutPowder', grams: 32, measure: say('32 g, rozrobione z wodą', '32 g, mixed with water') },
      { ingredient: 'whey', grams: 60, measure: say('2 miarki waniliowego', '2 scoops of vanilla') },
    ],
    steps: [
      say('Rozgnieć banana na gładko widelcem.', 'Mash the banana smooth with a fork.'),
      say(
        'Rozrób masło w proszku z odrobiną wody na pastę i wmieszaj do banana razem z odżywką.',
        'Stir the peanut powder with a splash of water into a paste, then mix it into the banana with the protein powder.',
      ),
      say(
        'Nałóż sześć łyżek masy na blachę z papierem. Opcjonalnie posyp solą morską.',
        'Spoon six mounds onto a lined tray. A pinch of sea salt on top is optional.',
      ),
      say('Piecz 10–12 minut w 180°C i ostudź.', 'Bake 10–12 minutes at 180°C and let cool.'),
    ],
  },
  {
    id: 'ig-firsttake-1-tuna-egg-bread',
    name: say('Chlebek z tuńczyka i jajek', 'Tuna and egg protein bread'),
    kind: 'slone',
    minutes: 25,
    servings: 2,
    tool: say('Blender i frytkownica lub piekarnik', 'Blender and air fryer or oven'),
    description: say(
      'Dwa składniki zmiksowane na masę i upieczone w placek, który zastępuje pieczywo do kanapki.',
      'Two ingredients blended and baked into a slab that stands in for sandwich bread.',
    ),
    inspiredBy: instagram('2-Ingredient Protein Bread', 'DXuToOlgvOH'),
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
    id: 'ig-firsttake-1-cottage-cheese-chips',
    name: say('Chipsy z serka wiejskiego', 'Cottage cheese chips'),
    kind: 'slone',
    minutes: 30,
    tool: say('Piekarnik', 'Oven'),
    description: say(
      'Kopczyki serka wiejskiego zapieczone na chrupko, przyprawione jak ulubiona przekąska.',
      'Little mounds of cottage cheese baked crisp and seasoned like a favourite snack.',
    ),
    inspiredBy: instagram('High Protein Cottage Cheese Chips', 'DXzsbnetFyj'),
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
    id: 'ig-firsttake-1-cottage-lava-cake',
    name: say('Ciasto lava z serka wiejskiego i kakao', 'Cottage cheese chocolate lava cake'),
    kind: 'miska',
    minutes: 25,
    servings: 2,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Serek zmiksowany z jajkami i kakao daje kremowe, wilgotne ciasto z płynnym środkiem.',
      'Cottage cheese blended with eggs and cocoa gives a creamy, moist cake with a soft centre.',
    ),
    inspiredBy: instagram('Healthy Lava Cake', 'DX2RQ5BNK3b'),
    items: [
      { ingredient: 'cottage', grams: 225 },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'sweetener', grams: 25 },
      { ingredient: 'cocoa', grams: 18, measure: say('3 łyżki', '3 tbsp') },
    ],
    steps: [
      say('Zmiksuj serek wiejski na gładki krem.', 'Blend the cottage cheese until smooth.'),
      say(
        'Dodaj jajka, słodzik, kakao i odrobinę wanilii, zmiksuj jeszcze raz.',
        'Add the eggs, sweetener, cocoa and a little vanilla and blend again.',
      ),
      say('Przelej do dwóch małych foremek.', 'Pour into two small ramekins.'),
      say(
        'Piecz w 180°C około 15 minut, środek ma zostać miękki.',
        'Bake at 180°C for about 15 minutes; the centre should stay soft.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-1-skyr-brownie-bites',
    name: say('Brownie ze skyru i odżywki', 'Skyr protein brownie bites'),
    kind: 'miska',
    minutes: 30,
    servings: 6,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Gęste ciasto czekoladowe z czterech składników, krojone na sześć małych kawałków.',
      'A dense chocolate batter from four ingredients, cut into six small pieces.',
    ),
    inspiredBy: instagram('3 Ingredient Greek Yogurt Brownie', 'DX6hwxNCcUu'),
    items: [
      { ingredient: 'skyr', grams: 160 },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'cocoa', grams: 30 },
      { ingredient: 'whey', grams: 30, measure: say('1 miarka waniliowego', '1 scoop of vanilla') },
    ],
    steps: [
      say('Wymieszaj skyr z jajkiem na gładko.', 'Whisk the skyr and egg smooth.'),
      say(
        'Dosyp kakao i odżywkę, mieszaj do braku grudek.',
        'Add the cocoa and protein powder and stir until lump-free.',
      ),
      say(
        'Przełóż do małej formy i piecz w 180°C około 20 minut.',
        'Transfer to a small dish and bake at 180°C for about 20 minutes.',
      ),
      say('Ostudź i pokrój na sześć części.', 'Let cool and cut into six pieces.'),
    ],
  },
  {
    id: 'ig-firsttake-1-onion-parmesan-chips',
    name: say('Chrupiące krążki cebuli z parmezanem', 'Crispy onion-parmesan chips'),
    kind: 'slone',
    minutes: 35,
    tool: say('Piekarnik', 'Oven'),
    description: say(
      'Cienkie krążki cebuli na płacie z parmezanu, zapieczone do chrupkości.',
      'Thin onion rings laid on a sheet of parmesan and baked crisp.',
    ),
    inspiredBy: instagram('Crispy Onion Ring Chips', 'DX7bGDwN9sc'),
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
    id: 'ig-firsttake-1-microwave-protein-brownie',
    name: say('Brownie białkowe z mikrofalówki', 'Two-minute microwave protein brownie'),
    kind: 'miska',
    minutes: 5,
    tool: say('Kubek i mikrofalówka', 'Mug and microwave'),
    description: say(
      'Czekoladowy deser w jednej miseczce, gotowy po dwóch minutach w mikrofalówce.',
      'A chocolate dessert in one bowl, ready after two minutes in the microwave.',
    ),
    inspiredBy: instagram('2 Minute High Protein Microwave Brownie', 'DYAY4aONcew'),
    items: [
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'proteinYogurt', grams: 100 },
      { ingredient: 'cocoa', grams: 20 },
      { ingredient: 'zeroSyrup', grams: 20, measure: say('syrop klonowy bez cukru', 'sugar-free maple syrup') },
      { ingredient: 'whey', grams: 30, measure: say('1 miarka', '1 scoop') },
    ],
    steps: [
      say(
        'Wymieszaj w naczyniu jajko z jogurtem i syropem.',
        'Mix the egg, yoghurt and syrup in a microwave-safe dish.',
      ),
      say(
        'Dodaj kakao i odżywkę, mieszaj do jednolitej masy.',
        'Add the cocoa and protein powder and stir to a uniform batter.',
      ),
      say('Podgrzewaj w mikrofalówce 2 minuty.', 'Microwave for 2 minutes.'),
    ],
  },
  {
    id: 'ig-firsttake-1-cottage-cheese-wrap',
    name: say('Wrap z serka wiejskiego i jajek', 'Cottage cheese and egg wrap'),
    kind: 'slone',
    minutes: 40,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Placek z serka i jajek, który po upieczeniu zwija się jak tortilla.',
      'A sheet of cottage cheese and egg that rolls like a tortilla once baked.',
    ),
    inspiredBy: instagram('Cottage Cheese Wrap', 'DX_rApKzgyv'),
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
    id: 'ig-firsttake-1-french-toast-cloud',
    name: say('Chmurka à la tost francuski', 'French toast cloud'),
    kind: 'miska',
    minutes: 55,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Puszysta zapiekanka ze skyru i jajek, która smakuje jak tost francuski z syropem.',
      'A fluffy skyr-and-egg bake that tastes like French toast with syrup.',
    ),
    inspiredBy: instagram('French Toast Cloud', 'DYDJP_ltR3U'),
    items: [
      { ingredient: 'skyr', grams: 410 },
      { ingredient: 'egg', grams: 250, measure: say('5 jajek', '5 eggs') },
      {
        ingredient: 'potatoStarch',
        grams: 30,
        measure: say('mąka kukurydziana lub ziemniaczana', 'cornflour or potato starch'),
      },
      { ingredient: 'zeroSyrup', grams: 30, measure: say('karmel bez cukru do polania', 'sugar-free caramel topping') },
    ],
    steps: [
      say(
        'Wymieszaj skyr z jajkami i skrobią na gładką masę.',
        'Whisk the skyr, eggs and starch into a smooth batter.',
      ),
      say('Przelej do formy wyłożonej papierem.', 'Pour into a lined dish.'),
      say(
        'Piecz około 45 minut w 200°C, aż wierzch się zezłoci.',
        'Bake about 45 minutes at 200°C until golden on top.',
      ),
      say('Podawaj polane karmelowym syropem.', 'Serve drizzled with the caramel syrup.'),
    ],
  },
  {
    id: 'ig-firsttake-1-chicken-chips',
    name: say('Chipsy z kurczaka', 'Chicken chips'),
    kind: 'slone',
    minutes: 30,
    servings: 2,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zmielony kurczak rozsmarowany cienko i upieczony na chrupiące płaty.',
      'Minced chicken spread paper-thin and baked into crisp sheets.',
    ),
    inspiredBy: instagram('Chicken Chips', 'DYFvml9tug3'),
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
    id: 'ig-firsttake-1-chicken-tzatziki-bowl',
    name: say('Miska z kurczakiem i tzatziki', 'Chicken tzatziki bowl'),
    kind: 'slone',
    minutes: 10,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Chłodna miska z ogórka, kurczaka i gęstego sosu jogurtowo-czosnkowego.',
      'A cold bowl of cucumber, chicken and a thick yoghurt-garlic sauce.',
    ),
    inspiredBy: instagram('Chicken Tzatziki Bowl', 'DYPeiTEN_bl'),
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
    id: 'ig-firsttake-1-parmesan-protein-bites',
    name: say('Kulki z parmezanu i białek', 'Parmesan egg white bites'),
    kind: 'slone',
    minutes: 25,
    servings: 2,
    tool: say('Miska i frytkownica', 'Bowl and air fryer'),
    description: say(
      'Parmezan zlepiony białkiem w kulki, zamrożone i zapieczone na chrupko.',
      'Parmesan bound with egg white into balls, frozen and baked crisp.',
    ),
    inspiredBy: instagram('Air Fried Protein Cheese Bites', 'DYSA9JpCoKv'),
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
    id: 'ig-firsttake-1-chicken-spinach-calzone',
    name: say('Calzone z kurczaka ze szpinakiem i serkiem', 'Chicken spinach cottage calzone'),
    kind: 'obiad',
    minutes: 45,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Zamiast ciasta spód z mielonego kurczaka, składany nad szpinakiem i serkiem wiejskim.',
      'Minced chicken in place of dough, folded over spinach and cottage cheese.',
    ),
    inspiredBy: instagram('Spinach & Cheese Chicken Calzone', 'DYVGv6yC7aW'),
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
    id: 'ig-firsttake-1-egg-white-garlic-bread',
    name: say('Czosnkowe pieczywo z białek i sera', 'Egg white garlic bread'),
    kind: 'slone',
    minutes: 30,
    servings: 5,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Ubite białka z serem i czosnkiem, upieczone w pięciu lekkich porcjach.',
      'Whipped egg whites with cheese and garlic, baked in five light portions.',
    ),
    inspiredBy: instagram('Egg White Garlic Bread', 'DYZvSmXiU-T'),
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
    id: 'ig-firsttake-1-chicken-crust-pizza',
    name: say('Pizza na spodzie z mielonego kurczaka', 'Chicken crust pizza'),
    kind: 'obiad',
    minutes: 50,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Spód z mięsa, jajek i parmezanu zamiast ciasta, z sosem i serem na wierzchu.',
      'A base of mince, egg and parmesan instead of dough, topped with sauce and cheese.',
    ),
    inspiredBy: instagram('Chicken Crust Pizza', 'DYcO7gWiaQx'),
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
    id: 'ig-firsttake-1-mini-pancake-bowl',
    name: say('Miniaturowa miska naleśnikowa z białek', 'Mini egg white pancake bowl'),
    kind: 'miska',
    minutes: 40,
    tool: say('Mikser i piekarnik', 'Mixer and oven'),
    description: say(
      'Długo ubite białka z masłem orzechowym w proszku, zapieczone w kształt puszystego naleśnika.',
      'Long-whipped egg whites with peanut powder, baked into a fluffy pancake.',
    ),
    inspiredBy: instagram('Mini Pancake Bowl', 'DYhzxakirBo'),
    items: [
      { ingredient: 'eggWhites', grams: 237 },
      { ingredient: 'blueberries', grams: 50, measure: say('jagody', 'berries') },
      { ingredient: 'peanutPowder', grams: 13 },
      { ingredient: 'zeroSyrup', grams: 15, measure: say('syrop klonowy bez cukru', 'sugar-free maple syrup') },
      { ingredient: 'sweetener', grams: 4, measure: say('słodzik z cynamonem', 'sweetener-cinnamon mix') },
    ],
    steps: [
      say(
        'Ubijaj białka mikserem 10–15 minut, aż będą bardzo puszyste.',
        'Whip the egg whites 10–15 minutes until very fluffy.',
      ),
      say(
        'Delikatnie wmieszaj masło w proszku, słodzik i wanilię.',
        'Gently fold in the peanut powder, sweetener and vanilla.',
      ),
      say('Przełóż do miski i piecz, aż masa się zetnie.', 'Transfer to a bowl and bake until set.'),
      say('Na wierzchu daj jagody i syrop.', 'Top with the berries and syrup.'),
    ],
  },
  {
    id: 'ig-firsttake-1-parmesan-egg-white-crisps',
    name: say('Parmezanowe babeczki z białek', 'Parmesan egg white crisps'),
    kind: 'slone',
    minutes: 20,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Białka z parmezanem i przyprawami zapieczone w foremkach na muffinki.',
      'Egg whites with parmesan and seasoning baked in muffin moulds.',
    ),
    inspiredBy: instagram('Parmesan Egg White Crisps', 'DYmnWIYiQXY'),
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
    id: 'ig-firsttake-1-spinach-cheesy-bake',
    name: say('Zapiekanka ze szpinakiem i serkiem', 'Spinach cheesy bake'),
    kind: 'slone',
    minutes: 40,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Jajka, serek wiejski i szpinak wymieszane w jednej misce i zapieczone pod serem.',
      'Eggs, cottage cheese and spinach mixed in one bowl and baked under cheese.',
    ),
    inspiredBy: instagram('Spinach Cheesy Bake', 'DY2DXUcCuuM'),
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
    id: 'ig-firsttake-1-low-cal-chocolate-lava-cake',
    name: say('Lekkie ciastko czekoladowe z płynnym środkiem', 'Low-calorie chocolate lava cake'),
    kind: 'miska',
    minutes: 25,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Jajko, odrobina mąki i kakao w jednej foremce. Opcjonalnie z lukrem z jogurtu i kakao.',
      'An egg, a spoon of flour and cocoa in a single ramekin, optionally iced with yoghurt and cocoa.',
    ),
    inspiredBy: instagram('Low Calorie Chocolate Lava Cake', 'DZAToeFNtWj'),
    items: [
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'skyr', grams: 15, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'flour', grams: 8, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'cocoa', grams: 6, measure: say('1 łyżka', '1 tbsp') },
    ],
    steps: [
      say(
        'Wymieszaj jajko, skyr, mąkę, kakao, szczyptę proszku do pieczenia i wanilię.',
        'Mix the egg, skyr, flour, cocoa, a pinch of baking powder and vanilla.',
      ),
      say('Przelej do natłuszczonej foremki.', 'Pour into a greased ramekin.'),
      say('Piecz 20 minut w 180°C.', 'Bake 20 minutes at 180°C.'),
      say('Opcjonalnie polej lukrem z jogurtu zmieszanego z kakao.', 'Optionally ice with yoghurt stirred with cocoa.'),
    ],
  },
  {
    id: 'ig-firsttake-1-raspberry-cheesecake-bites',
    name: say('Mrożone kąski serniczkowe z malinami', 'Frozen raspberry cheesecake bites'),
    kind: 'miska',
    minutes: 15,
    tool: say('Miska i zamrażarka', 'Bowl and freezer'),
    description: say(
      'Rozgniecione maliny wymieszane ze skyrem, nałożone łyżką na tacę i zamrożone.',
      'Crushed raspberries stirred into skyr, dolloped onto a tray and frozen.',
    ),
    inspiredBy: instagram('Raspberry Cheesecake Bites', 'DZF1Vn1iMyB'),
    items: [
      { ingredient: 'raspberries', grams: 125, measure: say('1 szklanka', '1 cup') },
      { ingredient: 'skyr', grams: 245, measure: say('1 szklanka', '1 cup') },
      { ingredient: 'zeroSyrup', grams: 15, measure: say('1 łyżka', '1 tbsp') },
    ],
    steps: [
      say('Rozgnieć maliny widelcem.', 'Mash the raspberries with a fork.'),
      say('Wymieszaj je ze skyrem i syropem.', 'Stir them into the skyr with the syrup.'),
      say(
        'Nałóż łyżką kopczyki na tacę z papierem i zamroź do stwardnienia.',
        'Dollop mounds onto a lined tray and freeze until firm.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-1-cheat-quiche',
    name: say('Szybki quiche z tortilli, szpinakiem i fetą', 'Cheat quiche in a wrap with spinach and feta'),
    kind: 'slone',
    minutes: 35,
    tool: say('Naczynie i piekarnik', 'Dish and oven'),
    description: say(
      'Tortilla zamiast ciasta, a w środku szpinak, jajka i feta.',
      'A wrap in place of pastry, filled with spinach, eggs and feta.',
    ),
    inspiredBy: instagram("4-Ingredient Spinach & Cheese Cheat's Quiche", 'DZSYkuMNAp1'),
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
    id: 'ig-firsttake-1-cottage-cinnamon-flatbread',
    name: say('Cynamonowy placek z serka wiejskiego', 'Cottage cheese cinnamon flatbread'),
    kind: 'miska',
    minutes: 35,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zmiksowany serek z jajkami i cynamonem, upieczony w cienki placek. Masło i miód na wierzch są opcjonalne.',
      'Blended cottage cheese with eggs and cinnamon baked into a thin flatbread. Butter and honey on top are optional.',
    ),
    inspiredBy: instagram('Viral Cottage Cheese Cinnamon Flatbread', 'DZp5jerqZpO'),
    items: [
      { ingredient: 'cottage', grams: 225 },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'sweetener', grams: 10 },
      { ingredient: 'cinnamon', grams: 2 },
    ],
    steps: [
      say(
        'Zmiksuj serek z jajkami, słodzikiem i cynamonem.',
        'Blend the cheese with the eggs, sweetener and cinnamon.',
      ),
      say('Wylej na blachę z papierem i rozprowadź cienko.', 'Pour onto a lined tray and spread thin.'),
      say('Piecz do zrumienienia i ostudź.', 'Bake until browned and let cool.'),
    ],
  },
  {
    id: 'ig-firsttake-1-protein-pancake-bowls',
    name: say('Zapiekane miski naleśnikowe z odżywką', 'Baked protein pancake bowls'),
    kind: 'miska',
    minutes: 35,
    servings: 4,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Ciasto naleśnikowe z jajek, odżywki i jogurtu proteinowego, zapiekane w czterech naczyniach.',
      'Pancake batter from eggs, protein powder and protein yoghurt, baked in four dishes.',
    ),
    inspiredBy: instagram('1-Dish Protein Pancake Bowls', 'DZpiaV6CxxQ'),
    items: [
      { ingredient: 'milk', grams: 200 },
      { ingredient: 'whey', grams: 120 },
      { ingredient: 'egg', grams: 200, measure: say('4 jajka', '4 eggs') },
      { ingredient: 'proteinYogurt', grams: 280 },
      { ingredient: 'flour', grams: 120 },
    ],
    steps: [
      say(
        'Do każdego z czterech naczyń dodaj porcję jajka, mleka, jogurtu, odżywki i mąki z odrobiną proszku do pieczenia.',
        'In each of four dishes put a share of the egg, milk, yoghurt, protein powder and flour with a pinch of baking powder.',
      ),
      say('Wymieszaj do gładkiej masy.', 'Stir to a smooth batter.'),
      say(
        'Dodaj ulubione dodatki i piecz około 20–25 minut w 180°C.',
        'Add your toppings and bake about 20–25 minutes at 180°C.',
      ),
    ],
  },
];
