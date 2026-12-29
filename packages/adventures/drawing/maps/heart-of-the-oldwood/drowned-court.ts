import type { MapDrawing } from '../../canvas.ts';
import { paved, scattered, water } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  polygon,
  randomFrom,
  rect,
  ring,
  rough,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

type Box = readonly [x: number, y: number, width: number, height: number];

const GUESTS: Box = [10, 7, 10, 9];
const THRONE: Box = [23, 7, 9, 9];
const TABLE: Box = [23, 1, 6, 4.5];
const VAULT: Box = [12, 18.4, 7, 4.4];

/** An elven court that a river was asked to swallow, in a marsh under old trees. */
export const drownedCourt: MapDrawing = {
  columns: 34,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(229);
    // Black water everywhere, and what stands out of it.
    canvas.add(t.fill(canvas.beyond, '#26413c'));
    water(canvas, canvas.beyond, {
      ...{ deep: '#2a4a42', dark: '#142722', light: '#6f8f63', foam: 0 },
    });
    canvas.roughen(canvas.everything, {
      ...{ frequency: 0.5, octaves: 3, color: '#6a7d3f', amount: 0.3, contrast: 6 },
    });
    const land = (corners: readonly Point[]) =>
      curve(rough(corners, random, { step: 1.1, amount: 0.25 }), true);
    const isles = [
      land([
        [-3, 9.4],
        [2.4, 9.6],
        [4.4, 11],
        [4.2, 14],
        [1.6, 15.4],
        [-3, 15.2],
      ]),
      land([
        [9, 5.6],
        [15, 5],
        [21, 5.8],
        [21.4, 10],
        [21, 17],
        [15, 17.4],
        [9, 17],
        [8.6, 11],
      ]),
      land([
        [22, 0],
        [30.4, -1],
        [31.4, 5.6],
        [33.4, 8],
        [33, 16.6],
        [27, 17.6],
        [22.2, 17],
        [22, 7],
      ]),
      land([
        [11, 17.4],
        [20, 17.6],
        [20.4, 23.4],
        [15, 24.6],
        [10.8, 23.2],
      ]),
      land([
        [3.6, 19.4],
        [6.6, 18.8],
        [7.4, 21],
        [4.6, 22.2],
      ]),
      land([
        [2.6, 3],
        [5.4, 2.4],
        [6.4, 4.6],
        [4, 5.8],
      ]),
    ];
    for (const isle of isles) {
      canvas.add(
        t.stroke(isle, '#1a2c26', 1, 'opacity="0.55"'),
        t.stroke(isle, '#7f9466', 0.35, 'opacity="0.5"'),
      );
      canvas.ground(
        isle,
        '#525c38',
        { frequency: 0.4, color: '#2d3522', amount: 0.75 },
        { frequency: 1.4, octaves: 3, color: '#7f8a4a', amount: 0.35, contrast: 5 },
        { frequency: 5, octaves: 2, color: '#1b2216', amount: 0.4, contrast: 4 },
      );
    }

    // White floors, green at the edges.
    const rooms = [GUESTS, THRONE, TABLE, VAULT];
    const halls = rooms.map((box) => rect(...box));
    const ways: readonly Box[] = [
      [19.7, 10.5, 3.6, 2],
      [25.2, 5.3, 1.6, 2],
      [14.6, 15.7, 1.8, 3],
    ];
    for (const box of [...rooms, ...ways]) {
      paved(canvas, box, random, { color: '#b9bdb0', cracked: 0.3 });
    }
    const stone = [...rooms, ...ways].map((box) => rect(...box)).join('');
    canvas.roughen(
      stone,
      { frequency: 0.3, color: '#4c5b4a', amount: 0.55 },
      { frequency: 0.9, octaves: 3, color: '#6b8a42', amount: 0.4, contrast: 5 },
      { frequency: 1.6, color: '#1f2620', amount: 0.3, contrast: 5 },
    );
    // A dance floor with a flower laid in it, and a carpet that rotted long ago.
    canvas.add(
      t.stroke(circle(15, 11.5, 2.9), '#5f7f74', 0.14, 'opacity="0.8"'),
      t.stroke(circle(15, 11.5, 2.6), '#c8b878', 0.06, 'opacity="0.8"'),
      ...Array.from({ length: 8 }, (_, index) => {
        const at = (index / 8) * Math.PI * 2;
        return t.fill(
          curve(
            [
              [15, 11.5],
              onCircle([15, 11.5], 1.5, at - 0.28),
              onCircle([15, 11.5], 2.4, at),
              onCircle([15, 11.5], 1.5, at + 0.28),
            ],
            true,
          ),
          index % 2 ? '#7f9c90' : '#c9bf97',
          `opacity="0.75" stroke="${t.INK}" stroke-width="0.03"`,
        );
      }),
      t.rug(23.4, 10.5, 5.4, 2, '#4f6b5c'),
    );
    // The river came in: pools on the floors, deep ones in the vault.
    const pools = [
      ring([11.6, 14.4], 1.5, 11, random, 0.22),
      ring([18.6, 8.4], 1.3, 11, random, 0.22),
      ring([30.2, 14.6], 1.4, 11, random, 0.2),
      ring([21.4, 12.2], 0.9, 9, random, 0.2),
    ].map((corners) => curve(corners, true));
    for (const pool of pools) {
      water(canvas, pool, {
        deep: '#3a6259',
        dark: '#1b3630',
        light: '#9fbf9a',
        foam: 0.35,
        opacity: 0.8,
      });
    }
    water(canvas, rect(12.2, 18.9, 6.6, 3.7), {
      ...{ deep: '#24504c', dark: '#0e2624', light: '#6c9c8f', foam: 0.3, opacity: 0.86 },
    });
    canvas.sunken(halls.join(''), 0.7, 0.55);

    // The causeway: slabs, some of them under water.
    const slabs = [
      [4.6, 12.3, 1.3, 1.7, 4],
      [5.9, 12.1, 1.1, 1.6, -7],
      [7.4, 12.5, 1, 1.5, 11],
      [8.7, 12, 1.2, 1.7, -3],
    ] as const;
    canvas.raised(
      slabs.map(([x, y, wide, tall, turn]) =>
        t.turned(
          x,
          y,
          turn,
          t.inked(rect(-wide / 2, -tall / 2, wide, tall), '#a3a898', 0.06) +
            t.stroke(
              line([
                [-wide * 0.3, -tall * 0.3],
                [wide * 0.1, tall * 0.2],
              ]),
              '#4c5b4a',
              0.03,
            ),
        ),
      ),
      0.12,
      0.5,
    );
    canvas.add(
      w.lilies(
        [
          ...scattered(random, 34, [4, 14, 7, 9], { apart: 0.6 }),
          ...scattered(random, 34, [5, 0, 17, 5], { apart: 0.6 }),
          ...scattered(random, 14, [20.6, 17, 13, 6], { apart: 0.7 }),
        ],
        random,
      ),
      w.reeds(
        [
          [4.8, 10.6],
          [4.6, 15.2],
          [8.4, 6.4],
          [8.2, 16.4],
          [21.6, 18.4],
          [10.4, 20.6],
          [21, 3.6],
          [7.2, 3.6],
          [3.2, 18.8],
          [22, 20.4],
          [31.6, 18.2],
        ],
        random,
      ),
      t.waves(scattered(random, 34, [4, 0, 30, 24], { apart: 1.6 }), random, '#cfe0c0', 0.16),
    );

    // Walls, where they still stand.
    const marble = { color: '#c3c7ba', width: 0.42, blocks: 0.7 };
    const walls: readonly (readonly Point[])[] = [
      [
        [10, 11],
        [10, 7],
        [13.4, 7],
      ],
      [
        [15.6, 7],
        [20, 7],
        [20, 10.4],
      ],
      [
        [20, 12.6],
        [20, 16],
        [16.5, 16],
      ],
      [
        [14.5, 16],
        [12.2, 16],
      ],
      [
        [10, 14.4],
        [10, 13.2],
      ],
      [
        [23, 10.4],
        [23, 7],
        [25.1, 7],
      ],
      [
        [26.9, 7],
        [32, 7],
        [32, 16],
        [28.6, 16],
      ],
      [
        [26, 16],
        [23, 16],
        [23, 12.6],
      ],
      [
        [25.1, 5.5],
        [23, 5.5],
        [23, 1],
        [29, 1],
        [29, 5.5],
        [26.9, 5.5],
      ],
      [
        [14.5, 18.4],
        [12, 18.4],
        [12, 22.8],
        [19, 22.8],
        [19, 18.4],
        [16.5, 18.4],
      ],
    ];
    canvas.raised(
      [
        ...walls.map((points) => t.wall(line(points), marble)),
        ...(
          [
            [12.4, 9],
            [17.6, 9],
            [12.4, 14],
            [17.6, 14],
            [25, 9],
            [28, 9],
            [25, 14],
            [28, 14],
          ] as const
        ).map(([x, y], index) =>
          index === 3 || index === 6
            ? t.rock(x, y, 0.42, random, '#b9bdb0')
            : t.pillar(x, y, 0.38, '#c9cdc0'),
        ),
        t.rock(14.4, 7.2, 0.35, random, '#b9bdb0'),
        t.rock(10.3, 16.2, 0.4, random, '#b9bdb0'),
        t.rock(27.2, 16.3, 0.45, random, '#b9bdb0'),
      ],
      0.3,
      0.6,
    );
    canvas.raised([
      // The throne grew; nobody built it.
      t.inked(rect(29.4, 9.4, 2.2, 4.2), '#cfd3c6', 0.06),
      w.root(
        [
          [31.8, 11.5],
          [31.2, 10.4],
          [30.2, 9.8],
          [29.8, 9],
        ],
        0.5,
        '#8a7a58',
      ),
      w.root(
        [
          [31.8, 11.5],
          [31.2, 12.6],
          [30.2, 13.2],
          [29.8, 14],
        ],
        0.5,
        '#8a7a58',
      ),
      t.inked(rect(30.3, 10.7, 1.1, 1.6), '#8a7a58', 0.06),
      t.inked(rect(30.45, 10.95, 0.75, 1.1), '#4f6b5c', 0.03),
      t.banner(30.6, 7.2, 0, '#4f6b5c'),
      t.banner(30.6, 15.8, 180, '#4f6b5c'),
      // Where the bargain was made: a round table of stone, face down in its own pool.
      t.inked(circle(26, 3.2, 1.35), '#2c5a55', 0.06),
      t.inked(circle(26, 3.2, 1.05), '#aeb3a5', 0.05),
      ...[0.8, 0.6, 0.4].map((r) =>
        t.stroke(circle(26, 3.2, r), '#4c5b4a', 0.05, 'stroke-dasharray="0.16 0.09 0.05 0.09"'),
      ),
      t.statue(23.7, 1.8, 90, '#c3c7ba'),
      t.statue(28.3, 1.8, 180, '#c3c7ba'),
      t.statue(28.3, 4.7, 180, '#c3c7ba'),
      // Under the water of the vault.
      `<g opacity="0.75">${t.chest(17.6, 21.6, -14, '#6d6a45')}${t.coins(16.6, 21.5, 0.7, random, 22)}${t.bones(13.2, 21.6, random)}</g>`,
      t.steps([15.5, 18.3, 1.6, 1.3], 0, { count: 5, color: '#b9bdb0' }),
      // A long table where they stopped in the middle of a dinner.
      t.table(12.2, 11.6, 0.9, 2.4, random, { color: '#8f8a72' }),
      t.candle(12.2, 11),
      t.candle(12.2, 12.2),
      // A boat that still floats.
      t.turned(
        5.8,
        14.8,
        24,
        t.inked('M-1.2 0C-0.8 -0.62 0.6 -0.62 1.3 0C0.6 0.62 -0.8 0.62 -1.2 0Z', '#8a7658', 0.07) +
          t.inked(
            'M-0.9 0C-0.6 -0.42 0.5 -0.42 0.95 0C0.5 0.42 -0.6 0.42 -0.9 0Z',
            '#4f4030',
            0.03,
          ) +
          t.inked(rect(-0.1, -0.42, 0.22, 0.84), '#a08a62', 0.03),
      ),
    ]);

    // Trees that like it here, with their roots in the halls.
    canvas.raised(
      [
        w.trunk(19.2, 15.2, 0.75, random, { reach: 2.3, roots: 9 }),
        w.trunk(21.6, 7.4, 0.7, random, { reach: 2, roots: 8 }),
        w.trunk(4.4, 4.2, 0.8, random, { reach: 1.9, roots: 9 }),
        w.trunk(5.4, 20.4, 0.75, random, { reach: 1.9, roots: 9 }),
        w.trunk(11.2, 17.8, 0.55, random, { reach: 1.9, roots: 8 }),
        w.trunk(32.4, 17.6, 0.7, random, { reach: 2, roots: 8 }),
        w.trunk(1, 9.6, 0.7, random, { reach: 1.8, roots: 8 }),
        ...w.undergrowth(random, [0, 10, 4, 5], { ferns: 5, caps: 2, tufts: 16 }),
        ...w.undergrowth(random, [23, 16.4, 9, 1], { ferns: 4, caps: 2, tufts: 10 }),
      ],
      0.3,
      0.6,
    );
    const open: Point[] = [
      [-4, 8],
      [2, 8.4],
      [2.4, 1.6],
      [7, 1.4],
      [13, 1.6],
      [20, 1.8],
      [21.6, -1.6],
      [31, -2],
      [32, 5],
      [38, 7],
      [38, 17.4],
      [31.4, 18.6],
      [25, 21.4],
      [21.4, 25],
      [9.6, 25],
      [7.6, 22.6],
      [2, 22.4],
      [2, 17],
      [-4, 16.6],
    ];
    w.thicket(canvas, random, [open], { trunks: 14, crowns: 260, size: [1.1, 1.9] });
    canvas.raised(
      (
        [
          [19.8, 16.6, 1.2],
          [22, 6.4, 1],
          [4.6, 4, 1.4],
          [5.2, 21.2, 1.3],
          [33.4, 6.4, 1.1],
        ] as const
      ).map(([x, y, radius]) => `<g opacity="0.75">${w.crown(x, y, radius, random)}</g>`),
      0.5,
      0.5,
    );
    canvas.darkness('#33505c', 0.72, [
      [2, 12.4, 5, 0.75],
      [7, 12.2, 4, 0.55],
      [15, 11.5, 7, 0.9],
      [28, 11.5, 6.4, 0.9],
      [26, 3.2, 4.4, 0.85],
      [15.6, 20.6, 4.6, 0.6],
      [6, 17, 4, 0.3],
    ]);
    canvas.glow(30.9, 11.5, 4, '#d6e8ff', 0.4);
    canvas.glow(26, 3.2, 3, '#c9f0dc', 0.42);
    w.shaft(canvas, 14.6, 10.4, [6, 1.8], 0.36, '#dcecc8');
    w.shaft(canvas, 27, 12.6, [4.6, 1], 0.26, '#dcecc8');
    w.shaft(canvas, 2, 12, [3.8, 0.9], 0.24);
    // Lights that are not lanterns.
    for (const [x, y] of [
      [7.6, 9.4],
      [9, 18.6],
      [6.4, 6.6],
      [21.6, 19.6],
    ] as const) {
      canvas.glow(x, y, 1.7, '#a8f0d8', 0.55);
      canvas.add(t.fill(polygon(ring([x, y], 0.09, 8, random, 0.2)), '#eafff4', 'opacity="0.9"'));
    }
  },
};
