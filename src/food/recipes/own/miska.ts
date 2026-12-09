import { say } from '../../../i18n';
import type { Recipe } from '../catalog';

/** Sweet dishes: bowls, puddings, pancakes, cakes and desserts. */
export const OWN_SWEET: Recipe[] = [
  {
    id: 'sernik-na-zimno-kokos-pudding',
    name: say('Sernik na zimno z kokosem i puddingiem czekoladowym', 'No-bake cheesecake with coconut and chocolate pudding'),
    kind: 'miska',
    minutes: 25,
    servings: 2,
    tool: say('Blender i 2 słoiczki', 'Blender and 2 jars'),
    description: say(
      'Kokosowa masa z twarogu i skyru na żelatynie, a na wierzchu warstwa czekoladowego puddingu proteinowego. Tężeje w lodówce.',
      'A coconut layer of quark and skyr set with gelatine, topped with chocolate protein pudding. It sets in the fridge.',
    ),
    items: [
      { ingredient: 'quark', grams: 250, measure: say('1 kostka', '1 pack') },
      { ingredient: 'skyr', grams: 150, measure: say('1 mały kubek', '1 small pot') },
      { ingredient: 'gelatin', grams: 12, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'water', grams: 150, measure: say('pół szklanki gorącej', 'half a cup, hot') },
      { ingredient: 'sweetener', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'coconut', grams: 10, measure: say('2 łyżki', '2 tbsp') },
      { ingredient: 'proteinYogurt', grams: 200, measure: say('1 kubek puddingu czekoladowego', '1 pot of chocolate pudding') },
    ],
    steps: [
      say(
        'Rozpuść żelatynę w gorącej wodzie i odstaw, aż przestygnie.',
        'Dissolve the gelatine in the hot water and leave it to cool a little.',
      ),
      say(
        'Zblenduj twaróg ze skyrem i słodzikiem, cienkim strumieniem wlej żelatynę, a na koniec wmieszaj większość wiórków.',
        'Blend the quark with the skyr and sweetener, pour in the gelatine in a thin stream, then stir in most of the coconut.',
      ),
      say(
        'Przelej do słoiczków i schłódź, aż stężeje (ok. 2 godzin). Na wierzch nałóż pudding i posyp resztą wiórków.',
        'Pour into the jars and chill until set (about 2 hours). Top with the pudding and the rest of the coconut.',
      ),
    ],
  },
  {
    id: 'zelki-kefirowe-z-malinami',
    name: say('Żelki z kefiru i malin', 'Kefir and raspberry gummies'),
    kind: 'miska',
    minutes: 25,
    servings: 4,
    tool: say('Garnek i foremka', 'Pot and mould'),
    description: say(
      'Domowe żelki na żelatynie: maliny zmiksowane z kefirem, bez cukru. Kroi się je w kostkę jak cukierki.',
      'Homemade gelatine gummies: raspberries blended with kefir, no sugar. Cut into cubes like sweets.',
    ),
    items: [
      { ingredient: 'kefir', grams: 400, measure: say('1 butelka', '1 bottle') },
      { ingredient: 'raspberries', grams: 200, measure: say('1 szklanka', '1 cup') },
      { ingredient: 'gelatin', grams: 40, measure: say('4 łyżki', '4 tbsp') },
      { ingredient: 'sweetener', grams: 10, measure: say('1 łyżka', '1 tbsp') },
    ],
    steps: [
      say(
        'Podgrzej maliny w garnku, aż się rozpadną, i zmiksuj na gładko.',
        'Warm the raspberries in a pot until they fall apart, then blend until smooth.',
      ),
      say(
        'Wsyp żelatynę do ciepłego musu (nie gotuj) i mieszaj, aż się rozpuści. Dodaj słodzik i wmieszaj kefir.',
        'Stir the gelatine into the warm purée (do not boil) until it dissolves. Add the sweetener and stir in the kefir.',
      ),
      say(
        'Przelej do foremki i schłódź 2–3 godziny. Pokrój w kostkę.',
        'Pour into the mould and chill for 2–3 hours. Cut into cubes.',
      ),
    ],
  },
  {
    id: 'deser-z-serka-z-kakao',
    name: say('Kakaowy deser z serka wiejskiego z orzechami', 'Cocoa cottage cheese dessert with walnuts'),
    kind: 'miska',
    minutes: 5,
    tool: say('Blender', 'Blender'),
    description: say(
      'Serek wiejski zmiksowany z kakao i białkiem na gęsty krem, posypany orzechami włoskimi.',
      'Cottage cheese blended with cocoa and protein powder into a thick cream, topped with walnuts.',
    ),
    items: [
      { ingredient: 'cottage', grams: 300, measure: say('1,5 opakowania', '1½ tubs') },
      { ingredient: 'cocoa', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'whey', grams: 30, measure: say('1 miarka', '1 scoop') },
      { ingredient: 'nuts', grams: 10, measure: say('2 połówki', '2 halves') },
      { ingredient: 'sweetener', grams: 5, measure: say('do smaku', 'to taste') },
    ],
    steps: [
      say(
        'Zblenduj serek wiejski z kakao, białkiem i słodzikiem na gładki krem.',
        'Blend the cottage cheese with the cocoa, protein powder and sweetener into a smooth cream.',
      ),
      say('Przełóż do miseczki i posyp posiekanymi orzechami.', 'Spoon into a bowl and sprinkle with the chopped walnuts.'),
    ],
  },
  {
    id: 'buleczki-twarogowe-z-borowkami',
    name: say('Bułeczki twarogowe z borówkami', 'Quark buns with blueberries'),
    kind: 'miska',
    minutes: 35,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Miękkie bułeczki z twarogu z białkiem w proszku i garścią borówek – na śniadanie albo do pudełka.',
      'Soft buns of quark and protein powder with a handful of blueberries – for breakfast or the lunchbox.',
    ),
    items: [
      { ingredient: 'quark', grams: 250, measure: say('1 kostka', '1 pack') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'whey', grams: 30, measure: say('1 miarka', '1 scoop') },
      { ingredient: 'flour', grams: 30, measure: say('2 łyżki', '2 tbsp') },
      { ingredient: 'potatoStarch', grams: 10, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'blueberries', grams: 60, measure: say('garść', 'a handful') },
      { ingredient: 'sweetener', grams: 10, measure: say('1 łyżka', '1 tbsp') },
    ],
    steps: [
      say(
        'Rozgnieć twaróg z jajkami, białkiem, mąką, skrobią, słodzikiem i szczyptą proszku do pieczenia.',
        'Mash the quark with the eggs, protein powder, flour, starch, sweetener and a pinch of baking powder.',
      ),
      say(
        'Delikatnie wmieszaj borówki i nakładaj łyżką 6 kopczyków na blachę z papierem.',
        'Gently fold in the blueberries and spoon 6 mounds onto a lined baking tray.',
      ),
      say('Piecz 20–25 minut w 180°C, aż się zrumienią.', 'Bake for 20–25 minutes at 180°C until golden.'),
    ],
  },
  {
    id: 'placuszki-szpinakowo-bananowe',
    name: say('Placuszki szpinakowo-bananowe z białkiem', 'Spinach and banana protein pancakes'),
    kind: 'miska',
    minutes: 15,
    tool: say('Blender i patelnia', 'Blender and frying pan'),
    description: say(
      'Zielone placuszki bez mąki: banan, szpinak, jajka i białko w proszku. Szpinaku prawie nie czuć.',
      'Green pancakes with no flour: banana, spinach, eggs and protein powder. You can hardly taste the spinach.',
    ),
    items: [
      { ingredient: 'banana', grams: 120, measure: say('1 banan', '1 banana') },
      { ingredient: 'spinach', grams: 50, measure: say('garść', 'a handful') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'milk', grams: 100, measure: say('pół szklanki', 'half a cup') },
      { ingredient: 'whey', grams: 40, measure: say('1 duża miarka', '1 large scoop') },
      { ingredient: 'oil', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
    ],
    steps: [
      say(
        'Zblenduj banana, szpinak, jajka, mleko i białko na gładkie ciasto.',
        'Blend the banana, spinach, eggs, milk and protein powder into a smooth batter.',
      ),
      say(
        'Smaż małe placuszki na lekko natłuszczonej patelni, po 1–2 minuty z każdej strony, na średnim ogniu.',
        'Fry small pancakes in a lightly oiled pan for 1–2 minutes on each side over a medium heat.',
      ),
    ],
  },
  {
    id: 'owsianka-pieczona-z-malinami',
    name: say('Pieczona owsianka białkowa z malinami', 'Baked protein oats with raspberries'),
    kind: 'miska',
    minutes: 30,
    tool: say('Naczynie żaroodporne i piekarnik', 'Ovenproof dish and oven'),
    description: say(
      'Owsianka zapiekana z jajkiem, skyrem i białkiem jak ciasto, z warstwą malin w środku.',
      'Oats baked with egg, skyr and protein powder like a cake, with a layer of raspberries inside.',
    ),
    items: [
      { ingredient: 'oats', grams: 40, measure: say('4 łyżki', '4 tbsp') },
      { ingredient: 'whey', grams: 30, measure: say('1 miarka', '1 scoop') },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'skyr', grams: 100, measure: say('pół kubka', 'half a pot') },
      { ingredient: 'milk', grams: 100, measure: say('pół szklanki', 'half a cup') },
      { ingredient: 'raspberries', grams: 150, measure: say('1 szklanka', '1 cup') },
      { ingredient: 'cinnamon', grams: 1, measure: say('szczypta', 'a pinch') },
    ],
    steps: [
      say(
        'Wymieszaj płatki, białko, jajko, mleko, cynamon i szczyptę proszku do pieczenia.',
        'Mix the oats, protein powder, egg, milk, cinnamon and a pinch of baking powder.',
      ),
      say(
        'Przełóż połowę do naczynia, rozłóż maliny, przykryj resztą i piecz 20 minut w 180°C.',
        'Spread half into the dish, add the raspberries, cover with the rest and bake for 20 minutes at 180°C.',
      ),
      say('Podawaj ciepłą, z łyżką skyru na wierzchu.', 'Serve warm with a dollop of skyr on top.'),
    ],
  },
  {
    id: 'serniczek-z-serka-z-borowkami',
    name: say('Serniczek z serka wiejskiego z borówkami', 'Cottage cheese mini cheesecake with blueberries'),
    kind: 'miska',
    minutes: 30,
    tool: say('Blender, kokilka i piekarnik', 'Blender, ramekin and oven'),
    description: say(
      'Jedna porcja sernika bez spodu, z samego serka wiejskiego i jajka, upieczona z borówkami.',
      'A single crustless cheesecake made from just cottage cheese and an egg, baked with blueberries.',
    ),
    items: [
      { ingredient: 'cottage', grams: 200, measure: say('1 opakowanie', '1 tub') },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'blueberries', grams: 100, measure: say('pół szklanki', 'half a cup') },
      { ingredient: 'sweetener', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
    ],
    steps: [
      say(
        'Zblenduj odsączony serek z jajkiem, słodzikiem i szczyptą proszku do pieczenia na gładką masę.',
        'Blend the drained cottage cheese with the egg, sweetener and a pinch of baking powder until smooth.',
      ),
      say(
        'Przelej do kokilki, rozłóż borówki i piecz 20–25 minut w 170°C. Najlepszy schłodzony.',
        'Pour into the ramekin, scatter the blueberries over and bake for 20–25 minutes at 170°C. Best served chilled.',
      ),
    ],
  },
  {
    id: 'placki-czekoladowe-z-twarogu',
    name: say('Placki czekoladowe z twarogu ze skyrem i malinami', 'Chocolate quark pancakes with skyr and raspberries'),
    kind: 'miska',
    minutes: 20,
    tool: say('Blender i patelnia', 'Blender and frying pan'),
    description: say(
      'Kakaowe placuszki z twarogu, smażone na małym ogniu, podane z kubkiem skyru i malinami.',
      'Cocoa quark pancakes fried over a low heat, served with a pot of skyr and raspberries.',
    ),
    items: [
      { ingredient: 'quark', grams: 125, measure: say('pół kostki', 'half a pack') },
      { ingredient: 'egg', grams: 50, measure: say('1 jajko', '1 egg') },
      { ingredient: 'flour', grams: 35, measure: say('2 łyżki (może być orkiszowa)', '2 tbsp (spelt works too)') },
      { ingredient: 'cocoa', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'milk', grams: 25, measure: say('2 łyżki', '2 tbsp') },
      { ingredient: 'sweetener', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
      { ingredient: 'oil', grams: 3, measure: say('do natłuszczenia', 'to grease the pan') },
      { ingredient: 'skyr', grams: 150, measure: say('1 mały kubek', '1 small pot') },
      { ingredient: 'raspberries', grams: 60, measure: say('garść', 'a handful') },
    ],
    steps: [
      say(
        'Zblenduj twaróg z jajkiem, mąką, kakao, mlekiem i słodzikiem na gładkie ciasto.',
        'Blend the quark with the egg, flour, cocoa, milk and sweetener into a smooth batter.',
      ),
      say(
        'Smaż małe placki na lekko natłuszczonej patelni, na małym ogniu, po 2–3 minuty z każdej strony, aż środek się zetnie.',
        'Fry small pancakes in a lightly oiled pan over a low heat, 2–3 minutes on each side, until set in the middle.',
      ),
      say('Podawaj ze skyrem i malinami.', 'Serve with the skyr and raspberries.'),
    ],
  },
  {
    id: 'omlet-czekoladowy-z-puddingiem',
    name: say('Omlet czekoladowy z puddingiem proteinowym', 'Chocolate omelette with protein pudding'),
    kind: 'miska',
    minutes: 15,
    tool: say('Miska i patelnia z pokrywką', 'Bowl and frying pan with a lid'),
    description: say(
      'Kakaowy omlet przełożony czekoladowym puddingiem proteinowym i posypany orzechami – deser na śniadanie.',
      'A cocoa omelette folded over chocolate protein pudding and sprinkled with nuts – dessert for breakfast.',
    ),
    items: [
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'flour', grams: 20, measure: say('1 czubata łyżka', '1 heaped tbsp') },
      { ingredient: 'cocoa', grams: 15, measure: say('1 łyżka', '1 tbsp') },
      { ingredient: 'proteinYogurt', grams: 200, measure: say('1 kubek puddingu czekoladowego', '1 pot of chocolate pudding') },
      { ingredient: 'oil', grams: 3, measure: say('do natłuszczenia', 'to grease the pan') },
      { ingredient: 'nuts', grams: 5, measure: say('kilka orzechów, posiekanych', 'a few nuts, chopped') },
    ],
    steps: [
      say(
        'Zmiksuj jajka z mąką, kakao, szczyptą proszku do pieczenia i połową puddingu.',
        'Whisk the eggs with the flour, cocoa, a pinch of baking powder and half the pudding.',
      ),
      say(
        'Wylej na natłuszczoną patelnię i smaż pod przykryciem na małym ogniu, potem obróć na chwilę.',
        'Pour into the greased pan and cook covered over a low heat, then flip briefly.',
      ),
      say(
        'Posmaruj resztą puddingu, złóż na pół i posyp orzechami.',
        'Spread with the rest of the pudding, fold in half and sprinkle with the nuts.',
      ),
    ],
  },
  {
    id: 'lody-z-serka-wiejskiego-z-bananem',
    name: say('Lody z serka wiejskiego z bananem i kakao', 'Cottage cheese ice cream with banana and cocoa'),
    kind: 'miska',
    minutes: 25,
    servings: 2,
    tool: say('Blender i pojemnik do zamrażarki', 'Blender and freezer box'),
    description: say(
      'Serek wiejski zmiksowany z bananem na gęste lody, posypane kakao i orzechami. Słodzi je sam banan. Mrożą się 2–3 godziny.',
      'Cottage cheese blended with banana into a thick ice cream, dusted with cocoa and nuts. The banana is the only sweetener. Freeze for 2–3 hours.',
    ),
    items: [
      { ingredient: 'cottage', grams: 400, measure: say('2 opakowania', '2 tubs') },
      { ingredient: 'banana', grams: 120, measure: say('1 dojrzały banan', '1 ripe banana') },
      { ingredient: 'nuts', grams: 15, measure: say('3 połówki', '3 halves') },
      { ingredient: 'cocoa', grams: 5, measure: say('1 łyżeczka', '1 tsp') },
    ],
    steps: [
      say(
        'Zblenduj serek z bananem na gładki krem i przełóż do pojemnika.',
        'Blend the cottage cheese with the banana until smooth and tip into the box.',
      ),
      say(
        'Mroź 2–3 godziny, mieszając co 45 minut, żeby nie zrobiły się kryształki.',
        'Freeze for 2–3 hours, stirring every 45 minutes so no ice crystals form.',
      ),
      say(
        'Przed podaniem odczekaj 10 minut, nałóż gałki i posyp kakao i posiekanymi orzechami.',
        'Leave for 10 minutes before serving, then scoop and sprinkle with cocoa and chopped nuts.',
      ),
    ],
  },
  {
    id: 'pianka-truskawkowa-z-serkiem-wiejskim',
    name: say('Pianka truskawkowa z serkiem wiejskim', 'Strawberry cottage cheese mousse'),
    kind: 'miska',
    minutes: 10,
    tool: say('Blender i mikser', 'Blender and hand mixer'),
    description: say(
      'Mrożone truskawki, serek wiejski i białko w proszku, długo ubijane do puszystej piany.',
      'Frozen strawberries, cottage cheese and protein powder, whipped for a long time into a fluffy mousse.',
    ),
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
    id: 'pianka-truskawkowo-borowkowa',
    name: say('Pianka truskawkowo-borówkowa', 'Strawberry and blueberry mousse'),
    kind: 'miska',
    minutes: 15,
    tool: say('Blender i mikser', 'Blender and hand mixer'),
    description: say(
      'Duża miska owocowej piany na serku wiejskim i białku, na wierzch to, co lubisz chrupać.',
      'A big bowl of fruity mousse on cottage cheese and protein, with whatever you like to crunch on top.',
    ),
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
    id: 'czekoladowy-twarog-w-2-minuty',
    name: say('Czekoladowy twaróg w 2 minuty', 'Chocolate quark in two minutes'),
    kind: 'miska',
    minutes: 2,
    tool: say('Miska i łyżka', 'Bowl and spoon'),
    description: say(
      'Chudy twaróg rozmieszany z kakao na gęsty, czekoladowy krem – bez gotowania i bez miksera.',
      'Low-fat quark stirred with cocoa into a thick chocolate cream – no cooking and no mixer.',
    ),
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
    id: 'bezowa-chmurka-z-bialek',
    name: say('Bezowa chmurka z białek', 'Egg-white meringue cloud'),
    kind: 'miska',
    minutes: 20,
    tool: say('Mikser i piekarnik', 'Hand mixer and oven'),
    description: say(
      'Wielka porcja ubitych białek z cynamonem, zapieczona na lekko złoty, puszysty deser.',
      'A huge portion of whipped egg whites with cinnamon, baked into a lightly golden, fluffy dessert.',
    ),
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
    id: 'placuszki-twarogowe-z-odzywka',
    name: say('Placuszki twarogowe z odżywką', 'Quark and protein mini pancakes'),
    kind: 'miska',
    minutes: 30,
    servings: 13,
    tool: say('Blender i patelnia', 'Blender and frying pan'),
    description: say(
      'Kilkanaście małych placuszków z twarogu, jajek i mąki, wzmocnionych waniliową odżywką.',
      'A dozen or so small pancakes from quark, eggs and flour, boosted with vanilla protein powder.',
    ),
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
    id: 'pudding-chia-z-jogurtem-i-truskawkami',
    name: say('Pudding chia z jogurtem i truskawkami', 'Chia pudding with yoghurt and strawberries'),
    kind: 'miska',
    minutes: 5,
    tool: say('Miska lub słoik', 'A bowl or a jar'),
    description: say(
      'Chia nasiąknięta jogurtem i białkiem w proszku przez noc, z truskawkami i odrobiną gorzkiej czekolady.',
      'Chia soaked overnight in yoghurt and protein powder, with strawberries and a little dark chocolate.',
    ),
    items: [
      {
        ingredient: 'chia',
        grams: 20,
        measure: say('20 g nasion chia', '20 g chia seeds'),
      },
      {
        ingredient: 'proteinYogurt',
        grams: 100,
        measure: say('100 g jogurtu greckiego lekkiego', '100 g light Greek yoghurt'),
      },
      {
        ingredient: 'whey',
        grams: 25,
        measure: say('25 g białka w proszku', '25 g protein powder'),
      },
      {
        ingredient: 'strawberries',
        grams: 100,
        measure: say('100 g truskawek lub owoców leśnych', '100 g strawberries or forest fruit'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 5,
        measure: say('1 starta kostka', '1 grated square'),
      },
      {
        ingredient: 'water',
        grams: 30,
        measure: say('odrobina wody', 'a splash of water'),
      },
    ],
    steps: [
      say(
        'Wymieszaj chia, jogurt, białko w proszku i odrobinę wody.',
        'Stir the chia, yoghurt, protein powder and a splash of water together.',
      ),
      say('Przykryj i wstaw na noc do lodówki, aż zgęstnieje.', 'Cover and leave in the fridge overnight until thick.'),
      say(
        'Rano ułóż na wierzchu truskawki i startą czekoladę.',
        'In the morning top with strawberries and grated chocolate.',
      ),
    ],
  },
  {
    id: 'ciastka-bialkowe-z-bananem-i-maslem-orzechowym-w-proszku',
    name: say('Ciastka białkowe z bananem i masłem orzechowym w proszku', 'Banana peanut-powder protein cookies'),
    kind: 'miska',
    minutes: 25,
    servings: 6,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Trzy składniki i jedna blacha: banan wiąże masę, odżywka i masło w proszku robią z niej ciastka.',
      'Three ingredients and one tray: the banana binds the dough, protein powder and peanut powder turn it into cookies.',
    ),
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
    id: 'ciasto-lava-z-serka-wiejskiego-i-kakao',
    name: say('Ciasto lava z serka wiejskiego i kakao', 'Cottage cheese chocolate lava cake'),
    kind: 'miska',
    minutes: 25,
    servings: 2,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Serek zmiksowany z jajkami i kakao daje kremowe, wilgotne ciasto z płynnym środkiem.',
      'Cottage cheese blended with eggs and cocoa gives a creamy, moist cake with a soft centre.',
    ),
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
    id: 'brownie-ze-skyru-i-odzywki',
    name: say('Brownie ze skyru i odżywki', 'Skyr protein brownie bites'),
    kind: 'miska',
    minutes: 30,
    servings: 6,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Gęste ciasto czekoladowe z czterech składników, krojone na sześć małych kawałków.',
      'A dense chocolate batter from four ingredients, cut into six small pieces.',
    ),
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
    id: 'brownie-bialkowe-z-mikrofalowki',
    name: say('Brownie białkowe z mikrofalówki', 'Two-minute microwave protein brownie'),
    kind: 'miska',
    minutes: 5,
    tool: say('Kubek i mikrofalówka', 'Mug and microwave'),
    description: say(
      'Czekoladowy deser w jednej miseczce, gotowy po dwóch minutach w mikrofalówce.',
      'A chocolate dessert in one bowl, ready after two minutes in the microwave.',
    ),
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
    id: 'chmurka-a-la-tost-francuski',
    name: say('Chmurka à la tost francuski', 'French toast cloud'),
    kind: 'miska',
    minutes: 55,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Puszysta zapiekanka ze skyru i jajek, która smakuje jak tost francuski z syropem.',
      'A fluffy skyr-and-egg bake that tastes like French toast with syrup.',
    ),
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
    id: 'miniaturowa-miska-nalesnikowa-z-bialek',
    name: say('Miniaturowa miska naleśnikowa z białek', 'Mini egg white pancake bowl'),
    kind: 'miska',
    minutes: 40,
    tool: say('Mikser i piekarnik', 'Mixer and oven'),
    description: say(
      'Długo ubite białka z masłem orzechowym w proszku, zapieczone w kształt puszystego naleśnika.',
      'Long-whipped egg whites with peanut powder, baked into a fluffy pancake.',
    ),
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
    id: 'lekkie-ciastko-czekoladowe-z-plynnym-srodkiem',
    name: say('Lekkie ciastko czekoladowe z płynnym środkiem', 'Low-calorie chocolate lava cake'),
    kind: 'miska',
    minutes: 25,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Jajko, odrobina mąki i kakao w jednej foremce. Opcjonalnie z lukrem z jogurtu i kakao.',
      'An egg, a spoon of flour and cocoa in a single ramekin, optionally iced with yoghurt and cocoa.',
    ),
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
    id: 'mrozone-kaski-serniczkowe-z-malinami',
    name: say('Mrożone kąski serniczkowe z malinami', 'Frozen raspberry cheesecake bites'),
    kind: 'miska',
    minutes: 15,
    tool: say('Miska i zamrażarka', 'Bowl and freezer'),
    description: say(
      'Rozgniecione maliny wymieszane ze skyrem, nałożone łyżką na tacę i zamrożone.',
      'Crushed raspberries stirred into skyr, dolloped onto a tray and frozen.',
    ),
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
    id: 'cynamonowy-placek-z-serka-wiejskiego',
    name: say('Cynamonowy placek z serka wiejskiego', 'Cottage cheese cinnamon flatbread'),
    kind: 'miska',
    minutes: 35,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zmiksowany serek z jajkami i cynamonem, upieczony w cienki placek. Masło i miód na wierzch są opcjonalne.',
      'Blended cottage cheese with eggs and cinnamon baked into a thin flatbread. Butter and honey on top are optional.',
    ),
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
    id: 'zapiekane-miski-nalesnikowe-z-odzywka',
    name: say('Zapiekane miski naleśnikowe z odżywką', 'Baked protein pancake bowls'),
    kind: 'miska',
    minutes: 35,
    servings: 4,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Ciasto naleśnikowe z jajek, odżywki i jogurtu proteinowego, zapiekane w czterech naczyniach.',
      'Pancake batter from eggs, protein powder and protein yoghurt, baked in four dishes.',
    ),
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
  {
    id: 'czekoladowy-fondant-z-mikrofali',
    name: say('Czekoladowy fondant z mikrofali', 'Microwave chocolate lava cake'),
    kind: 'miska',
    minutes: 5,
    servings: 1,
    tool: say('Kubek lub miseczka i mikrofalówka', 'Mug or small dish and microwave'),
    description: say(
      'Jajko, skyr, kakao i odżywka w jednej miseczce, a po minucie w mikrofali środek zostaje płynny.',
      'Egg, skyr, cocoa and protein powder in one dish, and a minute in the microwave leaves the middle runny.',
    ),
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
    id: 'brownie-z-bialek-i-kakao',
    name: say('Brownie z białek i kakao', 'Egg white cocoa brownie bake'),
    kind: 'miska',
    minutes: 30,
    servings: 1,
    tool: say('Miska, mikser i piekarnik', 'Bowl, mixer and oven'),
    description: say(
      'Ubite białka z dużą porcją kakao i odżywką dają lekki, wysokobiałkowy wypiek na jedną osobę.',
      'Whipped egg whites with plenty of cocoa and protein powder make a light, high-protein bake for one.',
    ),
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
    id: 'chmurka-z-bialek-z-miodem',
    name: say('Chmurka z białek z miodem', 'Egg white cloud cake with honey'),
    kind: 'miska',
    minutes: 20,
    servings: 1,
    tool: say('Mikser i piekarnik', 'Mixer and oven'),
    description: say(
      'Sztywna piana z białek ze szczyptą skrobi, upieczona i polana masłem z miodem.',
      'Stiff egg white foam with a pinch of starch, baked and topped with butter and honey.',
    ),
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
    id: 'gigantyczny-kubeczek-z-maslem-orzechowym',
    name: say('Gigantyczny kubeczek z masłem orzechowym', 'Giant peanut butter cup bowl'),
    kind: 'miska',
    minutes: 15,
    servings: 1,
    tool: say('Miska i zamrażarka', 'Bowl and freezer'),
    description: say(
      'Krem z skyru, odżywki i masła orzechowego w proszku pod warstwą czekolady, schłodzony w zamrażarce.',
      'A skyr, protein and peanut powder cream under a layer of chocolate, set in the freezer.',
    ),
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
    id: 'pudding-czekoladowy-z-jajek',
    name: say('Pudding czekoladowy z jajek', 'Egg chocolate pudding'),
    kind: 'miska',
    minutes: 20,
    servings: 1,
    tool: say('Garnek, blender i lodówka', 'Pot, blender and fridge'),
    description: say(
      'Ugotowane jajka zmiksowane z kakao i mlekiem na gładki pudding, który stężeje w lodówce.',
      'Boiled eggs blended smooth with cocoa and milk into a pudding that sets in the fridge.',
    ),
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
    id: 'pieczone-kubeczki-serniczkowe',
    name: say('Pieczone kubeczki serniczkowe', 'Baked cheesecake cups'),
    kind: 'miska',
    minutes: 35,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Skyr, serek light i jajko zapieczone w dwóch kubeczkach, z odrobiną miodu.',
      'Skyr, light cream cheese and an egg baked in two cups with a touch of honey.',
    ),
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
    id: 'lekkie-brownie-ze-skyrem',
    name: say('Lekkie brownie ze skyrem', 'Light skyr protein brownie'),
    kind: 'miska',
    minutes: 25,
    servings: 1,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Jajko, skyr, kakao i łyżka mąki zapieczone w małe brownie na jedną osobę.',
      'An egg, skyr, cocoa and a spoon of flour baked into a small brownie for one.',
    ),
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
    id: 'fondant-z-twarogu-z-plynnym-srodkiem',
    name: say('Fondant z twarogu z płynnym środkiem', 'Cottage cheese fondant with a molten centre'),
    kind: 'miska',
    minutes: 30,
    servings: 2,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zblendowany twaróg z jajkiem i kakao, zapieczony z kostkami czekolady na dwie porcje.',
      'Blended cottage cheese with egg and cocoa, baked with chocolate pieces to make two servings.',
    ),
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
    id: 'bialkowy-snickers-z-piekarnika',
    name: say('Białkowy snickers z piekarnika', 'Protein snickers bake'),
    kind: 'miska',
    minutes: 35,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Czekoladowy spód z banana i jajka, na nim gruba warstwa skyru z odżywką i orzeszki.',
      'A chocolate base of banana and egg, topped with a thick layer of skyr and protein powder and peanuts.',
    ),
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
    id: 'pudding-z-jajek-i-odzywki',
    name: say('Pudding z jajek i odżywki', 'Egg and protein pudding'),
    kind: 'miska',
    minutes: 15,
    servings: 1,
    tool: say('Garnek, blender i lodówka', 'Pot, blender and fridge'),
    description: say(
      'Cztery jajka, odżywka i mleko migdałowe zmiksowane na krem, który stężeje w lodówce.',
      'Four eggs, protein powder and almond milk blended into a cream that sets in the fridge.',
    ),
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
    id: 'owsianka-tiramisu-na-noc',
    name: say('Owsianka tiramisu na noc', 'Tiramisu overnight oats'),
    kind: 'miska',
    minutes: 10,
    servings: 1,
    tool: say('Słoik i lodówka', 'Jar and fridge'),
    description: say(
      'Płatki, chia i odżywka zalane kawą, przykryte skyrem i kakao, jak tiramisu do jedzenia łyżką.',
      'Oats, chia and protein powder soaked in coffee, topped with skyr and cocoa, like spoonable tiramisu.',
    ),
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
  {
    id: 'marchewkowa-miska-z-piekarnika',
    name: say('Marchewkowa miska z piekarnika', 'Baked carrot cake bowl'),
    kind: 'miska',
    minutes: 30,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Białkowe ciasto marchewkowe w jednej formie, z jogurtem i orzechem na wierzchu.',
      'A protein carrot cake baked in one dish, topped with yoghurt and a nut.',
    ),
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
    id: 'sernik-baskijski-ze-skyru',
    name: say('Sernik baskijski ze skyru', 'Skyr Basque cheesecake'),
    kind: 'miska',
    minutes: 60,
    servings: 8,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Gładka masa ze skyru i jajek, upieczona na ciemno – trzy kawałki zamiast jednego ciężkiego sernika.',
      'A smooth skyr-and-egg batter baked dark – a light slice rather than a heavy cheesecake.',
    ),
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
    id: 'czekoladowy-mus-z-serka-wiejskiego',
    name: say('Czekoladowy mus z serka wiejskiego', 'Cottage cheese chocolate mousse'),
    kind: 'miska',
    minutes: 5,
    tool: say('Blender', 'Blender'),
    description: say(
      'Serek wiejski zmiksowany z kakao na gładki mus – deser w pięć minut.',
      'Cottage cheese blended with cocoa into a smooth mousse – dessert in five minutes.',
    ),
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
    id: 'bialkowa-miska-nalesnikowa',
    name: say('Białkowa miska naleśnikowa', 'Protein pancake bowl'),
    kind: 'miska',
    minutes: 35,
    tool: say('Naczynie żaroodporne', 'Baking dish'),
    description: say(
      'Ciasto naleśnikowe z odżywką i skyrem, upieczone z owocami w jednym naczyniu.',
      'A pancake batter with protein powder and skyr, baked with fruit in a single dish.',
    ),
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
    id: 'puszysta-galaretka-jogurtowa',
    name: say('Puszysta galaretka jogurtowa', 'Fluffy yoghurt jelly'),
    kind: 'miska',
    minutes: 20,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Galaretka rozbita z jogurtem na lekki, pianowy deser z owocami.',
      'Jelly whisked with yoghurt into a light, mousse-like dessert with fruit.',
    ),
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
    id: 'blyskawiczny-czekoladowy-budyn-chia',
    name: say('Błyskawiczny czekoladowy budyń chia', 'Instant chocolate chia pudding'),
    kind: 'miska',
    minutes: 5,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Chia zżelowana w gorącej wodzie i wymieszana z jogurtem, odżywką i kakao.',
      'Chia gelled in hot water, then stirred with yoghurt, protein and cocoa.',
    ),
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
    id: 'budyn-chia-o-smaku-tiramisu',
    name: say('Budyń chia o smaku tiramisu', 'Tiramisu chia pudding'),
    kind: 'miska',
    minutes: 25,
    tool: say('Słoiki', 'Jars'),
    servings: 3,
    description: say(
      'Budyń chia z jogurtem, kawą i kakao, rozlany do słoiczków na kilka dni.',
      'A chia pudding with yoghurt, coffee and cocoa, jarred for the next few days.',
    ),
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
    id: 'cytrynowe-nalesniki-proteinowe',
    name: say('Cytrynowe naleśniki proteinowe', 'Lemon protein pancakes'),
    kind: 'miska',
    minutes: 20,
    servings: 1,
    tool: say('Blender i patelnia', 'Blender and pan'),
    description: say(
      'Płatki, serek wiejski i białka zblendowane z cytryną, podane z kremem jogurtowym.',
      'Oats, cottage cheese and egg whites blended with lemon, served with a yoghurt cream.',
    ),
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
    id: 'blaszka-brownie-na-bialkach',
    name: say('Blaszka brownie na białkach', 'Egg-white protein brownies'),
    kind: 'miska',
    minutes: 30,
    servings: 1,
    tool: say('Mikser i piekarnik', 'Mixer and oven'),
    description: say(
      'Ubite białka z kakao i odżywką czekoladową dają wilgotne brownie niemal bez tłuszczu.',
      'Whipped egg whites with cocoa and chocolate protein powder make a moist, nearly fat-free brownie.',
    ),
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
    id: 'bialkowa-rolka-cynamonowa',
    name: say('Białkowa rolka cynamonowa', 'Protein cinnamon roll'),
    kind: 'miska',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Cienki omlet z białek zwinięty z kremem z serka i jogurtu z cynamonem.',
      'A thin egg-white omelette rolled around a cinnamon cream of cream cheese and yoghurt.',
    ),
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
    id: 'jednoporcjowe-ciasto-marchewkowe',
    name: say('Jednoporcjowe ciasto marchewkowe', 'Single-serve carrot cake'),
    kind: 'miska',
    minutes: 30,
    tool: say('Miska i mała foremka', 'Bowl and a small mould'),
    description: say(
      'Starta marchew, jajko, płatki i odżywka pieczone w jednej foremce – ciepły deser z cynamonem.',
      'Grated carrot, egg, oats and protein powder baked in one small mould – a warm cinnamon dessert.',
    ),
    items: [
      { ingredient: 'carrot', grams: 100, measure: say('100 g startej na drobnych oczkach', '100 g, finely grated') },
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      { ingredient: 'oats', grams: 20, measure: say('20 g zmielonych płatków', '20 g ground oats') },
      { ingredient: 'whey', grams: 20, measure: say('20 g (1 miarka)', '20 g (1 scoop)') },
      { ingredient: 'cinnamon', grams: 3, measure: say('1–1,5 łyżeczki', '1–1.5 tsp') },
    ],
    steps: [
      say(
        'Zmiel płatki w blenderze na mąkę i wymieszaj z odżywką, cynamonem i połową łyżeczki proszku do pieczenia.',
        'Grind the oats to flour and mix with the protein powder, the cinnamon and half a teaspoon of baking powder.',
      ),
      say(
        'Dodaj jajko i startą marchew, wymieszaj na jednolitą masę.',
        'Add the egg and the grated carrot and stir to a smooth batter.',
      ),
      say(
        'Przelej do małej, natłuszczonej foremki i piecz w 180°C, aż patyczek wyjdzie suchy.',
        'Pour into a small greased mould and bake at 180°C until a skewer comes out dry.',
      ),
    ],
  },
  {
    id: 'skyrnik-z-piekarnika',
    name: say('Skyrnik z piekarnika', 'Baked skyr pudding'),
    kind: 'miska',
    minutes: 40,
    tool: say('Blender i naczynie żaroodporne', 'Blender and an ovenproof dish'),
    description: say(
      'Skyr, jajko i odrobina budyniu zblendowane i zapieczone – miękki, sernikowy deser jednej osoby.',
      'Skyr, an egg and a little custard powder blended and baked – a soft, cheesecake-like dessert for one.',
    ),
    items: [
      { ingredient: 'skyr', grams: 250, measure: say('250 g', '250 g') },
      { ingredient: 'egg', grams: 55, measure: say('1 jajko', '1 egg') },
      { ingredient: 'milk', grams: 50, measure: say('50 ml', '50 ml') },
      { ingredient: 'potatoStarch', grams: 10, measure: say('10 g proszku budyniowego', '10 g custard powder') },
    ],
    steps: [
      say(
        'Zblenduj skyr z jajkiem, mlekiem, proszkiem budyniowym i słodzikiem do smaku.',
        'Blend the skyr with the egg, milk, custard powder and sweetener to taste.',
      ),
      say('Przelej do małej formy lub naczynia żaroodpornego.', 'Pour into a small mould or ovenproof dish.'),
      say(
        'Piecz w 180°C, aż wierzch się zetnie i lekko zezłoci, a potem ostudź.',
        'Bake at 180°C until the top sets and turns lightly golden, then let it cool.',
      ),
    ],
  },
  {
    id: 'omlet-owsiany-z-borowkami',
    name: say('Omlet owsiany z borówkami', 'Oat omelette with blueberries'),
    kind: 'miska',
    minutes: 15,
    tool: say('Patelnia z pokrywką', 'Frying pan with a lid'),
    description: say(
      'Grubszy omlet z jajek, płatków i odżywki, z kefirem w cieście i borówkami w środku.',
      'A thick omelette of eggs, oats and protein powder, with kefir in the batter and blueberries folded in.',
    ),
    items: [
      { ingredient: 'egg', grams: 110, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'oats', grams: 35, measure: say('35 g zmielonych płatków', '35 g ground oats') },
      { ingredient: 'whey', grams: 20, measure: say('20 g (1 miarka)', '20 g (1 scoop)') },
      { ingredient: 'kefir', grams: 70, measure: say('70 g', '70 g') },
      { ingredient: 'blueberries', grams: 80, measure: say('80 g mrożonych', '80 g frozen') },
    ],
    steps: [
      say(
        'Wymieszaj jajka, mielone płatki, odżywkę, kefir i pół łyżeczki proszku do pieczenia, dolej chlust wody, jeśli ciasto jest za gęste.',
        'Mix the eggs, ground oats, protein powder, kefir and half a teaspoon of baking powder; add a splash of water if the batter is too thick.',
      ),
      say('Wmieszaj borówki.', 'Fold in the blueberries.'),
      say(
        'Smaż na małym ogniu pod przykryciem, kilka minut z każdej strony.',
        'Cook on low heat under a lid, a few minutes on each side.',
      ),
    ],
  },
  {
    id: 'proteinowa-rolada-kakaowa',
    name: say('Proteinowa rolada kakaowa', 'Cocoa protein roll'),
    kind: 'miska',
    minutes: 45,
    servings: 12,
    tool: say('Miska, blacha i piekarnik', 'Bowl, tray and oven'),
    description: say(
      'Cienki kakaowy biszkopt zwinięty z kremem z twarogu i skyru, pod kakaową polewą z serka – lekki deser w dużej rolce.',
      'A thin cocoa sponge rolled around a quark-and-skyr cream under a cocoa cream-cheese topping – a light dessert from one big roll.',
    ),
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
    id: 'fit-rolada-kawowa',
    name: say('Fit rolada kawowa', 'Coffee protein roll'),
    kind: 'miska',
    minutes: 45,
    servings: 12,
    tool: say('Miska, blacha i piekarnik', 'Bowl, tray and oven'),
    description: say(
      'Kakaowy biszkopt zwinięty z kawowym kremem z twarogu, skyru i serka – deser, który kroi się na dwanaście kawałków.',
      'A cocoa sponge rolled around a coffee cream of quark, skyr and cream cheese – a dessert that cuts into twelve slices.',
    ),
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
    id: 'jednoporcjowy-sernik-z-ciasteczkiem',
    name: say('Jednoporcjowy sernik z ciasteczkiem', 'Single-serve cookie cheesecake'),
    kind: 'miska',
    minutes: 45,
    tool: say('Miska, naczynko i piekarnik', 'Bowl, ramekin and oven'),
    description: say(
      'Gęsty sernik ze skyru, serka i odżywki, pieczony w małym naczyniu w kąpieli wodnej – jedna porcja z dużą dawką białka.',
      'A dense skyr, cream-cheese and protein cheesecake baked in one small dish in a water bath – a single serving with plenty of protein.',
    ),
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
    id: 'omlet-z-kremem-budyniowym',
    name: say('Omlet z kremem budyniowym', 'Protein omelette with pudding cream'),
    kind: 'miska',
    minutes: 15,
    tool: say('Patelnia i miska', 'Pan and bowl'),
    description: say(
      'Puszysty omlet z białą pianą, wypełniony budyniem z kremem orzechowym i przykryty skyrem z kakao.',
      'A fluffy omelette filled with pudding and nut cream and topped with cocoa skyr.',
    ),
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
    id: 'fit-deser-mleczno-czekoladowy',
    name: say('Fit deser mleczno-czekoladowy', 'Fit milk-and-chocolate sponge dessert'),
    kind: 'miska',
    minutes: 35,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Małe kakaowe ciasto przekrojone i przełożone białym twarogowym kremem oraz czekoladową warstwą – jedna wysokobiałkowa porcja.',
      'A small cocoa sponge split and layered with a white quark cream and a chocolate layer – one high-protein serving.',
    ),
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
    id: 'czekoladowo-orzechowy-bowl-z-twarogiem',
    name: say('Czekoladowo-orzechowy bowl z twarogiem', 'Chocolate-nut bowl with quark'),
    kind: 'miska',
    minutes: 10,
    tool: say('Blender i miska', 'Blender and bowl'),
    description: say(
      'Dwie warstwy: kremowy twaróg z puddingiem i skyrem oraz czekoladowy pudding z orzechami, całość polana gorzką czekoladą.',
      'Two layers: a creamy quark, pudding and skyr base and a chocolate pudding with nuts, all drizzled with dark chocolate.',
    ),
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
    id: 'deser-ze-skyru-z-puddingiem-i-preparowanym-orkiszem',
    name: say('Deser ze skyru z puddingiem i preparowanym orkiszem', 'Skyr dessert with pudding and puffed spelt'),
    kind: 'miska',
    minutes: 10,
    tool: say('Miska', 'Bowl'),
    description: say(
      'Warstwa chrupiącego skyru, na niej czekoladowy pudding – szybki deser w naczyniu, który trzeba tylko schłodzić.',
      'A crunchy skyr layer topped with chocolate pudding – a quick dessert you only need to chill.',
    ),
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
    id: 'sernik-sniadaniowy-z-malinami',
    name: say('Sernik śniadaniowy z malinami', 'Breakfast cheesecake with raspberries'),
    kind: 'miska',
    minutes: 50,
    tool: say('Blender i piekarnik', 'Blender and oven'),
    description: say(
      'Zblendowany twaróg z jajkami upieczony w małej formie pod malinami – sernik, który można zjeść na śniadanie.',
      'Blended quark and eggs baked in a small tin under raspberries – a cheesecake you can eat for breakfast.',
    ),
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
    id: 'proteinowe-brownie-na-skyrze',
    name: say('Proteinowe brownie na skyrze', 'Skyr protein brownie'),
    kind: 'miska',
    minutes: 40,
    servings: 2,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Wilgotne brownie ze skyru, jajka, kakao i orzechów, pod kakaową polewą – bez mąki pszennej.',
      'A moist brownie of skyr, egg, cocoa and nuts under a cocoa skyr topping – no wheat flour.',
    ),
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
    id: 'proteinowy-donut-ze-skyrem',
    name: say('Proteinowy donut ze skyrem', 'Skyr protein doughnut'),
    kind: 'miska',
    minutes: 30,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Pieczony pączek ze skyru, jajka i odżywki z orzechowym kremem na wierzchu.',
      'A baked doughnut of skyr, egg and protein powder with a nutty cream on top.',
    ),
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
    id: 'jednoporcjowe-ciasto-czekoladowe-z-puddingiem',
    name: say('Jednoporcjowe ciasto czekoladowe z puddingiem', 'Single-serve chocolate cake with pudding'),
    kind: 'miska',
    minutes: 30,
    tool: say('Miska i kokilka, piekarnik', 'Bowl and ramekin, oven'),
    description: say(
      'Małe proteinowe ciasto z płatków i odżywki, podane z ciepłym czekoladowym puddingiem.',
      'A small protein cake of oats and protein powder served with warm chocolate pudding.',
    ),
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
    id: 'jednoporcjowy-deser-kokosowy-z-twarogiem',
    name: say('Jednoporcjowy deser kokosowy z twarogiem', 'Single-serve coconut quark dessert'),
    kind: 'miska',
    minutes: 35,
    tool: say('Miska i piekarnik', 'Bowl and oven'),
    description: say(
      'Czekoladowy spód z odżywki i jajka pod kokosowym kremem z twarogu i skyru, polany gorzką czekoladą.',
      'A chocolate base of protein powder and egg under a coconut quark-and-skyr cream, finished with dark chocolate.',
    ),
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
    id: 'proteinowe-ptasie-mleczko',
    name: say('Proteinowe ptasie mleczko', "Protein bird's milk cake"),
    kind: 'miska',
    minutes: 40,
    servings: 12,
    tool: say('Blender, forma i lodówka', 'Blender, tin and fridge'),
    description: say(
      'Pianka z serka wiejskiego i skyru zastygnięta na żelatynie, pod warstwą czekolady – duża forma na kilkanaście kawałków.',
      'A cottage-cheese and skyr mousse set with gelatine under a layer of chocolate – a big tin that cuts into a dozen pieces.',
    ),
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
  {
    id: 'omlet-twarogowy-z-borowkami-i-skyrem',
    name: say('Omlet twarogowy z borówkami i skyrem', 'Quark omelette with blueberries and skyr'),
    kind: 'miska',
    minutes: 15,
    servings: 1,
    tool: say('Patelnia', 'Frying pan'),
    description: say(
      'Gruby omlet z twarogu, jajek i odrobiny mąki, z borówkami w środku i skyrem na wierzchu.',
      'A thick omelette of quark, eggs and a little flour, blueberries inside and skyr on top.',
    ),
    items: [
      { ingredient: 'quark', grams: 100, measure: say('100 g', '100 g') },
      { ingredient: 'egg', grams: 100, measure: say('2 jajka', '2 eggs') },
      { ingredient: 'flour', grams: 40, measure: say('40 g mąki', '40 g flour') },
      { ingredient: 'whey', grams: 10, measure: say('10 g odżywki białkowej', '10 g protein powder') },
      {
        ingredient: 'blueberries',
        grams: 130,
        measure: say('70 g do ciasta i 60 g na wierzch', '70 g in the batter and 60 g on top'),
      },
      { ingredient: 'skyr', grams: 75, measure: say('75 g', '75 g') },
      { ingredient: 'cinnamon', grams: 1, measure: say('szczypta', 'a pinch') },
    ],
    steps: [
      say(
        'Rozgnieć twaróg z jajkami, wmieszaj mąkę, odżywkę, szczyptę proszku do pieczenia i 70 g borówek.',
        'Mash the quark with the eggs, then mix in the flour, protein powder, a pinch of baking powder and 70 g blueberries.',
      ),
      say(
        'Wylej ciasto na rozgrzaną patelnię i smaż na małym ogniu pod przykryciem, aż się zetnie.',
        'Pour the batter into a hot pan and cook on low heat under a lid until set.',
      ),
      say(
        'Przełóż na talerz, na wierzch nałóż skyr i pozostałe borówki, posyp cynamonem.',
        'Slide onto a plate, top with skyr and the rest of the blueberries, and dust with cinnamon.',
      ),
    ],
  },
  {
    id: 'muffinki-z-serka-wiejskiego-i-czekolady-bez-pieczenia',
    name: say('Muffinki z serka wiejskiego i czekolady bez pieczenia', 'No-bake cottage cheese and chocolate muffins'),
    kind: 'miska',
    minutes: 30,
    servings: 6,
    tool: say('Blender i foremki na muffinki', 'Blender and muffin tins'),
    description: say(
      'Zblendowany serek wiejski z kakao i żelatyną, z kawałkami gorzkiej czekolady, schładzany w foremkach. Schładzanie trwa 3–4 godziny.',
      'Blended cottage cheese with cocoa and gelatine plus dark chocolate, chilled in tins. Chilling takes 3–4 hours.',
    ),
    items: [
      {
        ingredient: 'cottage',
        grams: 600,
        measure: say('600 g serka wiejskiego', '600 g cottage cheese'),
      },
      {
        ingredient: 'sweetener',
        grams: 1,
        measure: say('10 tabletek słodzika', '10 sweetener tablets'),
      },
      {
        ingredient: 'cocoa',
        grams: 20,
        measure: say('20 g ciemnego kakao', '20 g dark cocoa'),
      },
      {
        ingredient: 'milk',
        grams: 100,
        measure: say('100 ml mleka', '100 ml milk'),
      },
      {
        ingredient: 'gelatin',
        grams: 22,
        measure: say('22 g żelatyny', '22 g gelatine'),
      },
      {
        ingredient: 'darkChocolate',
        grams: 60,
        measure: say('60 g gorzkiej czekolady', '60 g dark chocolate'),
      },
    ],
    steps: [
      say(
        'Zblenduj serek ze słodzikiem, kakao i mlekiem.',
        'Blend the cottage cheese with the sweetener, cocoa and milk.',
      ),
      say(
        'Rozpuść żelatynę według opakowania i roztop czekoladę.',
        'Dissolve the gelatine as the pack says and melt the chocolate.',
      ),
      say('Dodaj oba do masy i znów zblenduj.', 'Add both to the mixture and blend again.'),
      say(
        'Przełóż do foremek, udekoruj owocami i schładzaj 3–4 godziny.',
        'Spoon into tins, decorate with fruit and chill 3–4 hours.',
      ),
    ],
  },
];
