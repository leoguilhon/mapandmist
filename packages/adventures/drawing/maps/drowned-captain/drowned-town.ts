import type { MapDrawing } from '../../canvas.ts';
import { scattered } from '../../scenery.ts';
import {
  circle,
  curve,
  inside,
  line,
  polygon,
  randomFrom,
  rect,
  ring,
  rough,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as s from './things.ts';

const PINK = '#c9697a';
const GOLD = '#cf9a4c';
const VIOLET = '#8d6aa8';
const WHITE = '#dfe4d8';

/** The first port, under forty feet of water: a reef, a square, a temple and a grave. */
export const drownedTown: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(641);
    canvas.ground(
      canvas.everything,
      '#7f9c8c',
      { frequency: 0.16, octaves: 3, color: '#4f7871', amount: 0.75 },
      { frequency: 0.4, color: '#b9bd97', amount: 0.45 },
      { frequency: [0.7, 2.6], octaves: 2, color: '#456a66', amount: 0.35, contrast: 5 },
      { frequency: 6, octaves: 2, color: '#35514e', amount: 0.3, contrast: 5 },
    );

    // The trench: the bottom ends here, and nobody has seen the other one.
    const rim = rough(
      [
        [-2, 18.4],
        [3, 18],
        [7, 19.2],
        [12, 19.4],
        [16, 21],
        [21, 20.8],
        [23.4, 22.4],
        [24, 27],
      ],
      random,
      { closed: false, step: 1.1, amount: 0.3 },
    );
    const trench: Point[] = [...rim, [-2, 27]];
    const drop = curve(trench, true);
    canvas.add(t.stroke(drop, '#3d5f5c', 1.7, 'opacity="0.7"'));
    canvas.ground(
      drop,
      '#0c2a36',
      { frequency: 0.3, color: '#04121b', amount: 0.85 },
      { frequency: 1.2, color: '#2a5a62', amount: 0.28, contrast: 5 },
    );
    canvas.add(t.stroke(drop, t.INK, 0.14));
    canvas.sunken(drop, 1.8, 0.95);

    // Streets under the sand: the square, and the way to the temple.
    const square = curve(
      rough(
        [
          [12.2, 8],
          [16, 7],
          [21.4, 7.4],
          [22.6, 10],
          [22, 14.6],
          [18, 16.4],
          [13, 15.4],
          [11.4, 12],
        ],
        random,
        { step: 1, amount: 0.3 },
      ),
      true,
    );
    const street = rect(21, 9.5, 5, 3);
    for (const [shape, box] of [
      [square, [11, 6, 13, 12]],
      [street, [21, 9, 6, 4]],
    ] as const) {
      canvas.add(
        `<g clip-path="${canvas.clip(shape)}" opacity="0.85">${t.flagstones(box, random, { color: '#8fa79b', cracked: 0.35 })}</g>`,
      );
      canvas.roughen(
        shape,
        { frequency: 0.45, color: '#9fae8c', amount: 0.65, contrast: 4 },
        { frequency: 1.4, color: '#2e4a48', amount: 0.3, contrast: 5 },
      );
    }

    // The temple keeps its floor clean.
    const temple = [25, 5, 9, 11] as const;
    canvas.raised([t.inked(rect(24.5, 4.5, 10, 12), '#5f7774', 0.1)], 0.45, 0.6);
    canvas.add(
      `<g clip-path="${canvas.clip(rect(...temple))}">${t.flagstones(temple, random, { color: '#7f9a99', cracked: 0.2 })}</g>`,
    );
    canvas.roughen(
      rect(...temple),
      { frequency: 0.3, color: '#22454a', amount: 0.6 },
      { frequency: 1.3, color: '#14282c', amount: 0.3, contrast: 5 },
    );
    canvas.sunken(rect(...temple), 0.7, 0.65);

    // A hall that still has a roof on one side, where the merfolk hold out.
    const hall = [14, 1.6, 7, 4.6] as const;
    canvas.add(
      `<g clip-path="${canvas.clip(rect(...hall))}">${t.flagstones([14, 1, 7, 6], random, { color: '#a3b3a2', cracked: 0.2 })}</g>`,
    );
    canvas.roughen(rect(...hall), { frequency: 0.6, color: '#547a72', amount: 0.5 });
    canvas.sunken(rect(...hall), 0.5, 0.5);

    s.caustics(canvas, canvas.everything, '#c4f5e4', 0.2);

    const stone = '#93a59b';
    canvas.raised(
      [
        t.wall(
          line([
            [16.6, 6.2],
            [14, 6.2],
            [14, 1.6],
            [21, 1.6],
            [21, 6.2],
            [18.4, 6.2],
          ]),
          { width: 0.5, color: stone, blocks: 0.7 },
        ),
        s.brokenWall(
          [
            [
              [10.6, 6.6],
              [10.6, 4.2],
              [12.2, 4.2],
            ],
            [
              [11.4, 17.4],
              [11.4, 18.4],
              [13.6, 18.4],
            ],
            [
              [14.8, 18.4],
              [16.4, 18.4],
              [16.4, 17.2],
            ],
            [
              [19.4, 18.6],
              [19.4, 17.4],
              [22.6, 17.4],
              [22.6, 18.8],
            ],
            [
              [23, 5.6],
              [23, 3.2],
              [23, 2.4],
            ],
          ],
          stone,
        ),
        t.wall(
          line([
            [25, 9.4],
            [25, 5],
            [34, 5],
            [34, 16],
            [30.6, 16],
          ]),
          { width: 0.6, color: '#7f9794', blocks: 0.9 },
        ),
        t.wall(
          line([
            [28.8, 16],
            [25, 16],
            [25, 12.6],
          ]),
          { width: 0.6, color: '#7f9794', blocks: 0.9 },
        ),
      ],
      0.3,
      0.65,
    );

    canvas.raised([
      // The square: the bell that rings with the current, and who stood here once.
      t.inked(circle(17, 11.4, 1.15), '#7f948c', 0.07),
      t.inked(circle(17, 11.4, 0.85), '#9fb2a5', 0.04),
      t.inked(circle(17, 11.4, 0.6), '#7d6a34', 0.05),
      t.inked(circle(17, 11.4, 0.42), '#b99a4c', 0.03),
      t.inked(circle(17, 11.4, 0.13), '#4d411f', 0.02),
      t.statue(13.6, 9.2, 20, '#a3b1a4'),
      t.statue(20.8, 13.8, 190, '#a3b1a4'),
      t.turned(13.6, 13.8, 70, t.pillar(0, 0, 0.36, '#a3b1a4')),
      t.turned(
        14.6,
        14.2,
        24,
        t.inked(rect(-0.2, -0.28, 2, 0.56), '#93a59b', 0.05) +
          [0.2, 0.7, 1.2, 1.6].map((x) => t.stroke(`M${x} -0.28v0.56`, t.INK, 0.025)).join(''),
      ),
      // The hall: shell beds, and what is left to eat.
      ...(
        [
          [15.2, 2.7],
          [16.8, 2.6],
          [18.4, 2.6],
        ] as const
      ).map(([x, y]) => s.shell(x, y, 0, 0.52, '#d8c7b4')),
      t.table(19.9, 4.2, 0.9, 1.7, random, { color: '#7d8f7f' }),
      s.fish(19.9, 3.9, 80, 0.24),
      s.fish(20, 4.7, 100, 0.22, '#a9b4b4'),
      t.crate(14.8, 5.4, 0.7, 6, '#6f7d64'),
      // The temple: columns, an altar and the hole in front of it.
      ...[6.8, 9.2, 12, 14.4].flatMap((y) =>
        [27, 31.6].map((x) => t.pillar(x, y, 0.42, '#91a8a4')),
      ),
      t.inked(rect(32.2, 9.1, 1.3, 2.8), '#5b7472', 0.07),
      t.inked(rect(32.4, 9.4, 0.9, 2.2), '#86a19b', 0.04),
      t.inked(circle(32.85, 10.5, 0.3), '#1a2b33', 0.04),
      t.inked(circle(29.3, 10.6, 1.05), '#3f5c5c', 0.07),
      t.inked(circle(29.3, 10.6, 0.8), '#04121b', 0.05),
      t.bones(26.2, 14.9, random),
      t.bones(33.1, 6, random),
      t.bones(30.7, 7.6, random),
      t.banner(28, 5.3, 0, '#4d6a45'),
      t.banner(31, 5.3, 0, '#4d6a45'),
      s.netting(26.3, 6.2, 0.6, random),
      t.chest(33.2, 14.9, -90),
    ]);

    // The grave of a sailor, planted by people who do not have the word for flowers.
    const garden = curve(ring([29.7, 20], 2.7, 16, random, 0.1), true);
    canvas.add(t.stroke(garden, '#dfe4d8', 0.5, 'opacity="0.35"'));
    canvas.ground(garden, '#c3cdb4', { frequency: 0.8, color: '#93a78f', amount: 0.5 });
    s.caustics(canvas, garden, '#f0fff6', 0.25);
    canvas.raised([
      ...Array.from({ length: 13 }, (_, index) => {
        const angle = -0.9 + (index / 13) * Math.PI * 2;
        // It is open to the north, toward the temple.
        if (Math.sin(angle) < -0.86) return '';
        return s.coral(
          29.7 + Math.cos(angle) * 2.75,
          20 + Math.sin(angle) * 2.5,
          random.between(0.55, 0.8),
          random,
          index % 3 ? WHITE : '#e3c3c0',
        );
      }),
      t.inked(rect(28.6, 20.1, 2.4, 1.1), '#9fae9f', 0.07),
      t.inked(rect(28.75, 20.25, 2.1, 0.8), '#bccabb', 0.04),
      s.shell(28.2, 19.6, -20, 0.22),
      s.shell(31.3, 19.7, 25, 0.22, '#d9b7a8'),
      s.shell(31.3, 21.4, 120, 0.2, '#e6d3bb'),
      s.seaStar(28.3, 21.5, 0.22, random),
    ]);

    // The reef: two arms of coral with a gate between them.
    const reef = (points: readonly Point[]) =>
      points.flatMap(([x, y], index) => [
        index % 3 === 0
          ? s.brainCoral(
              x,
              y,
              random.between(0.6, 0.95),
              random,
              random.pick([GOLD, '#a88a5c', VIOLET]),
            )
          : s.coral(
              x,
              y,
              random.between(0.9, 1.35),
              random,
              random.pick([PINK, GOLD, VIOLET, '#d98a5c']),
            ),
      ]);
    canvas.raised(
      [
        ...reef([
          [7.6, 0.4],
          [8.4, 1.6],
          [7.2, 2.6],
          [8.7, 3.2],
          [6.6, 4.2],
          [6.2, 5.4],
          [5.4, 6.6],
          [6.8, 7],
          [5.9, 8.2],
        ]),
        ...reef([
          [6.4, 13.2],
          [7.6, 13.7],
          [5.7, 14.4],
          [7, 15.2],
          [8.4, 15.6],
          [6.2, 16.4],
          [8, 17],
          [9.2, 17.7],
        ]),
      ],
      0.3,
      0.6,
    );

    canvas.raised(
      [
        ...scattered(random, 26, [9.6, 0.6, 25.8, 22.6], { without: [trench], apart: 1.6 })
          .filter(
            ([x, y]) =>
              !(x > 11 && x < 26 && y > 6.4 && y < 16.8) &&
              !(x > 13.4 && x < 21.6 && y < 6.8) &&
              !(x > 24 && y > 4 && y < 23.4),
          )
          .map(([x, y]) =>
            random() < 0.5
              ? s.coral(x, y, random.between(0.4, 0.7), random, random.pick([PINK, GOLD, VIOLET]))
              : t.rock(x, y, random.between(0.25, 0.5), random, '#7f9790'),
          ),
        ...(
          [
            [1.4, 3.6, 2.4],
            [2.6, 2.2, 1.8],
            [3.6, 4.2, 2.2],
            [0.9, 7, 1.9],
            [4.6, 2.6, 1.6],
            [1.2, 16.6, 2],
            [3, 17.2, 1.7],
            [12.2, 3, 1.7],
            [22.2, 4.2, 1.8],
            [11.2, 16.6, 1.5],
            [23.8, 18.6, 2],
            [25, 21.6, 1.8],
            [34.4, 19.4, 2],
            [33.8, 22.8, 1.7],
            [33.4, 3.8, 1.8],
            [26.4, 3.8, 1.6],
          ] as const
        ).map(([x, y, long]) => s.kelp(x, y, long, random)),
      ],
      0.2,
      0.45,
    );
    canvas.add(
      ...(
        [
          [10.6, 9.4, 10],
          [11.2, 9.9, 14],
          [10.3, 10.3, 8],
          [11.6, 10.6, 12],
          [19.6, 8.6, 200],
          [20.1, 9.2, 195],
          [24, 7.4, 60],
        ] as const
      ).map(([x, y, turn]) => s.fish(x, y, turn, 0.24, random.pick(['#e0b04f', '#d9774f']))),
      s.bubbles(16.4, 10, random),
      s.bubbles(29.2, 9.4, random, 9),
      s.bubbles(9.6, 20.6, random, 8),
    );
    if (inside([17, 11], trench)) throw new Error('The square fell into the trench.');

    // All light comes from above, and there is little of it.
    canvas.add(
      ...(
        [
          [3, 4.4],
          [12.4, 5],
          [20.4, 4],
          [28, 3],
        ] as const
      ).map(([x, wide]) =>
        t.fill(
          polygon([
            [x, -1],
            [x + wide * 0.7, -1],
            [x + wide * 1.5 + 5, 25],
            [x + 4.4, 25],
          ]),
          '#d6fff2',
          'opacity="0.055"',
        ),
      ),
    );
    canvas.darkness('#2f5f86', 0.7, [
      [3, 11, 8, 0.8],
      [17, 11, 9, 0.95],
      [17.4, 3.6, 5, 0.9],
      [29, 10.6, 6, 0.65],
      [29.7, 20, 4.6, 0.95],
    ]);
    canvas.glow(29.7, 20.4, 4, '#cff6e8', 0.38);
    canvas.glow(29.3, 10.6, 3, '#4fd07a', 0.36);
    canvas.glow(17.4, 3.6, 4, '#ffe2a8', 0.26);
    canvas.glow(17, 11.4, 5, '#9fe6d8', 0.16);
  },
};
