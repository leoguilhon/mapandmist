import {
  FOG_POINTS_MAX,
  GRID_SIZE_MAX,
  GRID_SIZE_MIN,
  areBeside,
  rectangle,
  type FogArea,
  type Grid,
  type Token,
} from '@app/shared';

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface Size {
  readonly width: number;
  readonly height: number;
}

/** Where the map is on screen: a map pixel p shows at p * zoom + (x, y). */
export interface Camera extends Point {
  readonly zoom: number;
}

/** Screen pixels a square needs at most, however far someone zooms in. */
const SQUARE_MAX = 320;
const FIT_MARGIN = 0.94;

export const toMap = ({ x, y, zoom }: Camera, point: Point): Point => ({
  x: (point.x - x) / zoom,
  y: (point.y - y) / zoom,
});

/** The whole map in the middle of the screen. */
export function fit(map: Size, screen: Size): Camera {
  const zoom = Math.min(screen.width / map.width, screen.height / map.height) * FIT_MARGIN;
  return {
    zoom,
    x: (screen.width - map.width * zoom) / 2,
    y: (screen.height - map.height * zoom) / 2,
  };
}

/** The squares someone reaches from where a token stands, its own ones too. */
export function squaresInReach(token: Pick<Token, 'x' | 'y' | 'size'>): Point[] {
  const squares: Point[] = [];
  for (let y = Math.floor(token.y) - 1; y < token.y + token.size + 1; y++) {
    for (let x = Math.floor(token.x) - 1; x < token.x + token.size + 1; x++) {
      if (areBeside(token, { x, y, size: 1 })) squares.push({ x, y });
    }
  }
  return squares;
}

/** Zooms by a factor while the map under `anchor` stays where it is. */
export function zoomAt(
  camera: Camera,
  anchor: Point,
  factor: number,
  limits: { readonly map: Size; readonly screen: Size; readonly square: number },
): Camera {
  const smallest = fit(limits.map, limits.screen).zoom / 2;
  const largest = Math.max(1, SQUARE_MAX / limits.square);
  const zoom = Math.min(largest, Math.max(smallest, camera.zoom * factor));
  const { x, y } = toMap(camera, anchor);
  return { zoom, x: anchor.x - x * zoom, y: anchor.y - y * zoom };
}

/** Keeps part of the map on screen, so nobody loses it. */
export function keepInSight(camera: Camera, map: Size, screen: Size): Camera {
  const clamp = (position: number, length: number, available: number) => {
    const visible = Math.min(length, available) / 4;
    return Math.min(available - visible, Math.max(visible - length, position));
  };
  return {
    zoom: camera.zoom,
    x: clamp(camera.x, map.width * camera.zoom, screen.width),
    y: clamp(camera.y, map.height * camera.zoom, screen.height),
  };
}

/** Squares on each side of the box that is drawn over the map to align the grid. */
export const ALIGN_SQUARES = 3;
/** How far from exact, in relation to a square, a hand-drawn box is still taken as exact. */
const HAND_ERROR = 0.04;

/** The square box between where a drag started and where it is now. */
export function boxBetween(start: Point, end: Point): Point & { readonly side: number } {
  const side = Math.max(Math.abs(end.x - start.x), Math.abs(end.y - start.y));
  return {
    x: end.x < start.x ? start.x - side : start.x,
    y: end.y < start.y ? start.y - side : start.y,
    side,
  };
}

/**
 * The grid of a box drawn around 3 by 3 squares of the map. Most maps start with a
 * whole square and have a whole number of them, so a box that nearly says so is
 * taken to mean exactly that: a small error of the hand would grow along the map.
 */
export function gridFromBox(
  box: Point & { readonly side: number },
  map: Size,
): Pick<Grid, 'size' | 'offsetX' | 'offsetY'> {
  const drawn = Math.min(GRID_SIZE_MAX, Math.max(GRID_SIZE_MIN, box.side / ALIGN_SQUARES));
  const columns = Math.round(map.width / drawn);
  const whole = map.width / columns;
  // A map this wide in squares fits the drawn size, and its height agrees.
  const fits = Math.abs(whole - drawn) < drawn * HAND_ERROR;
  const heightFits = Math.abs(map.height / whole - Math.round(map.height / whole)) < HAND_ERROR;
  const near = (position: number) =>
    Math.abs(position / whole - Math.round(position / whole)) < HAND_ERROR * ALIGN_SQUARES;
  if (fits && heightFits && near(box.x) && near(box.y)) {
    return { size: whole, offsetX: 0, offsetY: 0 };
  }
  const offset = (position: number) => ((position % drawn) + drawn) % drawn;
  return { size: drawn, offsetX: offset(box.x), offsetY: offset(box.y) };
}

/**
 * The squares a drag went over, in whole pixels so that neighbors leave no gap.
 * A free one takes the drag as it is.
 */
export function squaresBetween(
  start: Point,
  end: Point,
  { size, offsetX, offsetY }: Pick<Grid, 'size' | 'offsetX' | 'offsetY'>,
  free: boolean,
): FogArea['points'] {
  const reach = (from: number, to: number, offset: number): [number, number] => {
    const low = Math.min(from, to);
    const high = Math.max(from, to);
    if (free) return [Math.round(low), Math.round(high)];
    const first = Math.floor((low - offset) / size);
    const last = Math.max(first + 1, Math.ceil((high - offset) / size));
    return [Math.round(offset + first * size), Math.round(offset + last * size)];
  };
  const [left, right] = reach(start.x, end.x, offsetX);
  const [top, bottom] = reach(start.y, end.y, offsetY);
  return rectangle(left, top, right, bottom);
}

/**
 * The outline drawn by hand, with only the points that shape it. Starting from its
 * ends, the point farthest from the outline so far joins it, until none is farther
 * than `tolerance` or there are as many as fit (Ramer-Douglas-Peucker).
 */
export function outlineOf(drawn: readonly Point[], tolerance: number): FogArea['points'] {
  const last = drawn.length - 1;
  const kept = new Set([0, last]);
  const spans = [farthestBetween(drawn, 0, last)];
  while (kept.size < FOG_POINTS_MAX) {
    const span = spans.reduce((far, other) => (other.distance > far.distance ? other : far));
    if (span.distance <= tolerance) break;
    kept.add(span.index);
    spans.splice(
      spans.indexOf(span),
      1,
      farthestBetween(drawn, span.first, span.index),
      farthestBetween(drawn, span.index, span.last),
    );
  }
  return drawn
    .filter((_, index) => kept.has(index))
    .map(({ x, y }) => [Math.round(x), Math.round(y)]);
}

/** The point between two others that is farthest from the line through them. */
function farthestBetween(points: readonly Point[], first: number, last: number) {
  const farthest = { first, last, index: first, distance: 0 };
  for (let index = first + 1; index < last; index += 1) {
    const distance = distanceToLine(points[index]!, points[first]!, points[last]!);
    if (distance > farthest.distance) Object.assign(farthest, { index, distance });
  }
  return farthest;
}

function distanceToLine(point: Point, from: Point, to: Point): number {
  const x = to.x - from.x;
  const y = to.y - from.y;
  const length = Math.hypot(x, y);
  // The ends meet when someone closes the outline.
  if (length === 0) return Math.hypot(point.x - from.x, point.y - from.y);
  return Math.abs(x * (point.y - from.y) - y * (point.x - from.x)) / length;
}
