import type { MapDrawing } from '../../canvas.ts';
import { gangway, scattered, ship } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  randomFrom,
  rect,
  rough,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as s from './things.ts';

/** The inn: the kitchen and the storeroom to the west, the common room over the water. */
const INN = [5, 3, 12, 9] as const;

/** A harbor inn on stilts at night, with its pier, its beach and the fog coming in. */
export const crookedOctopus: MapDrawing = {
  columns: 32,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(607);
    s.sea(canvas, canvas.everything, { deep: '#1f5262', dark: '#0e2f40' });

    // The beach under the quay, as the low tide leaves it.
    const shore: Point[] = [
      [-2, 14],
      [14, 14],
      ...rough(
        [
          [16.6, 14.6],
          [18.6, 16.4],
          [18, 18.6],
          [16.4, 20.2],
          [15.8, 24],
        ],
        random,
        { closed: false, step: 1, amount: 0.25 },
      ),
      [-2, 24],
    ];
    const beach = curve(shore, true);
    for (const [width, color, opacity] of [
      [3.2, '#4c8a8b', 0.35],
      [1.9, '#7fb7ae', 0.4],
      [0.9, '#e9f1e2', 0.55],
    ] as const) {
      canvas.add(t.stroke(beach, color, width, `opacity="${opacity}"`));
    }
    canvas.ground(
      beach,
      '#a8977a',
      { frequency: 0.2, octaves: 3, color: '#6f6350', amount: 0.7 },
      { frequency: 0.6, color: '#cbbd9a', amount: 0.4 },
      { frequency: 6, octaves: 2, color: '#4a4238', amount: 0.5, contrast: 5 },
    );
    canvas.add(t.stroke(beach, '#5c5344', 1.3, 'opacity="0.4"'));
    canvas.add(
      ...scattered(random, 80, [0, 15.6, 17, 6.4], { within: shore, apart: 0.5 }).map(([x, y]) =>
        t.rock(x, y, random.between(0.06, 0.15), random, random.pick(['#9a9288', '#7f7b78'])),
      ),
    );

    // The quay, of old stone, with a wall down to the beach and the water.
    const quay: Point[] = [
      [-1, -1],
      [15, -1],
      [15, 14],
      [9.5, 15],
      [-1, 15],
    ];
    const stone = line([...quay, quay[0]!]);
    canvas.raised([t.inked(stone, '#6f6a64', 0.12)], 0.4, 0.75);
    canvas.add(
      `<g clip-path="${canvas.clip(stone)}">${t.flagstones([-1, -1, 17, 17], random, { color: '#8b857b', cracked: 0.2 })}</g>`,
    );
    canvas.roughen(
      stone,
      { frequency: 0.22, color: '#3c4a4a', amount: 0.5 },
      { frequency: 1.2, color: '#2a2d30', amount: 0.3, contrast: 5 },
    );
    canvas.raised([
      t.wall(
        line([
          [15, -1],
          [15, 3],
        ]),
        { width: 0.4, color: '#8f887c' },
      ),
      t.wall(
        line([
          [15, 12],
          [15, 14],
          [9.5, 15],
          [5.8, 15],
        ]),
        { width: 0.4, color: '#8f887c' },
      ),
      t.wall(
        line([
          [4.2, 15],
          [-1, 15],
        ]),
        { width: 0.4, color: '#8f887c' },
      ),
      t.steps([5, 14.8, 1.5, 1.9], 0, { count: 6, color: '#a39a8a' }),
    ]);

    // The pier goes out on piles that show at its sides.
    const piles: Point[] = [18, 20, 22, 24, 26].flatMap((x): Point[] => [
      [x, 5.9],
      [x, 9.1],
    ]);
    canvas.add(
      ...[15.6, 16.8].map((x) => t.inked(circle(x, 12.25, 0.2), '#4d3a2b', 0.04)),
      ...[15.6, 16.8].map((x) => t.inked(circle(x, 2.75, 0.2), '#4d3a2b', 0.04)),
    );
    canvas.raised(
      [
        ...piles.map(([x, y]) => t.inked(circle(x, y, 0.22), '#4d3a2b', 0.04)),
        t.planks([17, 6, 10.2, 3], random, {
          along: 'y',
          board: 0.32,
          color: '#83694f',
          worn: 0.45,
        }),
        t.planks([27, 2, 3, 8], random, { along: 'x', board: 0.32, color: '#7d644c', worn: 0.45 }),
        t.stroke('M17 6H27V2H30V10H27V9H17', t.INK, 0.07),
      ],
      0.45,
      0.75,
    );

    // The ship that has not sailed for nine months, and the boats of the fishermen.
    ship(canvas, [24.3, 12.6, 0], [13.2, 4.7], random, {
      color: '#87694c',
      deck: [
        s.hatch(1.4, 0, 1.6, 1.4),
        s.mast(-1.4, 0, 5.2),
        s.mast(3.9, 0, 3.6, { radius: 0.26 }),
        s.helm(-5.2, 0),
        s.coil(-3.4, 1.3),
        t.crate(-3.2, -1.2, 0.7, 8),
        t.sack(0, 1.4, random),
        t.barrel(-4.2, 1.4, 0.28),
      ],
    });
    canvas.raised(
      [
        s.rowboat(20.6, 4.5, 4, random),
        s.rowboat(24.4, 4.2, -7, random, { color: '#5f7a78' }),
        s.rowboat(12.8, 19.2, -24, random, { color: '#6f5a48', oars: false }),
        gangway([21.4, 8.8], [21.4, 10.9], random, 0.9),
      ],
      0.25,
      0.6,
    );
    canvas.add(
      s.rope([18, 8.7], [18.6, 10.9], 0.1),
      s.rope([26.7, 8.7], [27.4, 10.9], 0.1),
      s.rope([20, 6], [19.4, 4.4], 0.1),
      s.rope([24, 6], [23.2, 4.5], 0.1),
    );
    canvas.raised([
      ...[18, 20, 24, 26.7].map((x) => s.bollard(x, x === 20 || x === 24 ? 6.3 : 8.7)),
      s.crabPot(18.9, 6.5, 6),
      s.crabPot(19.4, 7.2, -14, 0.7),
      s.netting(25.2, 8.2, 0.6, random),
      t.crate(29.4, 2.7, 0.8, 5),
      t.barrel(28.4, 2.6, 0.32),
      s.coil(29.4, 9.3, 0.3),
      s.lantern(27.3, 5.7),
      s.lantern(22.4, 6.2),
      s.lantern(27.4, 9.7),
    ]);

    // The inn without its roof. The east half stands over the water.
    const [left, top, width, height] = INN;
    canvas.raised([t.fill(rect(left, top, width, height), '#3b2a1f')], 0.5, 0.75);
    canvas.add(t.planks([9, top, 8, height], random, { color: '#93694a' }));
    canvas.add(
      `<g clip-path="${canvas.clip(rect(left, top, 4, 4))}">${t.flagstones([5, 3, 4, 4], random, { color: '#9d9484' })}</g>`,
    );
    canvas.add(t.planks([left, 7, 4, 5], random, { color: '#7f5d44', along: 'y' }));
    canvas.sunken(rect(left, top, width, height), 0.5, 0.55);
    canvas.add(t.rug(14.3, 7, 2.3, 2, '#35617a'));
    canvas.raised([
      // The counter, with Dot’s barrels behind it.
      t.table(11.5, 4.75, 3.6, 0.7, random, { color: '#6d4526' }),
      ...[10.2, 11.1, 12, 12.9].map((x) => t.stool(x, 5.5, 0.19)),
      t.barrel(9.5, 3.5, 0.3),
      t.barrel(10.2, 3.45, 0.3),
      t.barrel(12.7, 3.45, 0.3),
      t.candle(10, 4.7),
      t.candle(13, 4.75),
      // Tables made out of hatches.
      t.table(12.5, 9, 1.4, 1.5, random),
      t.table(10, 7.5, 1.4, 1, random, { degrees: -8 }),
      t.table(15.7, 10.7, 1.7, 1, random, { degrees: 5 }),
      ...(
        [
          [10, 6.75],
          [9.6, 8.3],
          [10.6, 8.2],
          [15.2, 9.95],
          [16.3, 10],
          [15, 11.45],
        ] as const
      ).map(([x, y]) => t.stool(x, y)),
      t.candle(12.5, 8.9),
      t.candle(9.9, 7.4),
      t.candle(15.9, 10.6),
      t.hearth(15.4, 3.5, 0, 1.9),
      // The kitchen and the storeroom.
      t.hearth(5.5, 5, -90, 1.6),
      t.table(7.4, 4.4, 1.8, 0.9, random),
      t.barrel(8.5, 6.4, 0.3),
      t.sack(6, 6.4, random),
      ...(
        [
          [5.6, 7.7],
          [5.6, 8.5],
          [6.4, 7.7],
        ] as const
      ).map(([x, y]) => t.barrel(x, y, 0.34)),
      t.crate(8.3, 11.3, 0.8, 7),
      t.sack(7.3, 11.4, random),
      t.steps([5.9, 9.6, 1.4, 2], 0, { count: 6, color: '#8a6446' }),
    ]);
    canvas.raised(
      [
        t.wall(rect(left, top, width, height), { color: '#8d8a80', width: 0.42 }),
        t.wall(
          line([
            [9, 3],
            [9, 12],
          ]),
          { color: '#a08465', width: 0.28 },
        ),
        t.wall(
          line([
            [5, 7],
            [9, 7],
          ]),
          { color: '#a08465', width: 0.28 },
        ),
        t.door(12.5, 12, 0, 1.6, '#3f6673'),
        t.door(17, 7.5, 90, 1.6, '#3f6673'),
        t.door(9, 5.6, 90, 0.9),
        t.door(9, 10.4, 90, 0.9),
        t.windowIn(10.6, 12),
        t.windowIn(15.2, 12),
        t.windowIn(17, 4.8, 90),
        t.windowIn(17, 10.4, 90),
        t.windowIn(5, 10.6, 90),
      ],
      0.25,
      0.6,
    );
    // The shark that has the other leg of the landlady, over the fire.
    canvas.raised([
      s.fish(15.4, 3.05, 180, 1.05, '#8c9aa0'),
      t.fill(
        line([
          [15.1, 2.86],
          [15.5, 2.35],
          [15.6, 2.86],
        ]) + 'Z',
        '#8c9aa0',
      ),
    ]);
    // The sign: an octopus that hangs crooked.
    const arms = Array.from({ length: 8 }, (_, index) => {
      const angle = 0.25 + (index / 7) * (Math.PI - 0.5);
      return t.stroke(
        curve([
          [0, 0],
          onCircle([0, 0], 0.34, angle),
          onCircle([0, 0], 0.55, angle + (index % 2 ? 0.35 : -0.35)),
        ]),
        '#c9603f',
        0.09,
      );
    });
    canvas.raised([
      t.inked(rect(13.9, 12.2, 0.14, 1), '#5e3f26', 0.03),
      t.turned(
        14,
        13.4,
        -14,
        t.inked(rect(-0.75, -0.55, 1.5, 1.1), '#2f4a55', 0.06) +
          arms.join('') +
          t.inked(circle(0, -0.12, 0.26), '#c9603f', 0.03) +
          t.fill(circle(-0.09, -0.14, 0.05), '#fff4dc') +
          t.fill(circle(0.09, -0.14, 0.05), '#fff4dc'),
      ),
    ]);

    canvas.raised([
      // On the quay: what a harbor has when nobody sails.
      s.crabPot(1.2, 3.2, 10),
      s.crabPot(2.1, 3.4, -5),
      s.crabPot(1.6, 2.5, 3),
      s.netting(2.4, 6.6, 1, random),
      t.crate(3.4, 1.4, 0.9, 12),
      t.crate(2.4, 1.1, 0.7, -6),
      t.barrel(1.1, 9.3),
      t.barrel(1.9, 9.6),
      s.coil(8.4, 13.4, 0.36),
      s.bollard(14.4, 1),
      s.bollard(11, 14.2),
      s.lantern(3.4, 12.6),
      s.lantern(10.9, 12.5),
      // On the beach, under the stairs: the cages of the inn, and what opened them.
      s.crabPot(8.6, 17.2, 14, 1),
      s.crabPot(10, 16.6, -20, 0.9),
      s.crabPot(9.4, 18.4, 40, 0.9),
      s.netting(6.6, 19.4, 1.1, random),
      s.fish(9.2, 17.9, 30, 0.24),
      s.fish(10.6, 17.7, -60, 0.22, '#a9b4b4'),
      s.fish(7.8, 18.4, 110, 0.2),
      t.bones(11.4, 17.6, random),
      s.seaStar(14.6, 17.4, 0.28, random),
      s.seaStar(3.4, 20.6, 0.24, random, '#b98552'),
      ...(
        [
          [15.8, 15.6, 0.7],
          [16.6, 17.4, 0.5],
          [14.8, 21, 0.6],
          [1.2, 17.4, 0.8],
          [2.2, 18.8, 0.45],
          [4.6, 20.9, 0.55],
          [19.6, 18.8, 0.5],
          [20.6, 20.6, 0.7],
        ] as const
      ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#7d817f')),
    ]);
    canvas.add(
      t.waves(
        scattered(random, 46, [17.6, 0.5, 14, 21], { without: [shore], apart: 1.4 }).filter(
          ([x, y]) => !(x < 30.4 && y > 1.6 && y < 15.4),
        ),
        random,
        '#dbeeea',
        0.3,
      ),
    );

    canvas.darkness('#3e4a78', 0.74, [
      [12.6, 7.4, 8.4, 0.98],
      [7, 5, 4, 0.8],
      [7, 9.8, 3.6, 0.6],
      [3.4, 12.6, 4.4, 0.75],
      [12, 13.6, 4.4, 0.7],
      [22.4, 6.4, 5, 0.75],
      [27.6, 6, 5, 0.8],
      [27.6, 10, 3.4, 0.5],
      [9.6, 17.6, 6, 0.5],
    ]);
    canvas.glow(15.4, 3.9, 5, '#ffa64a', 0.55);
    canvas.glow(5.7, 5, 3, '#ffa64a', 0.45);
    for (const [x, y] of [
      [10, 4.7],
      [13, 4.75],
      [12.5, 8.9],
      [9.9, 7.4],
      [15.9, 10.6],
    ] as const) {
      canvas.glow(x, y, 1.9, '#ffc26b', 0.38);
    }
    for (const [x, y] of [
      [27.3, 5.7],
      [22.4, 6.2],
      [27.4, 9.7],
      [3.4, 12.6],
      [10.9, 12.5],
    ] as const) {
      canvas.glow(x, y, 2.8, '#ffc873', 0.5);
    }
    s.fog(canvas, [
      [31.5, 14, 6, 0.62],
      [31, 3, 4.6, 0.5],
      [27, 18.5, 5.4, 0.5],
      [32, 20, 5, 0.6],
      [21, 20.6, 4, 0.32],
      [31.8, 8.6, 3, 0.4],
    ]);
  },
};
