import type { MapDrawing } from '../../canvas.ts';
import { scattered } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  polygon,
  randomFrom,
  rect,
  rough,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as d from './things.ts';

const HALL: Point = [16, 12];
const REACH = 7.4;
const BOOKS: Point = [28, 12];
/** Where the stands are: dawn, noon, dusk and midnight. */
const STANDS = [
  [20.4, 7.6],
  [20.4, 16.4],
  [11.6, 16.4],
  [11.6, 7.6],
] as const;

/** A tower on a peak above the clouds, built to measure the day. */
export const observatory: MapDrawing = {
  columns: 34,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(523);
    // Clouds, seen from above.
    canvas.ground(
      canvas.everything,
      '#54618c',
      { frequency: 0.1, octaves: 4, color: '#d9b7b4', amount: 0.9, contrast: 4 },
      { frequency: 0.22, octaves: 4, color: '#f2dcc6', amount: 0.55, contrast: 5 },
      { frequency: 0.16, octaves: 3, color: '#38406b', amount: 0.55, contrast: 4 },
    );
    const summit: Point[] = [
      [3, 8.2],
      [7, 6.2],
      [9.4, 2.6],
      [15, 1.2],
      [21.4, 2],
      [25, 5],
      [30, 5.4],
      [33, 8.4],
      [33.4, 14.4],
      [31, 18.4],
      [25, 19],
      [21.6, 22],
      [15, 22.8],
      [9.6, 21],
      [6.8, 17.4],
      [3, 16],
      [1.6, 12],
    ];
    const cliff = curve(rough(summit, random, { step: 1.1, amount: 0.35 }), true);
    canvas.raised(
      [
        (
          [
            [3, '#3a3450'],
            [2.2, '#51455c'],
            [1.4, '#72605f'],
            [0.7, '#9c8063'],
          ] as const
        )
          .map(
            ([wide, color]) =>
              t.stroke(cliff, t.blend(color, '#15121c', 0.5), wide + 0.1) +
              t.stroke(cliff, color, wide) +
              t.stroke(
                cliff,
                t.blend(color, '#ffe0c0', 0.25),
                wide,
                'stroke-dasharray="0.6 1.2 1.5 0.7" opacity="0.4"',
              ),
          )
          .join(''),
      ],
      1,
      0.6,
    );
    canvas.add(`<path d="${cliff}" fill="#b29468" stroke="${t.INK}" stroke-width="0.1"/>`);
    canvas.ground(
      cliff,
      '#b0936a',
      { frequency: 0.25, octaves: 3, color: '#7d6350', amount: 0.75 },
      { frequency: 0.6, color: '#d8bd8c', amount: 0.4 },
      { frequency: 5, octaves: 2, color: '#4a392f', amount: 0.4, contrast: 4 },
    );
    canvas.add(
      ...scattered(random, 70, [2, 2, 31, 20], { within: summit, apart: 0.9 }).map((at) =>
        t.rock(...at, random.between(0.06, 0.18), random, '#a58a66'),
      ),
    );

    // The last of a thousand and one steps.
    canvas.raised(
      [
        t.steps([3.4, 12, 2.6, 5.6], 90, { count: 14, color: '#c9ad7d' }),
        t.inked(circle(5.8, 12, 2.4), '#c2a678', 0.08),
      ],
      0.35,
    );
    canvas.add(
      `<g clip-path="${canvas.clip(circle(5.8, 12, 2.3))}">${t.flagstones([3, 9, 6, 6], random, { color: '#cbb083' })}</g>`,
      t.stroke(circle(5.8, 12, 1.5), '#8a6a3c', 0.05, 'opacity="0.7"'),
    );

    const hall = circle(...HALL, REACH);
    const books = circle(...BOOKS, 4);
    const passage = rect(22.8, 11, 2, 2);
    const porch = rect(7.6, 10.9, 1.6, 2.2);
    const floors = hall + books + passage + porch;
    canvas.add(
      `<g clip-path="${canvas.clip(hall)}">${t.flagstones([8, 4, 16, 16], random, { color: '#c8b48e', cracked: 0.14 })}</g>`,
      `<g clip-path="${canvas.clip(books)}">${t.flagstones([23, 7, 10, 10], random, { color: '#8a8a96', cracked: 0.25 })}</g>`,
      `<g clip-path="${canvas.clip(passage + porch)}">${t.flagstones([7, 10, 19, 4], random, { color: '#b7a27c' })}</g>`,
    );
    canvas.roughen(
      floors,
      { frequency: 0.25, color: '#4a4258', amount: 0.45 },
      { frequency: 1.4, color: '#2b2328', amount: 0.25, contrast: 5 },
    );
    // A dial as wide as the hall: twelve hours, laid in brass and blue stone.
    canvas.add(
      t.stroke(circle(...HALL, 5.9), '#3a5476', 0.7, 'opacity="0.75"'),
      t.stroke(circle(...HALL, 6.26), '#d9ae52', 0.07),
      t.stroke(circle(...HALL, 5.54), '#d9ae52', 0.07),
      t.stroke(circle(...HALL, 3), '#d9ae52', 0.05, 'opacity="0.8"'),
      ...Array.from({ length: 12 }, (_, index) => {
        const at = (index / 12) * Math.PI * 2;
        const long = index % 3 === 0;
        return (
          t.fill(
            polygon([
              onCircle(HALL, 3.1, at - 0.05),
              onCircle(HALL, long ? 5.4 : 4.6, at),
              onCircle(HALL, 3.1, at + 0.05),
            ]),
            '#d9ae52',
            'opacity="0.8"',
          ) + t.inked(circle(...onCircle(HALL, 5.9, at), long ? 0.24 : 0.14), '#f0cd74', 0.03)
        );
      }),
    );
    canvas.sunken(floors, 0.8, 0.65);

    canvas.raised(
      [
        t.wall(
          curve(
            Array.from({ length: 30 }, (_, index) =>
              onCircle(HALL, REACH + 0.25, Math.PI * 0.045 + (index / 29) * Math.PI * 0.91),
            ),
          ),
          { color: '#c6ae84', width: 0.75, blocks: 0.8 },
        ),
        t.wall(
          curve(
            Array.from({ length: 22 }, (_, index) =>
              onCircle(HALL, REACH + 0.25, Math.PI * 1.045 + (index / 21) * Math.PI * 0.697),
            ),
          ),
          { color: '#c6ae84', width: 0.75, blocks: 0.8 },
        ),
        t.wall(
          curve(
            Array.from({ length: 6 }, (_, index) =>
              onCircle(HALL, REACH + 0.25, Math.PI * 1.792 + (index / 5) * Math.PI * 0.163),
            ),
          ),
          { color: '#c6ae84', width: 0.75, blocks: 0.8 },
        ),
        t.wall(
          curve(
            Array.from({ length: 30 }, (_, index) =>
              onCircle(BOOKS, 4.25, Math.PI * 1.08 + (index / 29) * Math.PI * 1.84),
            ),
          ),
          { color: '#a89a8a', width: 0.6, blocks: 0.7 },
        ),
        ...[10.9, 13.1].map((y) =>
          t.wall(
            line([
              [22.9, y],
              [24.3, y],
            ]),
            { color: '#b7a27c', width: 0.4 },
          ),
        ),
        ...[10.7, 13.3].map((y) =>
          t.wall(
            line([
              [7.5, y],
              [8.9, y],
            ]),
            { color: '#c6ae84', width: 0.5 },
          ),
        ),
        t.door(8.5, 12, 90, 2.1, '#8a5f39'),
        t.door(23.7, 12, 90, 1.8, '#5d4a42'),
      ],
      0.35,
      0.65,
    );

    canvas.raised([
      // Two pillars at the end of the stairs, for someone large to lie between.
      d.column(5.4, 8.9, 0.5, random),
      d.column(5.4, 15.1, 0.5, random),
      // The eye of the tower.
      t.inked(circle(...HALL, 1.7), '#a88a5c', 0.07),
      t.inked(circle(...HALL, 1.35), '#6d5236', 0.05),
      t.inked(circle(...HALL, 1.12), '#d9ae52', 0.05),
      t.inked(circle(...HALL, 0.95), '#9fd0d8', 0.03),
      t.fill(circle(15.7, 11.6, 0.36), '#eefaf6', 'opacity="0.7"'),
      ...[45, 135, 225, 315].map((turn) =>
        t.turned(...HALL, turn, t.inked(rect(1.25, -0.12, 0.8, 0.24), '#b98a3c', 0.035)),
      ),
      // The mirrors, and the stand that has none.
      d.mirror(...STANDS[0], 135),
      d.mirror(...STANDS[1], 160),
      d.mirror(...STANDS[2], 250),
      d.mirror(...STANDS[3], 0, { broken: true }),
      // Four who look down from the walls.
      t.statue(16, 5.4, 0, '#97909a'),
      t.statue(16, 18.6, 180, '#97909a'),
      t.statue(12.6, 5.6, -20, '#97909a'),
      t.statue(19.4, 18.4, 160, '#97909a'),
      t.table(10.2, 10, 1.7, 0.8, random, { degrees: 90 }),
      t.inked(rect(9.95, 9.5, 0.5, 0.9), '#e6d2a4', 0.02),
      t.rock(13.6, 18, 0.25, random, '#a89a8a'),
      t.rock(9.7, 14, 0.2, random, '#a89a8a'),
      // Books, and nobody to read them.
      ...[-62, -30, 30, 62, 94, 266, 234, 126].map((turn) => {
        const at = (turn * Math.PI) / 180;
        const [x, y] = onCircle(BOOKS, 3.45, at);
        return t.bookshelf(x, y, 1.65, turn + 90, random);
      }),
      t.table(28.2, 12, 1.5, 1.5, random, { degrees: 20, color: '#6d4a32' }),
      t.inked(rect(27.7, 11.6, 0.7, 0.5), '#e6d2a4', 0.02),
      t.stool(27, 12.9),
      t.stool(29.4, 11.2),
      t.bookshelf(27.2, 14.2, 1.7, 12, random),
      t.inked(rect(29.4, 13.4, 0.5, 0.35), '#7b2f2a', 0.02, 'transform="rotate(20 29.6 13.5)"'),
      t.inked(rect(26.2, 10.4, 0.5, 0.35), '#40466e', 0.02, 'transform="rotate(-30 26.4 10.5)"'),
    ]);
    // Instruments under the open sky.
    canvas.raised(
      [
        t.stroke(circle(13, 21.3, 0.62), '#b98a3c', 0.1),
        t.stroke(circle(13, 21.3, 0.38), '#d9ae52', 0.07),
        t.rock(8.4, 4.9, 0.6, random, '#a58a66'),
        t.rock(24.9, 7, 0.7, random, '#a58a66'),
        t.rock(24.4, 17.4, 0.55, random, '#a58a66'),
        t.rock(7.8, 17.8, 0.5, random, '#a58a66'),
        t.rock(31.4, 16.8, 0.45, random, '#a58a66'),
      ],
      0.25,
    );

    canvas.darkness('#4a4a86', 0.6, [
      [16, 12, 10, 0.92],
      [5.6, 12, 6, 0.9],
      [21.4, 6.6, 6, 0.9],
      [28, 12, 4.4, 0.35],
      [30, 3, 12, 0.55],
      [2, 12, 7, 0.6],
    ]);
    // The first light comes in through a slit and goes as far as the first mirror.
    d.beam(
      canvas,
      [
        [36, -0.67],
        [20.4, 7.6],
      ],
      0.42,
      0.75,
    );
    canvas.glow(20.4, 7.6, 2.6, '#ffe6a0', 0.6);
    canvas.glow(16, 12, 2.6, '#bfeaf0', 0.35);
    canvas.glow(28, 1, 9, '#ffc58a', 0.35);
    canvas.glow(5.4, 8.9, 2.4, '#ffb45a', 0.4);
    canvas.glow(5.4, 15.1, 2.4, '#ffb45a', 0.4);
  },
};
