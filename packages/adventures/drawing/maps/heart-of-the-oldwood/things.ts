import type { Canvas } from '../../canvas.ts';
import { scattered } from '../../scenery.ts';
import {
  circle,
  curve,
  inside,
  line,
  onCircle,
  polygon,
  rect,
  ring,
  type Point,
  type Random,
} from '../../shapes.ts';
import * as t from '../../things.ts';

/** What grows in the Oldwood, seen from above, in grid squares. */

export type Greens = readonly [dark: string, light: string];
export const LEAVES: readonly Greens[] = [
  ['#17301f', '#4f7a3c'],
  ['#1b3a24', '#5f8a45'],
  ['#14291f', '#3f6b3f'],
  ['#22391d', '#7b8f43'],
];

/** The floor of an old forest: moss, wet leaves and hardly any grass. */
export function forestFloor(canvas: Canvas, color = '#4b5a33'): void {
  canvas.ground(
    canvas.everything,
    color,
    { frequency: 0.16, octaves: 3, color: '#2c3d23', amount: 0.85 },
    { frequency: 0.4, color: '#7a6a3c', amount: 0.45, contrast: 4 },
    { frequency: 1.3, octaves: 3, color: '#6d8a3e', amount: 0.35, contrast: 5 },
    { frequency: 5, octaves: 2, color: '#1b2414', amount: 0.45, contrast: 4 },
  );
}

/** Trodden earth between the trees. */
export function trail(canvas: Canvas, points: readonly Point[], width = 1.7): void {
  const path = curve(points);
  canvas.add(
    t.stroke(path, '#3a3320', width + 0.7, 'opacity="0.35"'),
    t.stroke(path, '#6d5b3c', width, 'opacity="0.6"'),
    t.stroke(path, '#8a744d', width * 0.55, 'opacity="0.45"'),
    t.stroke(path, '#3f3423', 0.07, 'opacity="0.5" stroke-dasharray="0.5 0.9 0.2 0.6"'),
  );
}

/** Thick where it starts, thin where it ends. */
export function root(points: readonly Point[], width: number, color = '#5b4431'): string {
  const last = points.length - 1;
  const side = (sign: number) =>
    points.map(([x, y], index): Point => {
      const [ax, ay] = points[Math.max(0, index - 1)]!;
      const [bx, by] = points[Math.min(last, index + 1)]!;
      const long = Math.hypot(bx - ax, by - ay) || 1;
      const wide = (width / 2) * (1 - (index / last) * 0.88);
      return [x - ((by - ay) / long) * wide * sign, y + ((bx - ax) / long) * wide * sign];
    });
  return (
    t.inked(curve([...side(1), ...side(-1).reverse()], true), color, 0.05) +
    t.stroke(
      curve(
        side(0.45)
          .map(([x, y]): Point => [x - 0.02, y - 0.03])
          .slice(0, -1),
      ),
      t.blend(color, '#ffe6b0', 0.35),
      Math.min(0.07, width * 0.18),
      'opacity="0.6"',
    )
  );
}

/** A trunk no two people could reach around; it goes up out of the picture. */
export function trunk(
  x: number,
  y: number,
  radius: number,
  random: Random,
  { color = '#6b513a', roots = 8, reach = 1.7 } = {},
): string {
  const turn = random.between(0, 7);
  const legs = Array.from({ length: roots }, (_, index) => {
    const at = turn + (index / roots) * Math.PI * 2 + random.between(-0.2, 0.2);
    const bend = random.between(-1.1, 1.1);
    const far = radius * random.between(reach * 0.8, reach * 1.2);
    return root(
      [0.6, 0.95, 1 + (far / radius - 1) * 0.4, 1 + (far / radius - 1) * 0.75, far / radius].map(
        (part, step) => onCircle([x, y], radius * part, at + bend * step * step * 0.045),
      ),
      radius * random.between(0.45, 0.66),
      t.blend(color, '#2a1e16', random.between(0.05, 0.3)),
    );
  });
  const bark = ring([x, y], radius, Math.round(18 + radius * 6), random, 0.07);
  const layers = [1, 0.84, 0.68, 0.5, 0.3].map((scale, index) =>
    t.fill(
      curve(
        bark.map(([px, py]): Point => [x + (px - x) * scale, y + (py - y) * scale]),
        true,
      ),
      t.blend(color, '#0d0a09', index * 0.2),
      index === 0 ? `stroke="${t.INK}" stroke-width="0.08"` : '',
    ),
  );
  const ridges = Array.from({ length: Math.round(radius * 22) }, () => {
    const at = random.between(0, Math.PI * 2);
    const from = random.between(0.55, 0.8);
    return t.stroke(
      line([onCircle([x, y], radius * from, at), onCircle([x, y], radius * 0.97, at + 0.05)]),
      random() < 0.5 ? '#2a1e16' : t.blend(color, '#ffe6b0', 0.3),
      0.045,
      'opacity="0.55"',
    );
  });
  const moss = Array.from({ length: Math.round(radius * 5) }, () =>
    t.fill(
      curve(
        ring(
          onCircle([x, y], radius * random.between(0.8, 1), random.between(3, 5.4)),
          random.between(0.1, 0.24),
          7,
          random,
          0.3,
        ),
        true,
      ),
      random.pick(['#5d7d3a', '#7a9a48', '#486a33']),
      'opacity="0.8"',
    ),
  );
  return legs.join('') + layers.join('') + ridges.join('') + moss.join('');
}

export function fern(
  x: number,
  y: number,
  size: number,
  random: Random,
  color = '#5f8a3f',
): string {
  const count = 7;
  const turn = random.between(0, 7);
  return Array.from({ length: count }, (_, index) => {
    const at = turn + (index / count) * Math.PI * 2 + random.between(-0.15, 0.15);
    const tone = t.blend(color, random() < 0.5 ? '#1d3018' : '#b7cf6a', random.between(0, 0.35));
    const spine = [0, 0.5, 1].map((part) => onCircle([x, y], size * part, at + part * 0.25));
    const leaves = Array.from({ length: 6 }, (__, step) => {
      const part = 0.2 + step * 0.13;
      const from = onCircle([x, y], size * part, at + part * 0.25);
      const wide = size * 0.34 * (1 - part * 0.8);
      return [-1, 1]
        .map((side) => t.stroke(line([from, onCircle(from, wide, at + side * 0.95)]), tone, 0.055))
        .join('');
    });
    return leaves.join('') + t.stroke(curve(spine), t.blend(tone, '#1d3018', 0.4), 0.035);
  }).join('');
}

/** A few caps side by side. */
export function mushrooms(x: number, y: number, random: Random, color = '#b8573c'): string {
  return Array.from({ length: 4 }, (_, index) => {
    const [cx, cy] = onCircle([x, y], index === 0 ? 0 : 0.26, index * 2.1 + random.between(0, 1));
    const radius = random.between(0.1, 0.2);
    const dots = Array.from({ length: 4 }, () =>
      t.fill(
        circle(
          ...onCircle([cx, cy], radius * random.between(0.1, 0.7), random.between(0, 7)),
          0.022,
        ),
        '#f4ead0',
      ),
    );
    return (
      t.inked(circle(cx, cy, radius), t.blend(color, '#f0c98a', random.between(0, 0.3)), 0.03) +
      dots.join('')
    );
  }).join('');
}

/** Thorny stems in a tangle along a line. */
export function brambles(
  points: readonly Point[],
  random: Random,
  { width = 0.7, color = '#3b3226', stems = 5, leaves = true } = {},
): string {
  const parts: string[] = [];
  for (let stem = 0; stem < stems; stem += 1) {
    const phase = random.between(0, 7);
    const wave = points.flatMap(([x, y], index): Point[] => {
      const [nx, ny] = points[Math.min(points.length - 1, index + 1)]!;
      const long = Math.hypot(nx - x, ny - y);
      const count = Math.max(1, Math.round(long / 0.45));
      if (long === 0) return [[x, y]];
      return Array.from({ length: count }, (_, step): Point => {
        const part = step / count;
        const off = Math.sin(phase + (index * 7 + step) * 1.25 + stem) * width * 0.5;
        return [
          x + (nx - x) * part - ((ny - y) / long) * off + random.between(-0.08, 0.08),
          y + (ny - y) * part + ((nx - x) / long) * off + random.between(-0.08, 0.08),
        ];
      });
    });
    const tone = t.blend(color, random() < 0.5 ? '#6b4a3a' : '#171310', random.between(0, 0.5));
    parts.push(
      t.stroke(curve(wave), t.INK, 0.17),
      t.stroke(curve(wave), tone, 0.11),
      ...wave
        .filter((_, index) => index % 2 === stem % 2)
        .map(([x, y]) => {
          const at = random.between(0, 7);
          return t.fill(
            polygon([
              onCircle([x, y], 0.05, at - 1.5),
              onCircle([x, y], 0.2, at),
              onCircle([x, y], 0.05, at + 1.5),
            ]),
            '#171114',
          );
        }),
    );
    if (leaves) {
      parts.push(
        ...wave
          .filter(() => random() < 0.45)
          .map((at) =>
            t.fill(
              curve(ring(at, random.between(0.08, 0.15), 6, random, 0.35), true),
              random.pick(['#3f5b30', '#56713a', '#6b3f3a']),
            ),
          ),
      );
    }
  }
  return parts.join('');
}

export function web(x: number, y: number, radius: number, random: Random, opacity = 0.6): string {
  const spokes = 9;
  const turn = random.between(0, 7);
  const ends = Array.from({ length: spokes }, (_, index) => ({
    at: turn + (index / spokes) * Math.PI * 2 + random.between(-0.18, 0.18),
    far: radius * random.between(0.75, 1.15),
  }));
  const threads = ends.map(({ at, far }) =>
    t.stroke(line([[x, y], onCircle([x, y], far, at)]), '#e9edf0', 0.03),
  );
  const rounds = [0.2, 0.38, 0.56, 0.74, 0.92].map((part) => {
    const corners = ends.flatMap(({ at, far }, index): Point[] => {
      const next = ends[(index + 1) % spokes]!;
      const between = index === spokes - 1 ? (at + next.at + Math.PI * 2) / 2 : (at + next.at) / 2;
      return [
        onCircle([x, y], far * part, at),
        onCircle([x, y], ((far + next.far) / 2) * part * 0.86, between),
      ];
    });
    return t.stroke(`${line(corners)}Z`, '#e9edf0', 0.022);
  });
  return `<g opacity="${opacity}">${t.fill(circle(x, y, radius * 0.7), '#e9edf0', 'opacity="0.12"')}${threads.join('')}${rounds.join('')}</g>`;
}

/** Somebody, or some deer, put away for later. */
export function cocoon(x: number, y: number, degrees: number, random: Random): string {
  const bands = [-0.5, -0.25, 0, 0.25, 0.5].map((at) =>
    t.stroke(
      curve([
        [at - 0.06, -0.24],
        [at + random.between(-0.05, 0.12), 0],
        [at + 0.04, 0.24],
      ]),
      '#8f948f',
      0.03,
      'opacity="0.7"',
    ),
  );
  return t.turned(
    x,
    y,
    degrees,
    t.inked(
      curve(
        [
          [-0.72, 0],
          [-0.4, -0.27],
          [0.2, -0.3],
          [0.7, -0.12],
          [0.7, 0.12],
          [0.2, 0.3],
          [-0.4, 0.27],
        ],
        true,
      ),
      '#d9dcd4',
      0.04,
    ) + bands.join(''),
  );
}

/** A trunk on the ground, from its thick end to its thin one. */
export function fallenTrunk(from: Point, to: Point, width: number, random: Random): string {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const degrees = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  const [a, b] = [width / 2, width * 0.36];
  const grain = Array.from({ length: Math.round(long * 4) }, () => {
    const [x, y] = [random.between(0.2, long - 1.2), random.between(-b * 0.85, b * 0.85)];
    return t.stroke(
      line([
        [x, y],
        [x + random.between(0.4, 1.1), y + random.between(-0.03, 0.03)],
      ]),
      random() < 0.6 ? '#2a1e16' : '#a98a62',
      0.035,
      'opacity="0.6"',
    );
  });
  const moss = Array.from({ length: Math.round(long * 2) }, () =>
    t.fill(
      curve(
        ring(
          [random.between(0.4, long - 0.2), random.between(-b, -b * 0.2)],
          random.between(0.12, 0.3),
          7,
          random,
          0.3,
        ),
        true,
      ),
      random.pick(['#5d7d3a', '#7a9a48', '#486a33']),
      'opacity="0.8"',
    ),
  );
  return t.turned(
    from[0],
    from[1],
    degrees,
    t.inked(
      curve([
        [0, -a],
        [long * 0.5, -b * 1.12],
        [long, -b],
      ]) + `L${long} ${b}C${long * 0.7} ${b * 1.05} ${long * 0.3} ${a} 0 ${a}Z`,
      '#5f4835',
      0.07,
    ) +
      grain.join('') +
      moss.join('') +
      t.inked(
        `M0 ${-a}A${a * 0.45} ${a} 0 1 0 0 ${a}A${a * 0.45} ${a} 0 1 0 0 ${-a}Z`,
        '#b08c5c',
        0.06,
      ) +
      [0.7, 0.42]
        .map((s) =>
          t.stroke(
            `M0 ${-a * s}A${a * 0.45 * s} ${a * s} 0 1 0 0 ${a * s}A${a * 0.45 * s} ${a * s} 0 1 0 0 ${-a * s}Z`,
            '#6e5133',
            0.035,
          ),
        )
        .join(''),
  );
}

/** What is left of a tree after an axe. */
export function stump(x: number, y: number, radius: number, random: Random): string {
  const legs = Array.from({ length: 5 }, (_, index) => {
    const at = (index / 5) * Math.PI * 2 + random.between(-0.3, 0.3);
    return root(
      [0.5, 1, 1.45].map((part) => onCircle([x, y], radius * part, at)),
      radius * 0.6,
      '#5f4835',
    );
  });
  return (
    legs.join('') +
    t.inked(curve(ring([x, y], radius, 13, random, 0.08), true), '#5f4835', 0.05) +
    t.inked(curve(ring([x, y], radius * 0.82, 13, random, 0.05), true), '#c09a66', 0.03) +
    [0.6, 0.4, 0.2]
      .map((part) => t.stroke(circle(x, y, radius * part), '#8a6a42', 0.025, 'opacity="0.8"'))
      .join('')
  );
}

/** The top of a tree, with the darkness it holds under it. */
export function crown(x: number, y: number, radius: number, random: Random): string {
  return t.tree(x, y, radius, random, random.pick(LEAVES));
}

/**
 * Trees so close that nobody walks between them, everywhere but in the clearings. The
 * trunks stand along the edge and the crowns behind them.
 */
export function thicket(
  canvas: Canvas,
  random: Random,
  clearings: readonly (readonly Point[])[],
  {
    trunks = 26,
    crowns = 190,
    size = [1.1, 1.9],
    shade = 0.8,
  }: {
    trunks?: number;
    crowns?: number;
    size?: readonly [number, number];
    shade?: number;
  } = {},
): void {
  const { columns, rows } = canvas;
  const free = (at: Point, reach: number) =>
    !clearings.some(
      (area) =>
        inside(at, area) ||
        Array.from({ length: 10 }, (_, index) => onCircle(at, reach, (index / 10) * 6.284)).some(
          (point) => inside(point, area),
        ),
    );
  const box = [-1, -1, columns + 2, rows + 2] as const;
  // Undergrowth in the dark.
  const open = clearings.map((area) => curve(area, true)).join('');
  // Darker the farther in, so that the edge is soft.
  for (const reach of [0.2, 1.3, 2.6]) {
    const outside = canvas.define(
      (id) =>
        `<mask id="${id}" maskUnits="userSpaceOnUse" x="-3" y="-3" width="${columns + 6}" height="${rows + 6}"><path d="${canvas.beyond}" fill="#fff"/><path d="${open}" fill="#000" stroke="#000" stroke-width="${reach}" stroke-linejoin="round"/></mask>`,
    );
    canvas.add(
      `<path d="${canvas.beyond}" fill="#0f1a12" opacity="${shade / 2}" mask="url(#${outside})"/>`,
    );
  }
  const edge = scattered(random, trunks * 14, box, { apart: 1.9 })
    .filter((at) => free(at, 0.75) && !free(at, 2.4))
    .slice(0, trunks);
  canvas.raised(
    edge.map((at) =>
      trunk(...at, random.between(0.65, 1.05), random, { roots: 8, reach: 2, color: '#7d6146' }),
    ),
    0.3,
    0.6,
  );
  const tops = scattered(random, crowns, box, { apart: 1.25 }).filter(
    (at) => free(at, 1.25) && !edge.some(([x, y]) => Math.hypot(at[0] - x, at[1] - y) < 1.15),
  );
  canvas.raised(
    tops.map((at) => crown(...at, random.between(...size), random)),
    0.5,
    0.7,
  );
}

/** Small green things over a piece of ground. */
export function undergrowth(
  random: Random,
  box: readonly [number, number, number, number],
  {
    ferns = 20,
    caps = 8,
    tufts = 40,
    within,
    without = [],
  }: {
    ferns?: number;
    caps?: number;
    tufts?: number;
    within?: readonly Point[];
    without?: readonly (readonly Point[])[];
  } = {},
): string[] {
  const where = { ...(within && { within }), without };
  return [
    ...scattered(random, tufts, box, { ...where, apart: 0.5 }).map((at) =>
      t.grassTuft(...at, random, random.pick(['#50652f', '#6e7f3a', '#3f5628'])),
    ),
    ...scattered(random, ferns, box, { ...where, apart: 1 }).map((at) =>
      fern(
        ...at,
        random.between(0.4, 0.75),
        random,
        random.pick(['#5f8a3f', '#4a7538', '#7c9a48']),
      ),
    ),
    ...scattered(random, caps, box, { ...where, apart: 1.4 }).map((at) =>
      mushrooms(...at, random, random.pick(['#b8573c', '#c79a5a', '#8d6fa0'])),
    ),
  ];
}

/** Daylight that finds a hole between the leaves; it falls slanting. */
export function shaft(
  canvas: Canvas,
  x: number,
  y: number,
  [long, wide]: readonly [number, number],
  opacity = 0.35,
  color = '#eaf2a8',
): void {
  const fill = canvas.gradient([
    [0, color, opacity],
    [0.5, color, opacity * 0.55],
    [1, color, 0],
  ]);
  canvas.add(
    `<g transform="translate(${x} ${y}) rotate(-58) scale(${long} ${wide})"><circle r="1" fill="${fill}" style="mix-blend-mode:screen"/></g>`,
  );
}

/** A floor of boards around a trunk, high above the ground. */
export function platform(
  canvas: Canvas,
  x: number,
  y: number,
  radius: number,
  random: Random,
  bark = 0.9,
): string {
  const rim = Array.from({ length: 12 }, (_, index) =>
    onCircle([x, y], radius, (index / 12) * Math.PI * 2 + 0.13),
  );
  const shape = polygon(rim);
  const boards = t.planks([x - radius, y - radius, radius * 2, radius * 2], random, {
    color: '#9c8a6a',
    board: 0.34,
    worn: 0.35,
  });
  const beams = [0.3, 0.6].map((part) =>
    t.stroke(circle(x, y, radius * part + bark * 0.5), '#3b2c20', 0.04, 'opacity="0.35"'),
  );
  return (
    `<g clip-path="${canvas.clip(shape)}">${boards}${beams.join('')}</g>` +
    t.stroke(shape, t.INK, 0.2) +
    t.stroke(shape, '#c2ad84', 0.11) +
    rim.map((at) => t.inked(circle(...at, 0.1), '#7a6548', 0.03)).join('') +
    trunk(x, y, bark, random, { roots: 0, color: '#6f5a45' })
  );
}

/** Boards on ropes; some are missing. */
export function ropeBridge(
  from: Point,
  to: Point,
  random: Random,
  { width = 1, missing = 0.08 } = {},
): string {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const degrees = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  const h = width / 2;
  const count = Math.round(long / 0.27);
  const boards = Array.from({ length: count }, (_, index) =>
    random() < missing
      ? ''
      : t.turned(
          (index + 0.5) * (long / count),
          random.between(-0.04, 0.04),
          random.between(-4, 4),
          t.inked(
            rect(-0.1, -h, 0.2, width),
            t.blend('#96805d', '#33261b', random.between(0, 0.45)),
            0.025,
          ),
        ),
  );
  const ropes = [-1, 1].map((side) => {
    const path = curve([
      [-0.2, side * h],
      [long * 0.5, side * (h - 0.12)],
      [long + 0.2, side * h],
    ]);
    return (
      t.stroke(path, t.INK, 0.11) + t.stroke(path, '#c9b68a', 0.06, 'stroke-dasharray="0.12 0.05"')
    );
  });
  return t.turned(from[0], from[1], degrees, boards.join('') + ropes.join(''));
}

/** An old upright stone, with a mark on its top and moss on its side. */
export function standingStone(
  x: number,
  y: number,
  degrees: number,
  random: Random,
  { long = 1.3, wide = 0.75, mark = '#cfe6c0' } = {},
): string {
  const shape = (scale: number): Point[] =>
    (
      [
        [-0.5, -0.2],
        [-0.36, -0.48],
        [0.3, -0.5],
        [0.5, -0.12],
        [0.44, 0.42],
        [-0.1, 0.5],
        [-0.46, 0.36],
      ] as const
    ).map(([a, b]): Point => [a * long * scale, b * wide * scale]);
  return t.turned(
    x,
    y,
    degrees,
    t.inked(polygon(shape(1)), '#5f635e', 0.06) +
      t.fill(polygon(shape(0.76)), '#9da096') +
      t.stroke(circle(0, 0, wide * 0.19), mark, 0.045, 'opacity="0.9"') +
      t.stroke(
        line([
          [-long * 0.26, 0],
          [long * 0.26, 0],
        ]),
        mark,
        0.035,
        'opacity="0.7"',
      ) +
      Array.from({ length: 4 }, () =>
        t.fill(
          curve(
            ring(
              [random.between(-long * 0.4, long * 0.3), random.between(wide * 0.2, wide * 0.45)],
              0.13,
              7,
              random,
              0.3,
            ),
            true,
          ),
          '#6b8a42',
          'opacity="0.85"',
        ),
      ).join(''),
  );
}

export function lilies(points: readonly Point[], random: Random): string {
  return points
    .map(([x, y]) => {
      const radius = random.between(0.16, 0.34);
      const at = random.between(0, 7);
      const pad = t.inked(
        `${line([[x, y], onCircle([x, y], radius, at + 0.3)])}A${radius} ${radius} 0 1 1 ${onCircle([x, y], radius, at - 0.3).join(' ')}Z`,
        random.pick(['#4d7a45', '#5f8a4a', '#3d6a42']),
        0.025,
      );
      const flower =
        random() < 0.25
          ? t.fill(curve(ring([x, y], 0.1, 8, random, 0.45), true), '#f3e6ef') +
            t.fill(circle(x, y, 0.03), '#e7c65a')
          : '';
      return pad + flower;
    })
    .join('');
}

export function reeds(points: readonly Point[], random: Random): string {
  return points
    .map(([x, y]) =>
      Array.from({ length: 6 }, (_, index) => {
        const lean = (index - 2.5) * 0.08;
        const tall = random.between(0.35, 0.65);
        const top: Point = [x + lean * 2, y - tall];
        return (
          t.stroke(
            curve([[x + lean * 0.5, y], [x + lean, y - tall * 0.5], top]),
            '#7c8a4a',
            0.035,
          ) +
          (index % 3 === 0 ? t.stroke(line([top, [top[0], top[1] + 0.14]]), '#5a3d26', 0.075) : '')
        );
      }).join(''),
    )
    .join('');
}

/** Growth rings, as a floor. */
export function growthRings(
  x: number,
  y: number,
  radius: number,
  random: Random,
  { count = 14, color = '#6d4a2c' } = {},
): string {
  return Array.from({ length: count }, (_, index) => {
    const at = radius * ((index + 0.7) / count);
    return t.stroke(
      curve(ring([x, y], at, 26, random, 0.012 + 0.05 / (index + 2)), true),
      index % 4 === 3 ? t.blend(color, '#1c1614', 0.45) : color,
      index % 4 === 3 ? 0.1 : 0.055,
      'opacity="0.6"',
    );
  }).join('');
}
