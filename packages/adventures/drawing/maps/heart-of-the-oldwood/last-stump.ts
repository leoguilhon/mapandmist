import type { MapDrawing } from '../../canvas.ts';
import { scattered } from '../../scenery.ts';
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
import * as w from './things.ts';

type Box = readonly [x: number, y: number, width: number, height: number];

const INN: Box = [3, 3, 10, 8];
const GARRICK: Box = [15, 15, 7, 5];
const NED: Box = [4, 15, 6, 5];

/** A woodcutters' village on a feast night, its palisade, and the forest that came closer. */
export const lastStump: MapDrawing = {
  columns: 34,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(211);
    canvas.ground(
      canvas.everything,
      '#6f7a45',
      { frequency: 0.15, octaves: 3, color: '#47592f', amount: 0.8 },
      { frequency: 0.35, color: '#8f8250', amount: 0.45 },
      { frequency: 5, octaves: 2, color: '#2c3a1d', amount: 0.4, contrast: 4 },
    );
    // Trodden ground: the green, the road and the way to the gate.
    const paths: Point[][] = [
      [
        [-2, 13],
        [4, 13.2],
        [10, 12.8],
        [17, 11.4],
        [25, 11],
        [29.6, 11.4],
        [36, 10.4],
      ],
      [
        [8, 11],
        [8, 13],
        [7, 15.4],
      ],
      [
        [18, 11],
        [18.6, 13],
        [18.5, 15.4],
      ],
    ];
    for (const path of paths) w.trail(canvas, path, 1.9);
    canvas.add(
      t.fill(
        curve(
          rough(
            [
              [14.6, 8.4],
              [18, 6.6],
              [21.6, 8.6],
              [21.8, 12.4],
              [18, 14],
              [14.4, 12.6],
            ],
            random,
            { step: 1.2, amount: 0.25 },
          ),
          true,
        ),
        '#8a744d',
        'opacity="0.55"',
      ),
      ...w.undergrowth(random, [13.6, 0.6, 10, 5], { ferns: 3, caps: 2, tufts: 40 }),
      ...w.undergrowth(random, [0.4, 0.4, 24, 21], { ferns: 6, caps: 3, tufts: 110 }),
      // Sawdust, everywhere.
      ...scattered(random, 60, [15, 4.4, 6.4, 4], { apart: 0.18 }).map(([x, y]) =>
        t.fill(circle(x, y, random.between(0.03, 0.08)), '#d9bd84', 'opacity="0.7"'),
      ),
    );

    // The three houses with their roofs taken away.
    const floors = [
      { box: INN, color: '#9b6f49' },
      { box: GARRICK, color: '#8c6647' },
      { box: NED, color: '#94704e' },
    ] as const;
    for (const { box, color } of floors) {
      canvas.add(t.planks(box, random, { color }));
      canvas.sunken(rect(...box), 0.5, 0.55);
    }
    canvas.add(t.rug(4.6, 8, 2.6, 2, '#5f6f3c'), t.rug(5.6, 17.2, 2, 1.4, '#7f4038'));
    canvas.raised([
      // The Blunt Axe: a counter made of one trunk, and a hearth.
      t.hearth(8, 3.6, 0, 2),
      t.table(11, 6.6, 0.8, 4, random, { color: '#6d4526' }),
      ...[5.2, 6.2, 7.2, 8.2].map((y) => t.stool(10.2, y, 0.19)),
      t.barrel(12.4, 5.2, 0.32),
      t.barrel(12.4, 6, 0.32),
      t.barrel(12.4, 6.8, 0.32),
      t.crate(12.3, 9.9, 0.8, 5),
      t.sack(12.3, 9, random),
      t.table(5.2, 5, 1.9, 1.1, random),
      t.table(5.8, 9, 2, 1.1, random, { degrees: 5 }),
      t.table(8.4, 7.2, 1.5, 1.4, random, { degrees: -8 }),
      ...(
        [
          [4.6, 4.2],
          [5.7, 4.2],
          [4.7, 5.8],
          [5.8, 5.9],
          [5.1, 8.1],
          [6.4, 8.2],
          [5.1, 9.9],
          [6.5, 9.9],
          [7.4, 6.6],
          [9.3, 7.7],
        ] as const
      ).map(([x, y]) => t.stool(x, y)),
      t.candle(5.2, 5),
      t.candle(8.4, 7.2),
      t.candle(11, 8),
      // The house of the master woodcutter, with a bench for his tools.
      t.table(20.9, 16.3, 1, 2.2, random),
      t.bed(16, 18.4, 0, { width: 1.3, cloth: '#5f6f3c' }),
      t.bed(18.7, 18.6, 0, { width: 0.9, length: 1.8, cloth: '#8a7aa0' }),
      t.hearth(16.4, 15.5, 0, 1.5),
      t.crate(21.3, 19.3, 0.75, 8),
      t.stool(20, 16.4),
      // Young Ned's, where nothing was moved since the morning.
      t.bed(9.2, 17.2, 0, { width: 1.1, cloth: '#5f7f86' }),
      t.table(5.8, 16.2, 1.4, 0.9, random),
      t.stool(5.8, 17),
      t.hearth(4.55, 18.6, -90, 1.4),
      t.barrel(9.4, 19.3, 0.32),
    ]);
    canvas.raised(
      [
        ...[INN, GARRICK, NED].map((box) => t.wall(rect(...box), { color: '#a08465', width: 0.4 })),
        t.door(8, 11, 0, 1.5),
        t.door(13, 8.6, 90, 1),
        t.door(18.5, 15, 0, 1.1),
        t.door(7, 15, 0, 1.1),
        ...(
          [
            [5, 11, 0],
            [11, 11, 0],
            [3, 6, 90],
            [5.4, 3, 0],
            [22, 18.4, 90],
            [16.4, 20, 0],
            [4, 16.6, 90],
            [8, 20, 0],
          ] as const
        ).map(([x, y, turn]) => t.windowIn(x, y, turn)),
      ],
      0.25,
      0.6,
    );

    // The feast: the fire, long tables, and the last log of the year on its trestles.
    canvas.raised([
      t.campfire(18.2, 11, random),
      ...[0, 1, 2, 3].map((step) => {
        const at = onCircle([18.2, 11], 1.05, step * 1.6 + 0.5);
        return t.turned(
          ...at,
          step * 92 + 30,
          t.inked(rect(-0.55, -0.13, 1.1, 0.26), '#6b4a2c', 0.035),
        );
      }),
      t.table(14.8, 10.8, 0.9, 3, random),
      t.table(21.4, 12.4, 1, 2.6, random, { degrees: -12 }),
      t.inked(rect(16.4, 5.5, 0.25, 1.7), '#5e3f26', 0.04),
      t.inked(rect(19.4, 5.5, 0.25, 1.7), '#5e3f26', 0.04),
      w.fallenTrunk([15.6, 6.35], [20.6, 6.35], 1.1, random),
      t.barrel(14.4, 13.2),
      t.barrel(15.2, 13.6, 0.3),
      t.inked(circle(2.2, 17.8, 0.75), '#8f897d', 0.07),
      t.inked(circle(2.2, 17.8, 0.5), '#123039', 0.05),
      t.inked(rect(1.3, 17.72, 1.8, 0.15), '#6b4527', 0.03),
      // Firewood along the walls.
      ...[0, 1, 2, 3, 4, 5].flatMap((step) => [
        t.inked(circle(13.55, 3.4 + step * 0.42, 0.2), '#b08c5c', 0.04),
        t.inked(circle(13.95, 3.6 + step * 0.42, 0.2), '#a37f50', 0.04),
      ]),
      ...[0, 1, 2, 3, 4].map((step) =>
        t.inked(circle(10.4 + step * 0.42, 15.4, 0.2), '#b08c5c', 0.04),
      ),
    ]);

    // The palisade, with a gate that was never closed before.
    const fence = (points: readonly Point[]) =>
      rough(points, random, { closed: false, step: 0.36, amount: 0.05 });
    const stakes = [
      ...fence([
        [22.4, -0.6],
        [24.2, 4],
        [25, 9.2],
      ]),
      ...fence([
        [25, 13],
        [24.6, 17],
        [22.8, 22.8],
      ]),
    ];
    canvas.raised(
      [
        ...stakes.map(([x, y]) => {
          const tone = t.blend('#8a6a48', '#2c1f16', random.between(0, 0.4));
          return (
            t.inked(circle(x, y, 0.24), tone, 0.045) +
            t.fill(circle(x - 0.05, y - 0.06, 0.09), '#c9a878')
          );
        }),
        t.inked(circle(25, 8.9, 0.42), '#6b4a2c', 0.06),
        t.inked(circle(25, 13.2, 0.42), '#6b4a2c', 0.06),
        t.turned(25, 9.2, 62, t.inked(rect(0, -0.12, 1.9, 0.24), '#7a5433', 0.05)),
        t.turned(25, 12.9, -62, t.inked(rect(0, -0.12, 1.9, 0.24), '#7a5433', 0.05)),
        t.torch(24.2, 8.7),
        t.torch(24.2, 13.4),
      ],
      0.35,
      0.6,
    );

    // The field of stumps, and the trees that stand on the wrong side of it this evening.
    const field: Point[] = [
      [25.6, -2],
      [28.2, -2],
      [27.4, 3],
      [28.2, 6.6],
      [29.6, 9.4],
      [36, 9],
      [36, 12.2],
      [29.8, 13],
      [28, 15.6],
      [28.2, 20],
      [27.2, 24],
      [24, 24],
      [25.6, 17],
      [26, 12],
    ];
    canvas.raised(
      [
        ...(
          [
            [27, 2.4, 0.45],
            [26.8, 5.6, 0.5],
            [27.6, 8, 0.4],
            [26.9, 14.4, 0.5],
            [26.6, 17.4, 0.4],
            [27.2, 20.2, 0.5],
          ] as const
        ).map(([x, y, radius]) => w.stump(x, y, radius, random)),
        t.stroke(
          line([
            [26.9, 14.4],
            [27.5, 13.6],
          ]),
          '#6b4a2c',
          0.1,
        ),
        t.inked(rect(27.3, 13.35, 0.4, 0.22), '#9aa0a6', 0.03),
      ],
      0.2,
    );
    const west: Point[] = [
      [-4, -4],
      [22, -4],
      [26.4, -4],
      [26.4, 26],
      [-4, 26],
    ];
    w.thicket(canvas, random, [field, west], { trunks: 16, crowns: 260, size: [1.2, 2.1] });
    canvas.raised(
      [
        w.crown(1, 1, 1.5, random),
        w.crown(18, -0.2, 1.4, random),
        w.crown(0.4, 21.6, 1.5, random),
        w.crown(12.4, 21.6, 1.1, random),
      ],
      0.4,
      0.6,
    );
    canvas.darkness('#454a78', 0.7, [
      [8, 7, 8, 0.95],
      [18.2, 11, 9, 1],
      [18.6, 17.4, 5, 0.75],
      [7, 17.4, 4.6, 0.7],
      [24.2, 11, 5, 0.7],
      [28, 11, 4, 0.35],
    ]);
    canvas.glow(18.2, 11, 6.5, '#ffa64a', 0.65);
    canvas.glow(8, 4, 4.6, '#ffa64a', 0.5);
    canvas.glow(16.4, 15.9, 2.8, '#ffa64a', 0.45);
    canvas.glow(4.9, 18.6, 2.6, '#ffa64a', 0.4);
    for (const [x, y] of [
      [24.2, 8.7],
      [24.2, 13.4],
      [5.2, 5],
      [8.4, 7.2],
      [11, 8],
    ] as const) {
      canvas.glow(x, y, 2.4, '#ffc26b', 0.42);
    }
  },
};
