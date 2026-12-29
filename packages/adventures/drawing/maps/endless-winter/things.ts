import type { Canvas } from '../../canvas.ts';
import { scattered } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  polygon,
  rect,
  ring,
  rough,
  type Point,
  type Random,
} from '../../shapes.ts';
import * as t from '../../things.ts';

/** What a winter that does not end puts on the maps. */

type Box = readonly [x: number, y: number, width: number, height: number];

/** Snow over open ground, blue where it lies deep. */
export function snow(canvas: Canvas, path: string): void {
  canvas.ground(
    path,
    '#dfe7ec',
    { frequency: 0.12, octaves: 3, color: '#a9bccb', amount: 0.75 },
    { frequency: 0.4, octaves: 2, color: '#ffffff', amount: 0.6, contrast: 4 },
    { frequency: [0.5, 1.4], octaves: 2, color: '#8ea6b8', amount: 0.22, contrast: 5 },
    { frequency: 6, octaves: 1, color: '#ffffff', amount: 0.35, contrast: 6 },
  );
}

/** Where many feet went the same way, down to the earth in places. */
export function trodden(canvas: Canvas, path: string, width: number, within: string): void {
  canvas.add(
    `<g clip-path="${canvas.clip(within)}">` +
      t.stroke(path, '#9fb0bc', width + 0.7, 'opacity="0.35"') +
      t.stroke(path, '#b7bfc2', width, 'opacity="0.8"') +
      t.stroke(path, '#8b8478', width * 0.55, 'opacity="0.35" stroke-dasharray="1.1 0.7 0.4 0.9"') +
      '</g>',
  );
}

/** Two thin lines side by side, as the runners of a sled leave them. */
export function sledTracks(points: readonly Point[]): string {
  return [-0.22, 0.22]
    .map((side) =>
      t.stroke(
        curve(points.map(([x, y]): Point => [x, y + side])),
        '#7f95a6',
        0.08,
        'opacity="0.75"',
      ),
    )
    .join('');
}

/** A fir from above, with snow on its branches. */
export function fir(x: number, y: number, radius: number, random: Random): string {
  const layers = [1, 0.76, 0.52, 0.28];
  const turn = random.between(0, 1);
  return layers
    .map((scale, level) => {
      const points = 9;
      const star = Array.from({ length: points * 2 }, (_, index) =>
        onCircle(
          [x - radius * 0.05 * level, y - radius * 0.08 * level],
          radius * scale * (index % 2 ? 0.68 : random.between(0.92, 1.06)),
          turn + level * 0.4 + (index / (points * 2)) * Math.PI * 2,
        ),
      );
      const green = t.blend('#24413c', '#4f7467', level / 4);
      const white = star.map(([a, b]): Point => [
        x - radius * 0.1 * scale + (a - x) * 0.74,
        y - radius * 0.14 * scale + (b - y) * 0.74,
      ]);
      return (
        t.inked(polygon(star), green, level === 0 ? 0.05 : 0.025) +
        t.fill(polygon(white), '#eef4f7', `opacity="${0.55 + level * 0.12}"`)
      );
    })
    .join('');
}

/** Fine lines that part and part again. */
export function cracks(from: Point, long: number, random: Random, color = '#f4fbff'): string {
  const arms = 5;
  const turn = random.between(0, 7);
  return Array.from({ length: arms }, (_, arm) => {
    let at = from;
    let angle = turn + (arm / arms) * Math.PI * 2;
    const way: Point[] = [at];
    for (let step = 0; step < 4; step += 1) {
      angle += random.between(-0.45, 0.45);
      at = onCircle(at, (long / 4) * random.between(0.7, 1.2), angle);
      way.push(at);
    }
    const side = onCircle(way[2]!, long * 0.3, angle + random.pick([-0.9, 0.9]));
    return (
      t.stroke(line(way), color, 0.05, 'opacity="0.8"') +
      t.stroke(line([way[2]!, side]), color, 0.03, 'opacity="0.7"')
    );
  }).join('');
}

/** The ice of a lake, thick enough to walk on. */
export function lakeIce(canvas: Canvas, path: string, random: Random, box: Box): void {
  canvas.ground(
    path,
    '#8fb7c9',
    { frequency: 0.13, octaves: 3, color: '#4f86a0', amount: 0.8 },
    { frequency: [0.25, 0.9], octaves: 3, color: '#d9edf4', amount: 0.55, contrast: 4 },
    { frequency: 1.6, octaves: 2, color: '#ffffff', amount: 0.25, contrast: 6 },
  );
  const clip = canvas.clip(path);
  canvas.add(
    `<g clip-path="${clip}">` +
      scattered(random, 13, box, { apart: 3.4 })
        .map((at) => cracks(at, random.between(1, 2.4), random))
        .join('') +
      '</g>',
  );
}

/** A hole with dark water and the ice broken around it. */
export function hole(x: number, y: number, radius: number, random: Random): string {
  const edge = ring([x, y], radius, 11, random, 0.18);
  return (
    t.fill(curve(ring([x, y], radius * 1.35, 12, random, 0.12), true), '#e9f5f9', 'opacity="0.8"') +
    t.inked(polygon(edge), '#0f3445', 0.05) +
    t.fill(
      curve(ring([x - radius * 0.1, y - radius * 0.1], radius * 0.6, 8, random, 0.2), true),
      '#1d5468',
      'opacity="0.8"',
    ) +
    cracks([x, y], radius * 2.1, random, '#5b8799')
  );
}

/** A heap of snow that the wind left against something. */
export function drift(x: number, y: number, wide: number, tall: number, random: Random): string {
  const shape = curve(
    ring([0, 0], 1, 11, random, 0.12).map(([a, b]): Point => [x + a * wide, y + b * tall]),
    true,
  );
  const top = curve(
    ring([0, 0], 1, 11, random, 0.12).map(([a, b]): Point => [
      x - wide * 0.08 + a * wide * 0.72,
      y - tall * 0.12 + b * tall * 0.68,
    ]),
    true,
  );
  return t.fill(shape, '#c5d5e0', 'opacity="0.95"') + t.fill(top, '#f6fafc');
}

/** Splinters of ice that grow out of the ground together. */
export function shards(
  x: number,
  y: number,
  size: number,
  random: Random,
  color = '#a8d6e8',
): string {
  return Array.from({ length: 6 }, (_, index) => {
    const angle = (index / 6) * Math.PI * 2 + random.between(-0.3, 0.3);
    const tip = onCircle([x, y], size * random.between(0.7, 1.1), angle);
    const [left, right] = [-0.4, 0.4].map((turn) =>
      onCircle([x, y], size * 0.34, angle + turn * 2),
    );
    return (
      t.inked(
        polygon([[x, y], left!, tip, right!]),
        t.blend(color, '#3f7f9c', random() * 0.4),
        0.035,
      ) + t.fill(polygon([[x, y], left!, tip]), '#ffffff', 'opacity="0.4"')
    );
  }).join('');
}

/** A block of clear ice with somebody standing in it. */
export function frozenBody(x: number, y: number, degrees: number, big = 1): string {
  const [w, h] = [0.95 * big, 0.95 * big];
  return t.turned(
    x,
    y,
    degrees,
    t.inked(rect(-w / 2, -h / 2, w, h), '#8cc1d6', 0.055) +
      t.fill(rect(-w / 2 + 0.07, -h / 2 + 0.07, w - 0.14, h - 0.14), '#bfe3ef', 'opacity="0.55"') +
      t.fill(
        curve(
          [
            [-0.3 * big, 0.02],
            [-0.15 * big, -0.16 * big],
            [0.15 * big, -0.16 * big],
            [0.3 * big, 0.02],
            [0.17 * big, 0.2 * big],
            [-0.17 * big, 0.2 * big],
          ],
          true,
        ),
        '#33505c',
        'opacity="0.75"',
      ) +
      t.fill(circle(0, 0, 0.13 * big), '#263d47', 'opacity="0.85"') +
      t.stroke(
        line([
          [-w / 2 + 0.12, h / 2 - 0.2],
          [w / 2 - 0.2, -h / 2 + 0.12],
        ]),
        '#ffffff',
        0.05,
        'opacity="0.6"',
      ),
  );
}

/** Split logs, stacked. */
export function woodpile(x: number, y: number, width: number, degrees = 0): string {
  const logs: string[] = [];
  for (let row = 0; row < 2; row += 1) {
    for (let at = 0.14 + row * 0.12; at < width - 0.1; at += 0.25) {
      logs.push(
        t.inked(circle(-width / 2 + at, row * 0.24 - 0.12, 0.13), '#c79a62', 0.03) +
          t.stroke(circle(-width / 2 + at, row * 0.24 - 0.12, 0.06), '#7a4c2a', 0.02),
      );
    }
  }
  return t.turned(
    x,
    y,
    degrees,
    t.inked(rect(-width / 2, -0.3, width, 0.6), '#5b3a22', 0.04) + logs.join(''),
  );
}

export function sled(x: number, y: number, degrees: number, random: Random, load = true): string {
  return t.turned(
    x,
    y,
    degrees,
    [-0.42, 0.42]
      .map((side) =>
        t.stroke(
          line([
            [-1.05, side],
            [0.95, side],
            [1.2, side * 0.8],
          ]),
          '#4a2f1d',
          0.09,
        ),
      )
      .join('') +
      t.planks([-0.95, -0.36, 1.8, 0.72], random, { color: '#8a6242', board: 0.18 }) +
      t.stroke(rect(-0.95, -0.36, 1.8, 0.72), t.INK, 0.04) +
      (load ? t.sack(-0.45, 0, random) + t.crate(0.4, 0, 0.55, 8) : ''),
  );
}

/** Rock and ice with caves in it, blue where the walls are thick. */
export function iceCaves(
  canvas: Canvas,
  floors: readonly string[],
  { floor = '#a7c5d3', ice = '#6f9db3', rim = 1 } = {},
): string {
  const all = floors.join('');
  canvas.ground(
    canvas.everything,
    '#2b5468',
    { frequency: 0.22, octaves: 3, color: '#12303f', amount: 0.85 },
    { frequency: [0.5, 1.1], octaves: 3, color: '#5d96ae', amount: 0.4, contrast: 5 },
    { frequency: 2.4, octaves: 2, color: '#0c222e', amount: 0.35, contrast: 5 },
  );
  canvas.add(
    `<path d="${all}" fill="none" stroke="#7fb4c9" stroke-width="${rim + 1.5}" stroke-linejoin="round" opacity="0.3"/>`,
    `<path d="${all}" fill="${t.INK}" stroke="${t.INK}" stroke-width="${rim + 0.14}" stroke-linejoin="round"/>`,
    `<path d="${all}" fill="${ice}" stroke="${ice}" stroke-width="${rim}" stroke-linejoin="round"/>`,
    `<path d="${all}" fill="none" stroke="#d8f1f9" stroke-width="${rim * 0.5}" stroke-linejoin="round" opacity="0.6" stroke-dasharray="1.2 0.2 0.4 0.15"/>`,
    `<path d="${all}" fill="${t.INK}" stroke="${t.INK}" stroke-width="0.1" stroke-linejoin="round"/>`,
  );
  canvas.ground(
    all,
    floor,
    { frequency: 0.3, octaves: 3, color: '#6d95a8', amount: 0.7 },
    { frequency: [0.4, 1.2], octaves: 2, color: '#eef8fb', amount: 0.45, contrast: 4 },
    { frequency: 4, octaves: 2, color: '#4b7183', amount: 0.25, contrast: 5 },
  );
  return all;
}

/** Points along the way, far from each other, for trees that leave a clearing. */
export function firsAround(
  random: Random,
  count: number,
  box: Box,
  without: readonly (readonly Point[])[],
  [small, large]: readonly [number, number] = [0.8, 1.5],
): string[] {
  return scattered(random, count, box, { without, apart: 1.5 }).map((at) =>
    fir(...at, random.between(small, large), random),
  );
}

export const roughLine = (points: readonly Point[], random: Random, amount = 0.25): Point[] => [
  ...rough(points, random, { closed: false, step: 1.1, amount }),
  points.at(-1)!,
];
