import type { Recipe } from '../catalog';
import { IG_DARIACAPUTA_FAJNAFORMA_RECIPES } from './dariacaputa-fajnaforma';
import { IG_DARIACAPUTA_FAJNAFORMA_2_RECIPES } from './dariacaputa-fajnaforma-2';
import { IG_EXERCISE4CHEATMEALS_RECIPES } from './exercise4cheatmeals';
import { IG_EXERCISE4CHEATMEALS_2_RECIPES } from './exercise4cheatmeals-2';
import { IG_FIRSTTAKEHADRIAN_1_RECIPES } from './firsttakehadrian-1';
import { IG_FIRSTTAKEHADRIAN_1B_RECIPES } from './firsttakehadrian-1b';
import { IG_FIRSTTAKEHADRIAN_2_RECIPES } from './firsttakehadrian-2';
import { IG_FIRSTTAKEHADRIAN_2B_RECIPES } from './firsttakehadrian-2b';
import { IG_FIRSTTAKEHADRIAN_3_RECIPES } from './firsttakehadrian-3';
import { IG_FIRSTTAKEHADRIAN_3B_RECIPES } from './firsttakehadrian-3b';
import { IG_FOOD_PATKAA_RECIPES } from './food-patkaa';
import { IG_FOOD_PATKAA_2_RECIPES } from './food-patkaa-2';
import { IG_XGRABEKK_RECIPES } from './xgrabekk';
import { IG_XGRABEKK_2_RECIPES } from './xgrabekk-2';

/**
 * Dishes reworked from recipe posts on six Instagram accounts (2026-12-09), each linking the post it
 * started from. Only the dish and its idea come from the post: the amounts are fitted to this app's
 * ingredients, and a dish stays out unless THE RULE holds on its faithful amounts (nothing was
 * adjusted to pass it). The words are written here.
 */
export const IG_RECIPES: Recipe[] = [
  ...IG_DARIACAPUTA_FAJNAFORMA_RECIPES,
  ...IG_DARIACAPUTA_FAJNAFORMA_2_RECIPES,
  ...IG_EXERCISE4CHEATMEALS_RECIPES,
  ...IG_EXERCISE4CHEATMEALS_2_RECIPES,
  ...IG_FIRSTTAKEHADRIAN_1_RECIPES,
  ...IG_FIRSTTAKEHADRIAN_1B_RECIPES,
  ...IG_FIRSTTAKEHADRIAN_2_RECIPES,
  ...IG_FIRSTTAKEHADRIAN_2B_RECIPES,
  ...IG_FIRSTTAKEHADRIAN_3_RECIPES,
  ...IG_FIRSTTAKEHADRIAN_3B_RECIPES,
  ...IG_FOOD_PATKAA_RECIPES,
  ...IG_FOOD_PATKAA_2_RECIPES,
  ...IG_XGRABEKK_RECIPES,
  ...IG_XGRABEKK_2_RECIPES,
];
