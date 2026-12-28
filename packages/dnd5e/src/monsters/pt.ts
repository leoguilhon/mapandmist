import type { Monster } from './monster.js';
import monsters from './srd-monsters.pt.json' with { type: 'json' };

/** Every monster in the order of the SRD, translated for this project, with distances in metres. */
export const MONSTERS = monsters as unknown as readonly Monster[];
