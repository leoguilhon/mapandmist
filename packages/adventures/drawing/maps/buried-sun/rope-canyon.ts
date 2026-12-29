import type { MapDrawing } from '../../canvas.ts';
import { scattered, water } from '../../scenery.ts';
import { circle, curve, line, randomFrom, rect, ring, rough, type Point } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as d from './things.ts';

const WEST: Point[] = [
  [-3, -3],
  [8.3, -3],
  [7.8, 2],
  [8.9, 5],
  [8.4, 9],
  [9.2, 12],
  [8, 15],
  [8.8, 18],
  [8.2, 25],
  [-3, 25],
];
const MARKET: Point[] = [
  [12.6, 5],
  [13.8, 2.8],
  [16.6, 2],
  [19.4, 3.2],
  [20.5, 6.2],
  [19.4, 9.2],
  [16.4, 10.2],
  [13.4, 9],
];
const LARDER: Point[] = [
  [13.4, 16],
  [14.4, 14],
  [17, 13.2],
  [20, 14],
  [21, 16.6],
  [19.8, 19.4],
  [16.8, 20.2],
  [14.2, 18.9],
];
const EAST: Point[] = [
  [39, -3],
  [26.4, -3],
  [25.6, 1.6],
  [26.6, 5],
  [25.4, 8.6],
  [26.8, 12],
  [25.8, 15],
  [26.6, 18.6],
  [25.6, 25],
  [39, 25],
];
const CAVE: Point[] = [
  [29.4, 13],
  [31.8, 12],
  [34.6, 13],
  [36.6, 13],
  [36.6, 20.4],
  [33.6, 20.6],
  [30.6, 20],
  [28.8, 17.4],
  [27, 16.8],
  [27, 14.9],
];

/** A red gorge whose four banks are held together by rope and good manners. */
export const ropeCanyon: MapDrawing = {
  columns: 36,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(311);
    // The bottom, a long way down, with the bed of a river nobody remembers.
    canvas.ground(
      canvas.everything,
      '#5a3128',
      { frequency: 0.25, octaves: 3, color: '#2a1518', amount: 0.75 },
      { frequency: [0.9, 0.25], color: '#8a5038', amount: 0.35 },
      { frequency: 3, octaves: 2, color: '#1b0e12', amount: 0.4, contrast: 5 },
    );
    const bed = curve([
      [11.2, -2],
      [10.6, 4],
      [11.4, 10],
      [15, 11.8],
      [21, 11.4],
      [23.2, 14],
      [23, 19],
      [23.6, 24],
    ]);
    canvas.add(
      t.stroke(bed, '#b98357', 0.9, 'opacity="0.2" stroke-dasharray="1.6 0.5 0.7 0.9"'),
      t.stroke(bed, '#d8a676', 0.25, 'opacity="0.25" stroke-dasharray="0.9 0.7 2 0.6"'),
      ...scattered(random, 60, [8, 0, 19, 22], { apart: 0.7 }).map((at) =>
        t.rock(...at, random.between(0.08, 0.24), random, '#6d3f31'),
      ),
    );
    canvas.add(`<path d="${canvas.everything}" fill="#1c1028" opacity="0.42"/>`);

    const banks = [WEST, MARKET, LARDER, EAST].map((corners) =>
      curve(rough(corners, random, { step: 1, amount: 0.24 }), true),
    );
    const all = banks.join('');
    // The cliffs: layers of red stone, wider the deeper they are.
    canvas.raised(
      [
        (
          [
            [2.5, '#3d2024'],
            [1.9, '#5c2f2b'],
            [1.35, '#7d4333'],
            [0.8, '#a35d3e'],
            [0.35, '#c98253'],
          ] as const
        )
          .map(
            ([wide, color]) =>
              t.stroke(all, t.blend(color, '#120a10', 0.45), wide + 0.1) +
              t.stroke(all, color, wide) +
              t.stroke(
                all,
                t.blend(color, '#ffd9a8', 0.22),
                wide,
                'stroke-dasharray="0.5 1.1 1.3 0.8" opacity="0.4"',
              ),
          )
          .join(''),
      ],
      0.9,
      0.75,
    );
    canvas.add(`<path d="${all}" fill="#c98253" stroke="${t.INK}" stroke-width="0.09"/>`);
    canvas.ground(
      all,
      '#cb8a58',
      { frequency: 0.16, octaves: 3, color: '#a35f3d', amount: 0.75 },
      { frequency: [0.2, 0.7], color: '#e9b983', amount: 0.5 },
      { frequency: 5, octaves: 2, color: '#5e3326', amount: 0.35, contrast: 4 },
    );
    canvas.add(
      ...scattered(random, 110, [0, 0, 36, 22], { apart: 0.8 })
        .filter(([x, y]) => (x < 7.6 || x > 27.6) && !(x > 27 && y > 11.6))
        .map((at) => t.rock(...at, random.between(0.05, 0.13), random, '#b87a52')),
      ...scattered(random, 26, [0, 0, 7, 22], { apart: 1.2 }).map((at) =>
        t.grassTuft(...at, random, random.pick(['#8c8a4a', '#a58f4e', '#7a7440'])),
      ),
    );
    const path = curve([
      [-1, 11],
      [3, 10.6],
      [5.6, 8.6],
      [8.2, 6.8],
    ]);
    const other = curve([
      [3.6, 10.4],
      [5.4, 13.8],
      [8.4, 16.5],
    ]);
    canvas.add(
      ...(
        [
          ['#e3b682', 1.3],
          ['#f0cd9c', 0.6],
        ] as const
      ).map(
        ([color, wide]) =>
          `<g opacity="0.42">${[path, other].map((way) => t.stroke(way, color, wide)).join('')}</g>`,
      ),
    );

    // The cave where they keep what they won't talk about.
    const cave = curve(rough(CAVE, random, { step: 0.9, amount: 0.16 }), true);
    canvas.add(
      `<path d="${cave}" fill="${t.INK}" stroke="${t.INK}" stroke-width="1.15"/>`,
      `<path d="${cave}" fill="#7d4a36" stroke="#8d5740" stroke-width="0.95"/>`,
      `<path d="${cave}" fill="none" stroke="#d79a6a" stroke-width="0.5" stroke-dasharray="0.9 0.2 0.35 0.15" opacity="0.45"/>`,
    );
    canvas.ground(cave, '#94674a', {
      frequency: 0.6,
      color: '#4f3027',
      amount: 0.65,
    });
    canvas.sunken(cave, 0.9, 0.7);
    // Its mouth, open to the ledge.
    const mouth = curve(
      rough(
        [
          [25.9, 15],
          [28.4, 15],
          [28.6, 16.8],
          [25.9, 16.9],
        ],
        random,
        { step: 1, amount: 0.1 },
      ),
      true,
    );
    canvas.ground(
      mouth,
      '#b0744e',
      { frequency: 0.5, color: '#7a4a35', amount: 0.75 },
      { frequency: 5, octaves: 2, color: '#5e3326', amount: 0.35, contrast: 4 },
    );
    const pool = curve(ring([34.4, 18.4], 1.35, 12, random, 0.16), true);
    canvas.add(t.stroke(pool, '#3a241d', 0.45, 'opacity="0.7"'));
    water(canvas, pool, { deep: '#2c6a78', foam: 0.45 });

    canvas.raised(
      [
        d.ropeBridge([8.3, 6.8], [13, 6.4], random, { missing: 0.05 }),
        d.ropeBridge([8.2, 16.5], [13.9, 16.4], random, { missing: 0.16 }),
        d.ropeBridge([16.5, 9.9], [16.9, 13.5], random, { missing: 0.05 }),
        d.ropeBridge([20.2, 6], [26.2, 5.2], random, { missing: 0 }),
        d.ropeBridge([20.7, 16.6], [26.2, 16], random, { missing: 0.12 }),
      ],
      0.55,
      0.7,
    );

    canvas.add(
      t.rug(15.4, 4.6, 2.6, 2, '#8c3b35'),
      t.rug(29.4, 3.4, 4.6, 4.4, '#6e2f2a'),
      t.rug(30.4, 4.4, 2.6, 2.4, '#2f6169'),
    );
    canvas.raised([
      // The first pillar: a kitchen, a market, a quarrel.
      t.campfire(16.7, 7.4, random),
      d.cushion(15.6, 7.8, 10, '#a5492f'),
      d.cushion(17.8, 7.9, -20, '#c98f2f'),
      d.cushion(16.9, 8.6, 35, '#2f6f77'),
      t.table(18.3, 4.6, 1.7, 0.8, random, { degrees: 24 }),
      t.crate(14.1, 7.4, 0.7, 12),
      t.barrel(13.9, 6, 0.3),
      d.jar(17.4, 3.1, 0.25),
      d.jar(18, 3.4, 0.22),
      // The second one: whatever fell off somebody's camel.
      t.crate(15.2, 15.2, 0.85, -14),
      t.crate(16.2, 14.6, 0.7, 9),
      t.crate(18.8, 18.4, 0.85, 20),
      t.crate(19.6, 17.6, 0.65, -8),
      t.sack(15, 17.7, random),
      t.sack(15.8, 18.4, random),
      t.sack(18.8, 14.9, random, '#b9b3a4'),
      t.barrel(17.2, 19.1, 0.32),
      t.barrel(16.4, 19.2, 0.32),
      t.chest(17.2, 17.2, 14),
      // The captain's roof.
      d.lowTable(31.6, 5.6, 0.62),
      d.cushion(30.6, 5.4, 15, '#c98f2f'),
      d.cushion(32.7, 5.8, -12, '#a5492f'),
      d.cushion(31.5, 6.7, 40, '#c98f2f'),
      t.inked(rect(34.1, 3.9, 1.1, 1.5), '#6d4526', 0.06),
      t.inked(rect(34.25, 4.1, 0.8, 1.1), '#8c3b35', 0.03),
      t.chest(34.6, 6.7, 90),
      t.crate(29.6, 8.4, 0.7, 5),
      t.table(28.9, 2.4, 1.6, 0.8, random, { degrees: -8 }),
      t.inked(rect(28.3, 2.1, 1, 0.5), '#e6d2a4', 0.02, 'transform="rotate(-10 29 2.4)"'),
      // The cave: mats, jars and a pool that is getting smaller.
      ...(
        [
          [30.4, 14.2, 0, '#7d7260'],
          [31.7, 13.7, 0, '#6d7f4a'],
          [33, 13.9, 0, '#7d5a60'],
          [30, 18.3, 180, '#5f7f86'],
          [31.3, 18.9, 180, '#8a6f52'],
        ] as const
      ).map(([x, y, turn, cloth]) => t.bed(x, y, turn, { width: 0.8, length: 1.6, cloth })),
      ...(
        [
          [35.4, 14.2],
          [35.4, 14.9],
          [34.8, 14.4],
          [32.7, 19.6],
          [33.2, 16.2],
        ] as const
      ).map(([x, y]) => d.jar(x, y, 0.26, { full: random() < 0.5 })),
      t.torch(29.2, 12.7),
      t.torch(33.7, 12.5),
      t.torch(32.3, 20.4),
    ]);
    canvas.raised(
      [
        d.awning(14.6, 4.1, [2.2, 2.4], -18, ['#a5492f', '#e3cfa2']),
        d.awning(18.9, 6.9, [2, 2], 14, ['#c98f2f', '#e3cfa2']),
        t.tent(19.5, 16.1, 100, { width: 1.7, length: 1.9, color: '#a5764a' }),
        d.awning(34.2, 2.2, [3, 1.8], 0, ['#6e2f2a', '#c98f2f']),
        t.tent(28.4, 10.2, 66, { width: 1.8, length: 2.2, color: '#94785a' }),
        t.tent(31.2, 10, 96, { width: 1.8, length: 2.2, color: '#a5855c' }),
        t.tent(34, 10.2, 84, { width: 1.8, length: 2.2, color: '#8a6f52' }),
        d.palm(1.6, 7, 1.3, random, true),
      ],
      0.35,
      0.55,
    );
    canvas.raised([
      // Things to hide behind before the first bridge, and where the lookouts sit.
      ...(
        [
          [5.2, 5.4, 0.85],
          [6.8, 3.2, 0.7],
          [3.2, 3, 0.95],
          [6.6, 11.4, 0.75],
          [2, 14.6, 0.9],
          [5.9, 18.8, 0.85],
          [1.4, 19.6, 0.6],
          [28, 7.4, 0.55],
          [27.8, 20.8, 0.8],
          [27.6, 0.8, 0.6],
        ] as const
      ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#b9774f')),
      t.stool(7.4, 8.2),
      t.stroke(
        line([
          [7.9, 5.6],
          [7.9, 5.1],
        ]),
        '#6b4527',
        0.12,
      ),
      t.inked(circle(7.9, 5.1, 0.24), '#c9a23e', 0.04),
      t.banner(26.9, 3.7, -86, '#a5492f'),
      t.banner(26.9, 6.7, -86, '#a5492f'),
    ]);

    // Long shadows: the sun only looks in for a few hours.
    canvas.darkness('#7a5a86', 0.5, [
      [4, 9, 12, 0.95],
      [16.5, 6.4, 7, 0.9],
      [17, 17, 6, 0.7],
      [32, 5, 9, 0.95],
      [31.6, 16.6, 5.4, 0.55],
    ]);
    canvas.glow(16.7, 7.4, 3, '#ffa64a', 0.45);
    for (const [x, y] of [
      [29.2, 12.7],
      [33.7, 12.5],
      [32.3, 20.4],
    ] as const) {
      canvas.glow(x, y, 3, '#ffb45a', 0.5);
    }
  },
};
