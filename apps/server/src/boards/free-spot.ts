import type { Scene, Token, TokenSize } from '@app/shared';

export interface Spot {
  readonly x: number;
  readonly y: number;
}

/** How many squares away a token may land from where it was meant to go. */
const REACH = 12;

/** Every square around another one, the nearest first. */
const AROUND: readonly Spot[] = Array.from({ length: (2 * REACH + 1) ** 2 }, (_, index) => ({
  x: (index % (2 * REACH + 1)) - REACH,
  y: Math.floor(index / (2 * REACH + 1)) - REACH,
})).sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y));

/**
 * The nearest place on the map where a token covers no other, a good one if there is any; the
 * wanted one if all are taken.
 */
export function freeSpot(
  { width, height, grid }: Pick<Scene, 'width' | 'height' | 'grid'>,
  size: TokenSize,
  wanted: Spot,
  tokens: readonly Pick<Token, 'x' | 'y' | 'size'>[],
  isGood: (spot: Spot) => boolean = () => true,
): Spot {
  const start = { x: Math.round(wanted.x), y: Math.round(wanted.y) };
  const fits = (from: number, offset: number, length: number) =>
    offset + from * grid.size >= 0 && offset + (from + size) * grid.size <= length;
  const isFree = ({ x, y }: Spot) =>
    fits(x, grid.offsetX, width) &&
    fits(y, grid.offsetY, height) &&
    tokens.every(
      (token) =>
        x + size <= token.x ||
        token.x + token.size <= x ||
        y + size <= token.y ||
        token.y + token.size <= y,
    );
  const free = AROUND.map(({ x, y }) => ({ x: start.x + x, y: start.y + y })).filter(isFree);
  return free.find(isGood) ?? free[0] ?? wanted;
}
