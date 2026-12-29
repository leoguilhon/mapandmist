import type { MapDrawing } from '../../canvas.ts';
import { gooseSquare } from './goose-square.ts';
import { houseInPieces } from './house-in-pieces.ts';
import { houseOnTheBridge } from './house-on-the-bridge.ts';
import { seventhBridge } from './seventh-bridge.ts';
import { theater } from './theater.ts';

export const EIGHTH_BRIDGE_WALTZ: Readonly<Record<string, MapDrawing>> = {
  'goose-square': gooseSquare,
  'seventh-bridge': seventhBridge,
  theater,
  'house-on-the-bridge': houseOnTheBridge,
  'house-in-pieces': houseInPieces,
};
