import type { MapDrawing } from '../canvas.ts';
import { hollows, paved } from '../scenery.ts';
import { circle, curve, line, polygon, randomFrom, rect, rough, type Point } from '../shapes.ts';
import * as t from '../things.ts';

/** The common room, then the kitchen and the storeroom behind the counter. */
const INN = [2, 2, 16, 12] as const;
/** Where the street ends and the drawing of the cellar begins. */
const EDGE = 20.4;

/** An inn by the road with its roof taken away, and its cellar drawn beside it. */
export const tavern: MapDrawing = {
  columns: 30,
  rows: 20,
  draw(canvas) {
    const random = randomFrom(31);
    const vault = [22, 2, 6, 7] as const;
    const stores = [22, 11.5, 6, 6] as const;
    const hall = [24, 8.9, 2, 2.7] as const;
    const burrow = curve(
      rough(
        [
          [27.6, 14.2],
          [29, 13.9],
          [31, 13],
          [31, 14.6],
          [29.2, 15.5],
          [27.6, 15.4],
        ],
        random,
        { step: 0.7, amount: 0.1 },
      ),
      true,
    );
    const cellar = [vault, stores, hall].map(([x, y, w, h]) => rect(x, y, w, h)).concat(burrow);
    hollows(canvas, cellar);
    paved(canvas, vault, random, { color: '#8d8577' });
    paved(canvas, stores, random, { color: '#827a6e', cracked: 0.25 });
    paved(canvas, hall, random, { color: '#7d776d' });
    canvas.ground(burrow, '#75634f', { frequency: 0.8, color: '#43362b', amount: 0.6 });
    canvas.roughen(
      cellar.join(''),
      { frequency: 0.3, color: '#2b2a35', amount: 0.5 },
      { frequency: 1.4, color: '#1f1b1d', amount: 0.3, contrast: 5 },
    );
    canvas.sunken(cellar.join(''), 0.7, 0.75);

    // The village green, up to the edge of the cellar.
    const outside = rect(0, 0, EDGE, 20);
    canvas.ground(
      outside,
      '#8a9455',
      { frequency: 0.14, octaves: 3, color: '#5f7540', amount: 0.75 },
      { frequency: 0.3, color: '#b9b06a', amount: 0.45 },
      { frequency: 5, octaves: 2, color: '#3e4c25', amount: 0.35, contrast: 4 },
    );
    const street = curve(
      rough(
        [
          [-2, 16.6],
          [4, 16.3],
          [8, 15.2],
          [9.4, 15.2],
          [13, 16.4],
          [23, 16.2],
          [23, 18.9],
          [12, 19.1],
          [4, 19],
          [-2, 19.2],
        ],
        random,
        { step: 1.2, amount: 0.16 },
      ),
      true,
    );
    const clip = canvas.clip(outside);
    canvas.add(
      `<g clip-path="${clip}">${t.stroke(street, '#a68f5c', 0.6, 'opacity="0.55"')}${t.fill(street, '#c0a672')}</g>`,
    );
    canvas.add(
      `<g clip-path="${clip}">${[17.1, 18.1]
        .map((y) =>
          t.stroke(
            curve([
              [-1, y + 0.2],
              [6, y],
              [12, y + 0.15],
              [22, y - 0.1],
            ]),
            '#8f7748',
            0.09,
            'opacity="0.6" stroke-dasharray="1.6 0.4 0.7 0.5"',
          ),
        )
        .join('')}</g>`,
    );
    canvas.add(
      ...Array.from({ length: 130 }, () => {
        const at: Point = [random.between(0.2, EDGE - 0.4), random.between(0.4, 19.8)];
        const road = at[1] > 15 && at[1] < 19.3;
        return road
          ? ''
          : t.grassTuft(...at, random, random.pick(['#50652f', '#6e7f3a', '#3f5628']));
      }),
    );

    const [left, top, width, height] = INN;
    canvas.add(t.planks([left, top, 11, height], random, { color: '#9b6f49' }));
    canvas.add(t.planks([13, top, 5, height], random, { color: '#8c6647', along: 'y' }));
    canvas.add(
      `<g clip-path="${canvas.clip(rect(13, top, 5, 5.5))}">${t.flagstones([13, 2, 5, 6], random, { color: '#a39a88' })}</g>`,
    );
    canvas.sunken(rect(left, top, width, height), 0.55, 0.55);
    canvas.add(t.rug(3.1, 6.3, 2.6, 3.4, '#7f4038'));
    canvas.raised([
      // The common room.
      t.hearth(2.75, 8, -90, 2.4),
      t.table(6.4, 4.2, 1.9, 1.1, random),
      t.table(8.8, 6.7, 1.5, 1.5, random, { degrees: 12 }),
      t.table(5.6, 11.6, 2.4, 1.1, random),
      t.table(9.2, 10.4, 1.9, 1.1, random, { degrees: -6 }),
      ...(
        [
          [5.9, 3.35],
          [6.9, 3.3],
          [6, 5.05],
          [7, 5.05],
          [7.7, 6.3],
          [9.85, 7.2],
          [8.5, 7.85],
          [9, 5.55],
          [4.9, 10.75],
          [6.2, 10.75],
          [5, 12.45],
          [6.3, 12.45],
          [8.7, 9.55],
          [9.7, 9.45],
          [8.9, 11.35],
          [9.9, 11.2],
          [3.9, 7.1],
          [3.9, 8.9],
        ] as const
      ).map(([x, y]) => t.stool(x, y)),
      ...(
        [
          [6.2, 4.1],
          [8.9, 6.6],
          [5.9, 11.6],
          [9.3, 10.4],
        ] as const
      ).map(([x, y]) => t.candle(x, y)),
      // The counter, with the kegs behind it.
      t.table(11.35, 6.4, 0.75, 5.2, random, { color: '#6d4526' }),
      ...[4.4, 5.4, 6.4, 7.4].map((y) => t.stool(10.55, y, 0.19)),
      t.barrel(12.6, 4.3, 0.33),
      t.barrel(12.6, 5.05, 0.33),
      t.barrel(12.6, 5.8, 0.33),
      t.candle(11.35, 4.3),
      t.candle(11.35, 8.4),
      t.steps([2.25, 3, 1.5, 2.2], -90, { count: 6, color: '#93683f' }),
      // The kitchen.
      t.hearth(15.5, 2.55, 0, 1.9),
      t.table(15.4, 5.2, 2, 1, random),
      t.sack(17.4, 3, random),
      t.sack(17.35, 3.7, random, '#b9b3a4'),
      t.barrel(13.7, 2.7, 0.3),
      t.crate(17.4, 6.7, 0.7, 6),
      // The storeroom, with the way down.
      t.trapdoor(15.5, 11.5, random, true),
      ...(
        [
          [13.7, 9.1],
          [14.5, 9],
          [17.4, 9.1],
          [17.4, 9.9],
        ] as const
      ).map(([x, y]) => t.barrel(x, y)),
      t.crate(17.3, 12.9, 0.85, -5),
      t.crate(16.4, 13.2, 0.65, 14),
      t.sack(13.7, 13.2, random),
      t.sack(14.4, 13.4, random),
    ]);
    const timber = { color: '#a08465', width: 0.28 };
    canvas.raised(
      [
        t.wall(rect(left, top, width, height), { color: '#a98d6c', width: 0.42 }),
        t.wall(
          line([
            [13, 2],
            [13, 14],
          ]),
          timber,
        ),
        t.wall(
          line([
            [13, 7.7],
            [18, 7.7],
          ]),
          timber,
        ),
        t.door(8.5, 14, 0, 1.6),
        t.door(13, 9.5, 90, 0.9),
        t.door(13, 6.5, 90, 0.9),
        t.door(18, 10.5, 90, 0.9),
        ...[4.5, 12].map((x) => t.windowIn(x, 14)),
        ...[6.5, 9.5].map((x) => t.windowIn(x, 2)),
        t.windowIn(2, 5, 90),
        t.windowIn(2, 11.4, 90),
        t.windowIn(18, 4.8, 90),
      ],
      0.2,
      0.6,
    );

    // The sign of the golden boar over the door, the well and a cart.
    canvas.raised([
      t.inked(rect(10.1, 14.2, 0.14, 1.1), '#5e3f26', 0.03),
      t.inked(rect(9.62, 14.75, 1.1, 0.72), '#7a4c2a', 0.05),
      t.inked(
        curve(
          [
            [9.8, 15.12],
            [9.95, 14.95],
            [10.25, 14.92],
            [10.45, 15],
            [10.58, 15.12],
            [10.44, 15.24],
            [10.2, 15.3],
            [9.92, 15.27],
          ],
          true,
        ),
        '#e2b84a',
        0.025,
      ),
      t.inked(circle(17.6, 15.2, 0.8), '#8f897d', 0.07),
      t.inked(circle(17.6, 15.2, 0.54), '#123039', 0.05),
      t.inked(rect(16.65, 15.12, 1.9, 0.15), '#6b4527', 0.03),
      t.barrel(6.3, 14.75),
      t.barrel(5.55, 14.7, 0.3),
      t.inked(rect(1.1, 16.9, 2.4, 1.4), '#8a5f39', 0.05, 'transform="rotate(7 2 17.6)"'),
      t.wheel(1.7, 16.65, 0.36),
      t.wheel(3, 18.6, 0.36),
      t.sack(1.9, 17.6, random),
      t.sack(2.7, 17.5, random),
    ]);

    canvas.raised([
      // The cellar: ale, hams and too many holes.
      t.steps([23.2, 2.05, 1.5, 2], 0, { count: 5 }),
      ...[2.75, 3.65, 4.55, 5.45].map((y) => t.barrel(27.4, y, 0.4)),
      ...[7.4, 8.3].map((y) => t.barrel(22.6, y, 0.36)),
      t.crate(25.6, 2.6, 0.8, 6),
      t.crate(26.4, 8.3, 0.7, -10),
      t.torch(22.25, 5.6),
      t.torch(22.25, 12.6),
      ...(
        [
          [22.7, 14.7],
          [22.6, 15.5],
          [23.4, 15.9],
          [22.7, 16.4],
          [25.4, 16.9],
        ] as const
      ).map(([x, y]) => t.sack(x, y, random)),
      t.crate(27.2, 12.3, 0.8, 9),
      t.barrel(24.2, 12.1, 0.36),
      t.inked(circle(25.6, 14.1, 0.36), '#5b5a5c', 0.045),
      t.bones(26.6, 16.6, random),
      ...Array.from({ length: 7 }, () =>
        t.rock(random.between(27, 28.3), random.between(13.9, 15.6), 0.16, random),
      ),
    ]);
    canvas.add(
      t.fill(
        polygon([
          [EDGE - 0.06, 0],
          [EDGE + 0.12, 0],
          [EDGE + 0.12, 20],
          [EDGE - 0.06, 20],
        ]),
        t.INK,
      ),
    );
    canvas.raised(
      [
        t.tree(0.9, 1.2, 1.5, random),
        t.tree(19.4, 1.4, 1.2, random),
        t.tree(0.5, 13.6, 1.2, random),
        t.bush(19.3, 8.4, 0.6, random),
        t.bush(19, 12.6, 0.5, random),
        t.bush(12.4, 15, 0.45, random),
        t.bush(0.9, 7.6, 0.55, random),
      ].map((plant) => `<g clip-path="${clip}">${plant}</g>`),
      0.35,
      0.5,
    );

    canvas.darkness('#5a5478', 0.62, [
      [8, 8, 10, 0.9],
      [15.5, 5, 6, 0.8],
      [15.5, 11, 5, 0.65],
      [9, 16.5, 7, 0.5],
      [24.5, 5.4, 5, 0.8],
      [24.5, 14.4, 4.6, 0.7],
    ]);
    canvas.glow(3.1, 8, 5, '#ffa64a', 0.55);
    canvas.glow(15.5, 2.9, 3, '#ffa64a', 0.45);
    for (const [x, y] of [
      [6.2, 4.1],
      [8.9, 6.6],
      [5.9, 11.6],
      [9.3, 10.4],
      [11.35, 4.3],
      [11.35, 8.4],
    ] as const) {
      canvas.glow(x, y, 1.9, '#ffc26b', 0.35);
    }
    canvas.glow(22.3, 5.6, 3.6, '#ffa64a', 0.5);
    canvas.glow(22.3, 12.6, 3.4, '#ffa64a', 0.45);
  },
};
