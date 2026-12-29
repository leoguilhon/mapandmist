import type { Canvas, MapDrawing } from '../../canvas.ts';
import { gangway, paved, ship, water } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  polygon,
  randomFrom,
  rect,
  ring,
  rough,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as c from './things.ts';

/** What floats where, as the corners of each piece before it broke off. */
const PIECES = {
  terrace: [
    [3.6, 8.8],
    [8.6, 8.4],
    [9.2, 11.4],
    [8.4, 14.2],
    [3.4, 13.9],
  ],
  cloaks: [
    [5.6, 16],
    [12.2, 15.6],
    [12.9, 18.6],
    [12, 21.2],
    [5.9, 20.9],
  ],
  gallery: [
    [7.4, 1.4],
    [15.8, 1.2],
    [16.3, 3.6],
    [15.6, 6.2],
    [7.8, 6.4],
  ],
  garden: [
    [14.6, 15.8],
    [20.4, 16.2],
    [20.8, 18.8],
    [19.6, 21],
    [14.9, 20.8],
  ],
  ballroom: [
    [17.6, 4.2],
    [24.4, 3.4],
    [31.8, 4],
    [32.3, 9],
    [31.4, 14.4],
    [24.6, 15],
    [18, 14.2],
    [17.2, 9],
  ],
} satisfies Record<string, readonly Point[]>;

const FLOOR: Point = [24.8, 9.2];

/** The house on the bridge on its last night: it has come apart, and nobody has told it. */
export const houseInPieces: MapDrawing = {
  columns: 34,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(1212);
    water(canvas, canvas.beyond, {
      ...{ deep: '#2f5566', dark: '#17303f', light: '#8fb9bd', foam: 0 },
    });
    canvas.add(
      t.waves(
        Array.from({ length: 70 }, (): Point => [random.between(0, 34), random.between(0, 22)]),
        random,
        '#dff0ee',
        0.3,
      ),
    );

    const outlines = Object.fromEntries(
      Object.entries(PIECES).map(([name, corners]) => [
        name,
        polygon(rough(corners, random, { step: 0.55, amount: 0.17 })),
      ]),
    ) as Record<keyof typeof PIECES, string>;
    const piece = (name: keyof typeof PIECES, floor: (canvas: Canvas) => void) => {
      const outline = outlines[name];
      canvas.add(t.stroke(outline, '#dff0ee', 0.9, 'opacity="0.28"'));
      canvas.raised([t.stroke(outline, '#4d4a52', 0.42), t.fill(outline, '#5d5b62')], 0.5, 0.75);
      canvas.add(`<g clip-path="${canvas.clip(outline)}">`);
      floor(canvas);
      canvas.add('</g>');
      canvas.sunken(outline, 0.22, 0.35);
      canvas.add(t.stroke(outline, t.INK, 0.07));
    };

    piece('terrace', () =>
      paved(canvas, [3, 8, 7, 7], random, { color: '#8b8992', cracked: 0.35 }),
    );
    piece('cloaks', () => canvas.add(t.planks([5, 15, 8.4, 6.6], random, { color: '#7a5c4a' })));
    piece('gallery', () => canvas.add(t.planks([7, 1, 9.6, 5.8], random, { color: '#6d4a40' })));
    piece('garden', () =>
      canvas.ground(
        rect(14, 15, 7.2, 6.4),
        '#5c6b52',
        { frequency: 0.4, color: '#33402f', amount: 0.6 },
        { frequency: 3, octaves: 2, color: '#8a9a6a', amount: 0.35, contrast: 4 },
      ),
    );
    const [mx, my] = FLOOR;
    piece('ballroom', () => {
      canvas.add(
        ...Array.from({ length: 26 }, (_, index) => {
          const [a, b] = [index, index + 1].map((at) => (at / 26) * Math.PI * 2 - Math.PI / 2);
          return t.inked(
            polygon([
              [mx, my],
              [mx + Math.cos(a!) * 11, my + Math.sin(a!) * 11],
              [mx + Math.cos(b!) * 11, my + Math.sin(b!) * 11],
            ]),
            index % 2 ? '#a98259' : '#825d44',
            0.025,
          );
        }),
        t.stroke(circle(mx, my, 4.4), '#d9b26a', 0.12, 'opacity="0.8"'),
        t.stroke(circle(mx, my, 4), '#d9b26a', 0.04, 'opacity="0.8"'),
      );
      canvas.roughen(rect(17, 3, 16, 13), { frequency: 0.4, color: '#2c1c1c', amount: 0.3 });
    });

    // Where the floor has already gone.
    const holes = (
      [
        [21, 6.4, 0.85],
        [28.8, 6.3, 0.95],
        [21.2, 12.2, 1],
        [28.4, 12, 0.8],
      ] as const
    ).map(([x, y, radius]) =>
      polygon(rough(ring([x, y], radius, 10, random, 0.25), random, { step: 0.35, amount: 0.07 })),
    );
    for (const hole of holes) {
      canvas.add(t.fill(hole, '#1d3a49'));
      canvas.sunken(hole, 0.3, 0.7);
      canvas.add(t.stroke(hole, t.INK, 0.08), t.stroke(hole, '#c79a68', 0.03));
    }

    canvas.raised(
      [
        gangway([8.4, 13.6], [9.2, 16.2], random, 0.8),
        gangway([7.6, 9.2], [9.4, 5.8], random, 0.8),
        gangway([12.2, 18.6], [15.2, 18.4], random, 0.8),
        gangway([15.6, 4.6], [18.2, 6.4], random, 0.8),
        gangway([19.6, 16.8], [20.4, 13.8], random, 0.8),
      ],
      0.3,
      0.6,
    );

    const stump = { color: '#8f8088', width: 0.3, blocks: 0.7 };
    const wall = (...points: Point[]) => t.wall(line(points), stump);
    canvas.raised(
      [
        // The terrace, with what is left of its railing.
        wall([4, 9], [6.6, 8.75]),
        wall([4, 13.6], [6.9, 13.8]),
        c.lamp(4.4, 9),
        c.lamp(6.4, 13.75),
        t.statue(8, 9.6, 90),
        // The cloakroom, still open.
        wall([6, 20.6], [6, 16.5], [8.2, 16.3]),
        wall([10.9, 16], [12, 15.95]),
        t.table(9.4, 18.1, 3.2, 0.7, random, { color: '#5f3f2c' }),
        t.stroke(
          line([
            [6.5, 20.4],
            [11.7, 20.5],
          ]),
          '#c9a45c',
          0.06,
        ),
        ...Array.from({ length: 9 }, (_, index) =>
          t.inked(
            curve(ring([6.9 + index * 0.55, 20.4], 0.3, 7, random, 0.2), true),
            ['#5d3a44', '#3f4a5e', '#4f5a48', '#6a5a44'][index % 4]!,
            0.035,
          ),
        ),
        // The gallery, where the shoes wait.
        wall([8, 1.7], [15.5, 1.55]),
        wall([15.6, 1.6], [15.8, 3.6]),
        c.portrait(9.3, 1.75, 0, '#17141a'),
        c.portrait(11.6, 1.72, 0, '#d8b89a'),
        c.portrait(13.9, 1.68, 0, '#17141a'),
        ...[2.7, 4.1].flatMap((y) => [
          t.inked(rect(9, y, 5.6, 0.5), '#5f3f2c', 0.045),
          ...Array.from({ length: 11 }, (_, index) =>
            c.shoes(
              9.3 + index * 0.5,
              y + 0.23,
              random.between(-14, 14),
              random.pick(['#8c3b45', '#d9cdb4', '#3f4a5e', '#c9a45c', '#5d4436', '#7a8f6a']),
            ),
          ),
        ]),
        t.stool(12.2, 5.5, 0.24, '#6e2f3c'),
        // The garden, with one mirror that still turns.
        c.tub(15.5, 16.8, 0.52, random),
        c.tub(15.6, 20, 0.55, random),
        c.tub(19.3, 20.1, 0.5, random),
        t.inked(circle(17.4, 19.2, 0.78), '#8f8d92', 0.06),
        t.inked(circle(17.4, 19.2, 0.55), '#ffe9a8', 0.04),
        c.mirror(18.5, 17.5, -38, 2),
        t.inked(circle(18.5, 17.5, 0.16), '#8f7440', 0.03),
        ...[
          [15, 16.2],
          [16.9, 16.3],
          [20.2, 18.6],
        ].map(([x, y]) =>
          t.stroke(
            line([
              [x!, y!],
              [x! + 0.5, y! + 0.9],
            ]),
            '#cfd8dc',
            0.07,
          ),
        ),
      ],
      0.22,
      0.6,
    );

    // The ballroom goes on as if nothing had happened.
    canvas.raised(
      [
        wall([18.2, 4.5], [24.4, 3.8], [31.4, 4.3]),
        wall([31.7, 4.6], [31.9, 7.4]),
        ...[
          [20.2, 4.55, -6],
          [23, 4.25, -6],
          [26.2, 4.2, 4],
          [29.2, 4.4, 4],
        ].map(([x, y, degrees]) => c.mirror(x!, y!, degrees, 1.7)),
        t.inked(rect(28.9, 7.7, 2.5, 3.2), '#5f4032', 0.06),
        t.inked(
          polygon([
            [29.2, 8.1],
            [31, 8.1],
            [31, 9.4],
            [30.2, 10.5],
            [29.2, 10.5],
          ]),
          '#2b2129',
          0.05,
        ),
        t.fill(rect(29.24, 8.3, 0.24, 2), '#efe6d2'),
        t.stool(28.75, 9.3, 0.24, '#6e2f3c'),
        // The chandelier has come down, and is still lit.
        t.stroke(circle(24.8, 13, 0.7), t.INK, 0.17),
        t.stroke(circle(24.8, 13, 0.7), '#c9a45c', 0.1),
        t.stroke(
          line([
            [24.1, 13],
            [25.5, 13],
          ]),
          '#c9a45c',
          0.07,
        ),
        t.stroke(
          line([
            [24.8, 12.3],
            [24.8, 13.7],
          ]),
          '#c9a45c',
          0.07,
        ),
        ...Array.from({ length: 8 }, (_, index) => {
          const at = (index / 8) * Math.PI * 2;
          return t.candle(24.8 + Math.cos(at) * 0.7, 13 + Math.sin(at) * 0.7);
        }),
      ],
      0.22,
      0.6,
    );

    // What the river has taken already.
    canvas.raised(
      [
        t.turned(
          11.4,
          9.6,
          24,
          t.inked(rect(-0.9, -0.45, 1.8, 0.9), '#5f3a2c', 0.05) +
            t.fill(rect(-0.75, -0.3, 1.5, 0.6), '#ddd5c6'),
        ),
        t.stool(12.9, 11, 0.24, '#6e2f3c'),
        t.stool(10.4, 11.4, 0.22, '#6e2f3c'),
        c.portrait(13.6, 9.2, 40, '#17141a'),
        c.portrait(2.6, 5.4, -20, '#17141a'),
        t.crate(14.6, 12.6, 0.7, 20),
        t.barrel(3.4, 18.2, 0.34),
      ],
      0.1,
      0.5,
    );
    canvas.add(
      ...(
        [
          [11.9, 12.6, 30],
          [13.8, 10.6, -20],
          [15.4, 9.4, 60],
          [12.2, 7.6, 10],
          [16, 13.4, -50],
          [17, 2.6, 24],
          [2.4, 16.4, 70],
          [22, 17.6, -12],
          [23.2, 10.6, 40],
          [26.6, 7.6, -30],
        ] as const
      ).map(([x, y, degrees]) => c.score(x, y, degrees)),
    );

    // The boat that brought them, and the barge that brought the music.
    ship(canvas, [1.9, 11.4, 90], [3.2, 1.5], random, {
      deck: [
        t.inked(rect(-0.6, -0.55, 0.22, 1.1), '#a47345', 0.03),
        t.inked(rect(0.4, -0.5, 0.22, 1), '#a47345', 0.03),
      ],
    });
    ship(canvas, [27.8, 18.9, 0], [9.6, 4], random, {
      deck: [
        t.inked(rect(-3.9, -1.1, 1.7, 2.2), '#6d5140', 0.05),
        t.inked(rect(-0.4, -0.5, 1.3, 0.9), '#9a7430', 0.05),
        ...(
          [
            [-1.4, -1, 'fiddle'],
            [-1.4, 0.9, 'horn'],
            [-0.4, -1.3, 'cello'],
            [-0.3, 1.2, 'drum'],
            [0.8, -1.2, 'fiddle'],
            [0.9, 1.1, 'fiddle'],
            [1.9, -0.8, 'horn'],
            [2, 0.8, 'cello'],
          ] as const
        ).map(([x, y, plays]) => c.musician(x, y, -90, plays)),
        c.lamp(3.4, 0),
        c.lamp(-4.2, 0),
      ],
    });

    canvas.darkness('#5a628f', 0.5, [
      [17.6, 18.8, 5, 1],
      [24.8, 9.2, 8, 0.95],
      [9, 18.4, 3.6, 0.7],
      [11.8, 3.8, 4.4, 0.7],
      [6, 11.2, 3.8, 0.7],
      [28, 18.8, 5, 0.75],
    ]);
    // Noon, out of the fountain and out of the cracks.
    canvas.glow(17.4, 19.2, 4.6, '#ffe6a0', 0.7);
    canvas.glow(24.8, 9.2, 6.6, '#ffd9a0', 0.36);
    for (const [x, y] of [
      [21, 6.4],
      [28.8, 6.3],
      [21.2, 12.2],
      [28.4, 12],
    ] as const) {
      canvas.glow(x, y, 1.5, '#ffe6a0', 0.32);
    }
    canvas.glow(24.8, 13, 2.6, '#ffbe6b', 0.45);
    c.lights(
      canvas,
      [
        [4.4, 9],
        [6.4, 13.75],
        [31.2, 18.9],
        [23.6, 18.9],
      ],
      2,
    );
    c.fog(canvas, [
      [1, 2, 4.4, 0.5],
      [2, 20.6, 4, 0.5],
      [22, 0.6, 5, 0.35],
      [33.4, 1.4, 3.6, 0.45],
      [33.8, 16.4, 3, 0.35],
      [12.6, 10.6, 3, 0.25],
    ]);
  },
};
