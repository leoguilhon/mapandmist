import type { MapDrawing } from '../../canvas.ts';
import { paved, scattered } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  randomFrom,
  rect,
  ring,
  rough,
  type Point,
  type Random,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

type Box = readonly [x: number, y: number, width: number, height: number];

const KITCHEN: Box = [20, 8, 8, 8];
const PANTRY: Box = [28, 5, 5, 5];
const BEDROOM: Box = [28, 12, 5, 5.4];

/** A bed of the garden: dark earth between stones, with rows of something. */
function bed(
  [x, y, width, height]: readonly [number, number, number, number],
  random: Random,
  plant: (at: Point) => string,
): string {
  const rim = rough(
    [
      [x, y],
      [x + width, y],
      [x + width, y + height],
      [x, y + height],
    ],
    random,
    { step: 0.42, amount: 0.05 },
  );
  const rows: string[] = [];
  for (let row = y + 0.45; row < y + height - 0.2; row += 0.62) {
    for (let column = x + 0.45; column < x + width - 0.2; column += 0.62) {
      rows.push(plant([column + random.between(-0.08, 0.08), row + random.between(-0.08, 0.08)]));
    }
  }
  return (
    t.inked(rect(x, y, width, height), '#3a2b20', 0.05) +
    Array.from({ length: Math.floor(height / 0.62) }, (_, index) =>
      t.stroke(
        line([
          [x + 0.2, y + 0.7 + index * 0.62],
          [x + width - 0.2, y + 0.7 + index * 0.62],
        ]),
        '#1f1712',
        0.08,
        'opacity="0.6"',
      ),
    ).join('') +
    rim.map((at) => t.rock(...at, 0.17, random, '#8a877a')).join('') +
    rows.join('')
  );
}

/** A garden that is far too tidy, and a house that grew out of the ground. */
export const briarHouse: MapDrawing = {
  columns: 34,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(233);
    w.forestFloor(canvas, '#5d6b3c');
    const garden: Point[] = [
      [-4, 10.4],
      [2.4, 10.4],
      [3, 4],
      [5, 2],
      [14, 1.6],
      [26, 1.4],
      [32.4, 1.6],
      [36.6, 4],
      [36.6, 19],
      [32.6, 21.4],
      [24, 22.4],
      [14, 22.4],
      [5, 22.2],
      [3, 19.6],
      [2.4, 13.6],
      [-4, 13.6],
    ];
    for (const path of [
      [
        [-2, 12],
        [8, 12],
        [14, 12.2],
        [20.4, 12],
      ],
      [
        [5.4, 12],
        [5.6, 7],
        [6.4, 4.4],
        [10, 3.4],
        [14, 4.2],
        [21, 3.8],
        [27, 3.2],
        [30.4, 3.4],
        [30.5, 5],
      ],
      [
        [15.6, 12.4],
        [16.6, 16],
        [19.6, 19.6],
        [27, 20],
      ],
      [
        [5.4, 12],
        [5.6, 17],
        [6.4, 20],
        [11, 20.2],
      ],
    ] as const) {
      w.trail(canvas, path, 1.3);
    }
    canvas.add(
      ...w.undergrowth(random, [2, 1, 31, 21], { ferns: 16, caps: 16, tufts: 120, within: garden }),
    );

    // What she grows, in rows, with every leaf dusted.
    const cabbage = (at: Point) =>
      t.inked(curve(ring(at, 0.24, 8, random, 0.15), true), '#6f8f6a', 0.03) +
      t.fill(curve(ring(at, 0.12, 7, random, 0.2), true), '#a9c08c');
    const nightshade = (at: Point) =>
      t.fill(curve(ring(at, 0.22, 7, random, 0.35), true), '#33402f') +
      [0, 1, 2]
        .map((step) => t.fill(circle(...onCircle(at, 0.11, step * 2.1), 0.055), '#6d4a86'))
        .join('');
    const foxglove = (at: Point) =>
      [0, 1, 2, 3]
        .map((step) =>
          t.fill(circle(at[0] + (step % 2) * 0.07, at[1] - step * 0.1, 0.075), '#b86a92'),
        )
        .join('') + t.stroke(line([at, [at[0], at[1] + 0.12]]), '#4d6a35', 0.05);
    const toadstool = (at: Point) =>
      t.inked(circle(...at, 0.18), '#b8432f', 0.03) +
      [0, 2, 4]
        .map((step) => t.fill(circle(...onCircle(at, 0.09, step), 0.03), '#f4ead0'))
        .join('');
    canvas.raised([
      bed([9.4, 6, 3.4, 2.9], random, nightshade),
      bed([9.4, 15, 3.4, 2.9], random, cabbage),
      bed([15.2, 8.4, 3, 2.2], random, foxglove),
      bed([10.4, 9.8, 2.4, 1.1], random, toadstool),
      bed([10.4, 13.4, 2.4, 1.1], random, foxglove),
      // Hives made of straw. What flies out of them is not bees.
      ...[16, 18, 20, 22].map((x) =>
        [0.62, 0.46, 0.3, 0.14]
          .map((radius, index) =>
            t.inked(
              circle(x, 2.7 - index * 0.04, radius),
              t.blend('#8f7238', '#e0c273', index / 3),
              0.035,
            ),
          )
          .join(''),
      ),
      // The well, the wheelbarrow and the tools of a careful gardener.
      t.inked(circle(11.6, 20, 0.95), '#8f897d', 0.07),
      t.inked(circle(11.6, 20, 0.64), '#0f1f1c', 0.05),
      t.inked(rect(10.5, 19.92, 2.2, 0.16), '#6b4527', 0.03),
      t.barrel(4.4, 20.4),
      t.barrel(5.2, 20.8, 0.3),
      t.crate(4.4, 6.2, 0.7, 12),
      t.turned(
        16.4,
        14.6,
        30,
        t.inked(rect(-0.7, -0.45, 1.4, 0.9), '#8a5f39', 0.05) +
          t.inked(rect(-0.55, -0.32, 1.1, 0.64), '#3a2b20', 0.02),
      ),
      t.wheel(15.6, 14.1, 0.25),
    ]);
    // The heap at the bottom of the garden, which has been growing for a long time.
    const heap = curve(ring([19.6, 19.6], 1.9, 15, random, 0.16), true);
    canvas.ground(
      heap,
      '#3f3a22',
      { frequency: 1, color: '#1d1c12', amount: 0.7 },
      { frequency: 2.4, octaves: 2, color: '#7a8a3c', amount: 0.45, contrast: 5 },
    );
    canvas.add(
      t.stroke(heap, t.INK, 0.07),
      ...Array.from({ length: 16 }, () => {
        const at = onCircle([19.6, 19.6], random.between(0, 1.6), random.between(0, 7));
        return t.fill(
          curve(ring(at, random.between(0.12, 0.26), 6, random, 0.35), true),
          random.pick(['#8a5a2f', '#6f8a3a', '#a5803c', '#54301f']),
          'opacity="0.85"',
        );
      }),
      t.bones(20.4, 20.2, random),
    );

    // The hedges: a hand wide of gap in three places, and she knows all of them.
    const hedges: readonly (readonly Point[])[] = [
      [
        [3, 10.2],
        [3.2, 6],
        [4.4, 2.6],
        [9, 1.8],
        [16, 1.4],
      ],
      [
        [3, 13.8],
        [3.2, 18],
        [4.2, 21.6],
        [10, 22.2],
        [17, 22.4],
        [24, 22.4],
        [31, 21.8],
        [33.4, 19.6],
      ],
      [
        [8, 5.4],
        [7.8, 8],
        [8.1, 10.6],
      ],
      [
        [8.1, 13.4],
        [7.8, 16],
        [8, 18.6],
      ],
      [
        [8, 5.4],
        [11, 5],
        [13.9, 5.6],
        [14.1, 8],
        [13.9, 10.4],
      ],
      [
        [13.9, 14],
        [14.1, 17],
        [13.8, 21.8],
      ],
      [
        [15.6, 6.4],
        [18, 6.2],
        [20, 6.8],
      ],
    ];
    canvas.raised(
      hedges.map((points) => w.brambles(points, random, { width: 0.95, stems: 7 })),
      0.35,
      0.65,
    );
    canvas.raised(
      [
        // Two rowans tied together make the gate.
        w.trunk(3, 10.2, 0.42, random, { roots: 6 }),
        w.trunk(3, 13.8, 0.42, random, { roots: 6 }),
        t.turned(3, 10.7, 68, t.inked(rect(0, -0.08, 1.5, 0.16), '#7a5433', 0.04)),
        t.turned(3, 13.3, -68, t.inked(rect(0, -0.08, 1.5, 0.16), '#7a5433', 0.04)),
      ],
      0.3,
      0.6,
    );

    // The house.
    canvas.add(t.planks(KITCHEN, random, { color: '#7f5c3f' }));
    paved(canvas, PANTRY, random, { color: '#8a877a', cracked: 0.2 });
    canvas.add(t.planks(BEDROOM, random, { color: '#6f5140', along: 'y' }));
    for (const box of [KITCHEN, PANTRY, BEDROOM]) canvas.sunken(rect(...box), 0.6, 0.6);
    canvas.add(t.rug(22, 10.2, 4.4, 3.6, '#5b3a55'), t.rug(28.7, 14.2, 2.4, 1.6, '#4b5a3a'));
    canvas.raised([
      // A table laid for exactly as many as are coming.
      t.table(24.2, 12, 3, 1.5, random, { color: '#8b5e38' }),
      ...(
        [
          [23.2, 10.9],
          [25.2, 10.9],
          [23.2, 13.1],
          [25.2, 13.1],
          [26.2, 12],
        ] as const
      ).map(([x, y]) => t.stool(x, y, 0.25)),
      ...(
        [
          [23.2, 11.6],
          [25.2, 11.6],
          [23.2, 12.4],
          [25.2, 12.4],
        ] as const
      ).map(([x, y]) => t.inked(circle(x, y, 0.16), '#e8dfca', 0.025)),
      t.candle(24.2, 12),
      // The hearth, and a pot in which somebody could take a bath.
      t.hearth(24, 8.6, 0, 2.4),
      t.inked(circle(26.2, 9.2, 0.62), '#2a2a2e', 0.07),
      t.inked(circle(26.2, 9.2, 0.46), '#7d9a4a', 0.03),
      ...[0, 1, 2].map((step) =>
        t.fill(circle(...onCircle([26.2, 9.2], 0.24, step * 2), 0.06), '#c3d68a'),
      ),
      t.bookshelf(21.4, 8.45, 1.9, 0, random),
      t.table(20.7, 14.6, 0.8, 1.9, random, { color: '#6d4526' }),
      t.barrel(27.3, 15.2, 0.32),
      t.sack(26.4, 15.3, random),
      // Shelves of jars, and every one has a little light in it.
      ...[5.45, 7.3].flatMap((y, row) => [
        t.inked(rect(28.6, y - 0.2, 3.9 - row * 1.6, 0.42), '#5c3a20', 0.04),
        ...Array.from({ length: row ? 6 : 11 }, (_, index) =>
          t.inked(
            circle(28.82 + index * 0.35, y, 0.13),
            random.pick(['#f0b04a', '#e8d07a', '#d9804a', '#f3dca0']),
            0.025,
          ),
        ),
      ]),
      t.crate(32.4, 9.4, 0.7, 6),
      t.stool(31.8, 7.4),
      // Where she sleeps, when she does.
      t.bed(32.1, 13.5, 0, { width: 1.3, length: 2, cloth: '#5b3a55' }),
      t.chest(28.7, 12.7, 90),
      t.inked(circle(30.2, 12.55, 0.32), '#a9c7cf', 0.06),
      t.trapdoor(31.6, 16.4, random),
    ]);
    const daub = { color: '#7d7a5e', width: 0.46, blocks: 0.5 };
    canvas.raised(
      [
        t.wall(rect(...KITCHEN), daub),
        t.wall(rect(...PANTRY), daub),
        t.wall(rect(...BEDROOM), daub),
        t.door(20, 12, 90, 1.3, '#6d8a4a'),
        t.door(28, 9, 90, 0.9),
        t.door(28, 13.6, 90, 0.9),
        t.door(30.5, 5, 0, 1),
        ...(
          [
            [20, 9.6, 90],
            [20, 14.6, 90],
            [22.4, 16, 0],
            [25.6, 16, 0],
            [33, 15.4, 90],
            [32, 5, 0],
          ] as const
        ).map(([x, y, turn]) => t.windowIn(x, y, turn)),
        // The roots that hold it.
        w.root(
          [
            [28.4, 17.6],
            [26.6, 16.6],
            [23.4, 16.9],
            [20.6, 17.6],
          ],
          0.8,
        ),
        w.root(
          [
            [27.6, 7.6],
            [25.4, 7.4],
            [22.6, 7.7],
            [19.4, 7],
          ],
          0.75,
        ),
        w.root(
          [
            [33.2, 18],
            [33.4, 14],
            [33.7, 10.4],
            [33.4, 4.6],
          ],
          0.8,
        ),
        w.root(
          [
            [28.2, 17.5],
            [30, 18.1],
            [31.6, 19.4],
          ],
          0.7,
        ),
        w.root(
          [
            [27.7, 7.2],
            [27.2, 5.4],
            [26.2, 4.6],
          ],
          0.6,
        ),
      ],
      0.35,
      0.65,
    );
    w.thicket(canvas, random, [garden], { trunks: 18, crowns: 240, size: [1.1, 1.8] });
    canvas.raised(
      [
        w.trunk(33.6, 18.8, 1.2, random, { reach: 1.8, roots: 9 }),
        ...scattered(random, 2, [22, 18.4, 8, 3], { apart: 3 }).map((at) =>
          t.bush(...at, 0.5, random),
        ),
      ],
      0.4,
      0.6,
    );
    canvas.darkness('#4a4470', 0.66, [
      [2, 12, 5, 0.8],
      [11, 12, 8, 0.8],
      [18, 4, 5, 0.6],
      [24, 12, 6.4, 1],
      [30.5, 7.4, 4, 0.95],
      [30.5, 14.6, 4, 0.7],
      [18.4, 18.4, 5, 0.5],
    ]);
    canvas.glow(24, 9, 5, '#ffa64a', 0.55);
    canvas.glow(24.2, 12, 3, '#ffc26b', 0.4);
    canvas.glow(26.2, 9.2, 1.8, '#b9e06a', 0.45);
    canvas.glow(30.4, 5.6, 3.2, '#ffcf6b', 0.55);
    canvas.glow(29.6, 7.4, 2.2, '#ffcf6b', 0.4);
    for (const [x, y] of [
      [20, 9.6],
      [20, 14.6],
      [22.4, 16.2],
      [25.6, 16.2],
    ] as const) {
      canvas.glow(x, y, 2, '#ffc26b', 0.4);
    }
    w.shaft(canvas, 11, 10.6, [6.4, 1.7], 0.26);
    w.shaft(canvas, 5, 11, [4.6, 1], 0.24);
  },
};
