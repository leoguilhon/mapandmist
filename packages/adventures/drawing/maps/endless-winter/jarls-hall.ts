import type { MapDrawing } from '../../canvas.ts';
import { scattered } from '../../scenery.ts';
import { circle, curve, line, polygon, randomFrom, rect, ring, type Point } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

/** A pillar of ice as wide as a cart. */
const icePillar = (x: number, y: number, radius: number) =>
  t.inked(circle(x, y, radius), '#6fa3b9', 0.07) +
  t.fill(circle(x - radius * 0.1, y - radius * 0.12, radius * 0.78), '#a9d6e6') +
  t.fill(circle(x - radius * 0.22, y - radius * 0.26, radius * 0.42), '#e8f7fc', 'opacity="0.8"');

/** The hall of a giant on top of a glacier, open to the sky where he blows his horn. */
export const jarlsHall: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(743);
    // Outside, the night and the drop.
    canvas.ground(
      canvas.everything,
      '#26405c',
      { frequency: 0.12, octaves: 3, color: '#101d30', amount: 0.85 },
      { frequency: [0.2, 0.9], octaves: 3, color: '#8fb2cc', amount: 0.35, contrast: 5 },
    );
    const plateau = curve(
      w.roughLine(
        [
          [-3, -3],
          [30, -3],
          [32.6, 1],
          [34.4, 5],
          [33.4, 9],
          [35, 12],
          [33.6, 16],
          [34.2, 19.6],
          [31.4, 23],
          [30, 27],
          [-3, 27],
        ],
        random,
        0.35,
      ),
      true,
    );
    canvas.add(t.stroke(plateau, '#6d93ad', 1.8, 'opacity="0.5"'));
    w.snow(canvas, plateau);
    canvas.add(t.stroke(plateau, '#f4fafc', 0.35), t.stroke(plateau, t.INK, 0.06));

    const hall = rect(1.6, 2.4, 23.4, 19.2);
    canvas.add(`<g clip-path="${canvas.clip(hall)}">`);
    const slab = 3.2;
    for (let x = 1.6; x < 25; x += slab) {
      for (let y = 2.4; y < 21.6; y += slab) {
        canvas.add(
          t.fill(
            rect(x + 0.04, y + 0.04, slab - 0.08, slab - 0.08),
            t.blend('#8fa6b2', random() < 0.5 ? '#51697a' : '#c9dde6', random() * 0.4),
            `stroke="#22303a" stroke-width="0.09"`,
          ),
        );
      }
    }
    canvas.add('</g>');
    canvas.roughen(
      hall,
      { frequency: 0.25, octaves: 3, color: '#dff0f7', amount: 0.5, contrast: 4 },
      { frequency: 1.2, color: '#2f4a5a', amount: 0.35, contrast: 5 },
    );
    canvas.add(
      `<g clip-path="${canvas.clip(hall)}">${scattered(random, 9, [3, 4, 20, 16], { apart: 4 })
        .map((at) => w.cracks(at, random.between(1, 2), random))
        .join('')}</g>`,
    );
    canvas.add(t.rug(6, 10.2, 13.4, 3.6, '#3c5478'));
    canvas.sunken(hall, 0.9, 0.6);

    canvas.raised(
      [
        // Two tables that one walks under, not around, with benches like fallen trees.
        t.table(11, 6.2, 9, 2.4, random, { color: '#7d5a3a' }),
        t.table(11, 17.8, 9, 2.4, random, { color: '#7d5a3a' }),
        t.table(11, 8.2, 8, 0.7, random, { color: '#6b4a2c' }),
        t.table(11, 15.8, 8, 0.7, random, { color: '#6b4a2c' }),
      ],
      0.45,
      0.7,
    );
    canvas.raised([
      ...(
        [
          [8, 6],
          [11.6, 6.4],
          [14, 5.8],
          [8.6, 17.6],
          [12.4, 18],
        ] as const
      ).map(
        ([x, y]) =>
          t.inked(circle(x, y, 0.52), '#aab4ba', 0.05) +
          t.inked(circle(x, y, 0.36), '#d3dadd', 0.02),
      ),
      t.bones(8, 6, random),
      t.bones(12.4, 18, random),
      t.inked(circle(9.8, 5.7, 0.42), '#6b4527', 0.06),
      t.inked(circle(9.8, 5.7, 0.3), '#d9a441', 0.03),
      t.inked(circle(10.4, 18.2, 0.42), '#6b4527', 0.06),
      // A fire that gives light and takes warmth.
      t.inked(circle(21, 6, 1.35), '#5c6a72', 0.07),
      t.inked(circle(21, 6, 1.02), '#1d2b36', 0.04),
      t.fill(curve(ring([21, 6], 0.8, 13, random, 0.32), true), '#4f9fce'),
      t.fill(curve(ring([21, 6], 0.45, 9, random, 0.32), true), '#c9f1ff'),
      // The high seat.
      t.inked(rect(20.6, 9.8, 3.8, 4.4), '#7f9aa8', 0.07),
      t.inked(rect(20.9, 10.1, 3.4, 3.8), '#a4bfcb', 0.04),
      t.inked(rect(21.8, 10.7, 2.2, 2.6), '#5d4631', 0.07),
      t.inked(rect(21.9, 10.9, 1.7, 2.2), '#d7dde0', 0.04),
      t.inked(
        polygon([
          [23.6, 10.4],
          [24.4, 10.2],
          [24.4, 13.8],
          [23.6, 13.6],
        ]),
        '#4a3624',
        0.05,
      ),
      // What he keeps because others wanted it.
      t.chest(20, 19.2),
      t.chest(21.6, 19.8, -14),
      t.coins(20.8, 18.6, 1, random, 40),
      t.barrel(23.6, 19.6, 0.5),
      t.barrel(23.7, 18.2, 0.5),
      t.crate(18.4, 20.4, 1, 8),
    ]);
    const stone = { color: '#8fa9b6', width: 0.95, blocks: 1.5 };
    canvas.raised(
      [
        t.wall(
          line([
            [1.6, 9.8],
            [1.6, 2.4],
            [25, 2.4],
            [25, 9],
          ]),
          stone,
        ),
        t.wall(
          line([
            [25, 15],
            [25, 21.6],
            [1.6, 21.6],
            [1.6, 14.2],
          ]),
          stone,
        ),
        ...(
          [
            [5.2, 4.4],
            [16.8, 4.4],
            [5.2, 19.6],
            [16.8, 19.6],
            [17.6, 9.2],
            [17.6, 14.8],
            [4.8, 9.2],
            [4.8, 14.8],
          ] as const
        ).map(([x, y]) => icePillar(x, y, 0.72)),
        icePillar(25, 8.9, 0.8),
        icePillar(25, 15.1, 0.8),
        t.banner(11, 3, 0, '#3c5478'),
        t.banner(13, 3, 0, '#6b7f8a'),
        t.banner(11, 21, 180, '#3c5478'),
        t.banner(13, 21, 180, '#6b7f8a'),
      ],
      0.35,
      0.6,
    );
    canvas.raised([t.steps([1.4, 12, 3.6, 2.2], -90, { count: 3, color: '#bcd3dd' })], 0.2, 0.5);

    // The terrace, with the frame the horn hangs from.
    canvas.add(
      w.cracks([28.6, 6], 2, random, '#8fb2c4'),
      w.cracks([29.4, 17.6], 2.2, random, '#8fb2c4'),
    );
    canvas.raised(
      [
        ...(
          [
            [26.8, 3.4, 0.9],
            [31, 3.6, 0.8],
            [27, 20.4, 1],
            [31.4, 19.4, 0.8],
            [32.6, 15.4, 0.6],
            [32.4, 7.6, 0.6],
          ] as const
        ).map(([x, y, size]) => w.shards(x, y, size, random)),
        w.drift(26.4, 5.6, 0.7, 1.6, random),
        w.drift(26.6, 18, 0.8, 1.5, random),
        t.inked(circle(30.8, 9.8, 0.32), '#5e3f26', 0.05),
        t.inked(circle(30.8, 14.2, 0.32), '#5e3f26', 0.05),
        t.inked(rect(30.65, 9.8, 0.3, 4.4), '#7a5433', 0.05),
        t.inked(
          curve(
            [
              [31, 10.6],
              [32, 11],
              [32.3, 12.2],
              [31.9, 13.4],
              [31.2, 13.8],
              [31, 13.4],
              [31.5, 12.9],
              [31.7, 12.1],
              [31.4, 11.4],
              [30.9, 11.1],
            ] as Point[],
            true,
          ),
          '#ded2b4',
          0.06,
        ),
        t.stroke(
          line([
            [31.35, 11.1],
            [31.9, 10.9],
          ]),
          '#b98a2e',
          0.12,
        ),
        t.stroke(
          line([
            [31.4, 13.2],
            [31.9, 13.5],
          ]),
          '#b98a2e',
          0.12,
        ),
      ],
      0.3,
      0.6,
    );
    canvas.darkness('#34508c', 0.6, [
      [4, 12, 6, 0.8],
      [12, 12, 9, 0.9],
      [21, 7, 7, 0.9],
      [22, 13, 6, 0.8],
      [30, 12, 7.6, 0.98],
    ]);
    canvas.glow(21, 6, 6, '#7fd0f5', 0.55);
    canvas.glow(30.6, 12, 6, '#e4f2ff', 0.4);
    canvas.glow(20.8, 19, 2.6, '#ffd36b', 0.35);
    canvas.glow(2, 12, 3.4, '#9fe0f5', 0.35);
  },
};
