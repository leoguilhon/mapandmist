import type { MapDrawing } from '../../canvas.ts';
import { barrow } from './barrow.ts';
import { copperKettle } from './copper-kettle.ts';
import { frozenLake } from './frozen-lake.ts';
import { glacierCaves } from './glacier-caves.ts';
import { jarlsHall } from './jarls-hall.ts';
import { trollBridge } from './troll-bridge.ts';

export const ENDLESS_WINTER: Readonly<Record<string, MapDrawing>> = {
  'copper-kettle': copperKettle,
  'frozen-lake': frozenLake,
  barrow,
  'troll-bridge': trollBridge,
  'glacier-caves': glacierCaves,
  'jarls-hall': jarlsHall,
};
