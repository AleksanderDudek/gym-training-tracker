import { say } from '../../../i18n';
import type { Recipe } from '../catalog';
import { instagram } from './source';

/**
 * Second pass over the Instagram profile @food.patkaa: dishes that were first left out for want of
 * an ingredient and now pass THE RULE on typical values with the post's own amounts. The dish and
 * its idea come from the posts; the amounts are the posts' own (household measures turned into
 * grams), the swaps to this app's ingredients and every word are written here.
 */
export const IG_FOOD_PATKAA_2_RECIPES: Recipe[] = [
  {
    id: 'ig-patkaa-proteinowa-rolada-kakaowa',
    name: say('Proteinowa rolada kakaowa', 'Cocoa protein roll'),
    kind: 'miska',
    minutes: 45,
    servings: 12,
    tool: say('Miska, blacha i piekarnik', 'Bowl, tray and oven'),
    description: say(
      'Cienki kakaowy biszkopt zwinięty z kremem z twarogu i skyru, pod kakaową polewą z serka – lekki deser w dużej rolce.',
      'A thin cocoa sponge rolled around a quark-and-skyr cream under a cocoa cream-cheese topping – a light dessert from one big roll.',
    ),
    inspiredBy: instagram('Proteinowa rolada', 'Dgsm7DbKga6', 'reel'),
    items: [
      { ingredient: 'egg', grams: 165, measure: say('3 jajka', '3 eggs') },
      {
        ingredient: 'flour',
        grams: 30,
        measure: say('30 g mąki', '30 g flour'),
      },
      {
        ingredient: 'whey',
        grams: 10,
        measure: say('10 g odżywki do ciasta', '10 g protein powder in the sponge'),
      },
      {
        ingredient: 'cocoa',
        grams: 15,
        measure: say(
          '5 g kakao do ciasta + 10 g kakao na górę',
          '5 g cocoa in the sponge + 10 g cocoa for the topping',
        ),
      },
      {
        ingredient: 'sweetener',
        grams: 35,
        measure: say(
          '15 g erytrytolu do ciasta + 20 g słodzika do środka',
          '15 g erythritol in the sponge + 20 g sweetener for the filling',
        ),
      },
      {
        ingredient: 'milk',
        grams: 45,
        measure: say('45 ml mleka', '45 ml milk'),
      },
      {
        ingredient: 'quark',
        grams: 400,
        measure: say('400 g chudego twarogu do środka', '400 g lean quark for the filling'),
      },
      {
        ingredient: 'proteinYogurt',
        grams: 230,
        measure: say(
          '150 g skyru waniliowego do środka + 80 g skyru waniliowego na górę',
          '150 g vanilla skyr for the filling + 80 g vanilla skyr for the topping',
        ),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 150,
        measure: say('150 g serka śmietankowego light na górę', '150 g light cream cheese for the topping'),
      },
    ],
    steps: [
      say(
        'Oddziel białka od żółtek i ubij białka na sztywną pianę.',
        'Separate the eggs and whip the whites to stiff peaks.',
      ),
      say(
        'Wymieszaj żółtka z mąką, odżywką, kakao, słodzikiem, mlekiem i szczyptą proszku, potem delikatnie wmieszaj pianę.',
        'Mix the yolks with the flour, protein powder, cocoa, sweetener, milk and a pinch of baking powder, then fold in the whites.',
      ),
      say(
        'Wyłóż masę na blachę z papierem i piecz około 10 minut w 170°C, po czym zwiń ciepły biszkopt razem z papierem.',
        'Spread the batter on a lined tray and bake about 10 minutes at 170°C, then roll the warm sponge up with its paper.',
      ),
      say(
        'Zmiksuj twaróg ze skyrem i słodzikiem, rozwiń ostudzony biszkopt, posmaruj kremem i zwiń ponownie.',
        'Blend the quark with the skyr and sweetener, unroll the cooled sponge, spread the cream and roll it up again.',
      ),
      say(
        'Wymieszaj serek ze skyrem i kakao, posmaruj wierzch i schłódź przed pokrojeniem na 12 kawałków.',
        'Mix the cream cheese with the skyr and cocoa, coat the top and chill before cutting into 12 slices.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-fit-rolada-kawowa',
    name: say('Fit rolada kawowa', 'Coffee protein roll'),
    kind: 'miska',
    minutes: 45,
    servings: 12,
    tool: say('Miska, blacha i piekarnik', 'Bowl, tray and oven'),
    description: say(
      'Kakaowy biszkopt zwinięty z kawowym kremem z twarogu, skyru i serka – deser, który kroi się na dwanaście kawałków.',
      'A cocoa sponge rolled around a coffee cream of quark, skyr and cream cheese – a dessert that cuts into twelve slices.',
    ),
    inspiredBy: instagram('Fit rolada kawowa', 'DSK6JK_DNxj', 'reel'),
    items: [
      { ingredient: 'egg', grams: 165, measure: say('3 jajka', '3 eggs') },
      {
        ingredient: 'flour',
        grams: 30,
        measure: say('30 g mąki', '30 g flour'),
      },
      {
        ingredient: 'whey',
        grams: 25,
        measure: say('25 g odżywki', '25 g protein powder'),
      },
      { ingredient: 'cocoa', grams: 5, measure: say('5 g kakao', '5 g cocoa') },
      {
        ingredient: 'sweetener',
        grams: 65,
        measure: say(
          '15 g erytrytolu do ciasta + 50 g erytrytolu do kremu',
          '15 g erythritol in the sponge + 50 g erythritol for the cream',
        ),
      },
      {
        ingredient: 'milk',
        grams: 50,
        measure: say('50 ml mleka', '50 ml milk'),
      },
      {
        ingredient: 'quark',
        grams: 250,
        measure: say('250 g twarogu z wiaderka', '250 g bucket quark'),
      },
      {
        ingredient: 'skyr',
        grams: 80,
        measure: say('80 g skyru naturalnego', '80 g plain skyr'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 80,
        measure: say('80 g serka kanapkowego', '80 g spreadable cream cheese'),
      },
      {
        ingredient: 'coffee',
        grams: 5,
        measure: say('2 łyżeczki kawy rozpuszczalnej', '2 tsp instant coffee'),
      },
    ],
    steps: [
      say(
        'Ubij białka na sztywno, a żółtka wymieszaj z mąką, odżywką, kakao, słodzikiem, mlekiem i proszkiem.',
        'Whip the whites stiff and mix the yolks with the flour, protein powder, cocoa, sweetener, milk and baking powder.',
      ),
      say(
        'Delikatnie połącz masę z pianą, wyłóż na blachę z papierem i piecz około 10 minut w 170°C.',
        'Fold the two together, spread on a lined tray and bake about 10 minutes at 170°C.',
      ),
      say(
        'Od razu zwiń gorący biszkopt w ściereczkę i zostaw do wystudzenia.',
        'Roll the hot sponge up in a tea towel straight away and let it cool.',
      ),
      say(
        'Zblenduj twaróg ze skyrem, serkiem, erytrytolem i kawą, rozwiń biszkopt, posmaruj kremem i zwiń ponownie.',
        'Blend the quark with the skyr, cream cheese, erythritol and coffee, unroll the sponge, spread the cream and roll it up again.',
      ),
      say(
        'Schłódź roladę w lodówce i pokrój na 12 kawałków.',
        'Chill the roll in the fridge and cut it into 12 slices.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-jednoporcjowy-sernik-oreo',
    name: say('Jednoporcjowy sernik z ciasteczkiem', 'Single-serve cookie cheesecake'),
    kind: 'miska',
    minutes: 45,
    tool: say('Miska, naczynko i piekarnik', 'Bowl, ramekin and oven'),
    description: say(
      'Gęsty sernik ze skyru, serka i odżywki, pieczony w małym naczyniu w kąpieli wodnej – jedna porcja z dużą dawką białka.',
      'A dense skyr, cream-cheese and protein cheesecake baked in one small dish in a water bath – a single serving with plenty of protein.',
    ),
    inspiredBy: instagram('Jednoporcjowy sernik Oreo', 'DbJRHFcMaV1', 'reel'),
    items: [
      {
        ingredient: 'skyr',
        grams: 225,
        measure: say('225 g skyru naturalnego', '225 g plain skyr'),
      },
      {
        ingredient: 'creamCheeseLight',
        grams: 40,
        measure: say('40 g serka light', '40 g light cream cheese'),
      },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('1 miarka odżywki', '1 scoop protein powder'),
      },
      {
        ingredient: 'sweetener',
        grams: 20,
        measure: say('20 g erytrytolu', '20 g erythritol'),
      },
      {
        ingredient: 'potatoStarch',
        grams: 8,
        measure: say('8 g budyniu (skrobi)', '8 g pudding powder (starch)'),
      },
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
    ],
    steps: [
      say(
        'Wymieszaj skyr z serkiem, odżywką, erytrytolem, budyniem i jajkiem na gładką masę.',
        'Mix the skyr with the cream cheese, protein powder, erythritol, pudding powder and egg until smooth.',
      ),
      say(
        'Przelej do małego naczynia, wmieszaj pokruszone ciasteczko, jeśli je masz (nie jest liczone w makro).',
        'Pour into a small dish and stir in a crumbled cookie if you have one (not counted in the macros).',
      ),
      say(
        'Piecz około 30 minut w 165°C, a na dnie piekarnika postaw naczynie z gorącą wodą.',
        'Bake about 30 minutes at 165°C with a dish of hot water on the oven floor.',
      ),
      say('Ostudź i schłódź w lodówce co najmniej 2 godziny.', 'Cool and chill in the fridge for at least 2 hours.'),
    ],
  },
  {
    id: 'ig-patkaa-omlet-bueno',
    name: say('Omlet z kremem budyniowym', 'Protein omelette with pudding cream'),
    kind: 'miska',
    minutes: 15,
    tool: say('Patelnia i miska', 'Pan and bowl'),
    description: say(
      'Puszysty omlet z białą pianą, wypełniony budyniem z kremem orzechowym i przykryty skyrem z kakao.',
      'A fluffy omelette filled with pudding and nut cream and topped with cocoa skyr.',
    ),
    inspiredBy: instagram('OMLET KINDER BUENO', 'DbD70x4MiL-', 'reel'),
    items: [
      { ingredient: 'egg', grams: 110, measure: say('2 jajka', '2 eggs') },
      {
        ingredient: 'flour',
        grams: 20,
        measure: say('20 g mąki', '20 g flour'),
      },
      {
        ingredient: 'whey',
        grams: 25,
        measure: say('25 g odżywki waniliowej', '25 g vanilla protein powder'),
      },
      {
        ingredient: 'proteinYogurt',
        grams: 100,
        measure: say('100 g puddingu waniliowego', '100 g vanilla pudding'),
      },
      {
        ingredient: 'peanutButter',
        grams: 10,
        measure: say(
          '10 g kremu orzechowego (liczone jak masło orzechowe)',
          '10 g nut cream (counted as peanut butter)',
        ),
      },
      {
        ingredient: 'skyr',
        grams: 70,
        measure: say('70 g skyru na wierzch', '70 g skyr on top'),
      },
      {
        ingredient: 'cocoa',
        grams: 1,
        measure: say('szczypta kakao', 'a pinch of cocoa'),
      },
    ],
    steps: [
      say(
        'Ubij białka na sztywno, a żółtka wymieszaj z mąką, proszkiem i odżywką.',
        'Whip the whites stiff and mix the yolks with the flour, baking powder and protein powder.',
      ),
      say(
        'Delikatnie połącz oba i usmaż omlet na małej patelni pod przykryciem.',
        'Fold the two together and cook the omelette in a small pan under a lid.',
      ),
      say(
        'Wymieszaj pudding z kremem orzechowym i wypełnij nim omlet.',
        'Mix the pudding with the nut cream and fill the omelette.',
      ),
      say('Na wierzch wyłóż skyr oprószony kakao.', 'Top with skyr dusted with cocoa.'),
    ],
  },
  {
    id: 'ig-patkaa-salatka-z-kurczakiem-i-awokado',
    name: say('Sałatka z kurczakiem i dressingiem z awokado', 'Chicken salad with avocado dressing'),
    kind: 'obiad',
    minutes: 20,
    tool: say('Patelnia lub air fryer, miska', 'Pan or air fryer, bowl'),
    description: say(
      'Kurczak z warzywami, fasolą i kukurydzą pod kremowym dressingiem z awokado i jogurtu.',
      'Chicken with vegetables, beans and sweetcorn under a creamy avocado-and-yoghurt dressing.',
    ),
    inspiredBy: instagram('Sałatka z kurczakiem i dressingiem z awokado', 'DcgjRDLMLns', 'reel'),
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
    id: 'ig-patkaa-fit-kinder-pingui',
    name: say('Fit deser mleczno-czekoladowy', 'Fit milk-and-chocolate sponge dessert'),
    kind: 'miska',
    minutes: 35,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Małe kakaowe ciasto przekrojone i przełożone białym twarogowym kremem oraz czekoladową warstwą – jedna wysokobiałkowa porcja.',
      'A small cocoa sponge split and layered with a white quark cream and a chocolate layer – one high-protein serving.',
    ),
    inspiredBy: instagram('FIT KINDER PINGUI', 'DZnd6XhMZC1', 'reel'),
    items: [
      {
        ingredient: 'flour',
        grams: 20,
        measure: say('20 g mąki', '20 g flour'),
      },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say(
          '15 g odżywki do ciasta + 15 g odżywki do czekoladowej warstwy',
          '15 g protein powder in the sponge + 15 g protein powder for the chocolate layer',
        ),
      },
      {
        ingredient: 'cocoa',
        grams: 25,
        measure: say(
          '5 g kakao do ciasta + 20 g kakao do czekoladowej warstwy',
          '5 g cocoa in the sponge + 20 g cocoa for the chocolate layer',
        ),
      },
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'milk',
        grams: 155,
        measure: say(
          '40 ml mleka do ciasta + 70 ml mleka do białej masy + 45 ml mleka do czekoladowej warstwy',
          '40 ml milk in the sponge + 70 ml milk for the white cream + 45 ml milk for the chocolate layer',
        ),
      },
      {
        ingredient: 'quark',
        grams: 250,
        measure: say('250 g twarogu', '250 g quark'),
      },
      {
        ingredient: 'sweetener',
        grams: 25,
        measure: say('25 g erytrytolu', '25 g erythritol'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 12,
        measure: say('12 g gorzkiej czekolady', '12 g dark chocolate'),
      },
    ],
    steps: [
      say(
        'Wymieszaj mąkę, odżywkę, kakao, jajko, mleko i szczyptę proszku i upiecz biszkopt przez 15–20 minut w 180°C.',
        'Mix the flour, protein powder, cocoa, egg, milk and a pinch of baking powder and bake the sponge 15–20 minutes at 180°C.',
      ),
      say(
        'Zblenduj twaróg z erytrytolem, mlekiem i kroplami smakowymi na gładki biały krem.',
        'Blend the quark with the erythritol, milk and flavour drops into a smooth white cream.',
      ),
      say(
        'Wymieszaj kakao z odżywką i mlekiem na gęstą czekoladową warstwę.',
        'Stir the cocoa, protein powder and milk into a thick chocolate layer.',
      ),
      say(
        'Przekrój ostudzony biszkopt, przełóż białym kremem i czekoladową warstwą, polej roztopioną czekoladą i schłódź.',
        'Split the cooled sponge, layer it with the white cream and the chocolate layer, drizzle with melted chocolate and chill.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-bowl-czekoladowo-orzechowy',
    name: say('Czekoladowo-orzechowy bowl z twarogiem', 'Chocolate-nut bowl with quark'),
    kind: 'miska',
    minutes: 10,
    tool: say('Blender i miska', 'Blender and bowl'),
    description: say(
      'Dwie warstwy: kremowy twaróg z puddingiem i skyrem oraz czekoladowy pudding z orzechami, całość polana gorzką czekoladą.',
      'Two layers: a creamy quark, pudding and skyr base and a chocolate pudding with nuts, all drizzled with dark chocolate.',
    ),
    inspiredBy: instagram('BOWL KINDER BUENO', 'DXhOPJ9jJrS', 'reel'),
    items: [
      {
        ingredient: 'proteinYogurt',
        grams: 300,
        measure: say('2 x 150 g puddingu czekoladowego', '2 x 150 g chocolate pudding'),
      },
      {
        ingredient: 'quark',
        grams: 150,
        measure: say('150 g twarogu chudego', '150 g lean quark'),
      },
      {
        ingredient: 'skyr',
        grams: 50,
        measure: say('50 g skyru naturalnego', '50 g plain skyr'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 30,
        measure: say(
          '15 g kremu czekoladowego (liczone jak gorzka czekolada) + 15 g gorzkiej czekolady na polewę',
          '15 g chocolate cream (counted as dark chocolate) + 15 g dark chocolate for the topping',
        ),
      },
      {
        ingredient: 'nuts',
        grams: 15,
        measure: say('15 g posiekanych orzechów', '15 g chopped nuts'),
      },
      {
        ingredient: 'oil',
        grams: 2,
        measure: say('2 g oleju kokosowego', '2 g coconut oil'),
      },
    ],
    steps: [
      say(
        'Zblenduj twaróg z pierwszą porcją puddingu i skyrem i przełóż do naczynia.',
        'Blend the quark with the first pudding and the skyr and spoon into a bowl.',
      ),
      say(
        'Wymieszaj drugi pudding z kremem czekoladowym i orzechami i wyłóż na wierzch.',
        'Mix the second pudding with the chocolate cream and nuts and spread on top.',
      ),
      say(
        'Schłódź kilka minut i polej czekoladą rozpuszczoną z olejem.',
        'Chill a few minutes and pour over the chocolate melted with the oil.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-deser-skyr-z-puddingiem-i-orkiszem',
    name: say('Deser ze skyru z puddingiem i preparowanym orkiszem', 'Skyr dessert with pudding and puffed spelt'),
    kind: 'miska',
    minutes: 10,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Warstwa chrupiącego skyru, na niej czekoladowy pudding – szybki deser w naczyniu, który trzeba tylko schłodzić.',
      'A crunchy skyr layer topped with chocolate pudding – a quick dessert you only need to chill.',
    ),
    inspiredBy: instagram('Deser Kinder Country (bowl)', 'DWT-p1mDD00', 'reel'),
    items: [
      {
        ingredient: 'skyr',
        grams: 250,
        measure: say('250 g skyru naturalnego', '250 g plain skyr'),
      },
      {
        ingredient: 'riceCakes',
        grams: 30,
        measure: say(
          '30 g orkiszu preparowanego (liczone jak preparowane wafle)',
          '30 g puffed spelt (counted as puffed rice cake)',
        ),
      },
      {
        ingredient: 'proteinYogurt',
        grams: 150,
        measure: say('150 g puddingu czekoladowego', '150 g chocolate pudding'),
      },
    ],
    steps: [
      say(
        'Wymieszaj skyr z preparowanym orkiszem i kilkoma kroplami aromatu.',
        'Stir the skyr with the puffed spelt and a few drops of flavouring.',
      ),
      say(
        'Wyłóż do naczynia, na wierzch rozsmaruj pudding i posyp dodatkowo preparowanym ryżem, jeśli masz.',
        'Spoon into a dish, spread the pudding on top and add some puffed rice if you have it.',
      ),
      say('Schłódź co najmniej godzinę.', 'Chill for at least an hour.'),
    ],
  },
  {
    id: 'ig-patkaa-sernik-sniadaniowy-z-malinami',
    name: say('Sernik śniadaniowy z malinami', 'Breakfast cheesecake with raspberries'),
    kind: 'miska',
    minutes: 50,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zblendowany twaróg z jajkami upieczony w małej formie pod malinami – sernik, który można zjeść na śniadanie.',
      'Blended quark and eggs baked in a small tin under raspberries – a cheesecake you can eat for breakfast.',
    ),
    inspiredBy: instagram('Sernik śniadaniowy z piekarnika', 'DVbpqnxDFx6', 'reel'),
    items: [
      {
        ingredient: 'quark',
        grams: 250,
        measure: say('250 g twarogu', '250 g quark'),
      },
      { ingredient: 'egg', grams: 110, measure: say('2 jajka', '2 eggs') },
      {
        ingredient: 'nuts',
        grams: 20,
        measure: say('20 g mąki migdałowej (liczone jak orzechy)', '20 g almond flour (counted as nuts)'),
      },
      {
        ingredient: 'raspberries',
        grams: 150,
        measure: say('150 g malin', '150 g raspberries'),
      },
      {
        ingredient: 'sweetener',
        grams: 5,
        measure: say('łyżeczka erytrytolu', '1 tsp erythritol'),
      },
    ],
    steps: [
      say(
        'Zblenduj twaróg z jajkami, zmielonymi orzechami, erytrytolem, proszkiem i wanilią na gładko.',
        'Blend the quark with the eggs, ground nuts, erythritol, baking powder and vanilla until smooth.',
      ),
      say('Przelej do małej formy i ułóż na wierzchu maliny.', 'Pour into a small tin and lay the raspberries on top.'),
      say('Piecz 35–40 minut w 170°C.', 'Bake 35–40 minutes at 170°C.'),
    ],
  },
  {
    id: 'ig-patkaa-makaron-z-kurczakiem-cukinia-i-szpinakiem',
    name: say('Makaron z kurczakiem, cukinią i szpinakiem', 'Pasta with chicken, courgette and spinach'),
    kind: 'obiad',
    minutes: 30,
    tool: say('Garnek i patelnia', 'Pot and pan'),
    description: say(
      'Mała porcja makaronu z kurczakiem, cukinią i szpinakiem w lekkim serkowym sosie.',
      'A small portion of pasta with chicken, courgette and spinach in a light cheesy sauce.',
    ),
    inspiredBy: instagram('Makaron low IG z kurczakiem, cukinią i szpinakiem', 'DVO53lVjFex', 'reel'),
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
    id: 'ig-patkaa-makaron-z-kurczakiem-i-cukinia-w-kremowym-sosie',
    name: say('Makaron z kurczakiem i cukinią w kremowym sosie', 'Creamy pasta with chicken and courgette'),
    kind: 'obiad',
    minutes: 35,
    tool: say('Piekarnik lub air fryer, garnek', 'Oven or air fryer, pot'),
    description: say(
      'Pieczony kurczak z cukinią i makaronem w sosie z serka kremowego.',
      'Roasted chicken and courgette with pasta in a cream-cheese sauce.',
    ),
    inspiredBy: instagram('Makaron w kremowym sosie z kurczakiem i cukinią', 'DYCxmbQsxmE', 'reel'),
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
    id: 'ig-patkaa-proteinowe-brownie-low-ig',
    name: say('Proteinowe brownie na skyrze', 'Skyr protein brownie'),
    kind: 'miska',
    minutes: 40,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Wilgotne brownie ze skyru, jajka, kakao i orzechów, pod kakaową polewą – bez mąki pszennej.',
      'A moist brownie of skyr, egg, cocoa and nuts under a cocoa skyr topping – no wheat flour.',
    ),
    inspiredBy: instagram('PROTEINOWE BROWNIE XXL LOW IG', 'DUv7PAkDEBM', 'reel'),
    items: [
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'skyr',
        grams: 250,
        measure: say('200 g skyru do ciasta i 50 g na polewę', '200 g skyr in the batter and 50 g for the topping'),
      },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('30 g odżywki', '30 g protein powder'),
      },
      {
        ingredient: 'nuts',
        grams: 25,
        measure: say('25 g mąki migdałowej (liczone jak orzechy)', '25 g almond flour (counted as nuts)'),
      },
      {
        ingredient: 'cocoa',
        grams: 20,
        measure: say('15 g kakao do ciasta i 5 g na polewę', '15 g cocoa in the batter and 5 g for the topping'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 15,
        measure: say('15 g gorzkiej czekolady', '15 g dark chocolate'),
      },
      {
        ingredient: 'sweetener',
        grams: 5,
        measure: say('szczypta erytrytolu na polewę', 'a little erythritol for the topping'),
      },
    ],
    steps: [
      say(
        'Wymieszaj jajko z 200 g skyru, odżywką, mielonymi orzechami, 15 g kakao i proszkiem, dolej odrobinę wody.',
        'Mix the egg with 200 g skyr, the protein powder, ground nuts, 15 g cocoa and baking powder and add a splash of water.',
      ),
      say(
        'Wmieszaj posiekaną czekoladę i przelej do małej foremki.',
        'Stir in the chopped chocolate and pour into a small tin.',
      ),
      say('Piecz około 30 minut w 180°C i ostudź.', 'Bake about 30 minutes at 180°C and let it cool.'),
      say(
        'Rozsmaruj na wierzchu resztę skyru z kakao i erytrytolem.',
        'Spread the remaining skyr mixed with cocoa and erythritol on top.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-donut-proteinowy-z-pasta-orzechowa',
    name: say('Proteinowy donut ze skyrem', 'Skyr protein doughnut'),
    kind: 'miska',
    minutes: 30,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Pieczony pączek ze skyru, jajka i odżywki z orzechowym kremem na wierzchu.',
      'A baked doughnut of skyr, egg and protein powder with a nutty cream on top.',
    ),
    inspiredBy: instagram('DONUTY PISTACJOWE', 'DUfkxOOjKPY', 'reel'),
    items: [
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'flour',
        grams: 30,
        measure: say('30 g mąki', '30 g flour'),
      },
      {
        ingredient: 'whey',
        grams: 20,
        measure: say('20 g odżywki', '20 g protein powder'),
      },
      {
        ingredient: 'skyr',
        grams: 100,
        measure: say('100 g skyru', '100 g skyr'),
      },
      {
        ingredient: 'peanutButter',
        grams: 20,
        measure: say(
          '20 g pasty pistacjowej (liczone jak masło orzechowe)',
          '20 g pistachio paste (counted as peanut butter)',
        ),
      },
    ],
    steps: [
      say(
        'Ubij białko na sztywno i wymieszaj żółtko z mąką, proszkiem, odżywką i skyrem.',
        'Whip the white stiff and mix the yolk with the flour, baking powder, protein powder and skyr.',
      ),
      say(
        'Połącz z pianą, przelej do foremek na pączki i piecz, aż się zarumienią.',
        'Fold in the white, pour into doughnut moulds and bake until golden.',
      ),
      say(
        'Rozrób pastę z odrobiną wody i udekoruj pączka.',
        'Loosen the paste with a little water and decorate the doughnut.',
      ),
    ],
  },
  {
    id: 'ig-patkaa-jednoporcjowe-ciasto-czekoladowe',
    name: say('Jednoporcjowe ciasto czekoladowe z puddingiem', 'Single-serve chocolate cake with pudding'),
    kind: 'miska',
    minutes: 30,
    tool: say('Miska i kokilka, piekarnik', 'Bowl and ramekin, oven'),
    description: say(
      'Małe proteinowe ciasto z płatków i odżywki, podane z ciepłym czekoladowym puddingiem.',
      'A small protein cake of oats and protein powder served with warm chocolate pudding.',
    ),
    inspiredBy: instagram('JEDNOPORCJOWE CIASTO CZEKOLADOWE', 'DUGW_wwjOGG', 'reel'),
    items: [
      {
        ingredient: 'oats',
        grams: 20,
        measure: say('20 g zmielonych płatków', '20 g ground oats'),
      },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('30 g odżywki', '30 g protein powder'),
      },
      { ingredient: 'cocoa', grams: 5, measure: say('5 g kakao', '5 g cocoa') },
      {
        ingredient: 'peanutButter',
        grams: 10,
        measure: say('10 g masła orzechowego', '10 g peanut butter'),
      },
      {
        ingredient: 'proteinYogurt',
        grams: 100,
        measure: say('100 g puddingu czekoladowego', '100 g chocolate pudding'),
      },
    ],
    steps: [
      say(
        'Wymieszaj płatki, odżywkę, kakao, masło orzechowe i proszek z odrobiną wody na gęste ciasto.',
        'Mix the oats, protein powder, cocoa, peanut butter and baking powder with a little water into a thick batter.',
      ),
      say(
        'Przełóż do kokilki i piecz około 20 minut w 180°C.',
        'Spoon into a ramekin and bake about 20 minutes at 180°C.',
      ),
      say('Podaj z lekko podgrzanym puddingiem.', 'Serve with slightly warmed pudding.'),
    ],
  },
  {
    id: 'ig-patkaa-jednoporcjowy-bounty-twarogowy',
    name: say('Jednoporcjowy deser kokosowy z twarogiem', 'Single-serve coconut quark dessert'),
    kind: 'miska',
    minutes: 35,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Czekoladowy spód z odżywki i jajka pod kokosowym kremem z twarogu i skyru, polany gorzką czekoladą.',
      'A chocolate base of protein powder and egg under a coconut quark-and-skyr cream, finished with dark chocolate.',
    ),
    inspiredBy: instagram('JEDNOPORCJOWY BOUNTY', 'DSxqKM8jIrC', 'reel'),
    items: [
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      {
        ingredient: 'milk',
        grams: 100,
        measure: say('100 ml mleka', '100 ml milk'),
      },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('30 g odżywki', '30 g protein powder'),
      },
      {
        ingredient: 'flour',
        grams: 15,
        measure: say('15 g mąki', '15 g flour'),
      },
      { ingredient: 'cocoa', grams: 5, measure: say('5 g kakao', '5 g cocoa') },
      {
        ingredient: 'quark',
        grams: 200,
        measure: say('200 g twarogu chudego', '200 g lean quark'),
      },
      {
        ingredient: 'proteinYogurt',
        grams: 75,
        measure: say('75 g skyru waniliowego', '75 g vanilla skyr'),
      },
      {
        ingredient: 'coconut',
        grams: 10,
        measure: say('10 g wiórków kokosowych', '10 g desiccated coconut'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 15,
        measure: say('15 g gorzkiej czekolady', '15 g dark chocolate'),
      },
    ],
    steps: [
      say(
        'Wymieszaj jajko, mleko, odżywkę, mąkę, kakao i proszek na spód.',
        'Mix the egg, milk, protein powder, flour, cocoa and baking powder for the base.',
      ),
      say(
        'Piecz 20–25 minut w 170°C albo około 3 minuty w mikrofalówce.',
        'Bake 20–25 minutes at 170°C, or about 3 minutes in the microwave.',
      ),
      say(
        'Zmiksuj twaróg ze skyrem, wiórkami i słodzikiem, wyłóż na ostudzony spód.',
        'Blend the quark with the skyr, coconut and sweetener and spread it on the cooled base.',
      ),
      say('Polej roztopioną czekoladą.', 'Drizzle with melted chocolate.'),
    ],
  },
  {
    id: 'ig-patkaa-ptasie-mleczko-xxl',
    name: say('Proteinowe ptasie mleczko', "Protein bird's milk cake"),
    kind: 'miska',
    minutes: 40,
    servings: 12,
    tool: say('Blender, forma i lodówka', 'Blender, tin and fridge'),
    description: say(
      'Pianka z serka wiejskiego i skyru zastygnięta na żelatynie, pod warstwą czekolady – duża forma na kilkanaście kawałków.',
      'A cottage-cheese and skyr mousse set with gelatine under a layer of chocolate – a big tin that cuts into a dozen pieces.',
    ),
    inspiredBy: instagram('Ptasie mleczko XXL', 'DUoCklFjC8Z', 'reel'),
    items: [
      {
        ingredient: 'cottage',
        grams: 800,
        measure: say('800 g serka wiejskiego', '800 g cottage cheese'),
      },
      {
        ingredient: 'skyr',
        grams: 500,
        measure: say('500 g skyru naturalnego', '500 g plain skyr'),
      },
      {
        ingredient: 'whey',
        grams: 30,
        measure: say('30 g odżywki', '30 g protein powder'),
      },
      {
        ingredient: 'gelatin',
        grams: 40,
        measure: say('40 g żelatyny', '40 g gelatine'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 270,
        measure: say(
          '180 g gorzkiej i 90 g mlecznej czekolady (liczone jako gorzka)',
          '180 g dark and 90 g milk chocolate (counted as dark)',
        ),
      },
    ],
    steps: [
      say(
        'Zblenduj serek wiejski na gładko i dodaj skyr oraz odżywkę (zagęstnik do śmietany, jeśli masz, nie jest liczony).',
        'Blend the cottage cheese smooth and add the skyr and protein powder (a cream stabiliser, if you use one, is not counted).',
      ),
      say(
        'Rozpuść żelatynę w 300 ml wrzątku, ostudź i wmieszaj w masę.',
        'Dissolve the gelatine in 300 ml boiling water, cool it and stir into the mixture.',
      ),
      say('Wylej do formy i schłódź do stężenia.', 'Pour into a tin and chill until set.'),
      say('Polej roztopioną czekoladą i pokrój na 12 kawałków.', 'Cover with melted chocolate and cut into 12 pieces.'),
    ],
  },
];
