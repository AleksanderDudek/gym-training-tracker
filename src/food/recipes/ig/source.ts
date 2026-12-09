import type { Recipe } from '../catalog';

type Source = NonNullable<Recipe['inspiredBy']>;

/**
 * An Instagram post a dish started from. The dish and its idea come from the post; the amounts,
 * the swaps to this app's ingredients and every word are written here, so nothing of the post's
 * text is used. `code` is the post's short code from its /p/<code>/ or /reel/<code>/ address.
 */
export function instagram(title: string, code: string, kind: 'p' | 'reel' = 'p'): Source {
  return { title, url: `https://www.instagram.com/${kind}/${code}/`, site: 'instagram.com' };
}
