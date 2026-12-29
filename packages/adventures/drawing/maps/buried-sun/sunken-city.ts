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
  ring,
  rough,
  type Point,
  type Random,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as d from './things.ts';

const SHOP = [4, 3, 7, 4.6] as const;
const HALL = [21, 15.4, 13, 7] as const;
const ROOFS = [
  [3.6, 15.4, 4.2, 3.4],
  [8.8, 16, 4.4, 4.4],
  [3.2, 19.8, 4.8, 3],
] as const;
const BATH: Point = [28.4, 5.6];

/** A wall that broke off here and there. */
const ruin = (sides: readonly (readonly Point[])[], random: Random) =>
  sides
    .map((side) =>
      t.wall(line(side), {
        color: t.blend('#d3b98c', '#9c8058', random() * 0.5),
        width: 0.62,
        blocks: 0.75,
      }),
    )
    .join('');

/** What the wind lets anyone see of a city that has been under the sand for nine centuries. */
export const sunkenCity: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(419);
    d.sand(canvas, canvas.everything, { color: '#dcb67c', dark: '#b58a53', light: '#f3daa2' });

    canvas.add(
      ...scattered(random, 60, [0, 0, 36, 24], { apart: 1 }).map((at) =>
        t.rock(...at, random.between(0.05, 0.13), random, '#c9a26a'),
      ),
    );

    // The avenue and the square, where the wind keeps the stones clean.
    const street = curve(
      rough(
        [
          [-2, 10.4],
          [6, 10],
          [12, 10.4],
          [14.4, 8],
          [18, 7],
          [21.6, 8.2],
          [23.8, 10.2],
          [30, 10],
          [38, 10.6],
          [38, 13.6],
          [30, 13.8],
          [24, 13.8],
          [21.4, 16],
          [18, 16.9],
          [14.4, 15.8],
          [12, 13.6],
          [6, 13.9],
          [-2, 13.4],
        ],
        random,
        { step: 1.1, amount: 0.3 },
      ),
      true,
    );
    canvas.add(
      `<g clip-path="${canvas.clip(street)}">${t.flagstones([0, 6, 36, 12], random, { color: '#cdb184', cracked: 0.3 })}</g>`,
    );
    canvas.roughen(
      street,
      { frequency: 0.45, octaves: 3, color: '#dcb67c', amount: 0.95, contrast: 6 },
      { frequency: 0.2, color: '#9c7445', amount: 0.35 },
    );
    canvas.sunken(street, 0.35, 0.3);

    // Inside the houses the floor is lower than the sand outside.
    const floor = (
      shape: string,
      box: readonly [number, number, number, number],
      color: string,
    ) => {
      canvas.add(t.stroke(shape, '#8f6b40', 1, 'opacity="0.35"'));
      canvas.add(
        `<g clip-path="${canvas.clip(shape)}">${t.flagstones(box, random, { color, cracked: 0.25 })}</g>`,
      );
      canvas.roughen(
        shape,
        { frequency: 0.4, octaves: 3, color: '#d6b078', amount: 0.85, contrast: 6 },
        { frequency: 1.4, color: '#3f2f22', amount: 0.25, contrast: 5 },
      );
      canvas.sunken(shape, 0.9, 0.6);
    };
    floor(rect(...SHOP), [4, 3, 7, 5], '#b99b74');
    floor(circle(...BATH, 4.5), [23, 1, 11, 10], '#9fb0a4');
    floor(rect(...HALL), [21, 15, 13, 8], '#c4a878');

    // The baths: a round pool without a drop in it, and what moved in.
    const pool = circle(...BATH, 2.6);
    canvas.add(t.inked(circle(...BATH, 2.95), '#d9c7a0', 0.07));
    canvas.ground(pool, '#4f7a78', { frequency: 0.5, color: '#2c4a4c', amount: 0.6 });
    canvas.add(
      `<g clip-path="${canvas.clip(pool)}">${d.cracks(random, 40, [25.6, 2.8, 5.6, 5.6], { color: '#1f3032', opacity: 0.5 })}</g>`,
    );
    const drift = curve(ring([29.3, 6.5], 1.7, 13, random, 0.22), true);
    canvas.add(`<g clip-path="${canvas.clip(pool)}">`);
    d.sand(canvas, drift);
    canvas.add('</g>');
    canvas.sunken(pool, 0.8, 0.75);

    // Three roofs that are now the street, and not to be trusted.
    canvas.raised(
      ROOFS.map(([x, y, w, h]) => {
        const edge = polygon(
          rough(
            [
              [x, y],
              [x + w, y],
              [x + w, y + h],
              [x, y + h],
            ],
            random,
            { step: 2.4, amount: 0.05 },
          ),
        );
        return (
          t.inked(edge, '#c9a672', 0.07) +
          `<g clip-path="${canvas.clip(edge)}">${t.planks([x, y, w, h], random, { color: '#b99160', board: 0.55, along: w > h ? 'y' : 'x', worn: 0.2 })}${t.stroke(edge, '#ecd3a0', 0.75, 'opacity="0.8"')}</g>` +
          t.stroke(edge, t.INK, 0.06)
        );
      }),
      0.3,
      0.6,
    );
    const holes = (
      [
        [6.3, 17.3, 0.75],
        [10.9, 18.7, 1.05],
        [5.6, 21.4, 0.55],
      ] as const
    ).map(([x, y, radius]) =>
      polygon(rough(ring([x, y], radius, 9, random, 0.25), random, { step: 0.4, amount: 0.06 })),
    );
    for (const hole of holes) {
      canvas.add(
        t.inked(hole, '#1a1213', 0.07),
        t.stroke(hole, '#7a5a38', 0.14, 'stroke-dasharray="0.2 0.12" opacity="0.8"'),
      );
    }
    canvas.add(
      ...(
        [
          [5, 16.2],
          [9.8, 17],
          [12.2, 19.6],
          [6.9, 20.8],
          [7, 18],
        ] as const
      ).map(([x, y]) =>
        d.cracks(random, 3, [x - 0.4, y - 0.4, 0.8, 0.8], { color: '#3b2a1c', opacity: 0.8 }),
      ),
    );
    canvas.raised([
      d.coil(9.5, 19.6, 0.26),
      t.stroke(
        curve([
          [9.7, 19.5],
          [10.2, 19.2],
          [10.6, 18.8],
        ]),
        '#d8bd85',
        0.07,
      ),
    ]);

    const [left, top] = SHOP;
    const [hallX, hallY] = HALL;
    canvas.raised(
      [
        ruin(
          [
            [
              [left, top + 1.4],
              [left, top],
              [left + 7, top],
              [left + 7, top + 4.6],
              [left + 5, top + 4.6],
            ],
            [
              [left, top + 2.4],
              [left, top + 4.6],
              [left + 3.2, top + 4.6],
            ],
            [
              [hallX, hallY + 2.4],
              [hallX, hallY],
              [hallX + 4.4, hallY],
            ],
            [
              [hallX + 5.4, hallY],
              [hallX + 13, hallY],
              [hallX + 13, hallY + 7],
              [hallX, hallY + 7],
              [hallX, hallY + 4.6],
            ],
          ],
          random,
        ),
        t.wall(
          curve(
            Array.from({ length: 22 }, (_, index) =>
              onCircle(BATH, 4.7, Math.PI * 0.86 + (index / 21) * Math.PI * 1.62),
            ),
          ),
          { color: '#cdb58a', width: 0.62, blocks: 0.75 },
        ),
        // Tops of houses nobody has gone into since.
        ...(
          [
            [14.4, 1.4, 3.4, 2.6, 8],
            [19.8, 2.8, 2.4, 2.4, -12],
            [16.6, 20.8, 2.8, 2.2, 14],
            [0.2, 6.2, 2.2, 1.8, -7],
          ] as const
        ).map(([x, y, w, h, turn]) =>
          t.turned(
            x + w / 2,
            y + h / 2,
            turn,
            t.inked(rect(-w / 2, -h / 2, w, h), '#c9a672', 0.07) +
              t.stroke(
                rect(-w / 2 + 0.22, -h / 2 + 0.22, w - 0.44, h - 0.44),
                '#ecd3a0',
                0.16,
                'opacity="0.8"',
              ) +
              t.inked(rect(-0.3, -0.3, 0.6, 0.6), '#2a1d18', 0.04),
          ),
        ),
      ],
      0.35,
      0.6,
    );

    canvas.raised(
      [
        // The avenue.
        ...[2.4, 5.6, 8.8, 33.8].map((x, index) => d.column(x, 9.7, 0.46, random, index % 3 !== 1)),
        ...[2.5, 5.7, 8.9, 26.5, 29.7, 32.9].map((x, index) =>
          d.column(x, 14.2, 0.46, random, index % 3 !== 0),
        ),
        d.fallenColumn(9.7, 14, 34, random, 3),
        d.fallenColumn(23.4, 9.2, -28, random, 3),
        // The needle that stood in the square, and the camp around it.
        t.turned(
          14.6,
          13.4,
          -24,
          t.inked(
            polygon([
              [0, -0.5],
              [5, -0.36],
              [5.9, 0],
              [5, 0.36],
              [0, 0.5],
            ]),
            '#cfae78',
            0.07,
          ) +
            t.stroke(
              line([
                [0.1, 0],
                [5.8, 0],
              ]),
              '#f0d7a4',
              0.05,
              'opacity="0.7"',
            ) +
            [0.6, 1.4, 2.2, 3, 3.8, 4.5]
              .map(
                (x) =>
                  t.fill(circle(x, -0.18, 0.09), '#8a5a2c') +
                  t.fill(rect(x - 0.12, 0.1, 0.26, 0.08), '#8a5a2c'),
              )
              .join(''),
        ),
        t.inked(rect(13.2, 13.1, 1.4, 1.4), '#b9986a', 0.07, 'transform="rotate(-24 13.9 13.8)"'),
        t.campfire(19.6, 13.8, random),
        t.bones(18.6, 14.8, random),
        t.bones(20.8, 14.6, random),
        t.bones(16.2, 9.4, random),
        t.bones(21.4, 11, random),
        t.inked(curve(ring([17.6, 8.6], 0.75, 11, random, 0.2), true), '#a08355', 0.04),
        t.inked(curve(ring([20.6, 9], 0.65, 11, random, 0.2), true), '#8f6f48', 0.04),
        t.sack(15.4, 10.6, random),
        t.crate(21.9, 13, 0.7, 14),
        // The shop, tidier than any place in ruins should be.
        t.table(7.4, 5.9, 3.4, 0.75, random, { color: '#7a4f2c' }),
        t.bookshelf(6.2, 3.55, 2.6, 0, random),
        t.bookshelf(9, 3.55, 2.2, 0, random),
        t.rug(6.3, 6.35, 2.2, 1, '#6d4f7a'),
        d.jar(10.4, 4, 0.26),
        d.jar(10.4, 4.7, 0.24, { color: '#7d8a86' }),
        d.jar(10.4, 5.4, 0.26, { color: '#c98f2f' }),
        t.crate(4.8, 6.9, 0.7, 6),
        t.candle(6.2, 5.8),
        t.candle(8.7, 5.9),
        // The baths.
        t.bones(27.4, 4.6, random),
        t.bones(30.6, 3.2, random),
        t.bones(26, 7.4, random),
        t.rock(31.4, 7.8, 0.4, random, '#c9ad7d'),
        t.rock(25.4, 3.4, 0.35, random, '#c9ad7d'),
        t.steps([28.4, 2.7, 1.4, 0.9], 0, { count: 3, color: '#d9c7a0' }),
        // The hall of the kings.
        ...[24, 27.5, 31].flatMap((x, index) => [
          d.column(x, 17.4, 0.44, random, index !== 1),
          d.column(x, 20.6, 0.44, random),
        ]),
        ...[23.2, 25.9, 28.6].map((x) => d.mural(x, 22.12, 2.3, 0, random)),
        d.mural(29.5, 15.72, 3.2, 180, random),
        t.statue(33.2, 17.2, -90, '#d0b88d'),
        t.statue(33.2, 20.8, -90, '#d0b88d'),
        d.sunDisc(32.7, 19, 0.62),
        t.rock(22.2, 20.8, 0.3, random, '#c9ad7d'),
      ],
      0.22,
      0.6,
    );

    // Sand that comes in wherever it can.
    const drifts = (
      [
        [4.3, 5, 0.8],
        [21.6, 18.8, 1.1],
        [24.8, 8.3, 1.1],
        [34.6, 12, 1.2],
        [12.4, 12.4, 0.9],
      ] as const
    ).map(([x, y, radius]) => curve(ring([x, y], radius, 12, random, 0.25), true));
    d.sand(canvas, drifts.join(''), { color: '#e0bc82' });
    canvas.add(
      d.dunes(random, [
        [
          [-1, 2.2],
          [1.4, 1.4],
          [4, 1.6],
          [8, 0.9],
          [12, 1.3],
        ],
        [
          [12.4, 5.8],
          [14, 5],
          [16.4, 5.3],
          [18.6, 4.7],
        ],
        [
          [13.6, 18.6],
          [15.6, 18],
          [17.6, 18.6],
          [20, 18.2],
        ],
        [
          [-1, 15],
          [1, 14.7],
          [3, 15],
        ],
        [
          [31.6, 13.9],
          [33.6, 14.5],
          [37, 14.1],
        ],
      ]),
    );
    canvas.raised(
      [d.palm(1.3, 19.4, 1.3, random, true), d.palm(12.8, 22.6, 1.1, random, true)],
      0.35,
    );

    // Late afternoon.
    canvas.darkness('#8a5a6a', 0.42, [
      [10, 12, 15, 0.95],
      [18, 11.4, 9, 0.8],
      [28.4, 5.6, 6, 0.7],
      [27, 19, 7, 0.6],
      [7, 19, 6, 0.8],
      [7.4, 5, 5, 0.7],
    ]);
    canvas.glow(19.6, 13.8, 3, '#ffa64a', 0.45);
    canvas.glow(7.4, 5.4, 3.4, '#9fe0d0', 0.3);
    canvas.glow(32.7, 19, 2.4, '#ffd36b', 0.35);
  },
};
