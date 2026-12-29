import { z } from 'zod';
import type { Scene, Token } from './board.js';

/**
 * Fog of war. A scene with fog starts covered; the game master then reveals and
 * covers areas by hand, and at every point the last area drawn over it counts.
 */

export const FOG_AREAS_MAX = 400;
export const FOG_POINTS_MAX = 160;

/** Room around the largest map, so an area may go past its edges. */
const PIXEL_MIN = -10_000;
const PIXEL_MAX = 20_000;
const Pixel = z.int().min(PIXEL_MIN).max(PIXEL_MAX);

export const FogArea = z.strictObject({
  /** False covers again what was revealed. */
  reveals: z.boolean(),
  /** The corners of the area, in pixels of the map image. */
  points: z
    .array(z.tuple([Pixel, Pixel]))
    .min(3)
    .max(FOG_POINTS_MAX),
});
export type FogArea = z.infer<typeof FogArea>;
type Points = FogArea['points'];

/** Areas in the order they were drawn. */
export const Fog = z.array(FogArea).max(FOG_AREAS_MAX);
export type Fog = readonly FogArea[];

export const FogInput = z.strictObject({ on: z.boolean() });
export type FogInput = z.infer<typeof FogInput>;

/** The same areas on a map whose squares are larger or smaller by this much. */
export function scaleFog(fog: Fog, scale: number): FogArea[] {
  const pixel = (value: number) =>
    Math.min(PIXEL_MAX, Math.max(PIXEL_MIN, Math.round(value * scale)));
  return fog.map(({ reveals, points }) => ({
    reveals,
    points: points.map(([x, y]) => [pixel(x), pixel(y)]),
  }));
}

/** An area over everything, a little past the edges. */
export function wholeMap({ width, height }: Pick<Scene, 'width' | 'height'>): Points {
  return rectangle(-1, -1, width + 1, height + 1);
}

export function rectangle(left: number, top: number, right: number, bottom: number): Points {
  return [
    [left, top],
    [right, top],
    [right, bottom],
    [left, bottom],
  ];
}

export function isCovered(fog: Fog, x: number, y: number): boolean {
  return !fog.findLast(({ points }) => contains(points, x, y))?.reveals;
}

/**
 * Whether the fog keeps a token from the players: it does while the middle of
 * every square the token stands on is covered.
 */
export function isInFog(
  { grid, fog }: Pick<Scene, 'grid' | 'fog'>,
  { x, y, size }: Pick<Token, 'x' | 'y' | 'size'>,
): boolean {
  if (!fog) return false;
  const squares = Math.max(1, size);
  const step = size / squares;
  for (let row = 0; row < squares; row += 1) {
    for (let column = 0; column < squares; column += 1) {
      const middleX = grid.offsetX + (x + (column + 0.5) * step) * grid.size;
      const middleY = grid.offsetY + (y + (row + 0.5) * step) * grid.size;
      if (!isCovered(fog, middleX, middleY)) return false;
    }
  }
  return true;
}

/**
 * Draws one more area. Without room for it, areas that later ones hide are
 * dropped first; undefined when even that does not make room.
 */
export function addFogArea(fog: Fog, area: FogArea): Fog | undefined {
  const all = [...fog, area];
  if (all.length <= FOG_AREAS_MAX) return all;
  const seen = all.filter(
    ({ points }, index) => !all.slice(index + 1).some((later) => hides(later.points, points)),
  );
  return seen.length <= FOG_AREAS_MAX ? seen : undefined;
}

/** By winding number, the way pictures of these areas are filled. */
function contains(points: Points, x: number, y: number): boolean {
  let winding = 0;
  points.forEach(([fromX, fromY], index) => {
    const [toX, toY] = points[(index + 1) % points.length]!;
    const side = (toX - fromX) * (y - fromY) - (x - fromX) * (toY - fromY);
    if (fromY <= y && toY > y && side > 0) winding += 1;
    else if (fromY > y && toY <= y && side < 0) winding -= 1;
  });
  return winding !== 0;
}

/** Only rectangles are looked at, which also are what covers or reveals everything. */
function hides(later: Points, earlier: Points): boolean {
  const over = boundsOf(later);
  const under = boundsOf(earlier);
  return (
    surfaceOf(later) === (over.right - over.left) * (over.bottom - over.top) &&
    over.left <= under.left &&
    over.top <= under.top &&
    over.right >= under.right &&
    over.bottom >= under.bottom
  );
}

function boundsOf(points: Points) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  return {
    left: Math.min(...xs),
    top: Math.min(...ys),
    right: Math.max(...xs),
    bottom: Math.max(...ys),
  };
}

function surfaceOf(points: Points): number {
  const twice = points.reduce((sum, [x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length]!;
    return sum + x * nextY - nextX * y;
  }, 0);
  return Math.abs(twice) / 2;
}
