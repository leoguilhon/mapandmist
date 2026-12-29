import type { MapDrawing } from '../../canvas.ts';
import { scattered, ship, water } from '../../scenery.ts';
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
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as s from './things.ts';

/** An island no chart shows: a beach, a lagoon, and a house of stone that hums. */
export const unchartedIsland: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(631);
    s.sea(canvas, canvas.everything, {
      deep: '#2b8590',
      dark: '#1a5a6c',
      light: '#8fd0c0',
      ripples: 0.34,
    });
    const coast = rough(
      [
        [5.2, 6.4],
        [8.6, 3.4],
        [13.6, 2.6],
        [18, 1.4],
        [24, 1.8],
        [30, 0.8],
        [34.4, 3.2],
        [35, 9],
        [33.6, 14],
        [34, 18.4],
        [30, 21.6],
        [24, 22.4],
        [17.6, 21.8],
        [12, 22.8],
        [7, 20.6],
        [5, 16.4],
        [4.2, 11.4],
      ],
      random,
      { step: 1.7, amount: 0.32 },
    );
    const land = curve(coast, true);
    for (const [width, color, opacity] of [
      [6, '#5bb5ad', 0.4],
      [3.6, '#8fd6c4', 0.45],
      [1.7, '#c8ecd8', 0.5],
      [0.8, '#f4f8ea', 0.75],
    ] as const) {
      canvas.add(t.stroke(land, color, width, `opacity="${opacity}"`));
    }
    canvas.ground(
      land,
      '#dcc795',
      { frequency: 0.25, octaves: 3, color: '#b89d68', amount: 0.6 },
      { frequency: 0.8, color: '#f0e2b8', amount: 0.4 },
      { frequency: 6, octaves: 2, color: '#8d7748', amount: 0.35, contrast: 5 },
    );
    canvas.add(
      `<g clip-path="${canvas.clip(land)}">${t.stroke(land, '#a98d5c', 1.1, 'opacity="0.45"')}</g>`,
    );

    // The jungle, which leaves the beach to the west alone.
    const jungle = rough(
      [
        [10.4, 5.6],
        [14.4, 3.8],
        [19, 2.8],
        [24.4, 3],
        [30, 2.2],
        [33.4, 4.2],
        [33.6, 9],
        [32.2, 14],
        [32.6, 17.6],
        [29.4, 20.2],
        [23.6, 21],
        [17.6, 20.4],
        [12.6, 20.8],
        [9.6, 18.4],
        [10.8, 14.6],
        [9.4, 11],
      ],
      random,
      { step: 1.3, amount: 0.35 },
    );
    const green = curve(jungle, true);
    canvas.add(t.stroke(green, '#8f9a55', 1.1, 'opacity="0.5"'));
    canvas.ground(
      green,
      '#5f7d3f',
      { frequency: 0.2, octaves: 3, color: '#33552b', amount: 0.8 },
      { frequency: 0.5, color: '#93a550', amount: 0.4 },
      { frequency: 5, octaves: 2, color: '#24401f', amount: 0.45, contrast: 4 },
    );

    // The lagoon, with a shallow rim.
    const shore = rough(
      [
        [16, 11.4],
        [17.6, 9.2],
        [21, 8.4],
        [24.4, 9.4],
        [25.4, 12],
        [24.2, 14.8],
        [21, 16],
        [17.6, 15.2],
        [15.8, 13.4],
      ],
      random,
      { step: 1.2, amount: 0.2 },
    );
    const lagoon = curve(shore, true);
    canvas.add(t.stroke(lagoon, '#d2c08a', 1.7), t.stroke(lagoon, '#a08a58', 0.7, 'opacity="0.6"'));
    water(canvas, lagoon, { deep: '#2f9a97', dark: '#176474', light: '#a4e2cc', foam: 0.5 });
    s.caustics(canvas, lagoon, '#d8fff0', 0.18);

    // Paths that many feet, most of them with claws, have made.
    const paths = [
      curve([
        [6, 12],
        [9.6, 12.2],
        [12.6, 11.4],
        [15.4, 11.6],
      ]),
      curve([
        [14.6, 11.6],
        [15.4, 8.6],
        [18, 7],
        [22, 6.8],
        [25.4, 7.2],
        [28, 6.6],
      ]),
      curve([
        [14.8, 12],
        [14.6, 14.8],
        [15.4, 17],
        [18.4, 17.8],
        [22.6, 17.8],
        [26, 16.6],
        [28.4, 15.6],
      ]),
      curve([
        [25.6, 7.6],
        [27, 10],
        [27.8, 13],
        [28.2, 15],
      ]),
    ];
    for (const [width, color, opacity] of [
      [1.9, '#8f8350', 0.5],
      [1.3, '#b9a56e', 0.9],
    ] as const) {
      canvas.add(...paths.map((path) => t.stroke(path, color, width, `opacity="${opacity}"`)));
    }
    // Two clearings: the village of the lagoon, and one that somebody dug up.
    for (const [x, y, rx, ry] of [
      [20.4, 6.2, 4.2, 1.9],
      [28.6, 15.8, 2.7, 2.2],
      [16.4, 18, 1.9, 1.5],
    ] as const) {
      const open = `M${x - rx} ${y}a${rx} ${ry} 0 1 1 ${rx * 2} 0a${rx} ${ry} 0 1 1 ${-rx * 2} 0Z`;
      canvas.add(t.fill(open, '#b9a56e', 'opacity="0.85"'));
      canvas.roughen(open, { frequency: 0.8, color: '#7d6d3f', amount: 0.45 });
    }
    canvas.add(
      ...scattered(random, 190, [9, 2, 25, 19], { within: jungle, without: [shore], apart: 0.45 })
        .filter(([x, y]) => !(x > 26.4 && x < 34 && y > 2.6 && y < 9.6))
        .map((at) => t.grassTuft(...at, random, random.pick(['#3f6a2f', '#7f9a45', '#2f5426']))),
    );

    // The house of the four shells.
    const house = rect(27, 3, 6, 6);
    canvas.raised([t.inked(rect(26.5, 2.5, 7, 7), '#77806f', 0.08)], 0.4, 0.7);
    canvas.add(
      `<g clip-path="${canvas.clip(house)}">${t.flagstones([27, 3, 6, 6], random, { color: '#99a594', cracked: 0.3 })}</g>`,
    );
    canvas.roughen(
      rect(26.5, 2.5, 7, 7),
      { frequency: 0.5, color: '#4c6b45', amount: 0.45, contrast: 4 },
      { frequency: 1.6, color: '#2c3a30', amount: 0.3, contrast: 5 },
    );
    const basin = circle(30, 6, 1.5);
    canvas.add(t.inked(circle(30, 6, 1.75), '#7f8c80', 0.07));
    water(canvas, basin, { deep: '#123f4c', dark: '#071d28', light: '#4fb0a4', foam: 0.35 });
    canvas.sunken(house, 0.6, 0.6);
    canvas.raised([
      s.shell(28, 4, -45, 0.62, '#e6d3bb'),
      s.shell(32, 4, 45, 0.62, '#d9b7a8'),
      s.shell(32, 8, 135, 0.62, '#c3cbc2'),
      s.shell(28, 8, -135, 0.62, '#cdb7cf'),
      t.inked(rect(32.35, 5.5, 0.6, 1), '#aab3a4', 0.05),
    ]);
    canvas.raised(
      [
        ...(
          [
            [
              [27, 5.2],
              [27, 3],
              [31.2, 3],
            ],
            [
              [32, 3],
              [33, 3],
              [33, 9],
              [30.2, 9],
            ],
            [
              [29, 9],
              [27, 9],
              [27, 6.8],
            ],
          ] as const
        ).map((points) => t.wall(line(points), { width: 0.55, color: '#98a292', blocks: 0.8 })),
        t.rock(31.6, 2.9, 0.32, random, '#98a292'),
        t.rock(29.6, 9.2, 0.35, random, '#98a292'),
        t.statue(26.4, 4.6, -90, '#9aa595'),
        t.statue(26.4, 7.4, -90, '#9aa595'),
      ],
      0.25,
      0.6,
    );

    canvas.raised([
      // The village: huts, a fire and drying racks.
      s.hut(18, 5.4, 1.15, random),
      s.hut(20.8, 4.7, 1.3, random),
      s.hut(23.4, 5.4, 1.1, random),
      t.campfire(20.7, 7, random),
      t.stroke('M16.6 7.4L17.9 7.9', '#6b4a2c', 0.09),
      s.fish(16.95, 7.7, 100, 0.22, '#a9b4b4'),
      s.fish(17.4, 7.9, 95, 0.22),
      s.netting(22.8, 7.4, 0.5, random),
      s.rowboat(19.4, 9.7, 14, random, { length: 2.4, width: 0.8, color: '#7d5b3c' }),
      // The castaway: a hut that leans, and forty years of scratches on a rock.
      s.hut(16.6, 18.1, 1.05, random),
      t.campfire(18.3, 18.7, random),
      t.rock(14.8, 18.9, 0.55, random, '#a09a8c'),
      t.stool(18.3, 17.7),
      t.barrel(15.5, 16.9, 0.28),
      // The tooth, the five holes of someone who read the map the wrong way up, and the stone
      // on the other side, where the shadow drinks.
      t.rock(30.4, 14.2, 0.95, random, '#a8a294'),
      ...(
        [
          [28.7, 16.3, 0.55],
          [27.3, 15.8, 0.45],
          [29.2, 17.4, 0.4],
          [27.4, 17.2, 0.5],
          [28.5, 14.5, 0.42],
        ] as const
      ).flatMap(([x, y, radius]) => [
        t.inked(
          curve(ring([x + radius * 0.9, y + radius * 0.5], radius * 0.75, 9, random, 0.14), true),
          '#a08a58',
          0.04,
        ),
        t.inked(curve(ring([x, y], radius, 10, random, 0.12), true), '#3a2c1e', 0.05),
      ]),
      t.inked(curve(ring([32.4, 15.1], 0.85, 9, random, 0.1), true), '#b9b3a2', 0.06),
      t.inked(curve(ring([32.4, 15.1], 0.42, 9, random, 0.12), true), '#7fa7a4', 0.035),
      t.fill(curve(ring([32.32, 15], 0.18, 8, random, 0.2), true), '#d6ece2', 'opacity="0.6"'),
      t.bones(27, 14.6, random),
      t.bones(30.4, 16.4, random),
    ]);

    // What the reef keeps: half a ship, and a nest on its mast.
    ship(canvas, [6.3, 5, -28], [6.4, 3], random, {
      color: '#6f665a',
      holes: [
        [-1.2, 0.3, 0.8],
        [1.3, -0.3, 0.55],
      ],
      deck: [s.mast(0.4, 0.2, 3, { cloth: '#a8a290', radius: 0.24, degrees: 18 })],
    });
    canvas.raised([
      t.fill(
        curve(
          rough(
            [
              [6.2, 4.4],
              [7.4, 4.4],
              [7.5, 5.4],
              [6.3, 5.5],
            ],
            random,
            { step: 0.5, amount: 0.12 },
          ),
          true,
        ),
        '#8d7444',
        `stroke="${t.INK}" stroke-width="0.04"`,
      ),
      t.bones(6.8, 4.9, random),
      s.rowboat(5.4, 13.4, 188, random, { length: 3.2, color: '#8a6a48' }),
      s.coil(7.2, 14.2, 0.28),
      t.rock(3.8, 8.4, 0.7, random, '#8c9390'),
      t.rock(2.8, 9.8, 0.45, random, '#8c9390'),
      t.rock(4.2, 17.8, 0.6, random, '#8c9390'),
      t.rock(8.8, 8.2, 0.5, random, '#a39c8e'),
      t.rock(8.4, 16.6, 0.4, random, '#a39c8e'),
      s.seaStar(7.4, 10, 0.24, random),
      s.seaStar(6.8, 17.6, 0.22, random, '#b98552'),
      s.shell(8.4, 13.6, 30, 0.2),
      s.shell(6.2, 8.2, 110, 0.18, '#d9b7a8'),
      t.inked(rect(7.9, 18.2, 1.4, 0.3), '#7d6a52', 0.04, 'transform="rotate(-20 8.6 18.4)"'),
      ...scattered(random, 9, [15.6, 8.6, 10, 7.4], { apart: 1.4 })
        .filter((at) => !inside(at, shore))
        .map(([x, y]) => t.rock(x, y, random.between(0.18, 0.32), random, '#a8a08c')),
    ]);

    // Where nothing may stand: the clearings, the paths, the house and the lagoon.
    const open: readonly (readonly [x: number, y: number, radius: number])[] = [
      ...[16.8, 18.6, 20.4, 22.2, 24].map((x) => [x, 5.6, 2.5] as const),
      ...[28, 30, 32].flatMap((x) => [4, 6, 8].map((y) => [x, y, 2.7] as const)),
      ...[27.4, 28.8, 30.2].map((x) => [x, 15.6, 2.6] as const),
      ...[16.4, 18].map((x) => [x, 18, 2.2] as const),
      [32.4, 15.1, 2.3],
      [20.8, 12, 5.6],
    ];
    const ways: readonly Point[] = [
      ...[9.4, 10.8, 12.2, 13.6, 15].map((x): Point => [x, 11.8]),
      ...[8.4, 9.6, 13.4, 14.8, 16].map((y): Point => [14.7, y]),
      ...[19, 20.4, 21.8, 23.2, 24.6].map((x): Point => [x, 17.8]),
      ...[8.6, 10, 11.4, 12.8].map((y): Point => [26.4 + y * 0.09, y]),
    ];
    const free = ([x, y]: Point) =>
      open.every(([a, b, radius]) => Math.hypot(x - a, y - b) > radius) &&
      ways.every(([a, b]) => Math.hypot(x - a, y - b) > 1.75);
    const trees = scattered(random, 260, [9.4, 2, 24.6, 19.4], {
      within: jungle,
      apart: 1.05,
    }).filter(free);
    canvas.raised(
      [
        ...trees.map((at, index) =>
          index % 5 < 2
            ? t.tree(...at, random.between(0.85, 1.4), random, ['#25452a', '#7fa04a'])
            : s.palm(...at, random.between(1, 1.45), random),
        ),
        s.palm(10.2, 8.6, 1.2, random),
        s.palm(9.2, 15.6, 1.1, random),
        s.palm(25.6, 10.6, 1, random),
        s.palm(14.2, 9.4, 1.1, random),
        s.palm(15.6, 15.9, 0.95, random),
        s.palm(26.2, 13.2, 1, random),
        ...scattered(random, 22, [11, 3, 22, 18], { within: jungle, apart: 1 })
          .filter(free)
          .map((at) => t.bush(...at, random.between(0.3, 0.55), random)),
      ],
      0.45,
      0.5,
    );
    canvas.add(
      t.waves(
        scattered(random, 46, [0.4, 0.4, 35, 23], { without: [coast], apart: 1.3 }),
        random,
        '#f2fbf2',
        0.45,
      ),
    );
    canvas.darkness('#6f7fa0', 0.3, [
      [7, 12, 11, 1],
      [20.6, 11, 11, 1],
      [30, 6, 6, 0.8],
      [28.6, 16, 6, 0.9],
    ]);
    canvas.glow(14, 4, 20, '#fff0c0', 0.16);
    canvas.glow(30, 6, 3.6, '#5fe0cc', 0.3);
    canvas.glow(20.7, 7, 2.6, '#ffb45a', 0.4);
    canvas.glow(18.3, 18.7, 2.2, '#ffb45a', 0.4);
  },
};
