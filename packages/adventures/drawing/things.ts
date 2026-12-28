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
} from './shapes.ts';

/** What stands on the maps, seen from above. Every function returns SVG in grid squares. */

export const INK = '#1c1614';

export const fill = (path: string, color: string, more = '') =>
  `<path d="${path}" fill="${color}" ${more}/>`;
export const stroke = (path: string, color: string, width: number, more = '') =>
  `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const inked = (path: string, color: string, width = 0.05, more = '') =>
  `<path d="${path}" fill="${color}" stroke="${INK}" stroke-width="${width}" stroke-linejoin="round" ${more}/>`;
export const turned = (x: number, y: number, degrees: number, content: string) =>
  `<g transform="translate(${x} ${y}) rotate(${degrees})">${content}</g>`;

/** A color between two others. */
export function blend(from: string, to: string, part: number): string {
  const channel = (at: number) => {
    const [a, b] = [from, to].map((color) => parseInt(color.slice(at, at + 2), 16));
    return Math.round(a! + (b! - a!) * part)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${channel(1)}${channel(3)}${channel(5)}`;
}

export function tree(
  x: number,
  y: number,
  radius: number,
  random: Random,
  [dark, light]: readonly [string, string] = ['#2f4a2c', '#86a04f'],
): string {
  const leaf = random.between(-0.12, 0.12);
  const layer = (scale: number, shift: number, part: number, width: number) =>
    inked(
      curve(ring([x - shift, y - shift * 1.2], radius * scale, 15, random, 0.13), true),
      blend(dark, light, Math.min(1, Math.max(0, part + leaf))),
      width,
    );
  const clumps = Array.from({ length: Math.round(radius * 9) }, () => {
    const [cx, cy] = onCircle(
      [x - radius * 0.12, y - radius * 0.15],
      random.between(0, radius * 0.72),
      random.between(0, 7),
    );
    const size = random.between(0.12, 0.24) * Math.sqrt(radius);
    return fill(
      curve(ring([cx, cy], size, 7, random, 0.25), true),
      blend(dark, light, random.between(0.35, 1)),
      'opacity="0.75"',
    );
  });
  return layer(1, 0, 0.1, 0.06) + layer(0.8, radius * 0.08, 0.35, 0.02) + clumps.join('');
}

export function bush(x: number, y: number, radius: number, random: Random): string {
  return tree(x, y, radius, random, ['#3d5630', '#a3b25c']);
}

export function rock(
  x: number,
  y: number,
  radius: number,
  random: Random,
  color = '#8b867c',
): string {
  const corners = ring([x, y], radius, 8, random, 0.2);
  const top = corners.map(([cx, cy]): Point => [
    x - radius * 0.1 + (cx - x) * 0.6,
    y - radius * 0.16 + (cy - y) * 0.6,
  ]);
  const edges = corners
    .map((corner, index) => stroke(line([corner, top[index]!]), INK, 0.015, 'opacity="0.35"'))
    .join('');
  return (
    inked(polygon(corners), blend(color, '#2a2630', 0.35), 0.05) +
    edges +
    fill(polygon(top), blend(color, '#fff4dc', random.between(0.1, 0.25)))
  );
}

export function grassTuft(x: number, y: number, random: Random, color = '#50652f'): string {
  return Array.from({ length: 4 }, (_, index) => {
    const lean = (index - 1.5) * 0.07 + random.between(-0.02, 0.02);
    const tall = random.between(0.12, 0.24);
    return stroke(
      curve([
        [x + lean * 0.4, y],
        [x + lean, y - tall],
      ]),
      color,
      0.028,
    );
  }).join('');
}

/** Boards side by side, each of its own color. */
export function planks(
  [x, y, width, height]: readonly [number, number, number, number],
  random: Random,
  { along = 'x', color = '#8a6242', board = 0.3, worn = 0.25 } = {},
): string {
  const [length, across] = along === 'x' ? [width, height] : [height, width];
  const count = Math.round(across / board);
  const each = across / count;
  const boards: string[] = [];
  for (let index = 0; index < count; index += 1) {
    let from = -random.between(0, 2);
    while (from < length) {
      const to = from + random.between(1.8, 3.6);
      const [start, end] = [Math.max(0, from), Math.min(length, to)];
      if (end > start) {
        const tone = blend(color, random() < 0.5 ? '#2c1c14' : '#d9b182', random() * worn);
        const side = index * each;
        const shape =
          along === 'x'
            ? rect(x + start, y + side, end - start, each)
            : rect(x + side, y + start, each, end - start);
        boards.push(fill(shape, tone, `stroke="#2b1b12" stroke-width="0.022"`));
        const grain = side + each * random.between(0.3, 0.7);
        const vein: Point[] =
          along === 'x'
            ? [
                [x + start + 0.1, y + grain],
                [x + end - 0.1, y + grain + 0.02],
              ]
            : [
                [x + grain, y + start + 0.1],
                [x + grain + 0.02, y + end - 0.1],
              ];
        if (end - start > 0.5) boards.push(stroke(line(vein), '#2b1b12', 0.012, 'opacity="0.35"'));
      }
      from = to;
    }
  }
  return boards.join('');
}

/** Flat stones, one or two in each square. */
export function flagstones(
  [x, y, width, height]: readonly [number, number, number, number],
  random: Random,
  { color = '#8f8a80', cracked = 0.12, gap = 0.035 } = {},
): string {
  const stones = [fill(rect(x, y, width, height), '#3b363a')];
  const stone = (left: number, top: number, wide: number, tall: number) => {
    const tone = blend(color, random() < 0.5 ? '#3a3540' : '#e7dcc4', random() * 0.22);
    const j = () => random.between(-0.02, 0.02);
    const [a, b] = [left + gap, top + gap];
    const [c, d] = [left + wide - gap, top + tall - gap];
    stones.push(
      fill(
        polygon([
          [a + j(), b + j()],
          [c + j(), b + j()],
          [c + j(), d + j()],
          [a + j(), d + j()],
        ]),
        tone,
      ),
    );
    stones.push(
      stroke(
        line([
          [a, d],
          [a, b],
          [c, b],
        ]),
        '#fff6e0',
        0.02,
        'opacity="0.16"',
      ),
    );
    if (random() < cracked) {
      const [m, k] = [random.between(a, c), random.between(b, d)];
      const crack: Point[] = [
        [a, random.between(b, d)],
        [m, k],
        [random.between(a, c), random() < 0.5 ? b : d],
      ];
      stones.push(stroke(line(crack), '#1f1b20', 0.022, 'opacity="0.6"'));
    }
  };
  for (let row = 0; row < height; row += 1) {
    for (let column = 0; column < width; column += 1) {
      const [left, top] = [x + column, y + row];
      const kind = random();
      if (kind < 0.3) {
        stone(left, top, 0.5, 1);
        stone(left + 0.5, top, 0.5, 1);
      } else if (kind < 0.6) {
        stone(left, top, 1, 0.5);
        stone(left, top + 0.5, 1, 0.5);
      } else stone(left, top, 1, 1);
    }
  }
  return stones.join('');
}

/** A wall of cut stone or timber along a line. */
export function wall(
  path: string,
  {
    width = 0.42,
    color = '#9a9184',
    blocks = 0.62,
  }: { width?: number; color?: string; blocks?: number } = {},
): string {
  const cap = 'stroke-linecap="butt" stroke-linejoin="miter"';
  const plain = (tone: string, wide: number, more = '') =>
    `<path d="${path}" fill="none" stroke="${tone}" stroke-width="${wide}" ${cap} ${more}/>`;
  return (
    plain(INK, width + 0.1) +
    plain(blend(color, '#1c1614', 0.45), width) +
    plain(color, width - 0.06, `stroke-dasharray="${blocks} 0.05 ${blocks * 0.7} 0.05"`) +
    plain(
      blend(color, '#ffffff', 0.35),
      width * 0.18,
      `stroke-dasharray="${blocks} 0.05 ${blocks * 0.7} 0.05" opacity="0.5"`,
    )
  );
}

/** Closes a gap of a wall; the angle is that of the wall. */
export function door(x: number, y: number, degrees = 0, width = 1, color = '#7a4c2a'): string {
  const half = width / 2;
  const boards = [-0.25, 0, 0.25].map((at) =>
    stroke(
      line([
        [at * width, -0.13],
        [at * width, 0.13],
      ]),
      INK,
      0.02,
      'opacity="0.6"',
    ),
  );
  return turned(
    x,
    y,
    degrees,
    fill(rect(-half, -0.27, width, 0.54), '#4b4038') +
      inked(rect(-half + 0.04, -0.14, width - 0.08, 0.28), color, 0.04) +
      boards.join('') +
      fill(circle(half - 0.18, 0, 0.045), '#d6b25a'),
  );
}

/** An opening without a door. */
export function gap(x: number, y: number, degrees = 0, width = 1, color = '#6d6459'): string {
  return turned(x, y, degrees, fill(rect(-width / 2, -0.29, width, 0.58), color));
}

export function windowIn(x: number, y: number, degrees = 0, width = 0.8): string {
  return turned(
    x,
    y,
    degrees,
    inked(rect(-width / 2, -0.12, width, 0.24), '#a9c7cf', 0.035) +
      stroke(
        line([
          [0, -0.12],
          [0, 0.12],
        ]),
        INK,
        0.03,
      ),
  );
}

export function barrel(x: number, y: number, radius = 0.34, color = '#8a5a34'): string {
  const boards = [-0.5, -0.17, 0.17, 0.5].map((at) => {
    const reach = Math.sqrt(1 - at * at) * radius * 0.78;
    return stroke(
      line([
        [x + at * radius, y - reach],
        [x + at * radius, y + reach],
      ]),
      INK,
      0.018,
      'opacity="0.6"',
    );
  });
  return (
    inked(circle(x, y, radius), '#5b5a5c', 0.045) +
    inked(circle(x, y, radius * 0.82), color, 0.025) +
    boards.join('') +
    stroke(
      curve([
        [x - radius * 0.5, y - radius * 0.35],
        [x - radius * 0.1, y - radius * 0.62],
      ]),
      '#fff0d0',
      0.03,
      'opacity="0.4"',
    )
  );
}

export function crate(x: number, y: number, size = 0.8, degrees = 0, color = '#9a7048'): string {
  const h = size / 2;
  const b = size * 0.13;
  return turned(
    x,
    y,
    degrees,
    inked(rect(-h, -h, size, size), blend(color, '#2c1c14', 0.25), 0.045) +
      [0.25, 0.5, 0.75]
        .map((at) =>
          stroke(
            line([
              [-h + size * at, -h],
              [-h + size * at, h],
            ]),
            INK,
            0.015,
            'opacity="0.6"',
          ),
        )
        .join('') +
      inked(
        polygon([
          [-h, -h + b],
          [-h + b, -h],
          [h, h - b],
          [h - b, h],
        ]),
        color,
        0.02,
      ) +
      [
        rect(-h, -h, size, b),
        rect(-h, h - b, size, b),
        rect(-h, -h, b, size),
        rect(h - b, -h, b, size),
      ]
        .map((side) => inked(side, blend(color, '#ffe2b0', 0.18), 0.018))
        .join(''),
  );
}

export function sack(x: number, y: number, random: Random, color = '#cbb58a'): string {
  const turn = random.between(0, 360);
  return turned(
    x,
    y,
    turn,
    inked(
      curve(
        [
          [-0.36, 0.02],
          [-0.24, -0.23],
          [0.05, -0.25],
          [0.3, -0.16],
          [0.36, 0.05],
          [0.22, 0.24],
          [-0.1, 0.26],
          [-0.3, 0.17],
        ],
        true,
      ),
      color,
      0.04,
    ) +
      stroke(
        curve([
          [0.18, -0.12],
          [0.1, 0],
          [0.17, 0.13],
        ]),
        '#6f5c3c',
        0.03,
      ) +
      stroke(
        curve([
          [-0.22, -0.08],
          [-0.1, -0.13],
        ]),
        '#fff6dc',
        0.04,
        'opacity="0.5"',
      ) +
      inked(
        curve(
          [
            [0.33, -0.09],
            [0.48, -0.14],
            [0.45, 0],
            [0.5, 0.12],
            [0.34, 0.08],
          ],
          true,
        ),
        blend(color, '#4a3a22', 0.2),
        0.03,
      ),
  );
}

export function table(
  x: number,
  y: number,
  width: number,
  height: number,
  random: Random,
  { degrees = 0, color = '#8b5e38' } = {},
): string {
  const [a, b] = [-width / 2, -height / 2];
  return turned(
    x,
    y,
    degrees,
    planks([a, b, width, height], random, {
      color,
      board: 0.26,
      along: width >= height ? 'x' : 'y',
      worn: 0.15,
    }) + stroke(rect(a, b, width, height), INK, 0.055),
  );
}

export function stool(x: number, y: number, radius = 0.21, color = '#a47345'): string {
  return (
    inked(circle(x, y, radius), color, 0.035) +
    stroke(circle(x, y, radius * 0.55), INK, 0.012, 'opacity="0.5"')
  );
}

/** The pillow is at the top. */
export function bed(
  x: number,
  y: number,
  degrees = 0,
  { width = 1, length = 1.9, cloth = '#5f7f86' } = {},
): string {
  const [a, b] = [-width / 2, -length / 2];
  return turned(
    x,
    y,
    degrees,
    inked(rect(a, b, width, length), '#6d4526', 0.05) +
      inked(rect(a + 0.07, b + 0.07, width - 0.14, length - 0.14), '#e8dfca', 0.02) +
      inked(rect(a + 0.07, b + length * 0.34, width - 0.14, length * 0.66 - 0.07), cloth, 0.025) +
      stroke(
        line([
          [a + 0.1, b + length * 0.42],
          [-a - 0.1, b + length * 0.42],
        ]),
        '#ffffff',
        0.05,
        'opacity="0.35"',
      ) +
      stroke(
        curve([
          [-0.1, b + length * 0.55],
          [0.05, b + length * 0.7],
          [-0.05, b + length * 0.9],
        ]),
        INK,
        0.018,
        'opacity="0.4"',
      ) +
      inked(
        curve(
          [
            [a + 0.17, b + 0.17],
            [-a - 0.17, b + 0.17],
            [-a - 0.15, b + 0.5],
            [a + 0.15, b + 0.5],
          ],
          true,
        ),
        '#fbf6e8',
        0.025,
      ),
  );
}

export function rug(
  x: number,
  y: number,
  width: number,
  height: number,
  color = '#8c3b35',
): string {
  const inset = (by: number) => rect(x + by, y + by, width - 2 * by, height - 2 * by);
  return (
    inked(inset(0), color, 0.035) +
    stroke(inset(0.12), '#e2c07a', 0.045, 'opacity="0.8"') +
    stroke(inset(0.26), '#e2c07a', 0.02, 'opacity="0.7" stroke-dasharray="0.12 0.1"')
  );
}

export function chest(x: number, y: number, degrees = 0, color = '#8c5a2c'): string {
  return turned(
    x,
    y,
    degrees,
    inked(rect(-0.38, -0.26, 0.76, 0.52), color, 0.045) +
      [-0.25, 0.25].map((at) => fill(rect(at - 0.04, -0.26, 0.08, 0.52), '#3c3a40')).join('') +
      stroke(
        line([
          [-0.38, 0.06],
          [0.38, 0.06],
        ]),
        INK,
        0.025,
      ) +
      inked(rect(-0.07, 0, 0.14, 0.14), '#d9b04c', 0.02),
  );
}

export function bookshelf(
  x: number,
  y: number,
  width: number,
  degrees: number,
  random: Random,
): string {
  const books: string[] = [];
  for (let at = -width / 2 + 0.08; at < width / 2 - 0.12;) {
    const thick = random.between(0.06, 0.13);
    const color = random.pick(['#7b2f2a', '#2f5a52', '#8b6b2f', '#40466e', '#5d3a5a', '#6e6a5a']);
    books.push(
      fill(
        rect(at, random.between(-0.15, -0.1), thick, 0.26),
        color,
        `stroke="${INK}" stroke-width="0.012"`,
      ),
    );
    at += thick;
  }
  return turned(
    x,
    y,
    degrees,
    inked(rect(-width / 2, -0.22, width, 0.44), '#5c3a20', 0.045) + books.join(''),
  );
}

export function hearth(x: number, y: number, degrees = 0, width = 1.5): string {
  return turned(
    x,
    y,
    degrees,
    inked(rect(-width / 2, -0.4, width, 0.7), '#7d766c', 0.05) +
      inked(rect(-width / 2 + 0.22, -0.2, width - 0.44, 0.5), '#241a18', 0.02) +
      [-0.2, 0.02, 0.22]
        .map((at, index) =>
          fill(
            curve(
              [
                [at - 0.11, 0.2],
                [at - 0.05, -0.02],
                [at, -0.16 + index * 0.04],
                [at + 0.07, 0],
                [at + 0.11, 0.2],
              ],
              true,
            ),
            index === 1 ? '#ffd266' : '#f1812f',
          ),
        )
        .join(''),
  );
}

export function campfire(x: number, y: number, random: Random): string {
  const stones = Array.from({ length: 9 }, (_, index) => {
    const [cx, cy] = onCircle([x, y], 0.4, (index / 9) * Math.PI * 2);
    return rock(cx, cy, 0.12, random);
  });
  const logs = [20, 80, 140].map((degrees) =>
    turned(x, y, degrees, inked(rect(-0.3, -0.05, 0.6, 0.1), '#4c2f1d', 0.02)),
  );
  return (
    fill(circle(x, y, 0.38), '#231a17') +
    stones.join('') +
    logs.join('') +
    fill(curve(ring([x, y], 0.22, 9, random, 0.35), true), '#f07c2c') +
    fill(curve(ring([x, y], 0.12, 7, random, 0.3), true), '#ffdc78')
  );
}

export function candle(x: number, y: number): string {
  return inked(circle(x, y, 0.09), '#f1e6c4', 0.02) + fill(circle(x, y, 0.045), '#ffb23c');
}

/** Steps going down toward the angle. */
export function steps(
  [x, y, width, length]: readonly [number, number, number, number],
  degrees: number,
  { count = 5, color = '#8f8a80' } = {},
): string {
  const each = length / count;
  return turned(
    x,
    y,
    degrees,
    Array.from({ length: count }, (_, index) =>
      inked(
        rect(-width / 2, index * each, width, each),
        blend(color, '#15121a', (index / count) * 0.75),
        0.025,
      ),
    ).join(''),
  );
}

export function spiralStair(
  x: number,
  y: number,
  radius: number,
  color = '#8a6242',
  turn = 0,
): string {
  const count = 14;
  const wedges = Array.from({ length: count }, (_, index) => {
    const [from, to] = [index, index + 1].map((at) => turn + (at / count) * Math.PI * 1.8);
    const shape = polygon([[x, y], onCircle([x, y], radius, from!), onCircle([x, y], radius, to!)]);
    return inked(shape, blend(color, '#18110e', (index / count) * 0.7), 0.025);
  });
  return wedges.join('') + inked(circle(x, y, radius * 0.17), '#4a3220', 0.03);
}

export function trapdoor(x: number, y: number, random: Random, open = false): string {
  if (!open) {
    return (
      table(x, y, 0.94, 0.94, random, { color: '#6b4527' }) +
      stroke(circle(x, y + 0.25, 0.09), '#3a3a40', 0.04)
    );
  }
  return (
    inked(rect(x - 0.47, y - 0.47, 0.94, 0.94), '#0e0a0c', 0.06) +
    [-0.3, -0.05, 0.2].map((at) => fill(rect(x - 0.24, y + at, 0.48, 0.09), '#8a6242')).join('') +
    stroke(
      line([
        [x - 0.24, y - 0.4],
        [x - 0.24, y + 0.4],
      ]),
      '#8a6242',
      0.06,
    ) +
    stroke(
      line([
        [x + 0.24, y - 0.4],
        [x + 0.24, y + 0.4],
      ]),
      '#8a6242',
      0.06,
    )
  );
}

/** Seen from above but lying on its side, so it reads as a wheel. */
export function wheel(x: number, y: number, radius: number, color = '#7a5433'): string {
  const spokes = Array.from({ length: 4 }, (_, index) => {
    const at = (index / 4) * Math.PI + 0.3;
    return stroke(line([onCircle([x, y], radius, at), onCircle([x, y], -radius, at)]), color, 0.05);
  });
  return (
    stroke(circle(x, y, radius), INK, 0.17) +
    spokes.join('') +
    stroke(circle(x, y, radius), color, 0.09) +
    inked(circle(x, y, radius * 0.22), color, 0.03)
  );
}

export function gear(
  x: number,
  y: number,
  radius: number,
  teeth: number,
  color: string,
  turn = 0,
  spokes = 6,
): string {
  const tooth = (Math.PI * 2) / teeth;
  const corners = Array.from({ length: teeth }, (_, index) => {
    const at = turn + index * tooth;
    return [
      onCircle([x, y], radius * 0.88, at),
      onCircle([x, y], radius, at + tooth * 0.14),
      onCircle([x, y], radius, at + tooth * 0.42),
      onCircle([x, y], radius * 0.88, at + tooth * 0.56),
    ];
  }).flat();
  const holes = Array.from({ length: spokes }, (_, index) => {
    const from = turn + (index / spokes) * Math.PI * 2 + 0.16;
    const to = from + (Math.PI * 2) / spokes - 0.32;
    const middle = (from + to) / 2;
    return polygon([
      onCircle([x, y], radius * 0.28, middle),
      onCircle([x, y], radius * 0.72, from),
      onCircle([x, y], radius * 0.74, middle),
      onCircle([x, y], radius * 0.72, to),
    ]);
  });
  return (
    `<path d="${polygon(corners)}${holes.join('')}" fill="${color}" fill-rule="evenodd" stroke="${INK}" stroke-width="0.05" stroke-linejoin="round"/>` +
    stroke(circle(x, y, radius * 0.81), INK, 0.02, 'opacity="0.5"') +
    inked(circle(x, y, radius * 0.17), blend(color, '#1c1614', 0.4), 0.04)
  );
}

export function millstone(x: number, y: number, radius: number): string {
  const grooves = Array.from({ length: 16 }, (_, index) => {
    const at = (index / 16) * Math.PI * 2;
    return stroke(
      curve([
        onCircle([x, y], radius * 0.25, at),
        onCircle([x, y], radius * 0.6, at + 0.14),
        onCircle([x, y], radius * 0.92, at + 0.36),
      ]),
      '#4d4a4c',
      0.035,
    );
  });
  return (
    inked(circle(x, y, radius), '#a7a196', 0.07) +
    grooves.join('') +
    stroke(circle(x, y, radius * 0.94), '#e9e2d0', 0.03, 'opacity="0.5"') +
    inked(circle(x, y, radius * 0.2), '#2a2226', 0.04)
  );
}

export function pillar(x: number, y: number, radius = 0.42, color = '#a59e90'): string {
  return (
    inked(
      rect(x - radius, y - radius, radius * 2, radius * 2),
      blend(color, '#1c1614', 0.35),
      0.05,
    ) +
    inked(circle(x, y, radius * 0.86), color, 0.035) +
    stroke(circle(x, y, radius * 0.6), '#ffffff', 0.03, 'opacity="0.35"')
  );
}

export function statue(x: number, y: number, degrees = 0, color = '#a9a497'): string {
  return turned(
    x,
    y,
    degrees,
    inked(rect(-0.42, -0.42, 0.84, 0.84), blend(color, '#1c1614', 0.4), 0.05) +
      inked(
        curve(
          [
            [-0.32, 0.02],
            [-0.18, -0.17],
            [0.18, -0.17],
            [0.32, 0.02],
            [0.2, 0.22],
            [-0.2, 0.22],
          ],
          true,
        ),
        color,
        0.035,
      ) +
      inked(circle(0, -0.01, 0.15), blend(color, '#ffffff', 0.3), 0.03),
  );
}

export function bones(x: number, y: number, random: Random): string {
  const bone = (cx: number, cy: number, degrees: number, long: number) =>
    turned(
      cx,
      cy,
      degrees,
      stroke(
        line([
          [-long, 0],
          [long, 0],
        ]),
        INK,
        0.095,
      ) +
        stroke(
          line([
            [-long, 0],
            [long, 0],
          ]),
          '#e6dec6',
          0.055,
        ) +
        [-long, long]
          .map(
            (end) =>
              fill(circle(end, -0.03, 0.04), '#e6dec6') + fill(circle(end, 0.03, 0.04), '#e6dec6'),
          )
          .join(''),
    );
  return (
    Array.from({ length: 4 }, () =>
      bone(
        x + random.between(-0.3, 0.3),
        y + random.between(-0.25, 0.25),
        random.between(0, 180),
        random.between(0.1, 0.19),
      ),
    ).join('') +
    inked(curve(ring([x, y], 0.12, 9, random, 0.08), true), '#efe8d2', 0.025) +
    fill(circle(x - 0.045, y + 0.02, 0.028), INK) +
    fill(circle(x + 0.045, y + 0.02, 0.028), INK)
  );
}

/** Small arcs on water. */
export function waves(
  points: readonly Point[],
  random: Random,
  color = '#ffffff',
  opacity = 0.28,
): string {
  return points
    .map(([x, y]) => {
      const wide = random.between(0.2, 0.42);
      return stroke(
        curve([
          [x - wide, y],
          [x - wide / 2, y - 0.09],
          [x, y],
          [x + wide / 2, y - 0.09],
          [x + wide, y],
        ]),
        color,
        0.032,
        `opacity="${opacity}"`,
      );
    })
    .join('');
}

/** A stone coffin; with the lid pushed aside when somebody has left it. */
export function sarcophagus(
  x: number,
  y: number,
  degrees: number,
  { open = false, color = '#a59f92', length = 1.9 } = {},
): string {
  const [a, b] = [-0.45, -length / 2];
  const lid =
    inked(rect(a + 0.06, b + 0.06, 0.78, length - 0.12), blend(color, '#ffffff', 0.18), 0.03) +
    // Whoever lies inside, carved on it with a sword on the chest.
    inked(circle(0, b + 0.36, 0.14), blend(color, '#ffffff', 0.35), 0.025) +
    inked(
      curve(
        [
          [-0.2, b + 0.56],
          [0.2, b + 0.56],
          [0.14, -b - 0.2],
          [-0.14, -b - 0.2],
        ],
        true,
      ),
      blend(color, '#ffffff', 0.28),
      0.025,
    ) +
    stroke(
      line([
        [0, b + 0.62],
        [0, -b - 0.4],
      ]),
      INK,
      0.035,
      'opacity="0.6"',
    ) +
    stroke(
      line([
        [-0.12, b + 0.78],
        [0.12, b + 0.78],
      ]),
      INK,
      0.035,
      'opacity="0.6"',
    );
  return turned(
    x,
    y,
    degrees,
    inked(rect(a, b, 0.9, length), blend(color, '#1c1614', 0.3), 0.06) +
      (open
        ? inked(rect(a + 0.12, b + 0.12, 0.66, length - 0.24), '#120e10', 0.03) +
          turned(0.42, 0.18, 14, lid)
        : lid),
  );
}

/** A flame on a wall or a stake. */
export function torch(x: number, y: number): string {
  return (
    inked(circle(x, y, 0.12), '#4c2f1d', 0.03) +
    fill(circle(x, y, 0.08), '#f07c2c') +
    fill(circle(x, y, 0.04), '#ffe08a')
  );
}

/** Iron bars between two points. */
export function bars(from: Point, to: Point): string {
  const count = Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / 0.24);
  const at = (part: number): Point => [
    from[0] + (to[0] - from[0]) * part,
    from[1] + (to[1] - from[1]) * part,
  ];
  return (
    stroke(line([from, to]), INK, 0.13) +
    stroke(line([from, to]), '#63656c', 0.07) +
    Array.from({ length: count + 1 }, (_, index) =>
      inked(circle(...at(index / count), 0.065), '#8d9098', 0.025),
    ).join('')
  );
}

/** Hides over a ridge pole. */
export function tent(
  x: number,
  y: number,
  degrees: number,
  { width = 2, length = 2.2, color = '#a5855c' } = {},
): string {
  const [a, b] = [width / 2, length / 2];
  const side = (sign: number, tone: string) =>
    inked(
      polygon([
        [0, -b],
        [sign * a, -b + 0.12],
        [sign * a * 1.05, 0],
        [sign * a, b - 0.05],
        [0, b],
      ]),
      tone,
      0.045,
    );
  return turned(
    x,
    y,
    degrees,
    side(-1, blend(color, '#ffe9c4', 0.18)) +
      side(1, blend(color, '#2c1c14', 0.22)) +
      [-0.5, 0.15, 0.6]
        .map((at) =>
          stroke(
            line([
              [-a * 0.9, at * b],
              [a * 0.9, at * b + 0.08],
            ]),
            INK,
            0.02,
            'opacity="0.35"',
          ),
        )
        .join('') +
      stroke(
        line([
          [0, -b - 0.16],
          [0, b + 0.16],
        ]),
        '#5e3f26',
        0.09,
      ),
  );
}

/** Loose coins, thicker toward the middle. */
export function coins(x: number, y: number, radius: number, random: Random, count = 40): string {
  return Array.from({ length: count }, () => {
    const at = onCircle([x, y], radius * random() ** 0.7, random.between(0, 7));
    const tone = random() < 0.12 ? '#d9dde2' : blend('#b9811f', '#ffe48a', random());
    return inked(circle(...at, random.between(0.045, 0.08)), tone, 0.014);
  }).join('');
}

/** What a dragon sleeps on: a hill of gold with better things sticking out. */
export function hoard(x: number, y: number, radius: number, random: Random): string {
  const layers = [1, 0.78, 0.55, 0.3].map((scale, index) =>
    fill(
      curve(ring([x - index * 0.06, y - index * 0.1], radius * scale, 18, random, 0.09), true),
      blend('#8a5a16', '#f2c14e', index / 3),
      index === 0 ? `stroke="${INK}" stroke-width="0.07"` : 'opacity="0.85"',
    ),
  );
  const gems = Array.from({ length: Math.round(radius * 5) }, () => {
    const [cx, cy] = onCircle([x, y], radius * random.between(0.1, 0.9), random.between(0, 7));
    const color = random.pick(['#c8364a', '#3fa66a', '#4c7fd6', '#e9ecf2', '#9a5cc6']);
    return inked(
      polygon([
        [cx, cy - 0.1],
        [cx + 0.08, cy],
        [cx, cy + 0.1],
        [cx - 0.08, cy],
      ]),
      color,
      0.02,
    );
  });
  return (
    layers.join('') +
    coins(x, y, radius * 0.98, random, Math.round(radius * radius * 55)) +
    coins(x, y, radius * 1.35, random, Math.round(radius * 16)) +
    gems.join('')
  );
}

/** Cloth on a pole along a wall. */
export function banner(x: number, y: number, degrees: number, color = '#8c3b35'): string {
  return turned(
    x,
    y,
    degrees,
    inked(rect(-0.42, -0.08, 0.84, 0.12), '#5e3f26', 0.03) +
      inked(
        polygon([
          [-0.34, 0.02],
          [0.34, 0.02],
          [0.34, 0.62],
          [0, 0.82],
          [-0.34, 0.62],
        ]),
        color,
        0.035,
      ),
  );
}
