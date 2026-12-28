import type { MapDrawing } from '../canvas.ts';
import {
  circle,
  curve,
  inside,
  line,
  onCircle,
  randomFrom,
  rect,
  rough,
  roughShape,
  type Point,
} from '../shapes.ts';
import * as t from '../things.ts';

const TOWER: Point = [16, 8];
const HOUSE = [4, 5, 7, 5] as const;

/** A windmill on the bank of a river, with the roofs taken away. */
export const mill: MapDrawing = {
  columns: 30,
  rows: 20,
  draw(canvas) {
    const random = randomFrom(11);
    canvas.ground(
      canvas.everything,
      '#8a9455',
      { frequency: 0.12, octaves: 3, color: '#5f7540', amount: 0.75 },
      { frequency: 0.3, octaves: 4, color: '#b9b06a', amount: 0.45 },
      { frequency: 5, octaves: 2, color: '#3e4c25', amount: 0.35, contrast: 4 },
    );

    // The river comes from the north and leaves to the south.
    const bank: Point[] = [
      ...rough(
        [
          [24.2, -1],
          [23.6, 3],
          [24.8, 7],
          [24.3, 11],
          [22.9, 14.5],
          [22.2, 21],
        ],
        random,
        { closed: false, step: 1.1, amount: 0.22 },
      ),
      [22.2, 22],
      [32, 22],
      [32, -2],
      [24.2, -2],
    ];
    const river = curve(bank, true);
    canvas.add(t.stroke(river, '#cdb988', 1.7, 'opacity="0.95"'));
    canvas.roughen(river, { frequency: 2, color: '#7c6a45', amount: 0.3 });
    canvas.add(t.stroke(river, '#8b7a51', 0.75, 'opacity="0.8"'));
    canvas.ground(
      river,
      '#2f6f78',
      { frequency: [0.35, 0.1], octaves: 3, color: '#1b4a59', amount: 0.75 },
      { frequency: [1.6, 0.5], octaves: 2, color: '#7fb7b1', amount: 0.25, contrast: 5 },
    );
    const water = canvas.clip(river);
    canvas.add(
      `<g clip-path="${water}">${[
        [1.9, '#5fa39e', 0.35],
        [1.1, '#8cc4b8', 0.35],
        [0.35, '#e9f3e4', 0.75],
      ]
        .map(([width, color, opacity]) =>
          t.stroke(river, String(color), Number(width), `opacity="${opacity}"`),
        )
        .join('')}</g>`,
    );
    const currents = Array.from({ length: 30 }, (): Point => [
      random.between(25.3, 29.5),
      random.between(0.5, 19.5),
    ]);
    canvas.add(t.waves(currents, random, '#e4f4ec', 0.35));

    // A path from the village to both doors.
    const paths = [
      curve([
        [7, 21],
        [8.4, 18],
        [11, 15.6],
        [13.6, 14],
        [15.6, 12.6],
      ]),
      curve([
        [10.6, 15.9],
        [8.6, 13.6],
        [7.5, 11.6],
        [7.5, 10],
      ]),
    ];
    for (const [width, color, opacity] of [
      [1.9, '#a68f5c', 0.55],
      [1.35, '#c0a672', 0.95],
    ] as const) {
      canvas.add(...paths.map((path) => t.stroke(path, color, width, `opacity="${opacity}"`)));
    }
    canvas.add(
      ...paths.map((path) =>
        t.stroke(
          path,
          '#8f7748',
          0.06,
          'opacity="0.6" stroke-dasharray="0.9 0.5 0.3 0.7" transform="translate(-0.25 0)"',
        ),
      ),
    );
    canvas.add(
      ...paths.map((path) =>
        t.stroke(
          path,
          '#8f7748',
          0.06,
          'opacity="0.6" stroke-dasharray="0.6 0.4 1.1 0.5" transform="translate(0.3 0.05)"',
        ),
      ),
    );
    canvas.add(t.fill(circle(...TOWER, 5.4), '#b79d69', 'opacity="0.55"'));

    // The wheat nobody harvested.
    const field: Point[] = [
      [14, 15.8],
      [21, 14.8],
      [21.2, 20.6],
      [13.2, 20.6],
    ];
    canvas.ground(roughShape(field, random, { amount: 0.1 }), '#b98f3e', {
      frequency: 1,
      color: '#7d5a25',
      amount: 0.5,
    });
    const stalks: string[] = [];
    for (let row = 15; row < 20.6; row += 0.3) {
      for (let column = 13.4; column < 21; column += 0.22) {
        const at: Point = [column + random.between(-0.06, 0.06), row + random.between(-0.06, 0.06)];
        if (!inside(at, field)) continue;
        stalks.push(
          t.stroke(
            line([at, [at[0] + random.between(-0.05, 0.09), at[1] - 0.24]]),
            t.blend('#8f6a24', '#f3d684', random()),
            0.05,
          ),
        );
      }
    }
    canvas.add(...stalks);
    canvas.add(
      ...Array.from({ length: 150 }, () => {
        const at: Point = [random.between(0, 23), random.between(0.4, 20)];
        return inside(at, field)
          ? ''
          : t.grassTuft(...at, random, random.pick(['#50652f', '#6e7f3a', '#3f5628']));
      }),
    );

    // The house of the miller: kitchen and bedroom.
    const [left, top, width, height] = HOUSE;
    canvas.add(t.planks([left, top, width, height], random, { color: '#9b6f49' }));
    canvas.sunken(rect(left, top, width, height), 0.55, 0.55);
    canvas.add(t.rug(5, 6.9, 2.2, 1.5, '#7f4038'));
    canvas.raised([
      t.hearth(6, 5.55, 0, 1.6),
      t.table(6.1, 7.65, 1.5, 0.85, random),
      t.stool(5, 7.6),
      t.stool(7.2, 7.75),
      t.barrel(4.6, 9.45),
      t.barrel(5.35, 9.5, 0.28),
      t.bookshelf(4.42, 6.6, 1.2, 90, random),
      t.bed(10.15, 6.5, 0, { cloth: '#6d8a63' }),
      t.bed(10.15, 8.9, 180, { width: 0.9, length: 1.6, cloth: '#a8664c' }),
      t.chest(9.05, 5.7),
    ]);

    // The mill: the stone in the middle, stairs up and the way down.
    const tower = circle(...TOWER, 4);
    canvas.add(
      `<g clip-path="${canvas.clip(tower)}">${t.flagstones([12, 4, 8, 8], random, { color: '#a39a88' })}</g>`,
    );
    canvas.roughen(tower, { frequency: 0.6, color: '#efe9da', amount: 0.55, contrast: 4 });
    canvas.sunken(tower, 0.7, 0.6);
    canvas.add(
      t.fill(
        curve(
          rough(
            [
              [14.4, 6.6],
              [17.7, 6.4],
              [18, 9.5],
              [14.6, 9.8],
            ],
            random,
            { amount: 0.35 },
          ),
          true,
        ),
        '#d9d6cf',
        'opacity="0.7"',
      ),
    );
    canvas.raised([
      t.inked(circle(...TOWER, 1.32), '#6d4a2c', 0.06),
      t.millstone(...TOWER, 1.12),
      t.spiralStair(13.6, 6.2, 0.95, '#93683f', 2.4),
      t.trapdoor(18.5, 9.5, random, true),
      ...(
        [
          [18.6, 6],
          [19, 6.7],
          [18.1, 5.55],
          [18.75, 7.4],
        ] as const
      ).map(([x, y]) => t.sack(x, y, random)),
      ...(
        [
          [13.2, 9.6],
          [13.8, 10.3],
          [12.9, 8.9],
        ] as const
      ).map(([x, y]) => t.sack(x, y, random, '#b9b3a4')),
      t.crate(17.6, 10.9, 0.7, 12),
    ]);

    canvas.raised(
      [
        t.wall(rect(left, top, width, height), { color: '#a08465', width: 0.36 }),
        t.wall(
          line([
            [8.5, 5],
            [8.5, 7],
          ]),
          { color: '#a08465', width: 0.26 },
        ),
        t.wall(
          line([
            [8.5, 8],
            [8.5, 10],
          ]),
          { color: '#a08465', width: 0.26 },
        ),
        t.door(7.5, 10),
        t.windowIn(4, 8.2, 90),
        t.windowIn(9.8, 5),
        t.windowIn(11, 7.7, 90),
        t.wall(circle(...TOWER, 4.2), { width: 0.6, color: '#a9a294' }),
        t.door(16, 12.2, 0, 1.1),
        t.windowIn(11.8, 8, 90),
        t.windowIn(20.2, 8, 90),
      ],
      0.2,
      0.6,
    );

    // The sails stand in front of the tower, seen from their edge.
    const sails = [
      t.inked(rect(15.8, 2.6, 0.4, 1.4), '#5e3f26', 0.05),
      t.inked(rect(9.6, 2.35, 12.8, 0.22), '#7a5433', 0.045),
      ...[9.8, 16.7].map((x) => t.inked(rect(x, 2.12, 5.5, 0.3), '#ded2b4', 0.035)),
      ...Array.from({ length: 13 }, (_, index) =>
        t.stroke(
          line([
            [9.8 + index, 2.12],
            [9.8 + index, 2.42],
          ]),
          t.INK,
          0.03,
          'opacity="0.55"',
        ),
      ),
      t.inked(circle(16, 2.46, 0.3), '#54392a', 0.045),
    ];
    canvas.raised(sails, 0.55, 0.4);

    // Things left outside.
    canvas.raised([
      t.inked(rect(10.2, 12.35, 1.9, 1.15), '#8a5f39', 0.05, 'transform="rotate(-16 11 13)"'),
      t.sack(10.8, 12.95, random),
      t.sack(11.4, 12.7, random),
      t.wheel(10.3, 14.05, 0.34),
      t.wheel(12.35, 13.35, 0.34),
      t.barrel(12.2, 4.4),
      t.crate(3.2, 9.3, 0.75, 8),
      t.crate(3.1, 8.5, 0.6, -14),
      t.inked(circle(2.6, 13.4, 0.85), '#8f897d', 0.07),
      t.inked(circle(2.6, 13.4, 0.58), '#123039', 0.05),
      t.inked(rect(1.6, 13.32, 2, 0.16), '#6b4527', 0.03),
      ...Array.from({ length: 9 }, (_, index) =>
        t.inked(circle(13 + index, 14.9 - index * 0.13, 0.1), '#6b4a2c', 0.03),
      ),
      t.stroke(
        line([
          [13, 14.9],
          [21, 13.86],
        ]),
        '#6b4a2c',
        0.07,
      ),
      // Holes the sleepers dug toward the river.
      ...(
        [
          [21.6, 9.4],
          [22.4, 10.6],
          [21.4, 11.6],
        ] as const
      ).map(
        ([x, y]) =>
          t.fill(
            curve(
              rough(
                [
                  [x - 0.75, y - 0.5],
                  [x + 0.6, y - 0.55],
                  [x + 0.7, y + 0.45],
                  [x - 0.6, y + 0.5],
                ],
                random,
                { step: 0.4, amount: 0.08 },
              ),
              true,
            ),
            '#8d7146',
          ) +
          t.inked(
            curve(
              rough(
                [
                  [x - 0.45, y - 0.3],
                  [x + 0.35, y - 0.35],
                  [x + 0.4, y + 0.25],
                  [x - 0.35, y + 0.3],
                ],
                random,
                { step: 0.4, amount: 0.06 },
              ),
              true,
            ),
            '#3a2a1c',
            0.03,
          ),
      ),
    ]);

    const trees: readonly (readonly [number, number, number])[] = [
      [1.3, 1.4, 1.6],
      [3.9, 0.7, 1.3],
      [0.4, 4.4, 1.2],
      [6.6, 1.2, 1.1],
      [0.7, 17.6, 1.6],
      [3.3, 19.3, 1.4],
      [1.1, 10.6, 1.1],
      [22.6, 0.5, 1.2],
      [12.6, 0.3, 1],
      [22.3, 6.4, 0.8],
      [5, 17, 0.8],
    ];
    canvas.raised(
      [
        ...(
          [
            [23.2, 4.5],
            [23.1, 12.8],
            [21.9, 16.8],
            [9.4, 1.1],
            [12.3, 17.4],
          ] as const
        ).map(([x, y]) => t.bush(x, y, random.between(0.4, 0.65), random)),
        ...(
          [
            [24.6, 2],
            [24.9, 8.6],
            [23.6, 13.7],
            [25.6, 16.4],
            [27.4, 5.2],
          ] as const
        ).map(([x, y]) => t.rock(x, y, random.between(0.3, 0.55), random)),
      ],
      0.15,
    );
    canvas.raised(
      trees.map(([x, y, radius]) => t.tree(x, y, radius, random)),
      0.4,
      0.5,
    );

    // Dusk: warm light from inside.
    canvas.darkness('#6f7fb0', 0.5, [
      [16, 8, 7.5, 0.95],
      [6.5, 7.3, 5.5, 0.9],
      [7.5, 12, 2.5, 0.4],
      [16, 13.4, 2.6, 0.5],
    ]);
    canvas.glow(6, 5.9, 3.2, '#ff9d45', 0.5);
    canvas.glow(...TOWER, 4.6, '#d9d2ff', 0.18);
    const [edgeX, edgeY] = onCircle(TOWER, 3.4, -0.5);
    canvas.add(t.candle(edgeX, edgeY));
    canvas.glow(edgeX, edgeY, 2.4, '#ffc26b', 0.45);
  },
};
