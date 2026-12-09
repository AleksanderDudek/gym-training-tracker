import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Second pass over @firsttakehadrian's "Hype or Hoax" posts that were left out for a missing
 * ingredient. The dish and its idea come from the posts; the gram amounts (US measures converted,
 * unstated ones assumed and said so), the swaps to this app's ingredients and every word are
 * written here.
 */
export const IG_FIRSTTAKEHADRIAN_2B_RECIPES: Recipe[] = [
  {
    id: 'ig-firsttake-2-pikantne-pudelko-z-boczkiem',
    name: say('Pudełko z ogórkiem i chrupiącym bekonem', 'Spicy bacon cucumber snack box'),
    kind: 'slone',
    minutes: 15,
    tool: say('Piekarnik na gorące powietrze', 'Air fryer'),
    description: say(
      'Chrupiący bekon z indyka, ogórek i pikantny jogurtowy sos w jednym pojemniku.',
      'Crisp turkey bacon, cucumber and a spicy yoghurt dressing in one box.',
    ),
    inspiredBy: instagram('Spicy Bacon Cucumber Snack Box', 'DZ7jlVItT7D'),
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
    id: 'ig-firsttake-2-puszysta-galaretka-z-jogurtem',
    name: say('Puszysta galaretka jogurtowa', 'Fluffy yoghurt jelly'),
    kind: 'miska',
    minutes: 20,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Galaretka rozbita z jogurtem na lekki, pianowy deser z owocami.',
      'Jelly whisked with yoghurt into a light, mousse-like dessert with fruit.',
    ),
    inspiredBy: instagram('Viral Fluffy Jelly', 'DZ-e8dPNhKn'),
    items: [
      {
        ingredient: 'gelatin',
        grams: 10,
        measure: say(
          '1 saszetka żelatyny (zamiennik galaretki bez cukru)',
          '1 packet of gelatine (stand-in for sugar-free jelly)',
        ),
      },
      {
        ingredient: 'zeroSyrup',
        grams: 10,
        measure: say('do posłodzenia', 'to sweeten'),
      },
      {
        ingredient: 'water',
        grams: 240,
        measure: say('240 ml wrzątku', '240 ml boiling water'),
      },
      { ingredient: 'skyr', grams: 240 },
      {
        ingredient: 'raspberries',
        grams: 75,
        measure: say('75 g mrożonych owoców', '75 g frozen berries'),
      },
    ],
    steps: [
      say(
        'Rozpuść żelatynę ze słodzikiem w gorącej wodzie i lekko ostudź.',
        'Dissolve the gelatine with the sweetener in hot water and cool slightly.',
      ),
      say(
        'Wmieszaj skyr trzepaczką, aż masa będzie gładka i napowietrzona.',
        'Whisk in the skyr until smooth and airy.',
      ),
      say('Dodaj owoce i przelej do miski lub kubków.', 'Fold in the fruit and pour into a bowl or cups.'),
      say('Schłodź w lodówce, aż stężeje (ok. 2 godziny).', 'Chill in the fridge until set (about 2 hours).'),
    ],
  },
  {
    id: 'ig-firsttake-2-chrupiaca-salatka-taco',
    name: say('Chrupiąca sałatka taco z kurczakiem', 'Crunchy chicken taco salad'),
    kind: 'slone',
    minutes: 30,
    tool: say('Miska i frytkownica', 'Bowl and air fryer'),
    servings: 3,
    description: say(
      'Kurczak, chrupiące warzywa, ciecierzyca i kukurydza z jogurtowym dressingiem taco.',
      'Chicken, crunchy vegetables, chickpeas and corn with a yoghurt taco dressing.',
    ),
    inspiredBy: instagram('30-Minute Crunchy Taco Salad', 'DaBDhNktBUh'),
    items: [
      {
        ingredient: 'chicken',
        grams: 600,
        measure: say('ok. 600 g ugotowanej piersi (ilość przyjęta)', 'about 600 g cooked breast (assumed amount)'),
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
        measure: say('ciecierzyca z frytkownicy (ilość przyjęta)', 'air-fried chickpeas (assumed amount)'),
      },
      {
        ingredient: 'cornCanned',
        grams: 100,
        measure: say('kukurydza z frytkownicy (ilość przyjęta)', 'air-fried corn (assumed amount)'),
      },
      {
        ingredient: 'skyr',
        grams: 150,
        measure: say('jogurt grecki 0% (ilość przyjęta)', '0% Greek yoghurt (assumed amount)'),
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
    id: 'ig-firsttake-2-gigantyczne-reeses-proteinowe',
    name: say('Gigantyczny batonik jak Reese’s', 'Giant protein Reese’s'),
    kind: 'miska',
    minutes: 10,
    tool: say('Miska i zamrażarka', 'Bowl and freezer'),
    description: say(
      'Krem z jogurtu, białka i masła orzechowego w proszku, zamrożony pod czekoladową skorupką.',
      'A cream of yoghurt, protein and peanut butter powder, frozen under a chocolate shell.',
    ),
    inspiredBy: instagram("Giant Protein Reese's", 'DaLU2VgiUxY'),
    items: [
      {
        ingredient: 'skyr',
        grams: 90,
        measure: say('jogurt grecki', 'Greek yoghurt'),
      },
      {
        ingredient: 'whey',
        grams: 40,
        measure: say('odżywka czekoladowo-orzechowa', 'chocolate peanut butter protein powder'),
      },
      { ingredient: 'peanutPowder', grams: 32 },
      {
        ingredient: 'darkChocolate',
        grams: 14,
        measure: say('czekoladowe chipsy (zamiennik: gorzka czekolada)', 'chocolate chips (stand-in: dark chocolate)'),
      },
    ],
    steps: [
      say(
        'Wymieszaj jogurt z odżywką i masłem orzechowym w proszku na gładki krem, w razie potrzeby z odrobiną mleka.',
        'Mix the yoghurt with the protein and peanut powder into a smooth cream, adding a splash of milk if needed.',
      ),
      say(
        'Przełóż krem do foremki lub na papier w kształcie dużego kubeczka.',
        'Spoon it into a mould or onto paper in a big cup shape.',
      ),
      say('Roztop czekoladę i polej wierzch.', 'Melt the chocolate and cover the top.'),
      say('Zamroź do stwardnienia.', 'Freeze until firm.'),
    ],
  },
  {
    id: 'ig-firsttake-2-blyskawiczny-budyn-chia-czekoladowy',
    name: say('Błyskawiczny czekoladowy budyń chia', 'Instant chocolate chia pudding'),
    kind: 'miska',
    minutes: 5,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Chia zżelowana w gorącej wodzie i wymieszana z jogurtem, odżywką i kakao.',
      'Chia gelled in hot water, then stirred with yoghurt, protein and cocoa.',
    ),
    inspiredBy: instagram('Instant Chocolate Chia Pudding', 'DaLAGuUCXmJ'),
    items: [
      { ingredient: 'chia', grams: 24 },
      {
        ingredient: 'water',
        grams: 60,
        measure: say('60 ml gorącej wody', '60 ml hot water'),
      },
      {
        ingredient: 'skyr',
        grams: 180,
        measure: say('jogurt grecki', 'Greek yoghurt'),
      },
      { ingredient: 'whey', grams: 30 },
      { ingredient: 'cocoa', grams: 8, measure: say('1 łyżka', '1 tbsp') },
    ],
    steps: [
      say(
        'Zalej chia gorącą wodą i mieszaj przez 30 sekund, aż zgęstnieje.',
        'Pour hot water over the chia and stir for 30 seconds until it gels.',
      ),
      say('Dodaj jogurt, odżywkę i kakao.', 'Add the yoghurt, protein powder and cocoa.'),
      say(
        'Mieszaj do gładkości i posyp truskawkami, jeśli chcesz.',
        'Stir until smooth and add strawberries if you like.',
      ),
    ],
  },
  {
    id: 'ig-firsttake-2-salatka-z-kurczakiem-i-ogorkiem',
    name: say('Białkowa sałatka z kurczakiem i ogórkiem', 'High-protein chicken cucumber salad'),
    kind: 'slone',
    minutes: 30,
    tool: say('Frytkownica', 'Air fryer'),
    servings: 2,
    description: say(
      'Szarpany kurczak z frytkownicy w kremowym dressingu z jogurtu, koperku i cytryny.',
      'Shredded air-fried chicken in a creamy yoghurt, dill and lemon dressing.',
    ),
    inspiredBy: instagram('High Protein Chicken Cucumber Salad', 'DaX4Yg6Cl-U'),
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
    id: 'ig-firsttake-2-kremowy-kurczak-buffalo',
    name: say('Kremowy kurczak buffalo', 'Creamy buffalo chicken'),
    kind: 'slone',
    minutes: 30,
    tool: say('Garnek', 'Pot'),
    servings: 2,
    description: say(
      'Szarpany kurczak w sosie z serka wiejskiego, ostrego sosu i cheddara.',
      'Shredded chicken in a cottage cheese, hot sauce and cheddar mix.',
    ),
    inspiredBy: instagram('Creamy Buffalo Chicken', 'DagDJICidjE'),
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
          'ostry sos / chili i czosnek granulowany (ilość przyjęta)',
          'hot sauce / chilli and garlic powder (assumed amount)',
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
    id: 'ig-firsttake-2-wrapy-caesar-z-kurczakiem',
    name: say('Wrapy Caesar z kurczakiem', 'Chopped chicken Caesar wraps'),
    kind: 'obiad',
    minutes: 30,
    tool: say('Frytkownica', 'Air fryer'),
    servings: 4,
    description: say(
      'Siekany kurczak z chrupiącym bekonem i sałatą w jogurtowym sosie Caesar.',
      'Chopped chicken with crisp bacon and lettuce in a yoghurt Caesar sauce.',
    ),
    inspiredBy: instagram('Chopped Chicken Caesar Wraps', 'DavY4TsK-e1'),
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
    id: 'ig-firsttake-2-tiramisu-chia-meal-prep',
    name: say('Budyń chia o smaku tiramisu', 'Tiramisu chia pudding'),
    kind: 'miska',
    minutes: 25,
    tool: say('Słoiki', 'Jars'),
    servings: 3,
    description: say(
      'Budyń chia z jogurtem, kawą i kakao, rozlany do słoiczków na kilka dni.',
      'A chia pudding with yoghurt, coffee and cocoa, jarred for the next few days.',
    ),
    inspiredBy: instagram('Meal Prep Tiramisu Chia Pudding', 'DavDKI_iVrP'),
    items: [
      { ingredient: 'chia', grams: 30 },
      {
        ingredient: 'proteinYogurt',
        grams: 100,
        measure: say('wysokobiałkowy jogurt grecki', 'high-protein Greek yoghurt'),
      },
      {
        ingredient: 'whey',
        grams: 20,
        measure: say('waniliowa odżywka', 'vanilla protein'),
      },
      { ingredient: 'cocoa', grams: 10 },
      {
        ingredient: 'zeroSyrup',
        grams: 20,
        measure: say('syrop klonowy bez cukru', 'sugar-free maple syrup'),
      },
      {
        ingredient: 'milk',
        grams: 50,
        measure: say('lekkie mleko', 'light milk'),
      },
      {
        ingredient: 'coffee',
        grams: 30,
        measure: say('1 shot espresso', '1 shot of espresso'),
      },
    ],
    steps: [
      say(
        'Wymieszaj jogurt, odżywkę, kakao, syrop, mleko i kawę na gładki krem.',
        'Mix the yoghurt, protein, cocoa, syrup, milk and coffee into a smooth cream.',
      ),
      say('Wsyp chia i dobrze wymieszaj.', 'Stir in the chia thoroughly.'),
      say('Rozlej do 3 słoików.', 'Divide between 3 jars.'),
      say('Odstaw do lodówki na noc, aż chia napęcznieje.', 'Chill overnight until the chia has swollen.'),
    ],
  },
  {
    id: 'ig-firsttake-2-miska-z-kurczakiem-i-maslem-orzechowym',
    name: say('Miska z kurczakiem w ostrym sosie orzechowym', 'Peanut butter chilli chicken bowl'),
    kind: 'slone',
    minutes: 15,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Ugotowany kurczak z ogórkiem i kapustą w sosie z masła orzechowego, sojowego i chilli.',
      'Cooked chicken with cucumber and cabbage in a peanut butter, soy and chilli sauce.',
    ),
    inspiredBy: instagram('Peanut Butter Chilli Chicken Bowl', 'Da2yRE7iaMY'),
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
    id: 'ig-firsttake-2-kurczak-pesto-z-ryzem-z-piekarnika',
    name: say('Zapiekany kurczak pesto z ryżem', 'Creamy pesto chicken and rice bake'),
    kind: 'obiad',
    minutes: 50,
    tool: say('Piekarnik', 'Oven'),
    description: say(
      'Kurczak, ryż i szpinak zapieczone w jogurtowo-pesto sosie z suszonymi pomidorami.',
      'Chicken, rice and spinach baked in a yoghurt-pesto sauce with sun-dried tomatoes.',
    ),
    inspiredBy: instagram('Creamy Pesto Chicken & Rice Bake', 'DbBZisYifsa'),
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
        measure: say('garść szpinaku (ilość przyjęta)', 'a handful of spinach (assumed amount)'),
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
    id: 'ig-firsttake-2-salatka-jajeczna-z-tunczykiem-jogurt',
    name: say('Sałatka z tuńczykiem i jajkiem', 'Tuna egg salad'),
    kind: 'slone',
    minutes: 10,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Tuńczyk, jajka i warzywa w lekkim dressingu z jogurtu i majonezu.',
      'Tuna, eggs and vegetables in a light yoghurt and mayo dressing.',
    ),
    inspiredBy: instagram('Tuna Egg Salad', 'DbGnfiuKG4e'),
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
    id: 'ig-firsttake-2-pasta-z-kurczaka-i-sezamu',
    name: say('Białkowa pasta z kurczaka', 'High-protein chicken spread'),
    kind: 'slone',
    minutes: 25,
    tool: say('Miska', 'Bowl'),
    servings: 4,
    description: say(
      'Szarpany kurczak z jogurtem, warzywami i pastą sezamową, do kanapek lub na sałatę.',
      'Shredded chicken with yoghurt, vegetables and a sesame paste for sandwiches or on lettuce.',
    ),
    inspiredBy: instagram('High Protein Chicken Salad/Spread', 'DbI0kHNq5VF'),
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
    id: 'ig-firsttake-2-salatka-ogorkowa-z-tunczykiem',
    name: say('Białkowa sałatka ogórkowa z tuńczykiem', 'High-protein cucumber tuna salad'),
    kind: 'slone',
    minutes: 5,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Ogórek i tuńczyk w gęstym sosie jogurtowo-sojowym.',
      'Cucumber and tuna in a thick yoghurt and soy dressing.',
    ),
    inspiredBy: instagram('High Protein Cucumber Salad', 'DbLpmtWCCE6'),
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
    id: 'ig-firsttake-2-zapiekanka-jajeczna-z-kurczakiem-i-warzywami',
    name: say('Zapiekanka jajeczna z kurczakiem i warzywami', 'Egg, chicken and veggie bake'),
    kind: 'slone',
    minutes: 35,
    tool: say('Piekarnik', 'Oven'),
    servings: 4,
    description: say(
      'Jajka zalane na tortilli z kurczakiem, warzywami i trzema serami.',
      'Eggs poured over a tortilla base with chicken, vegetables and three cheeses.',
    ),
    inspiredBy: instagram('Super Simple High Protein Egg + Chicken Veggie Bake', 'Dbvq3_biw8T'),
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
    id: 'ig-firsttake-2-sniadaniowe-bajgle-z-papieru-ryzowego',
    name: say('Śniadaniowe bajgle z papieru ryżowego', 'Rice paper breakfast bagel'),
    kind: 'slone',
    minutes: 10,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Papier ryżowy zanurzony w jajku i złożony w bajgla z bekonem i serem.',
      'Rice paper dipped in egg and shaped into a bagel with bacon and cheese.',
    ),
    inspiredBy: instagram('Breakfast Bagels (Bacon, Egg & Cheese)', 'Db6F3xitguu'),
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
    id: 'ig-firsttake-2-kurczak-pesto-meal-prep',
    name: say('Kurczak pesto z ryżem na kilka dni', 'Chicken pesto meal-prep bowl'),
    kind: 'obiad',
    minutes: 60,
    tool: say('Piekarnik', 'Oven'),
    servings: 4,
    description: say(
      'Kurczak i ryż w jogurtowo-pesto sosie ze szpinakiem, upieczone w jednym naczyniu.',
      'Chicken and rice in a yoghurt-pesto sauce with spinach, baked in one dish.',
    ),
    inspiredBy: instagram('Chicken Pesto Meal Prep Bowl', 'DcG5RusCh7B'),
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
    id: 'ig-firsttake-2-jajeczna-salatka-z-tunczykiem-i-serkiem',
    name: say('Pasta jajeczna z tuńczykiem i serkiem', 'High-protein egg and tuna salad'),
    kind: 'slone',
    minutes: 25,
    tool: say('Miska', 'Bowl'),
    servings: 2,
    description: say(
      'Tuńczyk, jajka na twardo i serek śmietankowy z korniszonami i koperkiem.',
      'Tuna, hard-boiled eggs and cream cheese with gherkins and dill.',
    ),
    inspiredBy: instagram('High Protein Egg Tuna Salad', 'DcEYhFWiinH'),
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
];
