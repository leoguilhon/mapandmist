import type { MapDrawing } from '../../canvas.ts';
import { caves, gangway, scattered, ship, water } from '../../scenery.ts';
import { circle, curve, line, randomFrom, rect, ring, rough, type Point } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as s from './things.ts';

/** Where the ship lies, and where the drawing of its hold begins. */
const SHIP = [21.6, 7.6] as const;
const HOLD = [23.8, 19.6] as const;
const PANEL = [11.6, 15.1, 24.4, 8.9] as const;

/** A cavern the sea keeps for itself, with the ship that sleeps in it and, below, its hold. */
export const drownedCavern: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(653);
    canvas.ground(
      canvas.everything,
      '#1d2228',
      { frequency: 0.3, color: '#363f46', amount: 0.6 },
      { frequency: 1.2, color: '#0a0d11', amount: 0.55, contrast: 5 },
      { frequency: 4, octaves: 2, color: '#07090c', amount: 0.45, contrast: 5 },
    );
    const cavern = curve(
      rough(
        [
          [-2, 2.4],
          [4, 1.6],
          [10, 1.9],
          [16, 1],
          [24, 1.4],
          [31, 1],
          [34.6, 3.4],
          [35, 8],
          [34, 12.6],
          [28, 13.7],
          [20, 13.4],
          [13, 13.8],
          [10.4, 15.6],
          [9.8, 19.4],
          [7.6, 22.2],
          [2.4, 22.6],
          [-2, 21.6],
        ],
        random,
        { step: 1.1, amount: 0.24 },
      ),
      true,
    );
    caves(canvas, [cavern], { floor: '#6d7772', rock: '#4d5960' });

    // Black water, which comes in from somewhere below.
    const shore: Point[] = [
      [37, -2],
      ...rough(
        [
          [12.6, -2],
          [10.4, 2.4],
          [8.8, 4.6],
          [9.2, 7.2],
          [8.4, 9.4],
          [8.8, 11.8],
          [7.4, 14],
          [7.9, 16.4],
          [6.6, 18.6],
          [6.8, 21],
          [5.8, 25],
        ],
        random,
        { closed: false, step: 1.1, amount: 0.22 },
      ),
      [12, 25],
      [37, 15],
    ];
    const lake = curve(shore, true);
    canvas.add(`<g clip-path="${canvas.clip(cavern)}">`);
    canvas.add(t.stroke(lake, '#3b4644', 1.9, 'opacity="0.75"'));
    water(canvas, lake, { deep: '#0f3a42', dark: '#04161f', light: '#3d8f86', foam: 0.45 });
    canvas.add('</g>');
    canvas.sunken(cavern, 1.2, 0.8);
    canvas.add(
      t.waves(
        scattered(random, 40, [9.6, 2.4, 24, 10.6], { apart: 1.2 }).filter(
          ([, y]) => y < 3.4 || y > 11.8,
        ),
        random,
        '#a8dccd',
        0.24,
      ),
    );

    // What is left of the ships of nine moons.
    ship(canvas, [3.9, 4.6, 24], [6.6, 3], random, {
      color: '#5e5a52',
      holes: [
        [-0.9, 0.3, 0.8],
        [1.4, -0.2, 0.6],
      ],
    });
    ship(canvas, [3.5, 18.6, -62], [6.2, 2.9], random, {
      color: '#6a5c4e',
      holes: [[0.2, -0.2, 0.95]],
      deck: [s.mast(-1.6, 0, 2.6, { cloth: '#8f8a78', radius: 0.22, degrees: -12 })],
    });

    const growth = (points: readonly Point[]) =>
      points.map(([x, y]) =>
        t.fill(
          curve(ring([x, y], random.between(0.25, 0.7), 9, random, 0.35), true),
          random.pick(['#3f6a58', '#2f5a52', '#5c7a56']),
          'opacity="0.55"',
        ),
      );
    ship(canvas, [...SHIP, 0], [23.4, 8], random, {
      color: '#4b4a46',
      holes: [
        [5.4, 2, 0.85],
        [-6.8, -2.2, 0.7],
        [7.6, -1.3, 0.55],
      ],
      deck: [
        ...growth(
          Array.from({ length: 34 }, (): Point => [
            random.between(-10.5, 8),
            random.between(-3.1, 3.1),
          ]),
        ),
        // The wheel is at the stern, on a deck of its own.
        t.stroke('M-7.6 -3.5V3.5', t.INK, 0.3),
        t.stroke('M-7.6 -3.5V3.5', '#6d6a60', 0.18),
        t.steps([-7.55, 0, 1.6, 0.9], -90, { count: 3, color: '#77736a' }),
        s.helm(-9.4, 0),
        s.lantern(-11.2, -2.4, '#9ff2cf'),
        s.lantern(-11.2, 2.4, '#9ff2cf'),
        // The mast he was nailed to for forty years, with the mark still on it.
        s.mast(-2.6, 0, 8.6, { cloth: '#59605c', radius: 0.52 }),
        t.stroke('M-2.75 -0.12L-2.45 0.1', '#0b0f12', 0.11),
        s.mast(4, 0, 6.6, { cloth: '#59605c', radius: 0.4, degrees: 7 }),
        s.hatch(0.8, 0, 2, 1.7, true),
        t.stroke(
          'M0.45 -0.75V0.75M1.15 -0.75V0.75M0.45 -0.35H1.15M0.45 0.05H1.15M0.45 0.45H1.15',
          '#77664c',
          0.09,
        ),
        s.ballista(-4.8, -2.6, -90),
        s.coil(-5.4, 2.3, 0.4, '#8d8a72'),
        s.netting(2.4, 2.4, 0.8, random),
        t.barrel(-6.6, 2.7, 0.34, '#5c5a4c'),
        t.crate(3, -2.5, 0.8, 8, '#66604e'),
        t.bones(6.6, -0.2, random),
        t.bones(-5.8, -1.2, random),
        t.chest(-10.6, 0, 90, '#5f5340'),
        s.coral(8.6, 0.6, 0.6, random, '#8d6aa8'),
        s.coral(-10.2, 1.9, 0.5, random, '#5f9a86'),
        s.lantern(-0.6, -3.1, '#9ff2cf'),
        s.lantern(6.4, 1, '#9ff2cf'),
        t.stroke('M11.4 0L13.2 -0.1', t.INK, 0.4),
        t.stroke('M11.4 0L13.2 -0.1', '#5b574c', 0.27),
      ],
    });
    canvas.raised(
      [
        gangway([7.9, 10.4], [12.9, 10], random, 1.3),
        s.rowboat(1.9, 11.2, 0, random, { length: 4.2, width: 2.3, color: '#8a6a48' }),
        s.rowboat(8.8, 17, 70, random, { length: 2.6, color: '#54504a', oars: false }),
      ],
      0.3,
      0.7,
    );

    canvas.raised([
      ...(
        [
          [7, 2.9, 0.7],
          [7.4, 7.6, 0.55],
          [5.4, 8.6, 0.4],
          [6.2, 13.6, 0.7],
          [1.2, 14.4, 0.55],
          [5.6, 21.4, 0.5],
          [13.2, 2.7, 0.6],
          [30.8, 12.4, 0.6],
          [33.4, 4.4, 0.75],
          [33.9, 10, 0.5],
          [16.2, 12.9, 0.5],
        ] as const
      ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#737f83')),
      t.crate(5.3, 6.9, 0.8, 14, '#7a6a52'),
      t.crate(6.2, 6.3, 0.65, -8, '#7a6a52'),
      t.barrel(4.4, 7.4, 0.33, '#6b5a44'),
      t.sack(6.4, 12, random, '#8f8a78'),
      t.bones(3.6, 13.4, random),
      t.bones(6.4, 16.2, random),
      t.bones(1.6, 8.4, random),
      s.netting(4.6, 15.2, 0.8, random),
      s.seaStar(7.2, 12.8, 0.2, random),
      s.coil(6.9, 9.4, 0.32),
      s.lantern(7.6, 11.4, '#9ff2cf'),
      s.lantern(5.6, 4.4, '#9ff2cf'),
    ]);

    // Below deck, drawn beside it as the builders of ships do.
    canvas.add(t.inked(rect(...PANEL), '#0c1014', 0.16));
    canvas.roughen(rect(...PANEL), { frequency: 0.6, color: '#1f2a30', amount: 0.5 });
    ship(canvas, [...HOLD, 0], [21.6, 7.2], random, {
      color: '#5d5140',
      deck: [
        // The ribs.
        ...[-8.6, -6.4, -4.2, -2, 0.2, 2.4, 4.6].flatMap((x) => [
          t.inked(rect(x - 0.12, -3.35, 0.24, 0.75), '#6d5c44', 0.03),
          t.inked(rect(x - 0.12, 2.6, 0.24, 0.75), '#6d5c44', 0.03),
        ]),
        t.inked(circle(-2.6, 0, 0.5), '#54452f', 0.06),
        t.inked(circle(4, 0, 0.38), '#54452f', 0.06),
        // The way up.
        t.inked(rect(0.1, -0.85, 1.5, 1.7), '#26303a', 0.04),
        t.stroke(
          'M0.45 -0.75V0.75M1.25 -0.75V0.75M0.45 -0.4H1.25M0.45 0H1.25M0.45 0.4H1.25',
          '#a58a5e',
          0.1,
        ),
        // The cage of those who are still to be counted.
        t.bars([-4, -3.2], [-4, 3.2]),
        ...(
          [
            [-9.3, -1.8, 88],
            [-7.4, -2.1, 92],
            [-5.4, -2.2, 86],
            [-9.3, 1.8, 92],
            [-7.4, 2.1, 88],
            [-5.4, 2.2, 95],
          ] as const
        ).map(([x, y, turn]) =>
          t.turned(
            x,
            y,
            turn,
            t.inked(rect(-0.42, -0.8, 0.84, 1.6), '#8d8262', 0.035) +
              t.stroke('M-0.3 -0.5H0.3M-0.3 -0.1H0.3M-0.3 0.35H0.3', '#5b5238', 0.03),
          ),
        ),
        t.barrel(-9.9, 0, 0.32, '#5c6a5c'),
        // The table of the Purser, with his beads and his books.
        t.table(-1.9, -2.2, 1.9, 0.9, random, { color: '#54452f' }),
        t.inked(rect(-2.6, -2.45, 0.7, 0.45), '#3a2c1e', 0.025),
        ...[-2.5, -2.32, -2.14, -1.98].map((x, index) =>
          t.fill(circle(x, -2.33 + (index % 2) * 0.2, 0.05), '#c96a43'),
        ),
        t.inked(rect(-1.7, -2.4, 0.5, 0.38), '#d8ccb0', 0.02),
        t.candle(-1.25, -1.95),
        t.stool(-1.9, -1.35),
        // What was in the ships.
        t.crate(2.8, -2.4, 0.9, 5),
        t.crate(3.8, -2.3, 0.75, -9),
        t.crate(3, 2.4, 0.8, 11),
        t.barrel(2.1, 2.7, 0.33),
        t.sack(4.1, 2.3, random),
        t.sack(4.9, -2, random),
        t.coins(6.6, 0.2, 1.1, random, 90),
        t.chest(6.3, -0.9, 12),
        t.chest(7.4, 0.3, 80),
        t.chest(6.3, 1.3, -14),
        t.coins(6.9, 0.3, 0.5, random, 40),
        s.lantern(-3.4, -2.9, '#9ff2cf'),
        s.lantern(5.2, 1.2, '#9ff2cf'),
      ],
    });
    canvas.add(
      ...Array.from({ length: 12 }, () => {
        const [x, y] = [random.between(14.6, 31), random.between(17.4, 21.8)];
        return t.fill(
          curve(ring([x, y], random.between(0.25, 0.6), 8, random, 0.35), true),
          '#4f8a88',
          'opacity="0.22"',
        );
      }),
      t.stroke(
        line([
          [22.4, 9.4],
          [22.4, 13.6],
          [24.6, 14.6],
          [24.6, 18.4],
        ]),
        '#c9d6cf',
        0.05,
        'opacity="0.35" stroke-dasharray="0.18 0.22"',
      ),
    );

    canvas.darkness('#33506e', 0.76, [
      [2, 11, 8, 0.85],
      [6, 5, 5, 0.7],
      [5, 17, 5, 0.6],
      [12.4, 7.6, 6, 0.8],
      [20, 7.6, 9, 0.98],
      [28.6, 7.6, 6.4, 0.8],
      [18, 19.6, 6, 0.75],
      [23.6, 19, 6, 0.9],
      [30.4, 19.8, 4.6, 0.95],
    ]);
    canvas.glow(19, 7.6, 7, '#cfeee6', 0.24);
    for (const [x, y] of [
      [10.4, 5.2],
      [10.4, 10],
      [21, 4.5],
      [28, 8.6],
      [7.6, 11.4],
      [5.6, 4.4],
      [20.4, 16.7],
      [29, 20.8],
    ] as const) {
      canvas.glow(x, y, 3, '#6fe8bd', 0.5);
    }
    canvas.glow(22.55, 17.65, 2, '#ffc26b', 0.45);
    canvas.glow(30.6, 19.8, 3, '#ffd36b', 0.4);
    s.fog(
      canvas,
      [
        [33, 6, 4, 0.4],
        [12, 13, 3.4, 0.32],
        [24, 12.6, 4, 0.28],
        [28, 2.2, 4, 0.28],
        [0, 20, 3.4, 0.3],
      ],
      '#9fc4bd',
    );
  },
};
