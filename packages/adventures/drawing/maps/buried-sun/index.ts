import type { MapDrawing } from '../../canvas.ts';
import { caravanserai } from './caravanserai.ts';
import { drainedLake } from './drained-lake.ts';
import { noonStair } from './noon-stair.ts';
import { observatory } from './observatory.ts';
import { ropeCanyon } from './rope-canyon.ts';
import { sunkenCity } from './sunken-city.ts';

export const BURIED_SUN: Readonly<Record<string, MapDrawing>> = {
  caravanserai,
  'rope-canyon': ropeCanyon,
  'sunken-city': sunkenCity,
  observatory,
  'noon-stair': noonStair,
  'drained-lake': drainedLake,
};
