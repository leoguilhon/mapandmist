import type { MapDrawing } from '../../canvas.ts';
import { briarHouse } from './briar-house.ts';
import { drownedCourt } from './drowned-court.ts';
import { elderStones } from './elder-stones.ts';
import { heartTree } from './heart-tree.ts';
import { lastStump } from './last-stump.ts';
import { webRavine } from './web-ravine.ts';

export const HEART_OF_THE_OLDWOOD: Readonly<Record<string, MapDrawing>> = {
  'last-stump': lastStump,
  'elder-stones': elderStones,
  'web-ravine': webRavine,
  'drowned-court': drownedCourt,
  'briar-house': briarHouse,
  'heart-tree': heartTree,
};
