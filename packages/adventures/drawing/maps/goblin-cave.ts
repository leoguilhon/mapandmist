import type { MapDrawing } from '../canvas.ts';
import { caves, gangway, scattered, water } from '../scenery.ts';
import {
  circle,
  curve,
  inside,
  line,
  randomFrom,
  rect,
  ring,
  rough,
  type Point,
  type Random,
} from '../shapes.ts';
import * as t from '../things.ts';

const cave = (corners: readonly Point[], random: Random) =>
  curve(rough(corners, random, { step: 0.95, amount: 0.2 }), true);

/** A cave a stream comes out of, in a hill in the woods. */
export const goblinCave: MapDrawing = {
  columns: 34,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(43);
    canvas.ground(
      canvas.everything,
      '#6f8248',
      { frequency: 0.14, octaves: 3, color: '#48602f', amount: 0.8 },
      { frequency: 0.35, color: '#a59f60', amount: 0.35 },
      { frequency: 5, octaves: 2, color: '#33441f', amount: 0.4, contrast: 4 },
    );
    // The hill, and the bare ground in front of it.
    const foot: Point[] = [
      ...rough(
        [
          [12.4, -2],
          [11, 3],
          [9.4, 7],
          [8.6, 10.2],
          [9.8, 12.4],
          [8.8, 15.2],
          [9.6, 19],
          [11.6, 22],
          [12, 26],
        ],
        random,
        { closed: false, step: 1.1, amount: 0.3 },
      ),
      [37, 26],
      [37, -3],
      [12.4, -3],
    ];
    const hill = curve(foot, true);
    canvas.add(t.stroke(hill, '#8a7a55', 2.6, 'opacity="0.55"'));
    canvas.add(t.stroke(hill, t.INK, 0.5), t.fill(hill, '#4f4742'));
    canvas.roughen(
      hill,
      { frequency: 0.3, color: '#2a2524', amount: 0.75 },
      { frequency: 1.1, color: '#7d7166', amount: 0.3, contrast: 5 },
      { frequency: 4, octaves: 2, color: '#171313', amount: 0.4, contrast: 5 },
    );
    canvas.add(
      t.stroke(hill, '#8e8378', 0.45, 'opacity="0.7" stroke-dasharray="1.1 0.25 0.5 0.2"'),
    );

    const tunnel = cave(
      [
        [8, 10.8],
        [11, 10.6],
        [14.4, 10.4],
        [16.4, 10],
        [16.6, 14],
        [13.6, 14.4],
        [10.6, 14],
        [8, 13.8],
      ],
      random,
    );
    const hall = cave(
      [
        [14.6, 4.4],
        [18, 2.4],
        [22.6, 2.4],
        [25.2, 5],
        [25, 9.4],
        [22.4, 11.8],
        [18, 12],
        [14.8, 10.8],
        [13.8, 7.6],
      ],
      random,
    );
    const pen = cave(
      [
        [11.2, 14],
        [13.4, 14],
        [13.8, 15.8],
        [15, 17.6],
        [14.4, 20.4],
        [11.8, 20.8],
        [10.8, 18.4],
      ],
      random,
    );
    const cages = cave(
      [
        [18.4, 11.2],
        [20.4, 11.2],
        [20.6, 14],
        [23.6, 14.6],
        [25, 17.4],
        [23.4, 20.6],
        [19.4, 21.2],
        [17.2, 18.8],
        [17.4, 15.6],
        [18.6, 14],
      ],
      random,
    );
    const den = cave(
      [
        [24, 6],
        [26.6, 5.6],
        [29.4, 4],
        [32, 5.4],
        [32.4, 9.4],
        [31.4, 13],
        [28.4, 13.4],
        [26.6, 11.4],
        [26.4, 8.2],
        [24, 8],
      ],
      random,
    );
    const back = cave(
      [
        [23.8, 16.6],
        [26.4, 16.4],
        [28, 14.6],
        [28.4, 12.6],
        [30.2, 12.8],
        [29.8, 15.6],
        [27.4, 18],
        [23.8, 18.4],
      ],
      random,
    );
    const floors = [tunnel, hall, pen, cages, den, back];
    const all = floors.join('');
    caves(canvas, floors, { floor: '#948471', rock: '#6f635a' });

    // The stream springs up in the hall and leaves by the mouth.
    const bed: Point[] = [
      [22.4, 3],
      [21.2, 5],
      [19, 6.4],
      [17.6, 8.8],
      [16, 11],
      [13, 12.3],
      [9.6, 12.4],
      [7, 13.4],
      [4.4, 13.2],
      [2, 15],
      [-2, 15.6],
    ];
    const spine = rough(bed, random, { closed: false, step: 1.4, amount: 0.2 }).concat([
      [-2, 15.6],
    ]);
    const bank = (side: number) =>
      spine.map(([x, y], index): Point => {
        const [ax, ay] = spine[Math.max(0, index - 1)]!;
        const [bx, by] = spine[Math.min(spine.length - 1, index + 1)]!;
        const long = Math.hypot(bx - ax, by - ay) || 1;
        const wide = 0.42 + Math.min(0.3, index * 0.02);
        return [x - ((by - ay) / long) * wide * side, y + ((bx - ax) / long) * wide * side];
      });
    const stream = curve([...bank(1), ...bank(-1).reverse()], true);
    canvas.add(t.stroke(stream, '#4f4334', 0.5, 'opacity="0.7"'));
    water(canvas, stream, { deep: '#2c6a78', foam: 0.55 });
    canvas.sunken(all, 0.9, 0.7);

    canvas.raised([
      gangway([16.2, 8.7], [18.5, 10.2], random, 1),
      gangway([5.2, 12.1], [5.6, 14.5], random, 1),
      // The hall: a fire, stolen goods and places to sleep.
      t.campfire(20.4, 8.4, random),
      ...(
        [
          [15.6, 5.6, 30],
          [16.2, 7, 75],
          [23.6, 9.4, -40],
          [22, 10.6, 10],
        ] as const
      ).map(([x, y, turn]) =>
        t.turned(
          x,
          y,
          turn,
          t.inked(
            curve(
              [
                [-0.65, -0.35],
                [0.6, -0.4],
                [0.7, 0.3],
                [-0.6, 0.4],
              ],
              true,
            ),
            '#a08355',
            0.04,
          ),
        ),
      ),
      t.barrel(23.4, 3.9),
      t.barrel(24.1, 4.6),
      t.barrel(24.3, 5.5, 0.3),
      t.crate(17.4, 3.5, 0.85, 12),
      t.crate(18.4, 3.3, 0.7, -8),
      t.sack(16.6, 4.1, random),
      t.sack(19.2, 3.6, random),
      t.stool(19.4, 9.2),
      t.stool(21.6, 9),
      t.stool(20.6, 7.3),
      t.bones(18.7, 8.1, random),
      // The pen of the stolen animals, with a fence, straw and a trough.
      t.inked(curve(ring([12.6, 19.2], 0.9, 12, random, 0.2), true), '#8d7444', 0.04),
      t.stroke(
        line([
          [11, 15.2],
          [14, 15.2],
        ]),
        '#6b4a2c',
        0.1,
      ),
      ...[11.1, 11.8, 12.5, 13.2, 13.9].map((x) => t.inked(circle(x, 15.2, 0.12), '#6b4a2c', 0.03)),
      t.inked(rect(13.2, 17.3, 1.3, 0.5), '#8a5f39', 0.045),
      t.inked(rect(13.32, 17.4, 1.06, 0.3), '#3f7f8c', 0.02),
      // The cages.
      t.bars([18, 17.6], [20.4, 17.4]),
      t.bars([20.4, 17.4], [20.6, 20.9]),
      t.bars([20.4, 17.4], [23.4, 17.6]),
      t.table(22.8, 15.6, 1.4, 0.8, random, { degrees: 14 }),
      t.stool(21.8, 15.4),
      t.bones(23.4, 19.8, random),
      t.sack(18.6, 20, random, '#b9b3a4'),
      // The court of the king: half a barrel with a cushion is a throne.
      t.inked(circle(29.5, 6.5, 0.62), '#6d4526', 0.06),
      t.inked(circle(29.5, 6.5, 0.44), '#8c3b35', 0.03),
      t.rug(28.3, 7.2, 2.4, 3, '#6d4f7a'),
      t.bed(31.1, 7.2, 90, { cloth: '#8a5b3c', width: 1.3, length: 2.1 }),
      t.chest(31.2, 9.6, 90),
      t.table(28.2, 11.6, 1.6, 1, random, { degrees: -10 }),
      t.stool(27.6, 10.6),
      t.barrel(30.6, 12, 0.38),
      t.crate(29.6, 5.1, 0.8, 10),
      t.sack(30.6, 5.4, random),
      t.coins(31, 10.6, 0.4, random, 16),
      ...(
        [
          [9.9, 10.9],
          [15.2, 9.9],
          [21.4, 2.95],
          [24.4, 7],
          [18, 15.6],
          [27.2, 8.6],
          [30, 13],
        ] as const
      ).map(([x, y]) => t.torch(x, y)),
      ...(
        [
          [14.6, 13.4],
          [16, 5],
          [24.4, 10],
          [19, 11.4],
          [22.4, 20.2],
          [24.4, 15.6],
          [27, 6.4],
          [31.6, 11.4],
          [14, 19.8],
        ] as const
      ).map(([x, y]) => t.rock(x, y, random.between(0.25, 0.45), random)),
    ]);

    // The woods, thinner around the mouth.
    const clearing: Point[] = [
      [3.4, 9.4],
      [8.6, 8.4],
      [11, 8.6],
      [11, 16],
      [8, 16.6],
      [3, 17],
      [-1, 17],
      [-1, 12.6],
    ];
    const trees = scattered(random, 34, [-0.5, -0.5, 13, 25], {
      without: [clearing, foot],
      apart: 1.7,
    });
    canvas.add(
      ...scattered(random, 150, [0, 0, 12, 24], { without: [foot], apart: 0.4 }).map((at) =>
        t.grassTuft(...at, random, random.pick(['#50652f', '#6e7f3a', '#3f5628'])),
      ),
    );
    canvas.raised(
      [
        t.rock(7.2, 9.4, 0.7, random),
        t.rock(6.6, 16.2, 0.55, random),
        t.rock(3, 12.2, 0.4, random),
        t.inked(rect(6.2, 10.4, 1.6, 0.16), '#6b4527', 0.03),
        t.stroke(
          line([
            [2, 10.6],
            [2.8, 11.2],
          ]),
          '#6b4527',
          0.12,
        ),
      ],
      0.2,
    );
    canvas.raised(
      [
        ...trees.map((at) => t.tree(...at, random.between(0.9, 1.6), random)),
        ...scattered(random, 9, [0, 7, 9, 11], { without: [foot], apart: 1.6 })
          .filter((at) => !inside(at, clearing) || random() < 0.4)
          .map((at) => t.bush(...at, random.between(0.3, 0.55), random)),
      ],
      0.45,
      0.5,
    );

    canvas.darkness('#4d4f74', 0.72, [
      [2, 12, 13, 0.95],
      [20.4, 8, 7, 0.95],
      [12, 12.4, 5, 0.6],
      [21, 17, 5, 0.75],
      [29.4, 9, 5, 0.85],
      [12.8, 18, 3.4, 0.4],
      [28.6, 15, 3, 0.4],
    ]);
    canvas.glow(20.4, 8.4, 5.5, '#ffa64a', 0.65);
    for (const [x, y] of [
      [9.9, 10.9],
      [15.2, 9.9],
      [21.4, 2.95],
      [24.4, 7],
      [18, 15.6],
      [27.2, 8.6],
      [30, 13],
    ] as const) {
      canvas.glow(x, y, 2.6, '#ffb45a', 0.4);
    }
  },
};
