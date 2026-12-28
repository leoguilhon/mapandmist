import type { MapDrawing } from '../canvas.ts';
import { caves, gangway, scattered, water } from '../scenery.ts';
import { circle, curve, randomFrom, ring, rough, type Point, type Random } from '../shapes.ts';
import * as t from '../things.ts';

const cave = (corners: readonly Point[], random: Random) =>
  curve(rough(corners, random, { step: 1, amount: 0.22 }), true);

/** The heart of a sleeping volcano: tunnels, a river of fire and a hill of gold. */
export const dragonLair: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(89);
    canvas.ground(
      canvas.everything,
      '#2a2224',
      { frequency: 0.3, color: '#4a3330', amount: 0.6 },
      { frequency: 1.2, color: '#100c0e', amount: 0.55, contrast: 5 },
      { frequency: 4, octaves: 2, color: '#0b0809', amount: 0.45, contrast: 5 },
    );
    const entry = cave(
      [
        [-2, 9.8],
        [2, 9.6],
        [4.4, 8.6],
        [6.6, 9.6],
        [7, 12.4],
        [4.6, 13.6],
        [1.6, 12.4],
        [-2, 12.2],
      ],
      random,
    );
    const warren = cave(
      [
        [3.6, 1.8],
        [8, 1.6],
        [9.6, 3.6],
        [8.8, 6.2],
        [6.4, 6.6],
        [6, 9.6],
        [4.4, 9.6],
        [4.2, 6.6],
        [2.6, 4.6],
      ],
      random,
    );
    const pantry = cave(
      [
        [4.2, 12.8],
        [6, 12.8],
        [6.4, 15.6],
        [8.4, 16.8],
        [8.6, 20],
        [5.6, 21.8],
        [2.4, 20.4],
        [2, 17],
        [4, 15.6],
      ],
      random,
    );
    const crawl = cave(
      [
        [8.8, 3],
        [12, 2.6],
        [14.6, 3.6],
        [15.4, 5.2],
        [13.6, 5.4],
        [11.6, 4.4],
        [8.8, 4.8],
      ],
      random,
    );
    const lair = cave(
      [
        [6.4, 10],
        [9.4, 9.8],
        [11, 7],
        [14, 4.6],
        [19, 2.4],
        [26, 1.8],
        [32, 3.6],
        [34.4, 8],
        [34.6, 14],
        [32.4, 19.4],
        [26, 22.2],
        [18.6, 22],
        [13, 19.4],
        [10.6, 15.4],
        [9.4, 12.6],
        [6.4, 12.4],
      ],
      random,
    );
    const floors = [entry, warren, pantry, crawl, lair];
    const all = floors.join('');
    caves(canvas, floors, { floor: '#7c6a5f', rock: '#5a4a46' });

    // Fire runs from the north wall to the south one, under a bridge of stone.
    const river: Point[] = [
      ...rough(
        [
          [19.2, 1.4],
          [18.6, 5],
          [17, 8],
          [16.4, 11],
          [17.4, 14],
          [17, 17.4],
          [18.4, 23.6],
        ],
        random,
        { closed: false, step: 1.1, amount: 0.22 },
      ),
      [21.4, 23.6],
      ...rough(
        [
          [21, 20],
          [19.4, 17.4],
          [19.8, 14],
          [18.8, 11],
          [19.6, 8],
          [21.4, 4.6],
          [22, 1.4],
        ],
        random,
        { closed: false, step: 1.1, amount: 0.22 },
      ),
    ];
    const pool = curve(
      rough(
        [
          [27.6, 18.4],
          [30.6, 17.6],
          [32.2, 18.8],
          [30, 20.8],
          [27, 21.4],
        ],
        random,
        { step: 0.9, amount: 0.15 },
      ),
      true,
    );
    const fire = [curve(river, true), pool];
    const cavern = canvas.clip(all);
    // Everything inside this group stops at the walls of the cave.
    canvas.add(`<g clip-path="${cavern}">`);
    canvas.add(...fire.map((shape) => t.stroke(shape, '#241718', 0.9, 'opacity="0.85"')));
    for (const shape of fire) {
      water(canvas, shape, { deep: '#e2571b', dark: '#8f1f12', light: '#ffc14a', foam: 0.35 });
    }
    canvas.add(
      ...fire.map((shape) => t.stroke(shape, t.INK, 0.09)),
      // What cooled on top.
      ...scattered(random, 26, [16.6, 2.4, 4.6, 19.4], { within: river, apart: 0.8 }).map((at) =>
        t.fill(curve(ring(at, 0.22, 6, random, 0.35), true), '#3a1c17', 'opacity="0.75"'),
      ),
      '</g>',
    );
    canvas.sunken(all, 1, 0.75);

    canvas.raised(
      [
        // Two ways over the fire: the stone one is wide, the other one burns.
        t.inked(
          curve(
            rough(
              [
                [15.6, 11.4],
                [20.4, 11],
                [20.6, 13.4],
                [15.8, 13.8],
              ],
              random,
              { step: 0.8, amount: 0.12 },
            ),
            true,
          ),
          '#85736a',
          0.08,
        ),
        gangway([17.4, 5.6], [21.4, 6.4], random, 0.95),
      ],
      0.3,
      0.7,
    );
    canvas.add(
      ...scattered(random, 24, [15.8, 11.4, 4.6, 2], { apart: 0.4 }).map(([x, y]) =>
        t.rock(x, y, random.between(0.05, 0.12), random, '#8f7f76'),
      ),
    );
    canvas.raised(
      [
        t.hoard(28, 10.6, 3.4, random),
        t.hoard(31.2, 14, 1.5, random),
        t.hoard(24.6, 7.2, 1.1, random),
      ],
      0.25,
      0.6,
    );
    canvas.raised([
      // What sticks out of the gold.
      t.chest(26, 12.4, 24),
      t.chest(30.2, 8.6, -30),
      t.turned(
        29.6,
        12,
        40,
        t.inked('M-0.05 -0.8h0.1v1.2h-0.1Z', '#cfd5dc', 0.03) +
          t.inked('M-0.24 0.38h0.48v0.1h-0.48Z', '#8b6b2f', 0.03),
      ),
      t.turned(
        26.4,
        9,
        -30,
        t.inked('M-0.05 -0.7h0.1v1.1h-0.1Z', '#cfd5dc', 0.03) +
          t.inked('M-0.22 0.38h0.44v0.1h-0.44Z', '#8b6b2f', 0.03),
      ),
      t.inked(circle(28.8, 13.2, 0.36), '#9aa0a6', 0.05),
      t.inked(circle(28.8, 13.2, 0.13), '#c9a23e', 0.03),
      // Pillars of rock to hide behind.
      ...(
        [
          [12.4, 9.4, 0.85],
          [13.6, 16.4, 0.95],
          [22.6, 15.8, 1],
          [22.8, 9.4, 0.8],
          [25.4, 18.6, 0.85],
          [32.4, 6.4, 0.7],
          [24.6, 3.6, 0.6],
          [14.6, 6.8, 0.5],
          [10.6, 13.2, 0.4],
          [31.8, 16.2, 0.5],
        ] as const
      ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#77665d')),
      t.bones(12, 12.6, random),
      t.bones(14.4, 14.2, random),
      t.bones(23.8, 13.4, random),
      t.bones(21.8, 18.6, random),
      t.bones(15, 18.6, random),
      t.bones(23, 5.4, random),
      // The kobolds: where they sleep, and what they have dug.
      ...(
        [
          [4.6, 3],
          [6.2, 2.6],
          [7.8, 3],
          [4.4, 4.8],
        ] as const
      ).map(([x, y]) =>
        t.inked(
          curve(
            [
              [x - 0.45, y - 0.25],
              [x + 0.4, y - 0.28],
              [x + 0.48, y + 0.22],
              [x - 0.42, y + 0.28],
            ],
            true,
          ),
          '#a08355',
          0.035,
        ),
      ),
      t.campfire(6.6, 4.6, random),
      t.crate(8.2, 5.2, 0.6, 12),
      t.barrel(7.2, 5.8, 0.28),
      // Meat for a hungry master.
      t.bones(3.6, 17.8, random),
      t.bones(4.8, 19.8, random),
      t.bones(6.8, 20, random),
      t.barrel(7.6, 18, 0.34),
      t.barrel(7.7, 19, 0.34),
      t.sack(3.2, 19.2, random),
      t.sack(5.8, 16.4, random),
      t.crate(6.2, 20.8, 0.7, -8),
      t.torch(5.2, 9.1),
      t.torch(6.7, 13),
    ]);

    canvas.darkness('#50355a', 0.72, [
      [3, 11, 5, 0.6],
      [6.4, 4.4, 4.4, 0.8],
      [5.4, 18.4, 4.4, 0.6],
      [12, 12, 6, 0.65],
      [18.6, 12, 11, 0.95],
      [28, 10.6, 9, 0.98],
      [29.6, 19.4, 4.4, 0.8],
    ]);
    for (const y of [3.4, 8, 12.4, 16.6, 21]) canvas.glow(18.6, y, 5.4, '#ff6a2a', 0.42);
    canvas.glow(29.4, 19.4, 4, '#ff6a2a', 0.5);
    canvas.glow(28, 10.4, 6, '#ffd36b', 0.4);
    canvas.glow(6.6, 4.6, 3.4, '#ffa64a', 0.55);
    canvas.glow(5.2, 9.1, 2.4, '#ffb45a', 0.4);
    canvas.glow(6.7, 13, 2.4, '#ffb45a', 0.4);
  },
};
