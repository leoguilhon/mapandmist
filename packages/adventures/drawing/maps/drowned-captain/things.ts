import type { Canvas } from '../../canvas.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  polygon,
  rect,
  ring,
  type Point,
  type Random,
} from '../../shapes.ts';
import * as t from '../../things.ts';

/** What ships, harbors and the bottom of the sea are made of. */

/** Open water: long swells, small ripples and foam where they break. */
export function sea(
  canvas: Canvas,
  shape: string,
  { deep = '#1d4f60', dark = '#0f3142', light = '#5d9ea3', ripples = 0.26 } = {},
): void {
  canvas.ground(
    shape,
    deep,
    { frequency: [0.1, 0.22], octaves: 3, color: dark, amount: 0.85 },
    { frequency: [0.35, 0.9], octaves: 3, color: light, amount: ripples, contrast: 5 },
    { frequency: [1.1, 3.2], octaves: 2, color: '#b7d8d2', amount: ripples * 0.55, contrast: 6 },
  );
}

/** Fog lying on the water, in soft patches. */
export function fog(
  canvas: Canvas,
  patches: readonly (readonly [x: number, y: number, radius: number, strength?: number])[],
  color = '#c9d6d8',
): void {
  for (const [x, y, radius, strength = 0.5] of patches) {
    const cloud = canvas.gradient([
      [0, color, strength],
      [0.5, color, strength * 0.55],
      [1, color, 0],
    ]);
    canvas.add(
      `<ellipse cx="${x}" cy="${y}" rx="${radius * 1.5}" ry="${radius * 0.8}" fill="${cloud}"/>`,
    );
  }
}

/** Where the light of the surface dances on what lies below. */
export function caustics(canvas: Canvas, shape: string, color = '#a8ece0', amount = 0.3): void {
  canvas.roughen(
    shape,
    { frequency: 0.9, octaves: 1, color, amount, contrast: 9 },
    { frequency: 0.55, octaves: 1, color, amount: amount * 0.6, contrast: 9 },
  );
}

/** A small open boat with its bow to the right. */
export function rowboat(
  x: number,
  y: number,
  degrees: number,
  random: Random,
  { length = 3, width = 1.25, color = '#80583a', oars = true } = {},
): string {
  const [a, b] = [length / 2, width / 2];
  const hull = curve(
    [
      [-a, -b * 0.62],
      [-a * 0.3, -b],
      [a * 0.45, -b * 0.8],
      [a, 0],
      [a * 0.45, b * 0.8],
      [-a * 0.3, b],
      [-a, b * 0.62],
    ],
    true,
  );
  const bench = (at: number, reach: number) =>
    t.inked(rect(at - 0.13, -reach, 0.26, reach * 2), t.blend(color, '#ffe2b0', 0.25), 0.025);
  const oar = (side: number) =>
    t.turned(
      -a * 0.1,
      side * b * 0.35,
      side * 8,
      t.inked(rect(-a * 0.75, -0.035, length * 0.66, 0.07), '#b08a5a', 0.018) +
        t.inked(rect(a * 0.52, -0.09, 0.42, 0.18), '#b08a5a', 0.018),
    );
  return t.turned(
    x,
    y,
    degrees,
    t.inked(hull, t.blend(color, '#1c1614', 0.3), 0.07) +
      `<g transform="scale(0.84 0.76)">${t.fill(hull, t.blend(color, '#1c1614', random.between(0.4, 0.5)))}</g>` +
      [-0.45, 0.1, 0.55].map((at, index) => bench(at * a, b * [0.72, 0.76, 0.5][index]!)).join('') +
      (oars ? oar(1) + oar(-1) : '') +
      t.stroke(hull, t.blend(color, '#ffe2b0', 0.2), 0.04),
  );
}

/** Rope laid down in a spiral. */
export function coil(x: number, y: number, radius = 0.32, color = '#c2a878'): string {
  return [1, 0.72, 0.44]
    .map(
      (part) =>
        t.stroke(circle(x, y, radius * part), t.INK, 0.11) +
        t.stroke(circle(x, y, radius * part), color, 0.07),
    )
    .join('');
}

/** A rope between two points, hanging a little. */
export function rope(from: Point, to: Point, sag = 0.2, color = '#c2a878'): string {
  const middle: Point = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + sag];
  const path = curve([from, middle, to]);
  return t.stroke(path, t.INK, 0.085) + t.stroke(path, color, 0.05);
}

/** A net thrown over the ground. */
export function netting(x: number, y: number, radius: number, random: Random): string {
  const outline = ring([x, y], radius, 10, random, 0.22);
  const threads = outline.flatMap((from, index) =>
    [3, 4].map((step) => {
      const to = outline[(index + step) % outline.length]!;
      return t.stroke(line([from, to]), '#b7a67c', 0.022, 'opacity="0.75"');
    }),
  );
  return (
    t.fill(curve(outline, true), '#8d7d58', 'opacity="0.28"') +
    threads.join('') +
    t.stroke(curve(outline, true), '#b7a67c', 0.05) +
    outline.map(([a, b]) => t.inked(circle(a, b, 0.065), '#b5533c', 0.02)).join('')
  );
}

/** A cage for crabs, with a net over its ribs. */
export function crabPot(x: number, y: number, degrees = 0, size = 0.8): string {
  const h = size / 2;
  const at = [0.2, 0.4, 0.6, 0.8].map((part) => -h + size * part);
  return t.turned(
    x,
    y,
    degrees,
    t.inked(rect(-h, -h * 0.75, size, size * 0.75), '#40362c', 0.05) +
      at.map((a) => t.stroke(`M${a} ${-h * 0.75}v${size * 0.75}`, '#a98b5c', 0.045)).join('') +
      [-0.35, 0, 0.35].map((b) => t.stroke(`M${-h} ${b * h}h${size}`, '#a98b5c', 0.03)).join('') +
      t.stroke(rect(-h, -h * 0.75, size, size * 0.75), '#a98b5c', 0.05),
  );
}

/** A post to tie a boat to. */
export const bollard = (x: number, y: number): string =>
  t.inked(circle(x, y, 0.2), '#4d3a2b', 0.04) + t.inked(circle(x, y, 0.12), '#7d6046', 0.02);

/** A mast from above with its yard; the sail is rolled up on it or full of wind. */
export function mast(
  x: number,
  y: number,
  long: number,
  { full = 0, cloth = '#d8ccb0', degrees = 0, radius = 0.34 } = {},
): string {
  const h = long / 2;
  const sail =
    full > 0
      ? t.inked(
          curve(
            [
              [0, -h],
              [full * 0.75, -h * 0.5],
              [full, 0],
              [full * 0.75, h * 0.5],
              [0, h],
              [full * 0.25, h * 0.5],
              [full * 0.32, 0],
              [full * 0.25, -h * 0.5],
            ],
            true,
          ),
          cloth,
          0.05,
          'opacity="0.93"',
        ) +
        [-0.5, 0, 0.5]
          .map((at) =>
            t.stroke(
              `M${full * 0.3} ${at * h}L${full * (1 - Math.abs(at) * 0.45)} ${at * h * 1.02}`,
              '#8d8062',
              0.025,
              'opacity="0.6"',
            ),
          )
          .join('')
      : [-0.84, -0.6, -0.36, -0.12, 0.12, 0.36, 0.6, 0.84]
          .map((at) =>
            t.inked(
              curve(ringless(0.05, at * h, 0.24, h * 0.16), true),
              t.blend(cloth, '#8d8062', Math.abs(at) * 0.25),
              0.025,
            ),
          )
          .join('');
  return t.turned(
    x,
    y,
    degrees,
    sail +
      t.inked(rect(-0.09, -h - 0.15, 0.18, long + 0.3), '#6d4a2e', 0.035) +
      t.inked(circle(0, 0, radius), '#5b3d26', 0.05) +
      t.inked(circle(0, 0, radius * 0.68), '#8a6242', 0.03) +
      t.stroke(circle(0, 0, radius * 0.35), t.INK, 0.015, 'opacity="0.5"'),
  );
}

const ringless = (x: number, y: number, across: number, along: number): Point[] => [
  [x - across, y],
  [x - across * 0.6, y - along],
  [x + across * 0.6, y - along],
  [x + across, y],
  [x + across * 0.6, y + along],
  [x - across * 0.6, y + along],
];

/** The wheel a ship is steered with, seen from above on its stand. */
export function helm(x: number, y: number, degrees = 0): string {
  return t.turned(
    x,
    y,
    degrees,
    t.inked(rect(-0.22, -0.3, 0.44, 0.6), '#5b3d26', 0.04) +
      t.inked(rect(-0.09, -0.75, 0.18, 1.5), '#a87a4c', 0.035) +
      [-0.75, -0.45, 0.45, 0.75]
        .map((at) => t.stroke(`M-0.2 ${at}h0.4`, '#a87a4c', 0.07))
        .join('') +
      t.inked(circle(0, 0, 0.12), '#d6b25a', 0.025),
  );
}

/** A way down into a ship, covered with a grating or open. */
export function hatch(x: number, y: number, width: number, height: number, open = false): string {
  const [a, b] = [x - width / 2, y - height / 2];
  const bars: string[] = [];
  for (let at = 0.2; at < width; at += 0.24) {
    bars.push(t.stroke(`M${a + at} ${b}v${height}`, '#8f6a47', 0.07));
  }
  for (let at = 0.2; at < height; at += 0.24) {
    bars.push(t.stroke(`M${a} ${b + at}h${width}`, '#7d5b3c', 0.07));
  }
  return (
    t.inked(rect(a - 0.1, b - 0.1, width + 0.2, height + 0.2), '#6d4a2e', 0.05) +
    t.inked(rect(a, b, width, height), '#120d0c', 0.03) +
    (open ? '' : bars.join(''))
  );
}

/** A great crossbow on a post, aiming to the right. */
export function ballista(x: number, y: number, degrees = 0): string {
  return t.turned(
    x,
    y,
    degrees,
    t.inked(circle(-0.1, 0, 0.42), '#5b3d26', 0.045) +
      t.stroke(
        curve([
          [-0.1, -0.85],
          [0.3, -0.45],
          [0.42, 0],
          [0.3, 0.45],
          [-0.1, 0.85],
        ]),
        t.INK,
        0.18,
      ) +
      t.stroke(
        curve([
          [-0.1, -0.85],
          [0.3, -0.45],
          [0.42, 0],
          [0.3, 0.45],
          [-0.1, 0.85],
        ]),
        '#8a6242',
        0.11,
      ) +
      t.stroke('M-0.1 -0.85L-0.5 0L-0.1 0.85', '#d9cba6', 0.03) +
      t.inked(rect(-0.75, -0.1, 1.3, 0.2), '#7a5433', 0.035) +
      t.inked(rect(-0.5, -0.035, 1.35, 0.07), '#b9bdc2', 0.02),
  );
}

export function palm(x: number, y: number, radius: number, random: Random): string {
  const count = random.pick([8, 9, 10]);
  const turn = random.between(0, 7);
  const leaves = Array.from({ length: count }, (_, index) => {
    const angle = turn + (index / count) * Math.PI * 2 + random.between(-0.15, 0.15);
    const reach = radius * random.between(0.85, 1.1);
    const tone = t.blend('#3c6a35', '#9ab457', random.between(0.1, 0.8));
    const [tip, side, other] = [
      onCircle([x, y], reach, angle + 0.14),
      onCircle([x, y], reach * 0.6, angle - 0.24),
      onCircle([x, y], reach * 0.6, angle + 0.36),
    ];
    const rib = curve([[x, y], onCircle([x, y], reach * 0.55, angle + 0.03), tip]);
    const cuts = [0.4, 0.55, 0.7, 0.85].map((part) =>
      t.stroke(
        line([
          onCircle([x, y], reach * part, angle + 0.05),
          onCircle([x, y], reach * (part + 0.1), angle - 0.16 * (1.2 - part)),
        ]),
        '#26401f',
        0.02,
        'opacity="0.7"',
      ),
    );
    return (
      t.inked(curve([[x, y], side, tip, other], true), tone, 0.035) +
      t.stroke(rib, '#d8dc9a', 0.03, 'opacity="0.7"') +
      cuts.join('')
    );
  });
  const nuts = [0, 1, 2].map((index) =>
    t.inked(circle(...onCircle([x, y], 0.13, turn + index * 2.1), 0.1), '#6b4527', 0.02),
  );
  return leaves.join('') + nuts.join('');
}

/** Long leaves that lean with the current. */
export function kelp(
  x: number,
  y: number,
  long: number,
  random: Random,
  color = '#4d7a45',
): string {
  return Array.from({ length: 5 }, (_, index) => {
    const lean = random.between(0.3, 0.75) * long;
    const start: Point = [x + (index - 2) * 0.13, y + random.between(-0.1, 0.1)];
    const points: Point[] = [0, 0.3, 0.6, 1].map((part) => [
      start[0] + lean * part + Math.sin(part * 7 + index) * 0.14,
      start[1] - long * part * random.between(0.75, 1.1) + Math.cos(part * 6 + index) * 0.08,
    ]);
    const tone = t.blend(color, random() < 0.5 ? '#1d3a33' : '#b3c06a', random.between(0, 0.45));
    return (
      t.stroke(curve(points), '#132622', 0.2, 'opacity="0.8"') + t.stroke(curve(points), tone, 0.13)
    );
  }).join('');
}

/** Branches that grow out of one foot. */
export function coral(x: number, y: number, radius: number, random: Random, color: string): string {
  const branch = (from: Point, angle: number, long: number, depth: number): string => {
    const to = onCircle(from, long, angle);
    const wide = 0.07 + depth * 0.045;
    const rest =
      depth === 0
        ? t.fill(circle(...to, wide * 0.75), t.blend(color, '#ffffff', 0.45))
        : [-0.5, 0.45]
            .map((turn) =>
              branch(to, angle + turn + random.between(-0.2, 0.2), long * 0.72, depth - 1),
            )
            .join('');
    return (
      t.stroke(line([from, to]), t.blend(color, '#1c1614', 0.7), wide + 0.06) +
      rest +
      t.stroke(line([from, to]), color, wide)
    );
  };
  const count = 5;
  const turn = random.between(0, 6);
  return (
    Array.from({ length: count }, (_, index) =>
      branch(
        [x, y],
        turn + (index / count) * Math.PI * 2 + random.between(-0.2, 0.2),
        radius * 0.42,
        2,
      ),
    ).join('') + t.inked(circle(x, y, radius * 0.16), t.blend(color, '#1c1614', 0.2), 0.03)
  );
}

/** A round, folded one. */
export function brainCoral(
  x: number,
  y: number,
  radius: number,
  random: Random,
  color: string,
): string {
  const folds = Array.from({ length: Math.round(radius * 9) }, () => {
    const from = onCircle([x, y], radius * random.between(0.1, 0.7), random.between(0, 7));
    const step = () => random.between(-0.22, 0.22);
    return t.stroke(
      curve([from, [from[0] + step(), from[1] + step()], [from[0] + step(), from[1] + step()]]),
      t.blend(color, '#1c1614', 0.45),
      0.05,
      'opacity="0.7"',
    );
  });
  return (
    t.inked(
      curve(ring([x, y], radius, 12, random, 0.08), true),
      t.blend(color, '#1c1614', 0.25),
      0.06,
    ) +
    t.fill(curve(ring([x - 0.06, y - 0.09], radius * 0.82, 12, random, 0.08), true), color) +
    folds.join('')
  );
}

export function fish(
  x: number,
  y: number,
  degrees: number,
  size: number,
  color = '#c9b45a',
): string {
  return t.turned(
    x,
    y,
    degrees,
    t.inked(
      curve(
        [
          [size, 0],
          [size * 0.2, -size * 0.34],
          [-size * 0.6, -size * 0.08],
          [-size, -size * 0.36],
          [-size * 0.85, 0],
          [-size, size * 0.36],
          [-size * 0.6, size * 0.08],
          [size * 0.2, size * 0.34],
        ],
        true,
      ),
      color,
      0.025,
    ) + t.fill(circle(size * 0.62, -size * 0.08, size * 0.09), t.INK),
  );
}

/** A big scallop, lying open side up. */
export function shell(
  x: number,
  y: number,
  degrees: number,
  size: number,
  color = '#e2cdb4',
): string {
  const rim = Array.from({ length: 9 }, (_, index) =>
    onCircle([0, size * 0.55], size * (index % 2 ? 1.06 : 1.16), -Math.PI * (0.14 + index * 0.09)),
  );
  return t.turned(
    x,
    y,
    degrees,
    t.inked(curve([[0, size * 0.62], ...rim], true), color, 0.045) +
      rim
        .slice(1, -1)
        .map((to) =>
          t.stroke(
            line([
              [0, size * 0.5],
              [to[0] * 0.9, to[1] * 0.9],
            ]),
            t.blend(color, '#7a4c3a', 0.5),
            0.035,
          ),
        )
        .join('') +
      t.inked(rect(-size * 0.24, size * 0.5, size * 0.48, size * 0.18), color, 0.035),
  );
}

export function seaStar(
  x: number,
  y: number,
  radius: number,
  random: Random,
  color = '#c96a43',
): string {
  const turn = random.between(0, 6);
  const corners = Array.from({ length: 10 }, (_, index) =>
    onCircle([x, y], index % 2 ? radius * 0.42 : radius, turn + (index / 10) * Math.PI * 2),
  );
  return t.inked(polygon(corners), color, 0.035) + t.fill(circle(x, y, radius * 0.14), '#f0c49a');
}

/** A lantern hanging from a post. */
export const lantern = (x: number, y: number, light = '#ffd27a'): string =>
  t.inked(circle(x, y, 0.15), '#3c3a40', 0.03) + t.inked(circle(x, y, 0.09), light, 0.015);

/** A hut with a roof of palm leaves, seen from above. */
export function hut(x: number, y: number, radius: number, random: Random): string {
  const straws = Array.from({ length: 46 }, (_, index) => {
    const angle = (index / 46) * Math.PI * 2;
    return t.stroke(
      line([
        onCircle([x, y], radius * random.between(0.12, 0.3), angle),
        onCircle([x, y], radius * random.between(0.86, 1.08), angle + random.between(-0.06, 0.06)),
      ]),
      t.blend('#7d6336', '#dcc07a', random()),
      0.075,
    );
  });
  return (
    t.inked(curve(ring([x, y], radius, 16, random, 0.05), true), '#8d7440', 0.07) +
    straws.join('') +
    t.stroke(circle(x, y, radius * 0.58), '#5b4524', 0.04, 'opacity="0.55"') +
    t.inked(circle(x, y, radius * 0.17), '#5b4524', 0.035)
  );
}

/** Walls of which time left only parts. */
export function brokenWall(parts: readonly (readonly Point[])[], color = '#8f9a94'): string {
  return parts.map((points) => t.wall(line(points), { width: 0.5, color, blocks: 0.7 })).join('');
}

/** Bubbles that rise from something. */
export function bubbles(x: number, y: number, random: Random, count = 7): string {
  return Array.from({ length: count }, (_, index) => {
    const at: Point = [
      x + random.between(-0.25, 0.25) + index * 0.05,
      y - index * random.between(0.12, 0.24),
    ];
    return t.stroke(circle(...at, random.between(0.04, 0.1)), '#dff6f2', 0.025, 'opacity="0.75"');
  }).join('');
}
