import type { MapDrawing } from '../../canvas.ts';
import { scattered } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  randomFrom,
  rect,
  ring,
  rough,
  type Point,
  type Random,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

const cave = (corners: readonly Point[], random: Random) =>
  curve(rough(corners, random, { step: 1, amount: 0.2 }), true);

/** The cellars of a giant: tunnels in a glacier, with all he keeps cold there. */
export const glacierCaves: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(631);
    const mouth = cave(
      [
        [-2, 9.4],
        [3, 9],
        [6.4, 7.6],
        [9.4, 8.6],
        [9.8, 12],
        [8.6, 14.6],
        [4.6, 15],
        [-2, 14.4],
      ],
      random,
    );
    const spine = cave(
      [
        [9, 10.2],
        [13, 9.6],
        [17, 10],
        [21, 9.4],
        [25, 9.8],
        [29, 9.6],
        [29.4, 12.4],
        [25, 12.8],
        [21, 12.6],
        [17, 13],
        [13, 12.8],
        [9, 13],
      ],
      random,
    );
    const kennel = cave(
      [
        [11, 1.6],
        [16, 1.2],
        [19, 2.6],
        [19, 6],
        [16.4, 7.4],
        [16, 10.4],
        [13.8, 10.4],
        [13.4, 7.4],
        [10.6, 6],
      ],
      random,
    );
    const pantry = cave(
      [
        [12.6, 15.6],
        [14, 15],
        [14.2, 12.4],
        [16.4, 12.4],
        [16.6, 15],
        [20, 15.8],
        [20.6, 19],
        [18.4, 21.8],
        [13.6, 22],
        [11.4, 19.4],
      ],
      random,
    );
    const pen = cave(
      [
        [23.4, 14.6],
        [25.4, 14.4],
        [25.6, 12.2],
        [27.8, 12.2],
        [28, 14.4],
        [32.6, 15],
        [34.4, 18],
        [32.8, 21.8],
        [27.6, 22.6],
        [23.4, 21.2],
        [22.2, 17.8],
      ],
      random,
    );
    const cells = cave(
      [
        [22.4, 2.2],
        [27.4, 1.6],
        [29.2, 3.6],
        [28.4, 6.4],
        [26.4, 7.2],
        [26.2, 10.2],
        [24, 10.2],
        [23.8, 7],
        [21.8, 5.4],
      ],
      random,
    );
    const stair = cave(
      [
        [28.6, 9.4],
        [31.6, 8],
        [34.4, 8.8],
        [34.8, 12.4],
        [32, 13.4],
        [28.6, 12.6],
      ],
      random,
    );
    const all = w.iceCaves(canvas, [mouth, spine, kennel, pantry, pen, cells, stair]);

    // The trail everything heavy was dragged along.
    const clip = canvas.clip(all);
    canvas.add(
      `<g clip-path="${clip}">${t.stroke(
        curve([
          [-1, 11.8],
          [6, 11.6],
          [13, 11.3],
          [21, 11.1],
          [31, 10.8],
        ]),
        '#5f8395',
        1.5,
        'opacity="0.35"',
      )}${w.sledTracks([
        [-1, 11.8],
        [6, 11.6],
        [13, 11.3],
        [21, 11.1],
        [28, 11],
      ])}` +
        scattered(random, 16, [2, 2, 32, 20], { apart: 3.4 })
          .map((at) => w.cracks(at, random.between(0.7, 1.6), random))
          .join('') +
        '</g>',
    );
    canvas.sunken(all, 0.9, 0.55);

    canvas.raised([
      // The gate, made for somebody three times as tall.
      t.inked(rect(9.1, 9.4, 0.5, 1), '#5e3f26', 0.05),
      t.inked(rect(9.1, 12.8, 0.5, 1), '#5e3f26', 0.05),
      t.turned(9.35, 10.2, 62, t.inked(rect(0, -0.14, 2.3, 0.28), '#7a4c2a', 0.05)),
      t.campfire(5.6, 9.4, random),
      t.stool(4.4, 9.8, 0.4),
      t.stool(6.8, 9.9, 0.4),
      t.bones(7.6, 13.6, random),
      ...(
        [
          [2.4, 9.8, 0.6],
          [2, 14, 0.7],
          [8.6, 8.8, 0.5],
        ] as const
      ).map(([x, y, size]) => w.shards(x, y, size, random)),
      // The kennel.
      t.inked(curve(ring([12.6, 3.6], 1.1, 12, random, 0.2), true), '#a69a72', 0.04),
      t.inked(curve(ring([17, 3.4], 1.1, 12, random, 0.2), true), '#a69a72', 0.04),
      t.bones(15, 2.6, random),
      t.bones(14.6, 5.4, random),
      t.bones(17.4, 5.6, random),
      t.bones(12.2, 5.4, random),
      t.stroke(
        line([
          [15, 1.9],
          [14.4, 3],
          [14.8, 3.8],
        ]),
        '#4a4d55',
        0.08,
      ),
      // The kitchen: a pot for a whole cow, and shelves cut out of the ice.
      t.inked(circle(17.6, 18.8, 1.15), '#3f4349', 0.08),
      t.inked(circle(17.6, 18.8, 0.92), '#8a5a2c', 0.04),
      t.fill(circle(17.2, 18.5, 0.2), '#d9a05a'),
      t.fill(circle(17.9, 19.1, 0.24), '#a8c46a'),
      t.table(13.6, 19.8, 1.4, 3, random),
      t.stool(15.2, 19.8, 0.4),
      t.barrel(19.6, 16.8, 0.42),
      t.barrel(19.7, 17.9, 0.42),
      t.crate(12.7, 16.8, 0.8, 9),
      t.sack(18.9, 21, random),
      t.sack(18, 21.4, random),
      t.bones(14.4, 21.4, random),
      t.stroke(
        line([
          [16, 15.6],
          [15.2, 16.2],
          [14.8, 16.9],
        ]),
        '#4a4d55',
        0.09,
      ),
      // The pen, behind a fence of tree trunks.
      ...[25.2, 26, 26.8, 27.6].map((x) => t.inked(circle(x, 14.6, 0.24), '#6b4a2c', 0.05)),
      t.stroke(
        line([
          [25, 14.6],
          [27.9, 14.6],
        ]),
        '#6b4a2c',
        0.14,
      ),
      t.inked(curve(ring([31.4, 18.6], 1.5, 13, random, 0.18), true), '#b99a52', 0.05),
      t.inked(rect(23.6, 18.6, 0.8, 2.2), '#6b4527', 0.05),
      t.inked(rect(23.75, 18.75, 0.5, 1.9), '#c9a95e', 0.02),
      t.rock(33.2, 16.4, 0.5, random, '#7fa3b4'),
      // People in the ice, for later.
      t.bars([22.6, 4.8], [28.4, 4.4]),
      t.bed(23.8, 3.3, 90, { width: 0.7, length: 1.5, cloth: '#6e7681' }),
      t.bed(26.6, 2.7, 90, { width: 0.7, length: 1.5, cloth: '#6e7681' }),
      t.stool(27, 5.4),
      t.table(24.6, 6.2, 1.2, 0.7, random, { degrees: -8 }),
      ...(
        [
          [10.6, 12.8, 0.45],
          [20.6, 9.6, 0.5],
          [28.4, 13, 0.4],
          [22.6, 12.5, 0.5],
        ] as const
      ).map(([x, y, size]) => w.shards(x, y, size, random)),
      ...(
        [
          [12.4, 9.7],
          [18.6, 13],
          [23.4, 9.6],
          [16.4, 14.7],
          [30.2, 8.6],
          [26.7, 6.4],
        ] as const
      ).map(([x, y]) => t.torch(x, y)),
    ]);
    // Steps as high as a person's chest.
    canvas.raised([t.steps([31.6, 10.8, 3, 3], -90, { count: 4, color: '#cfe4ec' })], 0.25, 0.6);

    canvas.darkness('#33538a', 0.66, [
      [3.6, 11.6, 7, 0.95],
      [15, 11.4, 6, 0.8],
      [15, 4, 5, 0.75],
      [16.4, 18.4, 5.4, 0.85],
      [25.4, 5, 5, 0.75],
      [28.4, 18.4, 6.4, 0.8],
      [24, 11, 5, 0.75],
      [32, 10.8, 4.6, 0.95],
    ]);
    canvas.glow(5.6, 9.4, 4.4, '#ffa64a', 0.55);
    canvas.glow(17.6, 18.8, 3.8, '#ff9a4a', 0.45);
    canvas.glow(33.6, 10.8, 4, '#e6f3ff', 0.45);
    for (const [x, y] of [
      [12.4, 9.7],
      [18.6, 13],
      [23.4, 9.6],
      [16.4, 14.7],
      [26.7, 6.4],
    ] as const)
      canvas.glow(x, y, 2.6, '#9fe0f5', 0.45);
  },
};
