import { say } from '../../../i18n';
import type { Recipe } from '../catalog';

/** Shakes from a blender. */
export const OWN_SHAKES: Recipe[] = [
  {
    id: 'kawowy-shake-waniliowy',
    name: say('Kawowy shake waniliowy', 'Vanilla coffee protein shake'),
    kind: 'shake',
    minutes: 3,
    tool: say('Blender', 'Blender'),
    description: say(
      'Mleko, waniliowy jogurt, odżywka i mocna kawa – zimny shake na śniadanie albo po treningu.',
      'Milk, vanilla yoghurt, protein and strong coffee – a cold shake for breakfast or after training.',
    ),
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
];
