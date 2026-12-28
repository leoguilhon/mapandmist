import type { Canvas } from './canvas.ts';
import {
  curve,
  inside,
  line,
  polygon,
  rect,
  ring,
  rough,
  type Point,
  type Random,
} from './shapes.ts';
import * as t from './things.ts';

/** Larger parts of a map, which need the whole canvas. */

type Box = readonly [x: number, y: number, width: number, height: number];

/** Rock with rooms cut into it; outlines that touch open into each other. */
export function hollows(
  canvas: Canvas,
  floors: readonly string[],
  { rock = '#5d5660', deep = '#1d1a20', wall = '#8a8379', thick = 0.5 } = {},
): void {
  const all = floors.join('');
  canvas.ground(
    canvas.everything,
    deep,
    { frequency: 0.35, color: '#3a343f', amount: 0.55 },
    { frequency: 3, octaves: 2, color: '#0b090d', amount: 0.5, contrast: 5 },
  );
  // Around the rooms the rock still catches some light.
  const rims = [
    [2.6, 0.35],
    [1.7, 0.5],
  ] as const;
  for (const [reach, opacity] of rims) {
    canvas.add(
      `<path d="${all}" fill="none" stroke="${rock}" stroke-width="${reach}" stroke-linejoin="round" opacity="${opacity}"/>`,
    );
  }
  const cap = 'fill="none" stroke-linejoin="miter"';
  canvas.add(
    `<path d="${all}" ${cap} stroke="${t.INK}" stroke-width="${thick * 2 + 0.12}"/>`,
    `<path d="${all}" ${cap} stroke="${t.blend(wall, '#1c1614', 0.45)}" stroke-width="${thick * 2}"/>`,
    `<path d="${all}" ${cap} stroke="${wall}" stroke-width="${thick * 2 - 0.05}" stroke-dasharray="0.7 0.05 0.5 0.05"/>`,
    `<path d="${all}" ${cap} stroke="${t.blend(wall, '#ffffff', 0.3)}" stroke-width="${thick * 1.5}" stroke-dasharray="0.7 0.05 0.5 0.05" opacity="0.35"/>`,
    `<path d="${all}" ${cap} stroke="${t.INK}" stroke-width="0.12"/>`,
    `<path d="${all}" fill="#3b363a"/>`,
  );
}

/** Rock with caves in it: rough walls instead of masonry. */
export function caves(
  canvas: Canvas,
  floors: readonly string[],
  { floor = '#8b8072', rock = '#6a5f58', rim = 0.9 } = {},
): void {
  const all = floors.join('');
  canvas.add(
    `<path d="${all}" fill="${t.INK}" stroke="${t.INK}" stroke-width="${rim + 0.14}" stroke-linejoin="round"/>`,
    `<path d="${all}" fill="${rock}" stroke="${rock}" stroke-width="${rim}" stroke-linejoin="round"/>`,
    `<path d="${all}" fill="none" stroke="${t.blend(rock, '#ffffff', 0.25)}" stroke-width="${rim * 0.55}" stroke-linejoin="round" opacity="0.4" stroke-dasharray="0.9 0.16 0.35 0.12"/>`,
    `<path d="${all}" fill="${t.INK}" stroke="${t.INK}" stroke-width="0.12" stroke-linejoin="round"/>`,
  );
  canvas.ground(
    all,
    floor,
    { frequency: 0.5, color: '#5b5048', amount: 0.6 },
    { frequency: 4, octaves: 2, color: '#2c2624', amount: 0.35, contrast: 5 },
  );
}

export function paved(
  canvas: Canvas,
  box: Box,
  random: Random,
  options?: Parameters<typeof t.flagstones>[2],
): void {
  const [x, y, width, height] = box;
  canvas.add(
    `<g clip-path="${canvas.clip(rect(...box))}">${t.flagstones([Math.floor(x), Math.floor(y), Math.ceil(width) + 1, Math.ceil(height) + 1], random, options)}</g>`,
  );
}

/** Water that fills an outline, with foam where it ends. */
export function water(
  canvas: Canvas,
  shape: string,
  { deep = '#1f5766', dark = '#123845', light = '#5fa39e', foam = 0.7, opacity = 1 } = {},
): void {
  const clip = canvas.clip(shape);
  canvas.add(`<path d="${shape}" fill="${deep}" opacity="${opacity}"/>`);
  canvas.roughen(
    shape,
    { frequency: [0.2, 0.32], octaves: 3, color: dark, amount: 0.75 * opacity },
    { frequency: [0.7, 1.5], octaves: 2, color: light, amount: 0.25, contrast: 5 },
  );
  const edges = [
    [1.7, light, 0.3],
    [0.95, t.blend(light, '#ffffff', 0.3), 0.32],
    [0.26, '#eef5e6', foam],
  ] as const;
  canvas.add(
    `<g clip-path="${clip}">${edges.map(([width, color, alpha]) => t.stroke(shape, color, width, `opacity="${alpha}"`)).join('')}</g>`,
  );
}

/** Points spread over an area, never too close to each other. */
export function scattered(
  random: Random,
  count: number,
  [x, y, width, height]: Box,
  {
    within,
    without = [],
    apart = 0.9,
  }: { within?: readonly Point[]; without?: readonly (readonly Point[])[]; apart?: number } = {},
): Point[] {
  const found: Point[] = [];
  for (let attempt = 0; attempt < count * 20 && found.length < count; attempt += 1) {
    const at: Point = [random.between(x, x + width), random.between(y, y + height)];
    if (within && !inside(at, within)) continue;
    if (without.some((area) => inside(at, area))) continue;
    if (found.some(([a, b]) => Math.hypot(a - at[0], b - at[1]) < apart)) continue;
    found.push(at);
  }
  return found;
}

/** The outline of a hull with its bow to the right, around the origin. */
export function hullOf(length: number, width: number, stern = 0.78): Point[] {
  const [a, b] = [length / 2, width / 2];
  return [
    [-a, -b * stern],
    [-a * 0.55, -b * 0.98],
    [0, -b],
    [a * 0.45, -b * 0.88],
    [a * 0.8, -b * 0.45],
    [a, 0],
    [a * 0.8, b * 0.45],
    [a * 0.45, b * 0.88],
    [0, b],
    [-a * 0.55, b * 0.98],
    [-a, b * stern],
  ];
}

interface ShipOptions {
  readonly color?: string;
  readonly holes?: readonly (readonly [x: number, y: number, radius: number])[];
  /** Drawn on the deck, in the ship's own squares. */
  readonly deck?: readonly string[];
}

/** A wooden ship from above. */
export function ship(
  canvas: Canvas,
  [x, y, degrees]: readonly [number, number, number],
  [length, width]: readonly [number, number],
  random: Random,
  { color = '#7d6350', holes = [], deck = [] }: ShipOptions = {},
): void {
  const outline = hullOf(length, width);
  // The stern is flat, the rest is round.
  const side = curve(outline);
  const hull = `${side}Z`;
  const clip = canvas.clip(hull);
  const boards = t.planks([-length / 2, -width / 2, length, width], random, { color, worn: 0.42 });
  const gaps = holes.map(([hx, hy, radius]) => {
    const edge = rough(ring([hx, hy], radius, 11, random, 0.32), random, {
      step: 0.35,
      amount: 0.07,
    });
    const beams = [-0.5, 0, 0.5].map((at) =>
      t.stroke(
        line([
          [hx - radius * 1.1, hy + at * radius],
          [hx + radius * 1.1, hy + at * radius + 0.05],
        ]),
        '#4a372b',
        0.09,
        'opacity="0.75"',
      ),
    );
    return (
      t.inked(polygon(edge), '#0c1a20', 0.06) +
      `<g clip-path="${canvas.clip(polygon(edge))}">${beams.join('')}</g>`
    );
  });
  canvas.raised(
    [
      t.turned(
        x,
        y,
        degrees,
        t.inked(hull, '#3d2c22', 0.34) +
          `<g clip-path="${clip}">${boards}${t.stroke(side, '#120c0a', 0.7, 'opacity="0.4"')}</g>` +
          gaps.join('') +
          t.stroke(hull, t.INK, 0.36) +
          t.stroke(hull, t.blend(color, '#ffdfb0', 0.12), 0.24) +
          t.stroke(hull, t.INK, 0.2, 'stroke-dasharray="0.03 0.8"') +
          deck.join(''),
      ),
    ],
    0.3,
    0.6,
  );
}

/** Boards to walk over, from one point to another. */
export function gangway(from: Point, to: Point, random: Random, width = 0.9): string {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const degrees = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  return t.turned(
    from[0],
    from[1],
    degrees,
    t.planks([0, -width / 2, long, width], random, {
      along: 'y',
      board: 0.28,
      color: '#8c7257',
      worn: 0.4,
    }) +
      t.stroke(
        line([
          [0, -width / 2],
          [long, -width / 2],
        ]),
        t.INK,
        0.05,
      ) +
      t.stroke(
        line([
          [0, width / 2],
          [long, width / 2],
        ]),
        t.INK,
        0.05,
      ),
  );
}
