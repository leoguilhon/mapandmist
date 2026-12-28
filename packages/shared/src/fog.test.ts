import { describe, expect, it } from 'vitest';
import type { Grid, Scene } from './board.js';
import {
  addFogArea,
  FOG_AREAS_MAX,
  FogArea,
  isCovered,
  isInFog,
  rectangle,
  wholeMap,
  type Fog,
} from './fog.js';

const area = (reveals: boolean, ...points: FogArea['points']): FogArea => ({ reveals, points });

describe('fog', () => {
  it('covers everything until something is revealed, and the last area counts', () => {
    expect(isCovered([], 5, 5)).toBe(true);
    const fog: Fog = [
      area(true, ...rectangle(0, 0, 100, 100)),
      area(false, ...rectangle(40, 40, 60, 60)),
      area(true, ...rectangle(50, 50, 55, 55)),
    ];
    expect(isCovered(fog, 10, 10)).toBe(false);
    expect(isCovered(fog, 45, 45)).toBe(true);
    expect(isCovered(fog, 52, 52)).toBe(false);
    expect(isCovered(fog, 200, 10)).toBe(true);
  });

  it('follows the outline of any shape, in either direction', () => {
    const corner: FogArea['points'] = [
      [0, 0],
      [100, 0],
      [100, 20],
      [20, 20],
      [20, 100],
      [0, 100],
    ];
    for (const points of [corner, corner.toReversed()]) {
      const fog = [area(true, ...points)];
      expect(isCovered(fog, 10, 90)).toBe(false);
      expect(isCovered(fog, 90, 10)).toBe(false);
      expect(isCovered(fog, 60, 60)).toBe(true);
    }
  });

  it('shows a token when the middle of any of its squares is revealed', () => {
    const grid: Grid = { size: 50, offsetX: 10, offsetY: 0, visible: true, tone: 'dark' };
    const scene = (fog: Scene['fog']) => ({ grid, fog });
    const fog = [area(true, ...rectangle(110, 0, 160, 50))];
    // The revealed square is the third of the first row.
    expect(isInFog(scene(fog), { x: 2, y: 0, size: 1 })).toBe(false);
    expect(isInFog(scene(fog), { x: 1, y: 0, size: 1 })).toBe(true);
    expect(isInFog(scene(fog), { x: 1, y: 0, size: 3 })).toBe(false);
    expect(isInFog(scene(fog), { x: 3, y: 0, size: 3 })).toBe(true);
    expect(isInFog(scene(fog), { x: 2.5, y: 0.5, size: 0.5 })).toBe(false);
    expect(isInFog(scene(null), { x: 9, y: 9, size: 1 })).toBe(false);
  });

  it('reaches the edges of the map when it reveals everything', () => {
    const fog = [area(true, ...wholeMap({ width: 600, height: 400 }))];
    for (const [x, y] of [
      [0, 0],
      [600, 0],
      [600, 400],
      [0, 400],
    ] as const) {
      expect(isCovered(fog, x, y)).toBe(false);
    }
  });

  it('drops what nobody sees anymore only when it needs the room', () => {
    const small = Array.from({ length: FOG_AREAS_MAX - 1 }, (_, index) =>
      area(true, ...rectangle(index, 0, index + 1, 10)),
    );
    const covered = addFogArea(small, area(false, ...wholeMap({ width: 600, height: 400 })))!;
    // Still all there, so it can be undone.
    expect(covered).toHaveLength(FOG_AREAS_MAX);
    const next = area(true, ...rectangle(5, 5, 9, 9));
    expect(addFogArea(covered, next)).toEqual([covered.at(-1), next]);
    // Where every area still shows, there is no room to make.
    expect(addFogArea([...small, next], area(true, [0, 0], [90, 0], [0, 90]))).toBeUndefined();
  });

  it('takes only outlines of a reasonable size', () => {
    const accepts = (points: unknown) => FogArea.safeParse({ reveals: true, points }).success;
    expect(accepts(rectangle(-1, -1, 6145, 6145))).toBe(true);
    expect(
      accepts([
        [0, 0],
        [1, 1],
      ]),
    ).toBe(false);
    expect(accepts(rectangle(0, 0, 0.5, 1))).toBe(false);
    expect(accepts(rectangle(0, 0, 1e9, 1))).toBe(false);
    expect(accepts(Array.from({ length: 1000 }, () => [0, 0]))).toBe(false);
  });
});
