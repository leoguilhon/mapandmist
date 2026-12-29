import type { Canvas } from '../../canvas.ts';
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

/** What only the desert has. As in the other things, everything is in grid squares. */

type Box = readonly [x: number, y: number, width: number, height: number];

/** Sand with patches of color and the ripples the wind leaves. */
export function sand(
  canvas: Canvas,
  shape: string,
  { color = '#d3b079', dark = '#a98452', light = '#ecd29c' } = {},
): void {
  canvas.ground(
    shape,
    color,
    { frequency: 0.12, octaves: 3, color: dark, amount: 0.6 },
    { frequency: [0.16, 0.5], octaves: 3, color: light, amount: 0.5 },
    { frequency: [0.35, 2.4], octaves: 2, color: dark, amount: 0.3, contrast: 5 },
    { frequency: 6, octaves: 2, color: '#6d5232', amount: 0.25, contrast: 4 },
  );
}

/** Long low crests, lit on one side and dark on the other. */
export function dunes(
  random: Random,
  crests: readonly (readonly Point[])[],
  { dark = '#8f6b40', light = '#f4dfae' } = {},
): string {
  return crests
    .map((crest) => {
      const lower = crest.map(([x, y], index): Point => {
        const middle = 1 - Math.abs(index / (crest.length - 1) - 0.5) * 2;
        return [x + 0.2, y + 0.25 + middle * random.between(0.9, 1.3)];
      });
      const shade = curve([...crest, ...lower.toReversed()], true);
      return (
        t.fill(shade, dark, 'opacity="0.28"') +
        t.stroke(curve(crest), light, 0.09, 'opacity="0.6"') +
        t.stroke(curve(crest.map(([x, y]): Point => [x, y + 0.1])), dark, 0.05, 'opacity="0.45"')
      );
    })
    .join('');
}

/** A palm from above: long leaves around a small heart. */
export function palm(x: number, y: number, radius: number, random: Random, dry = false): string {
  const [dark, light] = dry ? ['#7a6636', '#c2a45c'] : ['#3f5f34', '#9fb557'];
  const count = 14;
  const turn = random.between(0, 1);
  const leaves = Array.from({ length: count }, (_, index) => {
    const angle = turn + (index / count) * Math.PI * 2 + random.between(-0.12, 0.12);
    const long = radius * random.between(0.82, 1.08);
    const bend = random.between(-0.22, 0.22);
    const tip = onCircle([x, y], long, angle + bend);
    const wide = radius * 0.13;
    const at = (part: number, side: number): Point => {
      const [cx, cy] = onCircle([x, y], long * part, angle + bend * part);
      return [
        cx + Math.cos(angle + Math.PI / 2) * wide * side,
        cy + Math.sin(angle + Math.PI / 2) * wide * side,
      ];
    };
    const tone = t.blend(dark!, light!, random.between(0.15, 0.85));
    const veins = [0.35, 0.5, 0.65, 0.8].flatMap((part) =>
      [-1, 1].map((side) =>
        t.stroke(
          line([onCircle([x, y], long * (part - 0.1), angle + bend * part), at(part, side * 0.9)]),
          t.INK,
          0.014,
          'opacity="0.35"',
        ),
      ),
    );
    return (
      t.inked(
        curve([[x, y], at(0.4, 1), at(0.7, 0.8), tip, at(0.7, -0.8), at(0.4, -1)], true),
        tone,
        0.03,
      ) +
      t.stroke(line([[x, y], tip]), t.blend(tone, '#fff4c8', 0.35), 0.03, 'opacity="0.7"') +
      veins.join('')
    );
  });
  return leaves.join('') + t.inked(circle(x, y, radius * 0.13), dry ? '#6b5330' : '#7b5a34', 0.03);
}

/** Clay from above, with a dark mouth, or water in it. */
export function jar(
  x: number,
  y: number,
  radius = 0.26,
  { color = '#b8703f', full = false } = {},
): string {
  return (
    t.inked(circle(x, y, radius), t.blend(color, '#2c1c14', 0.18), 0.04) +
    t.inked(circle(x, y, radius * 0.62), t.blend(color, '#ffe2b0', 0.25), 0.02) +
    t.fill(circle(x, y, radius * 0.42), full ? '#3f8794' : '#241512') +
    t.stroke(
      curve([
        [x - radius * 0.72, y - radius * 0.2],
        [x - radius * 0.45, y - radius * 0.62],
      ]),
      '#fff0d0',
      0.03,
      'opacity="0.5"',
    )
  );
}

/** A disc of polished bronze that turns on a stand; the angle is where it looks. */
export function mirror(
  x: number,
  y: number,
  degrees: number,
  { size = 0.62, broken = false } = {},
): string {
  const stand =
    t.inked(circle(x, y, size * 0.78), '#8f7a58', 0.05) +
    t.stroke(circle(x, y, size * 0.6), '#e2c07a', 0.03, 'opacity="0.6"');
  if (broken) {
    return stand + t.inked(circle(x, y, size * 0.2), '#3a2d20', 0.03);
  }
  return (
    stand +
    t.turned(
      x,
      y,
      degrees,
      t.inked(
        curve(
          [
            [0.02, -size],
            [0.2, 0],
            [0.02, size],
            [-0.12, 0],
          ],
          true,
        ),
        '#c98a2e',
        0.045,
      ) +
        t.fill(
          curve(
            [
              [0.05, -size * 0.8],
              [0.15, 0],
              [0.05, size * 0.8],
              [0.04, 0],
            ],
            true,
          ),
          '#fff3c4',
        ),
    )
  );
}

/** Light that goes in a straight line. */
export function beam(canvas: Canvas, path: readonly Point[], width = 0.5, opacity = 0.4): void {
  const layers = [
    [2.6, 0.22],
    [1.4, 0.4],
    [0.5, 0.75],
  ] as const;
  canvas.add(
    `<g style="mix-blend-mode:screen" opacity="${opacity}">${layers
      .map(
        ([wide, part]) =>
          `<path d="${line(path)}" fill="none" stroke="#ffe9a8" stroke-width="${width * wide}" stroke-linejoin="round" opacity="${part}"/>`,
      )
      .join('')}</g>`,
  );
}

/** The top of a column that still stands, or what is left of it. */
export function column(x: number, y: number, radius: number, random: Random, whole = true): string {
  if (whole) return t.pillar(x, y, radius, '#d8c096');
  return (
    t.inked(circle(x, y, radius), '#a88c60', 0.05) +
    t.inked(polygon(ring([x, y], radius * 0.72, 8, random, 0.28)), '#dcc59b', 0.03) +
    t.stroke(
      line([
        [x - radius * 0.4, y - radius * 0.2],
        [x + radius * 0.3, y + radius * 0.35],
      ]),
      t.INK,
      0.025,
      'opacity="0.6"',
    )
  );
}

/** A column on its side, in drums that rolled apart. */
export function fallenColumn(
  x: number,
  y: number,
  degrees: number,
  random: Random,
  drums = 4,
): string {
  const parts = Array.from({ length: drums }, (_, index) => {
    const long = random.between(0.72, 0.9);
    const at = index * 0.98 + random.between(-0.05, 0.05);
    return t.turned(
      at,
      random.between(-0.09, 0.09) * index,
      random.between(-7, 7),
      t.inked(rect(0, -0.32, long, 0.64), t.blend('#d3bb90', '#7a6243', random() * 0.35), 0.045) +
        [-0.16, 0, 0.16]
          .map((side) =>
            t.stroke(
              line([
                [0.05, side],
                [long - 0.05, side],
              ]),
              t.INK,
              0.018,
              'opacity="0.4"',
            ),
          )
          .join(''),
    );
  });
  return t.turned(x, y, degrees, parts.join(''));
}

/** A golden disc with rays; without its rim it doesn't shine. */
export function sunDisc(x: number, y: number, radius: number, rim = true): string {
  const rays = Array.from({ length: 16 }, (_, index) => {
    const at = (index / 16) * Math.PI * 2;
    return t.inked(
      polygon([
        onCircle([x, y], radius * 0.62, at - 0.1),
        onCircle([x, y], radius * 0.93, at),
        onCircle([x, y], radius * 0.62, at + 0.1),
      ]),
      rim ? '#ffe08a' : '#9c7a3c',
      0.02,
    );
  });
  return (
    (rim
      ? t.inked(circle(x, y, radius), '#d99a2b', 0.06)
      : t.stroke(circle(x, y, radius * 0.96), '#5d4524', 0.1, 'stroke-dasharray="0.3 0.22"') +
        t.inked(circle(x, y, radius * 0.88), '#7d5d2c', 0.05)) +
    rays.join('') +
    t.inked(circle(x, y, radius * 0.5), rim ? '#f6c750' : '#8c6a30', 0.045) +
    t.fill(
      circle(x - radius * 0.12, y - radius * 0.14, radius * 0.22),
      rim ? '#fff0b8' : '#c9a866',
      `opacity="${rim ? 0.8 : 0.4}"`,
    )
  );
}

/** Striped cloth over poles. */
export function awning(
  x: number,
  y: number,
  [width, height]: readonly [number, number],
  degrees: number,
  [first, second]: readonly [string, string],
): string {
  const [a, b] = [-width / 2, -height / 2];
  const count = Math.max(3, Math.round(width / 0.5));
  const each = width / count;
  const stripes = Array.from({ length: count }, (_, index) =>
    t.fill(
      rect(a + index * each, b, each, height),
      index % 2 === 0 ? first : second,
      `stroke="${t.INK}" stroke-width="0.012"`,
    ),
  );
  const folds = [0.25, 0.55, 0.8].map((at) =>
    t.stroke(
      curve([
        [a + 0.1, b + height * at],
        [0, b + height * at + 0.12],
        [-a - 0.1, b + height * at],
      ]),
      t.INK,
      0.03,
      'opacity="0.18"',
    ),
  );
  const corners: Point[] = [
    [a, b],
    [-a, b],
    [-a, -b],
    [a, -b],
  ];
  return t.turned(
    x,
    y,
    degrees,
    corners
      .map(([cx, cy]) =>
        t.stroke(
          line([
            [cx, cy],
            [cx * 1.12, cy * 1.16],
          ]),
          '#d9c39a',
          0.03,
        ),
      )
      .join('') +
      stripes.join('') +
      folds.join('') +
      t.stroke(rect(a, b, width, height), t.INK, 0.05) +
      corners.map(([cx, cy]) => t.inked(circle(cx, cy, 0.08), '#6b4527', 0.03)).join(''),
  );
}

/** Boards on two ropes, some of them gone. */
export function ropeBridge(
  from: Point,
  to: Point,
  random: Random,
  { width = 0.95, missing = 0.06 } = {},
): string {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const degrees = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  const count = Math.round(long / 0.27);
  const each = long / count;
  const boards = Array.from({ length: count }, (_, index) => {
    const end = index < 2 || index > count - 3;
    if (!end && random() < missing) return '';
    return t.turned(
      (index + 0.5) * each,
      random.between(-0.03, 0.03),
      random.between(-4, 4),
      t.inked(
        rect(-each * 0.4, -width / 2, each * 0.8, width),
        t.blend('#9a7449', random() < 0.5 ? '#4b3320' : '#d9b182', random() * 0.35),
        0.022,
      ),
    );
  });
  const ropes = [-1, 1].map((side) => {
    const y = side * width * 0.52;
    const rope = curve([
      [-0.35, y * 1.15],
      [long / 2, y * 0.94],
      [long + 0.35, y * 1.15],
    ]);
    return (
      t.stroke(rope, t.INK, 0.1) + t.stroke(rope, '#d8bd85', 0.055, 'stroke-dasharray="0.1 0.05"')
    );
  });
  const posts = (
    [
      [-0.35, -1],
      [-0.35, 1],
      [long + 0.35, -1],
      [long + 0.35, 1],
    ] as const
  ).map(([x, side]) => t.inked(circle(x, side * width * 0.6, 0.13), '#6b4527', 0.03));
  return t.turned(from[0], from[1], degrees, boards.join('') + ropes.join('') + posts.join(''));
}

/** Dry mud, broken into plates. */
export function cracks(
  random: Random,
  count: number,
  [x, y, width, height]: Box,
  {
    within,
    color = '#2a211c',
    opacity = 0.5,
  }: { within?: readonly Point[]; color?: string; opacity?: number } = {},
): string {
  const parts: string[] = [];
  for (let index = 0; index < count; index += 1) {
    const at: Point = [random.between(x, x + width), random.between(y, y + height)];
    if (within && !inside(at, within)) continue;
    const turn = random.between(0, 7);
    for (const arm of [0, 2.1, 4.2]) {
      const angle = turn + arm + random.between(-0.4, 0.4);
      const long = random.between(0.3, 0.75);
      const middle = onCircle(at, long * 0.5, angle + random.between(-0.3, 0.3));
      parts.push(
        t.stroke(
          line([at, middle, onCircle(at, long, angle)]),
          color,
          random.between(0.02, 0.05),
          `opacity="${opacity}"`,
        ),
      );
    }
  }
  return parts.join('');
}

/** Coiled rope. */
export function coil(x: number, y: number, radius = 0.3): string {
  return [1, 0.72, 0.44]
    .map(
      (part) =>
        t.stroke(circle(x, y, radius * part), t.INK, 0.11) +
        t.stroke(circle(x, y, radius * part), '#d8bd85', 0.07, 'stroke-dasharray="0.09 0.04"'),
    )
    .join('');
}

/** A cushion to sit on. */
export function cushion(x: number, y: number, degrees: number, color: string): string {
  return t.turned(
    x,
    y,
    degrees,
    t.inked(
      curve(
        [
          [-0.24, -0.24],
          [0, -0.2],
          [0.24, -0.24],
          [0.2, 0],
          [0.24, 0.24],
          [0, 0.2],
          [-0.24, 0.24],
          [-0.2, 0],
        ],
        true,
      ),
      color,
      0.035,
    ) + t.fill(circle(0, 0, 0.04), '#f0dcae'),
  );
}

/** A low round table, as they have in the desert. */
export function lowTable(x: number, y: number, radius: number): string {
  return (
    t.inked(circle(x, y, radius), '#8a5a34', 0.05) +
    t.stroke(circle(x, y, radius * 0.8), '#d9b26a', 0.035, 'opacity="0.7"') +
    t.inked(circle(x - radius * 0.2, y - radius * 0.1, 0.09), '#c8a24a', 0.02) +
    t.inked(circle(x + radius * 0.3, y + radius * 0.2, 0.07), '#7fa3a0', 0.02)
  );
}

/** Pictures cut into a wall: small figures in a row, too worn to read. */
export function mural(
  x: number,
  y: number,
  width: number,
  degrees: number,
  random: Random,
): string {
  const figures = Array.from({ length: Math.floor(width / 0.55) }, (_, index) => {
    const at = -width / 2 + 0.3 + index * 0.55;
    const color = random.pick(['#a5492f', '#2f6f77', '#c98f2f', '#e6d2a4']);
    return random() < 0.3
      ? t.fill(circle(at, 0, 0.12), '#e0a93c')
      : t.fill(circle(at, -0.1, 0.06), color) + t.fill(rect(at - 0.05, -0.04, 0.1, 0.18), color);
  });
  return t.turned(
    x,
    y,
    degrees,
    t.inked(rect(-width / 2, -0.22, width, 0.44), '#d9bd8a', 0.035) + figures.join(''),
  );
}
