import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { save, type MapDrawing } from './canvas.ts';
import { crypt } from './maps/crypt.ts';
import { dragonLair } from './maps/dragon-lair.ts';
import { goblinCave } from './maps/goblin-cave.ts';
import { mill } from './maps/mill.ts';
import { mountainGate } from './maps/mountain-gate.ts';
import { tavern } from './maps/tavern.ts';
import { underTheMill } from './maps/under-the-mill.ts';

/**
 * Draws the maps of the ready campaigns again: `pnpm --filter @app/adventures draw`,
 * with part of a name to draw only those.
 */
const MAPS: Readonly<Record<string, MapDrawing>> = {
  'windless-mill/mill': mill,
  'windless-mill/under-the-mill': underTheMill,
  'dragon-of-mount-ash/tavern': tavern,
  'dragon-of-mount-ash/goblin-cave': goblinCave,
  'dragon-of-mount-ash/crypt': crypt,
  'dragon-of-mount-ash/mountain-gate': mountainGate,
  'dragon-of-mount-ash/dragon-lair': dragonLair,
};

const [only = ''] = process.argv.slice(2);
for (const [name, drawing] of Object.entries(MAPS)) {
  if (!name.includes(only)) continue;
  const file = fileURLToPath(new URL(`../maps/${name}`, import.meta.url));
  await mkdir(dirname(file), { recursive: true });
  const bytes = await save(drawing, file);
  console.log(`${name}: ${drawing.columns} × ${drawing.rows}, ${Math.round(bytes / 1024)} kB`);
}
