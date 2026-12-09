import type { Recipe } from '../catalog';
import { OWN_MIX } from './mix';
import { OWN_SHAKES } from './shake';
import { OWN_SWEET } from './miska';
import { OWN_SAVOURY } from './slone';
import { OWN_DINNERS } from './obiad';

/**
 * The owner's own dishes, one file per kind. Each holds to THE RULE on its own amounts (checked in
 * catalog.test.ts); none names or links anyone, and only the Wikibooks classics in catalog.ts
 * credit a source.
 */
export const OWN_RECIPES: Recipe[] = [...OWN_MIX, ...OWN_SHAKES, ...OWN_SWEET, ...OWN_SAVOURY, ...OWN_DINNERS];
