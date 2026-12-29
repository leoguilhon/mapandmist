import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { save, type MapDrawing } from './canvas.ts';
import { beacon } from './maps/beacon.ts';
import { BURIED_SUN } from './maps/buried-sun/index.ts';
import { crypt } from './maps/crypt.ts';
import { dragonLair } from './maps/dragon-lair.ts';
import { DROWNED_CAPTAIN } from './maps/drowned-captain/index.ts';
import { EIGHTH_BRIDGE_WALTZ } from './maps/eighth-bridge-waltz/index.ts';
import { ENDLESS_WINTER } from './maps/endless-winter/index.ts';
import { goblinCave } from './maps/goblin-cave.ts';
import { HEART_OF_THE_OLDWOOD } from './maps/heart-of-the-oldwood/index.ts';
import { mill } from './maps/mill.ts';
import { mountainGate } from './maps/mountain-gate.ts';
import { tavern } from './maps/tavern.ts';
import { underTheMill } from './maps/under-the-mill.ts';

/** The names of the maps of a campaign, with its code before them. */
const mapsOf = (campaign: string, maps: Readonly<Record<string, MapDrawing>>) =>
  Object.fromEntries(Object.entries(maps).map(([name, map]) => [`${campaign}/${name}`, map]));

/**
 * Draws the maps of the ready campaigns again: `pnpm --filter @app/adventures draw`,
 * with part of a name to draw only those.
 */
const MAPS: Readonly<Record<string, MapDrawing>> = {
  'dark-beacon/beacon': beacon,
  ...mapsOf('eighth-bridge-waltz', EIGHTH_BRIDGE_WALTZ),
  'windless-mill/mill': mill,
  'windless-mill/under-the-mill': underTheMill,
  'dragon-of-mount-ash/tavern': tavern,
  'dragon-of-mount-ash/goblin-cave': goblinCave,
  'dragon-of-mount-ash/crypt': crypt,
  'dragon-of-mount-ash/mountain-gate': mountainGate,
  'dragon-of-mount-ash/dragon-lair': dragonLair,
  ...mapsOf('endless-winter', ENDLESS_WINTER),
  ...mapsOf('buried-sun', BURIED_SUN),
  ...mapsOf('drowned-captain', DROWNED_CAPTAIN),
  ...mapsOf('heart-of-the-oldwood', HEART_OF_THE_OLDWOOD),
};

const [only = ''] = process.argv.slice(2);
for (const [name, drawing] of Object.entries(MAPS)) {
  if (!name.includes(only)) continue;
  const file = fileURLToPath(new URL(`../maps/${name}`, import.meta.url));
  await mkdir(dirname(file), { recursive: true });
  const bytes = await save(drawing, file);
  console.log(`${name}: ${drawing.columns} × ${drawing.rows}, ${Math.round(bytes / 1024)} kB`);
}
