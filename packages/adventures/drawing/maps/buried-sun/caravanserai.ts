import type { MapDrawing } from '../../canvas.ts';
import { hollows, paved, scattered, water } from '../../scenery.ts';
import { circle, curve, line, polygon, randomFrom, rect, ring, rough } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as d from './things.ts';

const INN = [5, 3, 20, 16] as const;
/** Where the desert ends and the drawing of the bottom of the well begins. */
const EDGE = 26.4;

/** A walled inn around a well, at night, and what is at the bottom of that well. */
export const caravanserai: MapDrawing = {
  columns: 36,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(207);
    const shaft = circle(31.4, 4.6, 3);
    const tunnel = rect(30.4, 7.3, 2, 6);
    const chamber = rect(28, 13, 7, 5.6);
    const beyond = rect(30.6, 18.4, 1.6, 5);
    const floors = [shaft, tunnel, chamber, beyond];
    const under = floors.join('');
    hollows(canvas, floors, { rock: '#6b5747', wall: '#a8895f', deep: '#211813' });
    canvas.add(
      `<g clip-path="${canvas.clip(shaft)}">${t.flagstones([28, 1, 7, 7], random, { color: '#8d7a60', cracked: 0.25 })}</g>`,
    );
    paved(canvas, [30.4, 7.3, 2, 6], random, { color: '#85735b', cracked: 0.25 });
    paved(canvas, [28, 13, 7, 5.6], random, { color: '#97815f', cracked: 0.2 });
    paved(canvas, [30.6, 18.4, 1.6, 5], random, { color: '#7a6a55' });
    canvas.roughen(
      under,
      { frequency: 0.3, color: '#2c2a2c', amount: 0.5 },
      { frequency: 0.8, octaves: 3, color: '#4f7a68', amount: 0.25, contrast: 5 },
    );
    // What is left of the water, and it runs the wrong way: into the desert.
    const stream = curve(
      rough(
        [
          [30.3, 3.9],
          [31.4, 3.5],
          [32.5, 4.2],
          [32.3, 5.4],
          [31.8, 6.4],
          [31.65, 9],
          [31.75, 12],
          [31.6, 15],
          [31.7, 18],
          [31.6, 24],
          [31.1, 24],
          [31.15, 18],
          [31, 15],
          [31.2, 12],
          [31.05, 9],
          [31.1, 6.6],
          [30.4, 5.4],
        ],
        random,
        { step: 1.2, amount: 0.12 },
      ),
      true,
    );
    water(canvas, stream, { deep: '#2c6a78', foam: 0.5 });
    canvas.sunken(under, 0.8, 0.8);

    // The oasis, up to the edge of the well.
    const outside = rect(0, 0, EDGE, 22);
    d.sand(canvas, outside, { color: '#cfae78' });
    const clip = canvas.clip(outside);
    const road = curve([
      [15, 18.6],
      [15.2, 20.4],
      [13.4, 21.4],
      [9, 21.7],
      [3, 21],
      [-1, 21.2],
    ]);
    const pond = curve(
      rough(
        [
          [-1, 5.6],
          [1.6, 5.2],
          [3.4, 7],
          [3.6, 10],
          [2.4, 12.4],
          [-1, 13],
        ],
        random,
        { step: 1, amount: 0.18 },
      ),
      true,
    );
    canvas.add(
      `<g clip-path="${clip}">${t.stroke(road, '#b18f5d', 2.5, 'opacity="0.5"')}${t.stroke(road, '#e0c391', 1.7, 'opacity="0.55"')}</g>`,
      `<g clip-path="${clip}">${d.dunes(random, [
        [
          [18.4, 20.4],
          [21, 19.9],
          [24, 20.3],
          [27, 19.8],
        ],
        [
          [0.4, 1.2],
          [3, 0.6],
          [6, 1],
          [8, 0.7],
        ],
        [
          [14, 1.4],
          [17, 0.9],
          [21, 1.5],
        ],
      ])}</g>`,
    );
    // The pond in front of the walls went dry weeks ago.
    canvas.add(t.stroke(pond, '#8f7347', 0.7, 'opacity="0.5"'));
    canvas.ground(pond, '#9a7f5a', { frequency: 0.6, color: '#5f4a34', amount: 0.6 });
    canvas.add(
      `<g clip-path="${canvas.clip(pond)}">${d.cracks(random, 60, [-0.5, 5.4, 4, 7.4], { color: '#3b2c20', opacity: 0.65 })}</g>`,
    );
    canvas.sunken(pond, 0.5, 0.5);
    const mud = curve(ring([0.7, 9.2], 0.9, 11, random, 0.2), true);
    water(canvas, mud, { deep: '#4d6a62', dark: '#2f4640', light: '#8aa08c', foam: 0.2 });
    canvas.add(
      ...scattered(random, 34, [0.2, 4.6, 4.2, 9], { apart: 0.5 })
        .filter(([x]) => x > 2.6 || random() < 0.2)
        .map((at) => t.grassTuft(...at, random, random.pick(['#8c8a4a', '#6f7a3e', '#a58f4e']))),
    );

    // The house: rooms of mud brick around a yard.
    paved(canvas, [5, 3, 20, 16], random, { color: '#c3a377', cracked: 0.08, gap: 0.02 });
    const yard = rect(10, 7.5, 10, 7.5) + rect(13, 14.8, 4, 4.4);
    d.sand(canvas, yard, { color: '#cdb084' });
    paved(canvas, [12.6, 8.6, 4.8, 4.8], random, { color: '#b99d72', cracked: 0.2 });
    canvas.ground(rect(5, 15, 8, 4), '#a8875a', {
      frequency: 1.2,
      color: '#6e5232',
      amount: 0.55,
    });
    canvas.sunken(rect(...INN), 0.6, 0.55);
    canvas.add(
      t.rug(6.2, 3.7, 3.6, 3, '#8c3b35'),
      t.rug(10.6, 4, 2.6, 2.6, '#2f6169'),
      t.rug(21, 8.2, 3, 2.2, '#6d4f7a'),
      t.rug(17.2, 12.9, 2.2, 1.5, '#a55a30'),
      t.rug(11, 8.2, 1.5, 2.2, '#2f6169'),
    );
    canvas.raised([
      // The common room: low tables and cushions.
      d.lowTable(8, 5.2, 0.72),
      d.lowTable(11.9, 5.3, 0.62),
      ...(
        [
          [7, 4.4, 20, '#c98f2f'],
          [9.1, 4.5, -15, '#2f6f77'],
          [7, 6.1, -30, '#a5492f'],
          [9, 6.1, 35, '#c98f2f'],
          [11, 4.5, 10, '#a5492f'],
          [12.8, 4.6, -20, '#c98f2f'],
          [12.8, 6.2, 25, '#2f6f77'],
        ] as const
      ).map(([x, y, turn, color]) => d.cushion(x, y, turn, color)),
      t.table(15, 5, 0.7, 2.6, random, { color: '#7a4f2c' }),
      t.hearth(5.5, 5.2, -90, 1.6),
      d.jar(16.4, 3.7, 0.28),
      d.jar(16.4, 4.4, 0.24, { color: '#9c5a38' }),
      d.jar(16.4, 6.4, 0.26, { full: true }),
      t.candle(15, 4.1),
      t.candle(8.1, 5.3),
      t.candle(12, 5.1),
      // The kitchen.
      t.hearth(21, 3.6, 0, 2),
      t.table(20.6, 5.7, 2.4, 0.9, random),
      t.sack(18, 3.8, random),
      t.sack(18.7, 3.7, random, '#b9b3a4'),
      ...[3.8, 4.5, 5.2].map((y) => d.jar(24.4, y, 0.27)),
      t.crate(24.2, 6.6, 0.7, 6),
      // The yard: the well, shade and places to wait.
      t.inked(circle(15, 11, 1.25), '#a98a61', 0.07),
      ...Array.from({ length: 14 }, (_, index) => {
        const at = (index / 14) * Math.PI * 2;
        return t.stroke(
          line([
            [15 + Math.cos(at) * 0.86, 11 + Math.sin(at) * 0.86],
            [15 + Math.cos(at) * 1.24, 11 + Math.sin(at) * 1.24],
          ]),
          t.INK,
          0.03,
          'opacity="0.6"',
        );
      }),
      t.inked(circle(15, 11, 0.86), '#0f1114', 0.06),
      t.inked(rect(13.4, 10.9, 3.2, 0.2), '#6b4527', 0.04),
      t.inked(rect(14.7, 10.75, 0.6, 0.5), '#8a5f39', 0.03),
      t.stroke(
        line([
          [15, 11],
          [15.1, 11.5],
        ]),
        '#d8bd85',
        0.05,
      ),
      d.coil(16.7, 12.2, 0.27),
      ...(
        [
          [13.1, 9.3],
          [12.7, 9.8],
          [13.5, 12.8],
        ] as const
      ).map(([x, y]) => d.jar(x, y, 0.24)),
      d.cushion(11.4, 8.8, 12, '#c98f2f'),
      d.cushion(11.9, 9.8, -20, '#a5492f'),
      d.cushion(17.8, 13.4, 15, '#2f6f77'),
      d.cushion(18.8, 13.8, -25, '#c98f2f'),
      // Beds for whoever pays.
      t.bed(6.1, 9.1, 0, { cloth: '#a5492f' }),
      t.bed(7.6, 9.1, 0, { cloth: '#2f6f77' }),
      t.bed(6.1, 13.2, 180, { cloth: '#c98f2f' }),
      t.bed(7.6, 13.2, 180, { cloth: '#6d7f4a' }),
      t.chest(9.1, 8.1, 0),
      t.crate(9.2, 14.3, 0.7, -8),
      // The water merchant sleeps well.
      t.bed(24, 9.2, 0, { width: 1.3, length: 2, cloth: '#6d4f7a' }),
      t.table(22, 10.5, 1.6, 0.7, random),
      t.stool(22, 9.8),
      t.candle(22.5, 10.4),
      // The warden of the wells does not.
      t.bed(24.3, 13.9, 180, { width: 0.8, length: 1.7, cloth: '#7d7260' }),
      t.table(22.2, 12.1, 1.9, 0.9, random, { color: '#8a5f39' }),
      t.inked(rect(21.6, 11.85, 1.1, 0.5), '#e6d2a4', 0.02, 'transform="rotate(-6 22 12)"'),
      d.coil(21, 14.3, 0.34),
      d.coil(22, 14.4, 0.28),
      d.coil(20.7, 13.4, 0.24),
      // The stable and the storeroom.
      ...(
        [
          [6.4, 17.8, 0.8],
          [8.8, 18, 0.7],
        ] as const
      ).map(([x, y, radius]) =>
        t.inked(curve(ring([x, y], radius, 12, random, 0.2), true), '#c9a550', 0.04),
      ),
      t.inked(rect(5.4, 15.4, 2.6, 0.55), '#8a5f39', 0.045),
      t.inked(rect(5.55, 15.52, 2.3, 0.3), '#6e5a3c', 0.02),
      t.stroke(
        line([
          [10, 15.4],
          [10, 17.2],
        ]),
        '#6b4a2c',
        0.1,
      ),
      t.sack(11.4, 18.3, random),
      t.sack(12.2, 18.4, random),
      ...(
        [
          [18, 15.7],
          [18.7, 15.7],
          [19.4, 15.7],
          [20.1, 15.7],
          [18, 18.4],
          [18.7, 18.4],
        ] as const
      ).map(([x, y]) => d.jar(x, y, 0.29)),
      t.barrel(24.3, 15.8),
      t.barrel(24.3, 16.6),
      t.crate(23.9, 18.2, 0.9, 7),
      t.crate(22.8, 18.4, 0.7, -12),
      t.sack(21.6, 18.4, random),
    ]);
    const brick = { color: '#caa877', width: 0.56, blocks: 0.5 };
    const thin = { color: '#bd9b6c', width: 0.32, blocks: 0.4 };
    canvas.raised(
      [
        ...(
          [
            [
              [5, 7.5],
              [25, 7.5],
            ],
            [
              [5, 15],
              [13, 15],
            ],
            [
              [17, 15],
              [25, 15],
            ],
            [
              [10, 7.5],
              [10, 15],
            ],
            [
              [20, 7.5],
              [20, 15],
            ],
            [
              [5, 11.25],
              [10, 11.25],
            ],
            [
              [20, 11.25],
              [25, 11.25],
            ],
            [
              [13, 15],
              [13, 19],
            ],
            [
              [17, 15],
              [17, 19],
            ],
            [
              [17, 3],
              [17, 7.5],
            ],
          ] as const
        ).map((side) => t.wall(line(side), thin)),
        t.wall(rect(...INN), brick),
        t.gap(13.4, 7.5, 0, 1.8, '#c3a377'),
        t.door(18.6, 7.5, 0, 1),
        t.gap(17, 5.5, 90, 1, '#c3a377'),
        t.door(10, 9.4, 90, 1),
        t.door(10, 13.1, 90, 1),
        t.door(20, 9.4, 90, 1, '#6d4f7a'),
        t.door(20, 13.1, 90, 1),
        t.gap(13, 16.8, 90, 1.7, '#a8875a'),
        t.door(17, 16.8, 90, 1),
        t.door(15, 19, 0, 2.6, '#6a4a32'),
        // Four towers, more for the look than for war.
        ...(
          [
            [5, 3],
            [25, 3],
            [5, 19],
            [25, 19],
          ] as const
        ).map(
          ([x, y]) =>
            t.inked(rect(x - 0.62, y - 0.62, 1.24, 1.24), '#d4b484', 0.06) +
            t.stroke(rect(x - 0.4, y - 0.4, 0.8, 0.8), '#8f7347', 0.05),
        ),
        ...[7.5, 11].map((x) => t.windowIn(x, 3)),
      ],
      0.28,
      0.6,
    );
    canvas.raised(
      [
        d.awning(11.5, 9.3, [2.6, 2.6], 0, ['#a5492f', '#e3cfa2']),
        d.awning(18.3, 13.7, [2.6, 2], 0, ['#2f6169', '#e3cfa2']),
        d.palm(11.2, 13.6, 1.25, random),
        d.palm(18.7, 9.1, 1.15, random),
      ].map((part) => `<g opacity="0.93">${part}</g>`),
      0.4,
      0.5,
    );
    canvas.raised(
      [
        d.palm(1.2, 3.6, 1.7, random),
        d.palm(3.6, 4.5, 1.1, random, true),
        d.palm(2.4, 14.4, 1.6, random, true),
        d.palm(0.6, 16.6, 1.3, random),
        d.palm(25.4, 1.1, 1.2, random),
        d.palm(9.6, 1, 1, random, true),
        t.tent(3, 18.7, 62, { width: 1.9, length: 2.2, color: '#b98f5c' }),
        t.tent(20.6, 20.6, 84, { width: 1.8, length: 2.4, color: '#a5764a' }),
        t.campfire(6.8, 20.4, random),
        t.crate(23.4, 20.6, 0.7, 15),
        t.sack(24.1, 21.1, random),
        t.rock(25.6, 9.4, 0.4, random, '#b39468'),
        t.rock(4.2, 13.3, 0.3, random, '#b39468'),
      ].map((part) => `<g clip-path="${clip}">${part}</g>`),
      0.35,
      0.5,
    );

    // Below: a rope that came down with somebody, and a door with the seal of a king.
    canvas.raised([
      d.coil(30.2, 2.7, 0.3),
      t.inked(rect(32.9, 2.6, 0.5, 0.5), '#8a5f39', 0.04),
      t.bones(29.6, 5.6, random),
      t.rock(33.4, 5.8, 0.26, random, '#9b8260'),
      ...(
        [
          [28.8, 13.8],
          [34.2, 13.8],
          [28.8, 17.8],
          [34.2, 17.8],
        ] as const
      ).map(([x, y]) => t.pillar(x, y, 0.4, '#c9ad7d')),
      d.jar(29.8, 13.6, 0.26),
      d.jar(33.2, 13.6, 0.26),
      t.bones(33, 16.9, random),
      d.sunDisc(29.4, 18.62, 0.42),
      d.sunDisc(33.6, 18.62, 0.42),
      t.bars([30.5, 18.7], [32.3, 18.7]),
    ]);
    canvas.add(
      t.fill(
        polygon([
          [EDGE - 0.06, 0],
          [EDGE + 0.14, 0],
          [EDGE + 0.14, 22],
          [EDGE - 0.06, 22],
        ]),
        t.INK,
      ),
    );

    canvas.darkness('#46507f', 0.72, [
      [9, 5.4, 6, 0.95],
      [15, 5.2, 4, 0.8],
      [21, 5, 5, 0.85],
      [15, 11, 6.5, 0.85],
      [22.4, 10, 3.6, 0.7],
      [22.4, 13, 3.4, 0.7],
      [15, 17.4, 4, 0.75],
      [15, 20.6, 4, 0.6],
      [7, 20.4, 4.6, 0.85],
      [8, 9.4, 3, 0.4],
      [31.4, 4.6, 4.4, 0.75],
      [31.4, 10, 3, 0.35],
      [31.4, 15.8, 4.6, 0.7],
    ]);
    canvas.glow(5.8, 5.2, 4, '#ffa64a', 0.5);
    canvas.glow(21, 3.9, 3.4, '#ffa64a', 0.45);
    canvas.glow(6.8, 20.4, 4, '#ffa64a', 0.6);
    for (const [x, y] of [
      [13.2, 7.9],
      [10.4, 11.2],
      [19.6, 11.2],
      [13.4, 15.4],
      [16.6, 15.4],
      [13.4, 19.6],
      [16.6, 19.6],
    ] as const) {
      canvas.add(t.torch(x, y));
      canvas.glow(x, y, 2.6, '#ffb45a', 0.45);
    }
    for (const [x, y] of [
      [15, 4.1],
      [8.1, 5.3],
      [12, 5.1],
      [22.5, 10.4],
    ] as const) {
      canvas.glow(x, y, 2, '#ffc26b', 0.4);
    }
    canvas.glow(31.4, 4.2, 3.6, '#cfe0ff', 0.4);
    canvas.glow(29.4, 18.4, 2, '#ffd36b', 0.35);
    canvas.glow(33.6, 18.4, 2, '#ffd36b', 0.35);
  },
};
