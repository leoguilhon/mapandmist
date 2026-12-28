import type { MapDrawing } from '../canvas.ts';
import { hollows, paved, scattered } from '../scenery.ts';
import { circle, curve, line, randomFrom, rect, ring, rough, type Point } from '../shapes.ts';
import * as t from '../things.ts';

/** An old dwarven gate on a mountain road, now the camp of an orc band. */
export const mountainGate: MapDrawing = {
  columns: 34,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(71);
    const hall = [23, 6, 9, 9] as const;
    const prison = [23, 17, 6, 4] as const;
    const store = [23, 1.5, 6, 3] as const;
    const corridors = [
      [20, 9, 3.2, 3],
      [25, 14.9, 1.4, 2.2],
      [25, 4.4, 1.4, 1.7],
      [31.9, 9.8, 4, 1.6],
    ] as const;
    const floors = [hall, prison, store, ...corridors].map(([x, y, w, h]) => rect(x, y, w, h));
    const all = floors.join('');
    hollows(canvas, floors, { rock: '#6a625e', wall: '#938c82' });
    paved(canvas, hall, random, { color: '#8a8178' });
    paved(canvas, prison, random, { color: '#706a63', cracked: 0.3 });
    paved(canvas, store, random, { color: '#7a726a' });
    for (const corridor of corridors) paved(canvas, corridor, random, { color: '#77706a' });
    canvas.roughen(
      all,
      { frequency: 0.25, color: '#2f2927', amount: 0.55 },
      { frequency: 1.4, color: '#1f1b1d', amount: 0.3, contrast: 5 },
    );
    canvas.sunken(all, 0.7, 0.7);

    // The yard, between the wall and the face of the mountain.
    const yard: Point[] = [
      [-3, -3],
      ...rough(
        [
          [21.6, -3],
          [20.6, 2],
          [21.2, 5],
          [20.6, 8.2],
          [20.9, 9],
          [20.9, 12],
          [20.5, 13],
          [21.2, 17],
          [20.4, 20],
          [21, 25],
        ],
        random,
        { closed: false, step: 1, amount: 0.15 },
      ),
      [-3, 25],
    ];
    const ground = curve(yard, true);
    canvas.add(t.stroke(ground, t.INK, 0.5), t.stroke(ground, '#8a8076', 0.4));
    canvas.ground(
      ground,
      '#9a9084',
      { frequency: 0.2, octaves: 3, color: '#6b6159', amount: 0.75 },
      { frequency: 0.5, color: '#c3bbae', amount: 0.4 },
      { frequency: 5, octaves: 2, color: '#403a37', amount: 0.4, contrast: 4 },
    );
    const outside = canvas.clip(ground);

    // The drop on both sides of the road up.
    const drops: Point[][] = [
      [
        [-2, -2],
        [8.4, -2],
        [7.6, 2.4],
        [5.4, 4.6],
        [2.4, 5.4],
        [-2, 6],
      ],
      [
        [-2, 15.6],
        [2.6, 16.2],
        [5.8, 17.2],
        [7.8, 19.6],
        [8.4, 24],
        [-2, 24],
      ],
    ];
    for (const drop of drops) {
      const edge = curve(rough(drop, random, { step: 1, amount: 0.25 }), true);
      canvas.add(t.stroke(edge, '#5b534d', 1.1, 'opacity="0.6"'));
      canvas.ground(
        edge,
        '#3a3638',
        { frequency: 0.4, color: '#16141a', amount: 0.8 },
        { frequency: 1.4, color: '#6d6462', amount: 0.35, contrast: 5 },
      );
      canvas.add(t.stroke(edge, t.INK, 0.12));
      canvas.sunken(edge, 1.4, 0.95);
    }
    const road = curve([
      [-2, 11.4],
      [3, 10.6],
      [7, 10.8],
      [12, 10.4],
      [16, 10.6],
      [21, 10.5],
    ]);
    canvas.add(
      `<g clip-path="${outside}">${t.stroke(road, '#7d7266', 2.7, 'opacity="0.5"')}${t.stroke(road, '#aaa092', 2, 'opacity="0.75"')}</g>`,
    );
    canvas.add(
      ...scattered(random, 60, [0, 0, 20, 22], { without: drops, apart: 0.8 }).map(([x, y]) =>
        t.rock(x, y, random.between(0.07, 0.16), random, '#a09689'),
      ),
    );

    canvas.raised([
      // The yard: fires, tents and the pen of the ogre.
      t.campfire(15.4, 6.6, random),
      t.tent(12.4, 4, 20),
      t.tent(15.2, 3, -8, { color: '#8a6f52' }),
      t.tent(18.6, 4.4, -28, { color: '#94785a' }),
      t.table(17.7, 7, 1.7, 0.9, random, { degrees: 20 }),
      t.stool(14.3, 6.2),
      t.stool(15.8, 7.7),
      t.stool(16.5, 6),
      t.inked(curve(ring([13.8, 17], 1.25, 13, random, 0.18), true), '#8d7444', 0.04),
      t.bones(16.4, 15.2, random),
      t.bones(12.1, 15.4, random),
      t.bones(16.8, 18, random),
      ...[11.4, 12.6, 13.8, 15, 16.2, 17.4].map((x) =>
        t.inked(circle(x, 14, 0.13), '#6b4a2c', 0.03),
      ),
      t.stroke(
        line([
          [11.4, 14],
          [15, 14],
        ]),
        '#6b4a2c',
        0.1,
      ),
      t.stroke(
        line([
          [17.5, 14],
          [17.5, 20.6],
        ]),
        '#6b4a2c',
        0.1,
      ),
      // What was taken from the villages.
      t.inked(rect(18, 15.4, 2, 1.3), '#8a5f39', 0.05, 'transform="rotate(12 19 16)"'),
      t.sack(18.6, 16, random),
      t.sack(19.4, 16.2, random),
      t.barrel(19.6, 17.8),
      t.barrel(18.8, 18.2),
      t.crate(19.7, 14.3, 0.8, 8),
    ]);
    // The wall across the pass, with a tower at each end.
    const stone = { color: '#a39a8c', width: 0.85, blocks: 0.8 };
    canvas.raised(
      [
        t.wall(
          line([
            [9.6, 4.8],
            [9.6, 9],
          ]),
          stone,
        ),
        t.wall(
          line([
            [9.6, 12],
            [9.6, 16.6],
          ]),
          stone,
        ),
        ...(
          [
            [9.6, 3.2],
            [9.6, 18.2],
          ] as const
        ).map(([x, y]) => {
          const top = circle(x, y, 1.75);
          return (
            `<g clip-path="${canvas.clip(top)}">${t.flagstones([7, Math.floor(y) - 2, 6, 6], random, { color: '#a19a8f' })}</g>` +
            t.wall(circle(x, y, 1.75), { ...stone, width: 0.5 })
          );
        }),
        // One leaf of the gate still stands.
        t.inked(rect(9.15, 8.9, 0.9, 0.35), '#6d665d', 0.05),
        t.inked(rect(9.15, 11.8, 0.9, 0.35), '#6d665d', 0.05),
        t.inked(rect(9.5, 9.2, 0.22, 1.4), '#7a4c2a', 0.05),
        t.turned(9.9, 11.9, 48, t.inked(rect(-0.1, -1.4, 0.22, 1.4), '#7a4c2a', 0.05)),
        t.banner(9, 7.4, 90, '#6e2f2a'),
        t.banner(9, 13.8, 90, '#6e2f2a'),
      ],
      0.35,
      0.6,
    );
    canvas.raised([
      t.torch(8.9, 8.6),
      t.torch(8.9, 12.4),
      t.barrel(9.2, 2.6, 0.28),
      t.crate(10.1, 18.9, 0.6, 12),
      ...(
        [
          [3.4, 7.6, 0.8],
          [5.6, 14, 0.7],
          [1.4, 8.8, 0.45],
          [7.4, 6.6, 0.55],
          [6.6, 15.4, 0.4],
          [11.6, 20.6, 0.8],
          [12.8, 1.1, 0.7],
          [19.6, 1.2, 0.9],
          [19.6, 20.6, 0.8],
        ] as const
      ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#8f867b')),
    ]);

    canvas.add(t.rug(24, 9.3, 5.4, 2.4, '#6e2f2a'));
    canvas.raised([
      // The hall of the dwarves, and the chair the chief made his.
      ...(
        [
          [24.6, 7.6],
          [27.4, 7.6],
          [24.6, 13.4],
          [27.4, 13.4],
        ] as const
      ).map(([x, y]) => t.pillar(x, y, 0.45, '#aba294')),
      t.inked(rect(29.6, 8.4, 2.2, 4.2), '#a0978a', 0.06),
      t.inked(rect(30.1, 9.7, 1.1, 1.6), '#6d4526', 0.06),
      t.inked(rect(30.3, 9.95, 0.8, 1.1), '#8c3b35', 0.03),
      t.inked(rect(31, 9.6, 0.35, 1.8), '#5c3a20', 0.05),
      t.bones(29.9, 8.9, random),
      t.bones(29.9, 12.1, random),
      t.banner(29.4, 6.1, 0, '#6e2f2a'),
      t.banner(29.4, 14.9, 180, '#6e2f2a'),
      t.table(26, 6.75, 2.4, 0.8, random),
      t.barrel(31.3, 6.8),
      t.barrel(31.3, 14.2),
      t.chest(31.2, 13.1, 90),
      t.torch(23.2, 8.4),
      t.torch(23.2, 12.6),
      // Those who wait for a ransom.
      t.bars([23, 18.6], [27.6, 18.6]),
      t.bars([27.6, 18.6], [27.6, 21]),
      t.bed(28.5, 18.1, 0, { width: 0.8, length: 1.6, cloth: '#7d7260' }),
      t.bones(23.7, 20.4, random),
      t.sack(24.8, 20.4, random, '#b9b3a4'),
      t.torch(26.9, 17.2),
      // The tribute, counted and ready to go up.
      t.chest(23.7, 2.1),
      t.chest(24.8, 2.1),
      t.crate(28.4, 2.2, 0.8, 7),
      t.crate(28.2, 3.8, 0.65, -9),
      t.barrel(27.3, 2.1),
      t.sack(23.6, 3.7, random),
      t.coins(24.3, 3, 0.55, random, 26),
    ]);
    canvas.raised(
      [
        t.door(21, 10.5, 90, 2.6, '#6a4a32'),
        t.door(25.7, 15, 0, 1.2, '#5d6066'),
        t.door(25.7, 6, 0, 1.2),
        t.door(32, 10.6, 90, 1.4),
      ],
      0.15,
    );

    canvas.darkness('#565579', 0.68, [
      [6, 10.6, 11, 0.85],
      [15, 6.6, 8, 0.95],
      [15.5, 16, 7, 0.7],
      [27.4, 10.5, 7, 0.9],
      [26.4, 18.6, 3.8, 0.7],
      [26, 3, 3.8, 0.7],
    ]);
    canvas.glow(15.4, 6.6, 5.4, '#ffa64a', 0.6);
    for (const [x, y] of [
      [8.9, 8.6],
      [8.9, 12.4],
      [23.2, 8.4],
      [23.2, 12.6],
      [26.9, 17.2],
    ] as const) {
      canvas.glow(x, y, 3, '#ffb45a', 0.45);
    }
    canvas.glow(24.3, 3, 2.6, '#ffd36b', 0.4);
  },
};
