import type { MapDrawing } from '../../canvas.ts';
import { paved, water } from '../../scenery.ts';
import { circle, line, randomFrom, rect } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as c from './things.ts';

const INN = [2, 7.5, 11, 9] as const;
const HOUSE = [15, 17.2, 7, 4.2] as const;
const FOUNTAIN = [20.5, 10.4] as const;
/** Where the street ends and the canal begins. */
const QUAY = 27.6;
const BRIDGE = [12.6, 3.2] as const;

const LAMPS = [
  [14.4, 6.2],
  [26.3, 6],
  [26.3, 11.4],
  [14.4, 15.6],
  [23.2, 16.6],
] as const;

/** An inn on a square, at an hour when only the lamps are awake. */
export const gooseSquare: MapDrawing = {
  columns: 32,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(1313);
    c.cobbles(canvas, canvas.everything, random);

    const canal = rect(QUAY, -1, 6, 24);
    water(canvas, canal, { deep: '#263f52', dark: '#15242f', light: '#6d94a3', foam: 0.25 });
    const [from, wide] = BRIDGE;
    paved(canvas, [QUAY - 0.4, from, 6, wide], random, { color: '#85858b' });
    const stone = { color: '#8d8a88', width: 0.42 };
    canvas.raised(
      [
        t.wall(
          line([
            [QUAY, -1],
            [QUAY, from],
            [33, from],
          ]),
          stone,
        ),
        t.wall(
          line([
            [33, from + wide],
            [QUAY, from + wide],
            [QUAY, 23],
          ]),
          stone,
        ),
      ],
      0.2,
      0.55,
    );

    // The houses around the square, seen from above.
    canvas.raised(
      [
        c.roof([-0.6, -0.6, 9.6, 6], random, { color: '#5a4148' }),
        c.roof([10.4, -0.6, 7.4, 4.9], random, { color: '#4a4f5e' }),
        c.roof([19.2, -0.6, 7.2, 4.4], random, { color: '#634537' }),
        c.roof([-0.6, 18.4, 13.4, 4.2], random, { color: '#4d4552' }),
        c.roof([23.6, 18, 3.3, 4.6], random, { color: '#5a4148' }),
      ],
      0.45,
      0.65,
    );

    // The inn: the common room, the kitchen and one room to let.
    const [left, top, , height] = INN;
    canvas.add(
      t.planks([5.5, top, 7.5, height], random, { color: '#8f6647' }),
      `<g clip-path="${canvas.clip(rect(left, top, 3.5, 4.8))}">${t.flagstones([2, 7, 4, 6], random, { color: '#97908a' })}</g>`,
      t.planks([left, 12.3, 3.5, 4.2], random, { color: '#7f5d44', along: 'y' }),
    );
    canvas.sunken(rect(...INN), 0.55, 0.55);
    canvas.add(t.rug(8.2, 11.3, 2.7, 1.9, '#4f5f7f'));
    canvas.raised([
      t.hearth(9.2, 7.95, 0, 1.9),
      t.table(6.75, 9.4, 0.7, 2.4, random, { color: '#6d4526' }),
      t.barrel(6.1, 8, 0.32),
      t.barrel(6.85, 8, 0.32),
      t.table(9.5, 12.2, 1.7, 1, random),
      t.table(11.5, 9.3, 1.3, 1.3, random, { degrees: 8 }),
      t.table(7.4, 15.2, 1.9, 1, random),
      t.table(11.2, 15.2, 1.9, 1, random),
      ...(
        [
          [8.35, 12.2],
          [10.65, 12.2],
          [11.6, 8.3],
          [10.5, 9.5],
          [6.9, 14.3],
          [7.9, 14.3],
          [10.7, 14.3],
          [11.7, 14.3],
        ] as const
      ).map(([x, y]) => t.stool(x, y)),
      t.candle(9.6, 12.1),
      t.candle(11.5, 9.3),
      t.candle(7.3, 15.2),
      // The kitchen, with its oven and more flour than it should have on the floor.
      t.hearth(3.4, 7.95, 0, 1.6),
      t.table(3.6, 10.2, 1.6, 0.85, random),
      t.bookshelf(2.35, 11, 1.5, 90, random),
      t.sack(4.9, 11.7, random),
      t.sack(4.3, 11.8, random, '#b9b3a4'),
      t.barrel(5, 8.1, 0.3),
      t.bed(2.75, 15.3, 0, { cloth: '#7a5a78' }),
      t.crate(4.9, 15.9, 0.7, 5),
      t.stool(4, 13.2),
    ]);
    const timber = { color: '#8e7355', width: 0.28 };
    canvas.raised(
      [
        t.wall(rect(...INN), { color: '#8d8175', width: 0.46, blocks: 0.8 }),
        t.wall(
          line([
            [5.5, top],
            [5.5, top + height],
          ]),
          timber,
        ),
        t.wall(
          line([
            [left, 12.3],
            [5.5, 12.3],
          ]),
          timber,
        ),
        t.door(13, 12.3, 90, 1.3),
        t.door(5.5, 10.4, 90, 0.95),
        t.door(5.5, 13.4, 90, 0.95),
        t.windowIn(13, 9.2, 90),
        t.windowIn(13, 15, 90),
        t.windowIn(8.6, 16.5),
        t.windowIn(11.2, 16.5),
        // A goose, painted on a board over the door.
        t.turned(
          13.75,
          10.9,
          90,
          t.inked(rect(-0.5, -0.09, 1, 0.18), '#5e3f26', 0.03) +
            t.inked(circle(0, 0, 0.17), '#e9e4d6', 0.02),
        ),
      ],
      0.25,
      0.6,
    );

    // The narrow house of the lamplighter.
    const [hx, hy, hw, hh] = HOUSE;
    canvas.add(t.planks([hx, hy, hw, hh], random, { color: '#83634a' }));
    canvas.sunken(rect(...HOUSE), 0.5, 0.6);
    canvas.add(t.rug(17.6, 18.8, 1.8, 1.4, '#6d4a4a'));
    canvas.raised([
      t.bed(21.35, 19.6, 0, { cloth: '#5f7f86' }),
      t.table(16.2, 18.2, 1.5, 0.8, random),
      t.stool(16.3, 19),
      t.bookshelf(19.4, 21.1, 1.6, 0, random),
      t.barrel(15.55, 20.8, 0.3, '#5d5a50'),
      t.barrel(16.3, 20.85, 0.3, '#5d5a50'),
      ...[17.3, 17.65, 18].map((x) => c.lamp(x, 21, false)),
      t.stroke(
        line([
          [15.4, 19.6],
          [15.4, 17.6],
        ]),
        '#b08a55',
        0.08,
      ),
      t.candle(16.4, 18.1),
    ]);
    canvas.raised(
      [
        t.wall(rect(...HOUSE), { color: '#7f7a76', width: 0.4, blocks: 0.7 }),
        t.door(18.5, hy, 0, 1.1),
        t.windowIn(20.7, hy),
      ],
      0.25,
      0.6,
    );

    // The square: a fountain, two stalls that nobody closed, a shrine.
    const [fx, fy] = FOUNTAIN;
    canvas.raised([
      t.inked(circle(fx, fy, 1.75), '#8f8c8a', 0.08),
      t.inked(circle(fx, fy, 1.4), '#37596b', 0.05),
      t.stroke(circle(fx, fy, 0.95), '#a9c6cf', 0.05, 'opacity="0.5"'),
      t.stroke(circle(fx, fy, 1.18), '#a9c6cf', 0.04, 'opacity="0.35"'),
      t.statue(fx, fy, 0, '#a9a497'),
      c.stall(16.9, 5.6, 0, ['#8d4a4a', '#d8cbb0'], 2.4),
      c.stall(24.2, 8.6, 90, ['#4f6f7c', '#d8cbb0'], 2.2),
      t.crate(18.6, 5.7, 0.62, 8),
      t.sack(18.7, 6.5, random),
      ...Array.from({ length: 9 }, () =>
        t.inked(
          circle(random.between(15.9, 17.9), random.between(6.35, 6.75), 0.1),
          random.pick(['#d9a0b0', '#e2c05a', '#c9d4e8']),
          0.015,
        ),
      ),
      t.inked(rect(21.9, 4.25, 1.5, 0.75), '#8f8c8a', 0.05),
      t.candle(22.3, 4.65),
      t.candle(22.65, 4.55),
      t.candle(23, 4.65),
      t.barrel(13.7, 8, 0.32),
      t.barrel(27, 17.2, 0.32),
      t.crate(26.9, 16.4, 0.66, 12),
      c.carriage(23.6, 14.2, 0),
      ...LAMPS.map(([x, y]) => c.lamp(x, y)),
    ]);
    canvas.add(
      c.bunting([13.3, 7.4], [19.6, 4]),
      c.bunting([22, 18.2], [27, 11.4], 0.8),
      c.bunting([19.4, 3.9], [26.3, 6], 0.7),
    );

    canvas.darkness('#4a527c', 0.78, [
      [9, 12, 7.4, 0.95],
      [3.6, 9.6, 3.8, 0.8],
      [3.6, 14.6, 2.8, 0.45],
      [18, 19.2, 4.6, 0.75],
      [22.6, 4.8, 2.2, 0.6],
      ...LAMPS.map(([x, y]) => [x, y, 4.6, 0.85] as const),
      [20.5, 10.4, 5.5, 0.45],
    ]);
    canvas.glow(9.2, 8.3, 4.6, '#ff9d45', 0.5);
    canvas.glow(3.4, 8.3, 3, '#ff9d45', 0.4);
    c.lights(canvas, LAMPS, 3.4);
    c.lights(
      canvas,
      [
        [9.6, 12.1],
        [11.5, 9.3],
        [7.3, 15.2],
        [16.4, 18.1],
        [22.65, 4.6],
      ],
      1.8,
    );
    c.fog(canvas, [
      [30.4, 4, 4.2, 0.5],
      [30.6, 18.6, 4, 0.5],
      [31, 14, 3, 0.55],
      [17.4, 13.8, 3.4, 0.3],
      [24.6, 2.6, 2.6, 0.22],
      [0.4, 17.4, 2.4, 0.4],
      [23, 17.6, 2.4, 0.28],
      [15.6, 8.4, 2.6, 0.24],
      [1, 6.4, 2.2, 0.36],
    ]);
  },
};
