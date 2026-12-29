import type { MapDrawing } from '../../canvas.ts';
import { crookedOctopus } from './crooked-octopus.ts';
import { drownedCavern } from './drowned-cavern.ts';
import { drownedTown } from './drowned-town.ts';
import { sideBySide } from './side-by-side.ts';
import { unchartedIsland } from './uncharted-island.ts';
import { whistlingCave } from './whistling-cave.ts';

export const DROWNED_CAPTAIN: Readonly<Record<string, MapDrawing>> = {
  'crooked-octopus': crookedOctopus,
  'whistling-cave': whistlingCave,
  'side-by-side': sideBySide,
  'uncharted-island': unchartedIsland,
  'drowned-town': drownedTown,
  'drowned-cavern': drownedCavern,
};
