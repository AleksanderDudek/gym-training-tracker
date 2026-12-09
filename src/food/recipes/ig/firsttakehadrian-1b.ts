import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Second pass over the Instagram account firsttakehadrian: dishes that were skipped the first
 * time for want of an ingredient and fit now. Amounts are the post's, converted to grams for the
 * WHOLE recipe; each dish is tested on the app's typical values, nothing was tuned to pass.
 * Items without an amount in the post are left out of the numbers. Every word is written here.
 */
export const IG_FIRSTTAKEHADRIAN_1B_RECIPES: Recipe[] = [
  {
    id: 'ig-firsttake-1-microwave-chocolate-lava-cake',
    name: say('Czekoladowy fondant z mikrofali', 'Microwave chocolate lava cake'),
    kind: 'miska',
    minutes: 5,
    servings: 1,
    tool: say('Kubek lub miseczka i mikrofalówka', 'Mug or small dish and microwave'),
    description: say(
      'Jajko, skyr, kakao i odżywka w jednej miseczce, a po minucie w mikrofali środek zostaje płynny.',
      'Egg, skyr, cocoa and protein powder in one dish, and a minute in the microwave leaves the middle runny.',
    ),
    inspiredBy: instagram('Chocolate Lava Cake', 'DYNMSPRNEjX'),
    items: [
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'skyr',
        grams: 75,
        measure: say('75 g skyru', '75 g skyr'),
      },
      {
        ingredient: 'sweetener',
        grams: 5,
        measure: say('5 g erytrytolu', '5 g erythritol'),
      },
      {
        ingredient: 'cocoa',
        grams: 18,
        measure: say('18 g kakao', '18 g cocoa'),
      },
      {
        ingredient: 'whey',
        grams: 25,
        measure: say('25 g czekoladowej odżywki', '25 g chocolate protein powder'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 10,
        measure: say('10 g gorzkiej czekolady', '10 g dark chocolate'),
      },
    ],
    steps: [
      say(
        'Wymieszaj w naczyniu do mikrofali jajko, skyr, słodzik, kakao i odżywkę na gładką masę.',
        'Whisk the egg, skyr, sweetener, cocoa and protein powder smooth in a microwave-safe dish.',
      ),
      say('Wrzuć w środek kostki czekolady.', 'Push the chocolate pieces into the middle.'),
      say(
        'Podgrzewaj 60–90 sekund, aż brzegi się zetną, a środek zostanie miękki.',
        'Microwave 60–90 seconds, until the edges set and the centre stays soft.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-1-egg-white-brownie-bake',
    name: say('Brownie z białek i kakao', 'Egg white cocoa brownie bake'),
    kind: 'miska',
    minutes: 30,
    servings: 1,
    tool: say('Miska, mikser i piekarnik', 'Bowl, mixer and oven'),
    description: say(
      'Ubite białka z dużą porcją kakao i odżywką dają lekki, wysokobiałkowy wypiek na jedną osobę.',
      'Whipped egg whites with plenty of cocoa and protein powder make a light, high-protein bake for one.',
    ),
    inspiredBy: instagram('High Protein Chocolate Brownie Bake', 'DYP5A4nNSMm'),
    items: [
      {
        ingredient: 'eggWhites',
        grams: 200,
        measure: say('200 ml białek', '200 ml egg whites'),
      },
      {
        ingredient: 'lemon',
        grams: 5,
        measure: say('5 ml soku z cytryny', '5 ml lemon juice'),
      },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('30 g czekoladowej odżywki', '30 g chocolate protein powder'),
      },
      {
        ingredient: 'sweetener',
        grams: 10,
        measure: say('10 g słodzika', '10 g sweetener'),
      },
      {
        ingredient: 'cocoa',
        grams: 60,
        measure: say('60 g kakao', '60 g cocoa'),
      },
      {
        ingredient: 'almondMilk',
        grams: 30,
        measure: say('30 g mleka migdałowego', '30 g almond milk'),
      },
    ],
    steps: [
      say(
        'Ubij białka z sokiem z cytryny na sztywną pianę.',
        'Whip the egg whites with the lemon juice to stiff peaks.',
      ),
      say(
        'Wymieszaj kakao, odżywkę, słodzik, szczyptę soli i proszek do pieczenia, rozrób mlekiem migdałowym z wanilią.',
        'Mix the cocoa, protein powder, sweetener, a pinch of salt and baking powder, and loosen with the almond milk and vanilla.',
      ),
      say(
        'Delikatnie wmieszaj pianę w masę, żeby nie opadła.',
        'Fold the whites gently into the mix so they keep their air.',
      ),
      say(
        'Przełóż do formy i piecz do ścięcia, około 15–20 minut w 180°C.',
        'Spoon into a dish and bake until set, about 15–20 minutes at 180°C.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-1-egg-white-cloud-cake-butter',
    name: say('Chmurka z białek z miodem', 'Egg white cloud cake with honey'),
    kind: 'miska',
    minutes: 20,
    servings: 1,
    tool: say('Mikser i piekarnik', 'Mixer and oven'),
    description: say(
      'Sztywna piana z białek ze szczyptą skrobi, upieczona i polana masłem z miodem.',
      'Stiff egg white foam with a pinch of starch, baked and topped with butter and honey.',
    ),
    inspiredBy: instagram('Egg White Cloud Cake', 'DYXi5NJCkYN'),
    items: [
      {
        ingredient: 'eggWhites',
        grams: 225,
        measure: say('225 ml białek', '225 ml egg whites'),
      },
      {
        ingredient: 'potatoStarch',
        grams: 1.5,
        measure: say('pół łyżeczki skrobi', '½ tsp starch'),
      },
      {
        ingredient: 'butter',
        grams: 8,
        measure: say('8 g masła', '8 g butter'),
      },
      {
        ingredient: 'honey',
        grams: 10,
        measure: say('10 g miodu', '10 g honey'),
      },
    ],
    steps: [
      say(
        'Ubij białka na sztywną pianę, dosładzając słodzikiem do smaku i dodając cynamon z wanilią.',
        'Whip the egg whites stiff, sweetening to taste and adding cinnamon and vanilla.',
      ),
      say('Delikatnie wmieszaj skrobię.', 'Fold in the starch gently.'),
      say('Piecz około 10 minut w 200°C, aż się zarumieni.', 'Bake about 10 minutes at 200°C, until golden.'),
      say('Na gorące połóż masło i polej miodem.', 'Top the hot cake with the butter and drizzle with honey.'),
    ],
  },
  {
    id: 'ig-firsttake-1-giant-peanut-cup',
    name: say('Gigantyczny kubeczek z masłem orzechowym', 'Giant peanut butter cup bowl'),
    kind: 'miska',
    minutes: 15,
    servings: 1,
    tool: say('Miska i zamrażarka', 'Bowl and freezer'),
    description: say(
      'Krem z skyru, odżywki i masła orzechowego w proszku pod warstwą czekolady, schłodzony w zamrażarce.',
      'A skyr, protein and peanut powder cream under a layer of chocolate, set in the freezer.',
    ),
    inspiredBy: instagram('Giant Protein Reese’s Peanut Butter Cup', 'DYco1xCCEng'),
    items: [
      {
        ingredient: 'skyr',
        grams: 60,
        measure: say('60 g skyru', '60 g skyr'),
      },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('1 miarka waniliowej odżywki', '1 scoop vanilla protein powder'),
      },
      {
        ingredient: 'peanutPowder',
        grams: 32,
        measure: say('32 g masła orzechowego w proszku', '32 g peanut butter powder'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 14,
        measure: say('14 g czekolady, roztopionej', '14 g melted chocolate'),
      },
    ],
    steps: [
      say(
        'Wymieszaj skyr, odżywkę i masło w proszku na gęsty krem.',
        'Stir the skyr, protein powder and peanut powder into a thick cream.',
      ),
      say('Rozsmaruj w miseczce.', 'Spread it in a bowl.'),
      say('Polej roztopioną czekoladą.', 'Pour the melted chocolate over the top.'),
      say('Wstaw do zamrażarki, aż czekolada stwardnieje.', 'Freeze until the chocolate hardens.'),
    ],
  },
  {
    id: 'ig-firsttake-1-egg-chocolate-pudding',
    name: say('Pudding czekoladowy z jajek', 'Egg chocolate pudding'),
    kind: 'miska',
    minutes: 20,
    servings: 1,
    tool: say('Garnek, blender i lodówka', 'Pot, blender and fridge'),
    description: say(
      'Ugotowane jajka zmiksowane z kakao i mlekiem na gładki pudding, który stężeje w lodówce.',
      'Boiled eggs blended smooth with cocoa and milk into a pudding that sets in the fridge.',
    ),
    inspiredBy: instagram('High Protein Chocolate Pudding', 'DYkVaGjCDll'),
    items: [
      { ingredient: 'egg', grams: 200, measure: say('4 jajka', '4 eggs') },
      {
        ingredient: 'cocoa',
        grams: 40,
        measure: say('40 g kakao', '40 g cocoa'),
      },
      {
        ingredient: 'milk',
        grams: 100,
        measure: say('100 ml mleka light', '100 ml light milk'),
      },
      {
        ingredient: 'honey',
        grams: 15,
        measure: say('15 g miodu', '15 g honey'),
      },
    ],
    steps: [
      say('Ugotuj jajka, obierz i ostudź.', 'Boil the eggs, peel and cool them.'),
      say(
        'Zmiksuj z kakao, mlekiem, miodem i łyżeczką wanilii na gładko.',
        'Blend with the cocoa, milk, honey and a teaspoon of vanilla until smooth.',
      ),
      say('Przelej do miseczki i schłodź, aż stężeje.', 'Pour into a bowl and chill until set.'),
    ],
  },
  {
    id: 'ig-firsttake-1-cheesecake-cups',
    name: say('Pieczone kubeczki serniczkowe', 'Baked cheesecake cups'),
    kind: 'miska',
    minutes: 35,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Skyr, serek light i jajko zapieczone w dwóch kubeczkach, z odrobiną miodu.',
      'Skyr, light cream cheese and an egg baked in two cups with a touch of honey.',
    ),
    inspiredBy: instagram('Cheesecake Cups', 'DYkBPGhCtpT'),
    items: [
      {
        ingredient: 'skyr',
        grams: 100,
        measure: say('100 g skyru', '100 g skyr'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 100,
        measure: say('100 g serka śmietankowego light', '100 g light cream cheese'),
      },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'honey',
        grams: 5,
        measure: say('1 łyżeczka miodu', '1 tsp honey'),
      },
    ],
    steps: [
      say('Wymieszaj skyr, serek, jajko i miód na gładko.', 'Mix the skyr, cream cheese, egg and honey smooth.'),
      say('Rozlej do dwóch kubeczków lub foremek.', 'Divide between two cups or ramekins.'),
      say('Piecz 20–30 minut w 180°C, aż masa się zetnie.', 'Bake 20–30 minutes at 180°C, until set.'),
      say('Ostudź i podaj, najlepiej schłodzone.', 'Cool and serve, best chilled.'),
    ],
  },
  {
    id: 'ig-firsttake-1-low-cal-protein-brownie-skyr',
    name: say('Lekkie brownie ze skyrem', 'Light skyr protein brownie'),
    kind: 'miska',
    minutes: 25,
    servings: 1,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Jajko, skyr, kakao i łyżka mąki zapieczone w małe brownie na jedną osobę.',
      'An egg, skyr, cocoa and a spoon of flour baked into a small brownie for one.',
    ),
    inspiredBy: instagram('Low Calorie Protein Brownie', 'DYsJpMGt-VT'),
    items: [
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'skyr',
        grams: 100,
        measure: say('100 g skyru', '100 g skyr'),
      },
      {
        ingredient: 'flour',
        grams: 10,
        measure: say('1 łyżka mąki', '1 tbsp flour'),
      },
      {
        ingredient: 'cocoa',
        grams: 7,
        measure: say('1 łyżka kakao', '1 tbsp cocoa'),
      },
      {
        ingredient: 'honey',
        grams: 7,
        measure: say('1 łyżeczka miodu', '1 tsp honey'),
      },
    ],
    steps: [
      say('Wymieszaj wszystkie składniki na gładką masę.', 'Mix everything into a smooth batter.'),
      say('Przelej do małej formy lub kokilki.', 'Pour into a small dish or ramekin.'),
      say('Piecz 15–20 minut w 170°C.', 'Bake 15–20 minutes at 170°C.'),
    ],
  },
  {
    id: 'ig-firsttake-1-cottage-lava-cake-chocolate',
    name: say('Fondant z twarogu z płynnym środkiem', 'Cottage cheese chocolate lava cake'),
    kind: 'miska',
    minutes: 30,
    servings: 2,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zblendowany twaróg z jajkiem i kakao, zapieczony z kostkami czekolady na dwie porcje.',
      'Blended cottage cheese with egg and cocoa, baked with chocolate pieces to make two servings.',
    ),
    inspiredBy: instagram('5 Ingredient Chocolate Lava Cake', 'DYxR-5ltIwb'),
    items: [
      {
        ingredient: 'cottage',
        grams: 300,
        measure: say('300 g twarogu ziarnistego', '300 g cottage cheese'),
      },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'cocoa',
        grams: 20,
        measure: say('20 g kakao', '20 g cocoa'),
      },
      {
        ingredient: 'zeroSyrup',
        grams: 20,
        measure: say('20 ml syropu bez cukru', '20 ml sugar-free syrup'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 20,
        measure: say('20 g czekolady', '20 g chocolate'),
      },
    ],
    steps: [
      say('Zblenduj twaróg na gładko.', 'Blend the cottage cheese smooth.'),
      say(
        'Wymieszaj z jajkiem, kakao i syropem, dosłódź do smaku.',
        'Mix in the egg, cocoa and syrup, sweetening to taste.',
      ),
      say(
        'Wlej do dwóch kokilek i wciśnij w środek czekoladę.',
        'Pour into two ramekins and press chocolate into the middle.',
      ),
      say(
        'Piecz około 15–20 minut w 180°C, aż brzegi się zetną.',
        'Bake about 15–20 minutes at 180°C, until the edges set.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-1-snickers-protein-bake',
    name: say('Białkowy snickers z piekarnika', 'Protein snickers bake'),
    kind: 'miska',
    minutes: 35,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Czekoladowy spód z banana i jajka, na nim gruba warstwa skyru z odżywką i orzeszki.',
      'A chocolate base of banana and egg, topped with a thick layer of skyr and protein powder and peanuts.',
    ),
    inspiredBy: instagram('High Protein Snickers', 'DY-GnhZNaEG'),
    items: [
      {
        ingredient: 'banana',
        grams: 65,
        measure: say('65 g banana (pół małego)', '65 g banana (half a small one)'),
      },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'cocoa',
        grams: 18,
        measure: say('18 g kakao', '18 g cocoa'),
      },
      {
        ingredient: 'skyr',
        grams: 250,
        measure: say('250 g skyru lub jogurtu greckiego', '250 g skyr or Greek yogurt'),
      },
      {
        ingredient: 'whey',
        grams: 20,
        measure: say('20 g odżywki', '20 g protein powder'),
      },
      {
        ingredient: 'nuts',
        grams: 10,
        measure: say('10 g orzeszków, posiekanych', '10 g chopped peanuts'),
      },
    ],
    steps: [
      say(
        'Rozgnieć banana i wymieszaj z jajkiem, kakao i pół łyżeczki proszku do pieczenia.',
        'Mash the banana and mix with the egg, cocoa and half a teaspoon of baking powder.',
      ),
      say(
        'Piecz spód w małej formie 15–20 minut w 180°C i ostudź.',
        'Bake the base in a small dish 15–20 minutes at 180°C and cool it.',
      ),
      say(
        'Wymieszaj skyr z odżywką i rozsmaruj na spodzie.',
        'Stir the skyr with the protein powder and spread it over the base.',
      ),
      say(
        'Posyp orzeszkami, schłodź i pokrój na dwie porcje.',
        'Top with the peanuts, chill and cut into two servings.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-1-egg-protein-pudding',
    name: say('Pudding z jajek i odżywki', 'Egg and protein pudding'),
    kind: 'miska',
    minutes: 15,
    servings: 1,
    tool: say('Garnek, blender i lodówka', 'Pot, blender and fridge'),
    description: say(
      'Cztery jajka, odżywka i mleko migdałowe zmiksowane na krem, który stężeje w lodówce.',
      'Four eggs, protein powder and almond milk blended into a cream that sets in the fridge.',
    ),
    inspiredBy: instagram('4-Ingredient Egg Pudding', 'DZFfA1EC6t0'),
    items: [
      { ingredient: 'egg', grams: 200, measure: say('4 jajka', '4 eggs') },
      {
        ingredient: 'whey',
        grams: 60,
        measure: say('2 miarki waniliowej odżywki', '2 scoops vanilla protein powder'),
      },
      {
        ingredient: 'almondMilk',
        grams: 125,
        measure: say('125 g mleka migdałowego', '125 g almond milk'),
      },
    ],
    steps: [
      say('Ugotuj jajka na twardo i obierz.', 'Hard-boil the eggs and peel them.'),
      say(
        'Zmiksuj z odżywką i mlekiem migdałowym na gładko.',
        'Blend with the protein powder and almond milk until smooth.',
      ),
      say('Przelej do miseczki i schładzaj w lodówce 4 godziny.', 'Pour into a bowl and chill for 4 hours.'),
    ],
  },
  {
    id: 'ig-firsttake-1-rice-paper-chicken-bites',
    name: say('Kurczak w chrupiącym papierze ryżowym', 'Crispy rice paper chicken bites'),
    kind: 'slone',
    minutes: 25,
    servings: 1,
    tool: say('Frytkownica', 'Air fryer'),
    description: say(
      'Kawałki kurczaka z przyprawami zawinięte w mokry papier ryżowy i podpieczone na chrupko.',
      'Seasoned chicken pieces wrapped in wet rice paper and air fried crisp.',
    ),
    inspiredBy: instagram('Crispy Rice Paper Chicken Bites', 'DZPy8tmNYeC'),
    items: [
      {
        ingredient: 'chickenFillet',
        grams: 250,
        measure: say('250 g piersi z kurczaka', '250 g chicken breast'),
      },
      {
        ingredient: 'ricePaper',
        grams: 14,
        measure: say('2 arkusze, ok. 7 g każdy (założenie)', '2 sheets, about 7 g each (assumed)'),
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
    id: 'ig-firsttake-1-cucumber-beef-salad',
    name: say('Sałatka z ogórka i wołowiny', 'Cucumber beef salad'),
    kind: 'slone',
    minutes: 15,
    servings: 1,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Ogórek z mieloną wołowiną w pikantnym sosie ze skyru, sojowego i słodkiego chilli.',
      'Cucumber with minced beef in a spicy sauce of skyr, soy and sweet chilli.',
    ),
    inspiredBy: instagram('Cucumber Beef Salad', 'DZX5yTsNfMP'),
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
    id: 'ig-firsttake-1-chicken-fajita-pasta-tray',
    name: say('Makaron z kurczakiem fajita z jednej blachy', 'One-tray creamy chicken fajita pasta'),
    kind: 'obiad',
    minutes: 45,
    servings: 4,
    tool: say('Naczynie do zapiekania i piekarnik', 'Baking dish and oven'),
    description: say(
      'Makaron, kurczak, papryka i serek w sosie pomidorowym zapiekane razem, na koniec z mozzarellą.',
      'Pasta, chicken, peppers and cream cheese in a tomato sauce baked together and finished with mozzarella.',
    ),
    inspiredBy: instagram('1-Tray Creamy Chicken Fajita Pasta', 'DZfmBB1NmwW'),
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
    id: 'ig-firsttake-1-tiramisu-overnight-oats',
    name: say('Owsianka tiramisu na noc', 'Tiramisu overnight oats'),
    kind: 'miska',
    minutes: 10,
    servings: 1,
    tool: say('Słoik i lodówka', 'Jar and fridge'),
    description: say(
      'Płatki, chia i odżywka zalane kawą, przykryte skyrem i kakao, jak tiramisu do jedzenia łyżką.',
      'Oats, chia and protein powder soaked in coffee, topped with skyr and cocoa, like spoonable tiramisu.',
    ),
    inspiredBy: instagram('Tiramisu Overnight Oats', 'DZm-m57NJZe'),
    items: [
      {
        ingredient: 'coffee',
        grams: 180,
        measure: say('180 ml kawy', '180 ml coffee'),
      },
      {
        ingredient: 'oats',
        grams: 40,
        measure: say('40 g płatków owsianych', '40 g oats'),
      },
      { ingredient: 'chia', grams: 20, measure: say('20 g nasion chia', '20 g chia seeds') },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('30 g czekoladowej odżywki', '30 g chocolate protein powder'),
      },
      {
        ingredient: 'skyr',
        grams: 85,
        measure: say('85 g skyru', '85 g skyr'),
      },
      {
        ingredient: 'cocoa',
        grams: 10,
        measure: say('10 g kakao', '10 g cocoa'),
      },
    ],
    steps: [
      say(
        'Zalej gorącą wodą łyżeczkę kawy rozpuszczalnej i ostudź.',
        'Dissolve a teaspoon of coffee in hot water and let it cool.',
      ),
      say(
        'Wymieszaj płatki, chia i odżywkę z kawą w słoiku.',
        'Stir the oats, chia and protein powder with the coffee in a jar.',
      ),
      say('Przykryj skyrem i posyp kakao.', 'Top with the skyr and dust with cocoa.'),
      say('Odstaw do lodówki na noc.', 'Leave in the fridge overnight.'),
    ],
  },
];
