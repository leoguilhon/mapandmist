import type { Monster } from './monster.js';
import monsters from './srd-monsters.en.json' with { type: 'json' };

/** Every monster in the order of the SRD, as the SRD writes them. */
export const MONSTERS = monsters as unknown as readonly Monster[];
