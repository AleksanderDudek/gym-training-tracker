import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Dishes reworked from the Instagram profiles @dariacaputa and @fajnaforma. Only the idea of each
 * dish comes from a post; the amounts are the post's own (household measures turned into grams),
 * and every word is written here. A dish that needed a product this app does not list, or that
 * does not pass THE RULE at the post's own amounts, is not in this file.
 */
export const IG_DARIACAPUTA_FAJNAFORMA_RECIPES: Recipe[] = [
  {
    id: 'ig-dariacaputa-pianka-truskawkowa-z-kazeina',
    name: say('Pianka truskawkowa z serkiem wiejskim', 'Strawberry cottage cheese mousse'),
    kind: 'miska',
    minutes: 10,
    tool: say('Blender i mikser', 'Blender and hand mixer'),
    description: say(
      'Mrożone truskawki, serek wiejski i białko w proszku, długo ubijane do puszystej piany.',
      'Frozen strawberries, cottage cheese and protein powder, whipped for a long time into a fluffy mousse.',
    ),
    inspiredBy: instagram('Pianka truskawkowa z kazeiną', 'Df4xhJisSqd'),
    items: [
      { ingredient: 'strawberries', grams: 300, measure: say('300 g mrożonych', '300 g frozen') },
      { ingredient: 'cottage', grams: 200, measure: say('1 kubek serka wiejskiego', '1 tub of cottage cheese') },
      { ingredient: 'whey', grams: 30, measure: say('1 miarka (kazeina lub serwatka)', '1 scoop (casein or whey)') },
      { ingredient: 'water', grams: 225, measure: say('ok. 225 ml', 'about 225 ml') },
    ],
    steps: [
      say(
        'Zblenduj truskawki z serkiem, białkiem w proszku i wodą na gładką masę.',
        'Blend the strawberries with the cottage cheese, protein powder and water until smooth.',
      ),
      say(
        'Dodaj odrobinę gumy ksantanowej (1–2 g), jeśli ją masz – piana będzie trwalsza.',
        'Add a little xanthan gum (1–2 g) if you have it – the mousse will hold its shape longer.',
      ),
      say(
        'Ubijaj mikserem co najmniej 5 minut, aż masa wyraźnie urośnie i zgęstnieje.',
        'Whip with a mixer for at least 5 minutes until the mass has clearly grown and thickened.',
      ),
      say('Przełóż do miski i jedz od razu.', 'Spoon into a bowl and eat straight away.'),
    ],
  },
  {
    id: 'ig-dariacaputa-pianka-truskawkowo-borowkowa',
    name: say('Pianka truskawkowo-borówkowa', 'Strawberry and blueberry mousse'),
    kind: 'miska',
    minutes: 15,
    tool: say('Blender i mikser', 'Blender and hand mixer'),
    description: say(
      'Duża miska owocowej piany na serku wiejskim i białku, na wierzch to, co lubisz chrupać.',
      'A big bowl of fruity mousse on cottage cheese and protein, with whatever you like to crunch on top.',
    ),
    inspiredBy: instagram('Pianka truskawkowo-borówkowa z kazeiną', 'DVvo5Z6DEHw'),
    items: [
      { ingredient: 'strawberries', grams: 250, measure: say('250 g mrożonych', '250 g frozen') },
      { ingredient: 'blueberries', grams: 100, measure: say('100 g mrożonych', '100 g frozen') },
      {
        ingredient: 'cottage',
        grams: 200,
        measure: say('1 kubek serka wiejskiego lekkiego', '1 tub of light cottage cheese'),
      },
      { ingredient: 'whey', grams: 50, measure: say('2 miarki (kazeina lub serwatka)', '2 scoops (casein or whey)') },
      { ingredient: 'water', grams: 200, measure: say('200 ml', '200 ml') },
    ],
    steps: [
      say(
        'Wrzuć owoce, serek, białko w proszku i wodę do blendera i zmiksuj na gładko.',
        'Put the fruit, cottage cheese, protein powder and water in a blender and blitz until smooth.',
      ),
      say(
        'Dosyp szczyptę gumy ksantanowej (1–2 g) i ubijaj mikserem 5–10 minut, aż masa się napowietrzy.',
        'Add a pinch of xanthan gum (1–2 g) and whip with a mixer for 5–10 minutes until airy.',
      ),
      say(
        'Przy mniejszej ilości białka w proszku piana też wyjdzie, tylko lżejsza w smaku.',
        'With less protein powder the mousse still works, just a lighter taste.',
      ),
      say('Podaj od razu, z orzechami lub chrupkami na wierzchu.', 'Serve at once, topped with nuts or crisps.'),
    ],
  },
  {
    id: 'ig-dariacaputa-pasta-jajeczna-z-twarogiem-i-awokado',
    name: say('Pasta jajeczna z twarogiem i awokado', 'Egg, quark and avocado spread'),
    kind: 'slone',
    minutes: 25,
    servings: 2,
    tool: say('Garnek i miska', 'Pot and bowl'),
    description: say(
      'Gotowane jajka rozgniecione z kostką chudego twarogu i awokado, doprawione curry – na kanapki albo do chrupkiego pieczywa.',
      'Boiled eggs mashed with a block of low-fat quark and avocado, seasoned with curry – for sandwiches or crispbread.',
    ),
    inspiredBy: instagram('Pasta jajeczna z twarogiem i awokado', 'DYfSk_Dsr9x'),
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
    id: 'ig-dariacaputa-czekoladowy-twarog',
    name: say('Czekoladowy twaróg w 2 minuty', 'Chocolate quark in two minutes'),
    kind: 'miska',
    minutes: 2,
    tool: say('Miska i łyżka', 'Bowl and spoon'),
    description: say(
      'Chudy twaróg rozmieszany z kakao na gęsty, czekoladowy krem – bez gotowania i bez miksera.',
      'Low-fat quark stirred with cocoa into a thick chocolate cream – no cooking and no mixer.',
    ),
    inspiredBy: instagram('Czekoladowy twaróg w 2 minuty', 'DYZVqBSsQRG'),
    items: [
      { ingredient: 'quark', grams: 250, measure: say('1 kostka kremowego twarogu', '1 block of creamy quark') },
      { ingredient: 'cocoa', grams: 15, measure: say('1,5 łyżki', '1.5 tbsp') },
    ],
    steps: [
      say('Przełóż twaróg do miski i wsyp kakao.', 'Put the quark in a bowl and add the cocoa.'),
      say(
        'Mieszaj, aż zniknie każda grudka; gdy masa jest za ciężka, dolej łyżkę wody, mleka lub jogurtu.',
        'Stir until no lumps are left; if it is too heavy, add a spoon of water, milk or yoghurt.',
      ),
      say('Dosłodź do smaku i dodaj owoce albo orzechy.', 'Sweeten to taste and add fruit or nuts.'),
    ],
  },
  {
    id: 'ig-dariacaputa-bezowa-chmurka-z-bialek',
    name: say('Bezowa chmurka z białek', 'Egg-white meringue cloud'),
    kind: 'miska',
    minutes: 20,
    tool: say('Mikser i piekarnik', 'Hand mixer and oven'),
    description: say(
      'Wielka porcja ubitych białek z cynamonem, zapieczona na lekko złoty, puszysty deser.',
      'A huge portion of whipped egg whites with cinnamon, baked into a lightly golden, fluffy dessert.',
    ),
    inspiredBy: instagram('Objętościowa bezowa chmurka z białek', 'DWjfeRGjHsx'),
    items: [
      { ingredient: 'eggWhites', grams: 230, measure: say('ok. 225 ml białek', 'about 225 ml of whites') },
      { ingredient: 'sweetener', grams: 3, measure: say('pokruszone tabletki słodzące', 'crushed sweetener tablets') },
      { ingredient: 'cinnamon', grams: 2, measure: say('1 łyżeczka', '1 tsp') },
      {
        ingredient: 'potatoStarch',
        grams: 5,
        measure: say('1 łyżeczka skrobi lub budyniu bez cukru', '1 tsp starch or sugar-free pudding powder'),
      },
    ],
    steps: [
      say(
        'Ubij białka na sztywną pianę w czystej, suchej misce.',
        'Whip the whites to stiff peaks in a clean, dry bowl.',
      ),
      say(
        'Delikatnie wmieszaj słodzik, cynamon i skrobię, żeby nie opadła piana.',
        'Fold in the sweetener, cinnamon and starch gently so the foam does not collapse.',
      ),
      say(
        'Przełóż do naczynia wyłożonego papierem, lekko natłuszczonego sprayem.',
        'Move to a dish lined with baking paper, lightly sprayed with oil.',
      ),
      say(
        'Piecz ok. 10 minut w 200°C, do lekkiego zarumienienia.',
        'Bake for about 10 minutes at 200°C until lightly browned.',
      ),
    ],
  },
  {
    id: 'ig-fajnaforma-placuszki-twarogowe',
    name: say('Placuszki twarogowe z odżywką', 'Quark and protein mini pancakes'),
    kind: 'miska',
    minutes: 30,
    servings: 13,
    tool: say('Blender i patelnia', 'Blender and frying pan'),
    description: say(
      'Kilkanaście małych placuszków z twarogu, jajek i mąki, wzmocnionych waniliową odżywką.',
      'A dozen or so small pancakes from quark, eggs and flour, boosted with vanilla protein powder.',
    ),
    inspiredBy: instagram('Proteinowe placuszki twarogowe', 'DTX106PjMpA', 'reel'),
    items: [
      { ingredient: 'quark', grams: 250, measure: say('250 g twarogu', '250 g quark') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'milk', grams: 100, measure: say('100 ml', '100 ml') },
      { ingredient: 'flour', grams: 100, measure: say('100 g', '100 g') },
      { ingredient: 'whey', grams: 30, measure: say('1 miarka waniliowej', '1 scoop of vanilla') },
    ],
    steps: [
      say(
        'Zblenduj twaróg z jajkami i mlekiem na gładką masę.',
        'Blend the quark with the eggs and milk until smooth.',
      ),
      say(
        'Dodaj mąkę, odżywkę i łyżeczkę proszku do pieczenia, wymieszaj na gęste ciasto.',
        'Add the flour, protein powder and a teaspoon of baking powder and mix into a thick batter.',
      ),
      say(
        'Smaż małe placuszki na rozgrzanej patelni po 2–3 minuty z każdej strony.',
        'Fry small pancakes in a hot pan for 2–3 minutes on each side.',
      ),
      say(
        'Podawaj z karmelizowanym jabłkiem, bananem albo powidłami.',
        'Serve with caramelised apple, banana or plum jam.',
      ),
    ],
  },
  {
    id: 'ig-fajnaforma-pizza-na-serku-wiejskim',
    name: say('Pizza na spodzie z serka wiejskiego', 'Cottage cheese base pizza'),
    kind: 'slone',
    minutes: 40,
    servings: 2,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Spód z jajek i serka wiejskiego zamiast mąki, z passatą i mozzarellą light; dodatki dobierasz sam.',
      'A base of eggs and cottage cheese instead of flour, with passata and light mozzarella; choose your own toppings.',
    ),
    inspiredBy: instagram('Fit pizza na spodzie z serka wiejskiego', 'DeesIFhMFOT', 'reel'),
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
];
