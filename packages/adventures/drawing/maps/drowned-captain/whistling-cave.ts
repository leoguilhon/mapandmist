import type { MapDrawing } from '../../canvas.ts';
import { caves, gangway, scattered, water } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  randomFrom,
  rect,
  rough,
  type Point,
  type Random,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as s from './things.ts';

const cave = (corners: readonly Point[], random: Random) =>
  curve(rough(corners, random, { step: 0.95, amount: 0.2 }), true);

/** A cave the sea comes into, with the goods and the lamp of a band of smugglers. */
export const whistlingCave: MapDrawing = {
  columns: 34,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(613);
    s.sea(canvas, canvas.everything, { deep: '#235a68' });

    // The cliff, dark on top, and the foam at its foot.
    const edge = rough(
      [
        [4.6, -3],
        [5.4, 2],
        [6.6, 5],
        [6, 7.4],
        [7.4, 9],
        [7.2, 13.6],
        [5.6, 15.6],
        [6.4, 18.6],
        [5, 25],
      ],
      random,
      { closed: false, step: 1.1, amount: 0.3 },
    );
    const cliff = curve([...edge, [37, 25], [37, -3]], true);
    canvas.add(t.fill(cliff, '#3f4145'));
    canvas.roughen(
      cliff,
      { frequency: 0.3, color: '#22252b', amount: 0.8 },
      { frequency: 1.1, color: '#73777a', amount: 0.28, contrast: 5 },
      { frequency: 4, octaves: 2, color: '#121419', amount: 0.4, contrast: 5 },
    );

    const mouth = cave(
      [
        [4, 9.2],
        [7, 8.8],
        [10.6, 8.2],
        [10.8, 14],
        [7.4, 14],
        [4, 13.6],
      ],
      random,
    );
    const landing = cave(
      [
        [9.8, 5.4],
        [13, 4.2],
        [18, 4],
        [20.6, 5.6],
        [21, 9],
        [20.2, 13],
        [17.6, 15],
        [13, 15.4],
        [9.6, 14],
      ],
      random,
    );
    const low = cave(
      [
        [10.4, 14.4],
        [13, 14.4],
        [14.6, 16.6],
        [14.4, 19.8],
        [11.4, 20.8],
        [8.8, 19.4],
        [8.6, 16.8],
      ],
      random,
    );
    const pool = cave(
      [
        [19.2, 12.2],
        [21.6, 12.6],
        [25.4, 13.4],
        [28, 15.4],
        [27.8, 19],
        [24.6, 20.6],
        [20, 20.2],
        [18, 17.6],
        [18.2, 14.4],
      ],
      random,
    );
    const shaft = cave(
      [
        [13.6, 4.8],
        [13.4, 2.6],
        [14.8, 1.4],
        [16.8, 1.6],
        [17.2, 3],
        [16.4, 4.8],
      ],
      random,
    );
    const store = cave(
      [
        [20.2, 5.6],
        [22.6, 4.6],
        [23.6, 2.4],
        [28, 1.6],
        [32, 2.6],
        [32.4, 6],
        [30, 7.8],
        [25.6, 8],
        [22.6, 7.4],
        [20.4, 7.6],
      ],
      random,
    );
    const office = cave(
      [
        [28, 9.4],
        [32, 9.4],
        [32.6, 12],
        [31.8, 14.4],
        [28.4, 14.2],
        [27.2, 12],
      ],
      random,
    );
    const necks = [
      cave(
        [
          [28.4, 7.2],
          [30.4, 7.2],
          [30.4, 9.8],
          [28.6, 9.8],
        ],
        random,
      ),
      cave(
        [
          [27, 14.8],
          [28.6, 13.6],
          [29.8, 13.8],
          [29.2, 15.6],
          [27.6, 16.6],
        ],
        random,
      ),
    ];
    const floors = [mouth, landing, low, pool, shaft, store, office, ...necks];
    const all = floors.join('');
    caves(canvas, floors, { floor: '#8f8a78', rock: '#62676a' });
    // Sand where the tide reaches, dry rock above it.
    for (const sand of [low, mouth]) {
      canvas.ground(
        sand,
        '#a5966f',
        { frequency: 0.4, color: '#6c6248', amount: 0.6 },
        { frequency: 5, octaves: 2, color: '#463f31', amount: 0.4, contrast: 5 },
      );
    }

    // The inlet: in through the mouth, across the landing and down into the pool.
    const inlet: Point[] = [
      [-2, 10.4],
      [4, 10.2],
      [8, 9.9],
      [11, 9.4],
      [14.4, 8.6],
      [17.4, 9],
      [18.6, 11],
      [19.6, 13],
      [21.8, 14.2],
      [24.6, 14.8],
      [26.2, 16.4],
      [25.8, 18.4],
      [23.6, 19.2],
      [20.8, 18.8],
      [19.6, 17],
      [19, 14.8],
      [17.4, 13],
      [14.6, 12.6],
      [11.2, 12.4],
      [8, 12.6],
      [4, 13],
      [-2, 13],
    ];
    const channel = curve(rough(inlet, random, { step: 1.5, amount: 0.14 }), true);
    canvas.add(`<g clip-path="${canvas.clip(all)}">`);
    canvas.add(t.stroke(channel, '#5c5640', 1.1, 'opacity="0.65"'));
    water(canvas, channel, { deep: '#1f5f6b', dark: '#0d3340', light: '#6fb7ab', foam: 0.6 });
    // What the last tide left standing in the low room.
    const puddle = curve(
      rough(
        [
          [10.4, 17.4],
          [12.6, 17.2],
          [13.2, 18.8],
          [11.4, 19.6],
          [9.8, 18.8],
        ],
        random,
        { step: 0.9, amount: 0.15 },
      ),
      true,
    );
    water(canvas, puddle, { deep: '#3a7f80', dark: '#24565c', foam: 0.5, opacity: 0.8 });
    canvas.add('</g>');
    canvas.sunken(all, 0.95, 0.72);

    // The sea again, over the walls of the mouth, so that the cave is open to it.
    const open = curve([...edge, [-4, 25], [-4, -3]], true);
    s.sea(canvas, open, { deep: '#235a68' });
    canvas.add(
      `<g clip-path="${canvas.clip(open)}">`,
      t.stroke(open, '#4c8a8b', 3, 'opacity="0.35"'),
      t.stroke(open, '#9fd0c4', 1.5, 'opacity="0.4"'),
      t.stroke(open, '#eef5e6', 0.7, 'opacity="0.5"'),
      '</g>',
    );
    const [above, below] = [edge.filter(([, y]) => y < 8.6), edge.filter(([, y]) => y > 13.6)];
    for (const side of [above, below]) {
      canvas.add(
        t.stroke(curve(side), t.INK, 0.6),
        t.stroke(curve(side), '#74797b', 0.46),
        t.stroke(curve(side), '#a0a5a3', 0.2, 'opacity="0.6" stroke-dasharray="1.1 0.25 0.5 0.2"'),
      );
    }

    canvas.raised(
      [
        gangway([15.8, 8], [16.4, 13.4], random, 1.1),
        s.rowboat(12.4, 10.9, -6, random, { length: 3.8, width: 1.6, color: '#3d4a4a' }),
        s.rowboat(8.9, 11.7, 8, random, { length: 2.8, color: '#6f5a48' }),
        // The boat of whoever comes in from the sea.
        s.rowboat(3.1, 12, 0, random, { length: 4.4, width: 2.3, color: '#8a6a48' }),
      ],
      0.25,
      0.65,
    );
    canvas.add(s.rope([14.2, 10.4], [15.6, 8.7], 0.1), s.rope([14.3, 11.2], [15.9, 12.9], 0.1));

    const goods: string[] = [];
    for (const [x, y, size, turn] of [
      [23.8, 3.4, 0.9, 6],
      [24.8, 2.9, 0.9, -8],
      [24.5, 3.9, 0.7, 20],
      [30.8, 3.4, 0.9, 4],
      [31.2, 4.5, 0.9, -5],
      [30.2, 3, 0.7, 14],
      [11, 6.4, 0.85, 9],
      [12, 5.8, 0.7, -12],
      [18.6, 5.2, 0.8, 5],
    ] as const) {
      goods.push(t.crate(x, y, size, turn));
    }
    canvas.raised([
      ...goods,
      // The landing: a fire, a place to play cards and the shelf for the boats’ things.
      t.campfire(18.4, 7, random),
      t.stool(17.4, 6.4),
      t.stool(19.3, 6.3),
      t.barrel(12.7, 5.2, 0.32),
      t.barrel(10.7, 7.3, 0.32),
      s.coil(13.6, 6.8, 0.34),
      s.netting(12, 14.2, 0.8, random),
      s.bollard(15.4, 8.5),
      s.bollard(15.7, 13.1),
      // The shaft, with a ladder up to the cliff.
      t.inked(circle(15.2, 2.7, 0.95), '#c8d8de', 0.06, 'opacity="0.45"'),
      t.turned(
        15.2,
        2.8,
        12,
        t.inked(rect(-0.34, -0.95, 0.1, 1.9), '#8a6242', 0.025) +
          t.inked(rect(0.24, -0.95, 0.1, 1.9), '#8a6242', 0.025) +
          [-0.75, -0.4, -0.05, 0.3, 0.65]
            .map((y) => t.inked(rect(-0.34, y, 0.68, 0.1), '#a87a4c', 0.02))
            .join(''),
      ),
      // The low room: fish hung to dry, and who was forgotten here.
      t.stroke('M9.4 16.4L13.8 16.1', '#6b4a2c', 0.09),
      ...[9.9, 10.6, 11.3, 12, 12.7, 13.4].map((x) =>
        s.fish(x, 16.62 - (x - 9.4) * 0.05, 90, 0.27, random.pick(['#a9b4b4', '#b8a878'])),
      ),
      t.bones(9.8, 19.3, random),
      s.crabPot(13.6, 18.6, 12),
      s.seaStar(10.2, 18, 0.22, random),
      t.rock(13.4, 19.8, 0.35, random),
      // The dry store.
      ...(
        [
          [25.9, 2.6],
          [26.7, 2.4],
          [27.5, 2.4],
          [26.3, 3.3],
          [27.1, 3.2],
        ] as const
      ).map(([x, y]) => t.barrel(x, y, 0.38)),
      t.sack(28.7, 2.5, random),
      t.sack(29.4, 2.4, random, '#b9b3a4'),
      t.table(27.4, 5.8, 2, 1.1, random, { degrees: 4 }),
      t.stool(26.8, 4.95),
      t.stool(28.1, 4.95),
      t.stool(26.6, 6.75),
      t.candle(27.6, 5.7),
      t.bed(24.1, 6.6, 96, { cloth: '#6b6f52', width: 0.8, length: 1.7 }),
      t.bed(31.4, 6, 172, { cloth: '#7a5b52', width: 0.8, length: 1.7 }),
      // The pool behind its bars, with a bucket of fish.
      t.barrel(26.9, 17.8, 0.32, '#6d7f82'),
      s.fish(26.5, 18.6, 40, 0.22, '#a9b4b4'),
      s.netting(20.4, 15.9, 0.55, random),
      t.stool(26.9, 15.8),
      t.rock(22.6, 13.4, 0.4, random),
      t.rock(19, 18.9, 0.45, random),
      t.rock(25.4, 19.8, 0.4, random),
      t.rock(27.2, 16.9, 0.25, random),
    ]);
    // The office of someone who sells lamps, and likes a good chair.
    canvas.add(t.rug(28.4, 10.7, 3, 2.4, '#3d5a4c'));
    canvas.raised([
      t.table(30.3, 11.6, 1, 2, random, { color: '#6d4526' }),
      t.inked(rect(31.2, 11.15, 0.75, 0.9), '#7f3e3a', 0.05),
      t.inked(rect(31.8, 11.05, 0.22, 1.1), '#5c3a20', 0.04),
      t.bookshelf(29.8, 9.75, 1.6, 0, random),
      t.chest(31.4, 13.6, 180),
      t.candle(30.3, 10.95),
      s.lantern(28.1, 13.4, '#8fe39a'),
      s.lantern(30.4, 12.3, '#8fe39a'),
      s.lantern(31.6, 9.9, '#8fe39a'),
    ]);
    canvas.raised([
      s.shell(8.2, 14, 160, 0.2),
      ...(
        [
          [10.6, 13.4, 0.35],
          [17.8, 14.2, 0.4],
          [20.2, 8.2, 0.35],
          [9.2, 8.9, 0.4],
          [20, 4.9, 0.3],
          [22.3, 7, 0.3],
          [3.2, 5.8, 0.8],
          [2.2, 7.6, 0.45],
          [3.8, 16.6, 0.6],
          [1.6, 18.8, 0.6],
          [4.2, 19.6, 0.5],
          [1.4, 2.6, 0.55],
        ] as const
      ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#7f8686')),
      t.door(29.4, 8.5, 0, 1.5, '#5d5148'),
      ...(
        [
          [10.4, 5.5],
          [20.4, 8.9],
          [22, 5.1],
          [28.9, 7.7],
          [19.2, 13.3],
        ] as const
      ).map(([x, y]) => t.torch(x, y)),
    ]);
    canvas.add(
      t.bars([18.7, 12.2], [19.4, 14.4]),
      s.kelp(2.4, 21.4, 1.6, random, '#4d6a45'),
      t.waves(scattered(random, 26, [0.4, 0.6, 4.4, 21], { apart: 1.3 }), random, '#e4f4ec', 0.32),
      t.stroke(
        line([
          [28.3, 14.6],
          [29.4, 14.3],
        ]),
        '#7f6a4c',
        0.4,
        'stroke-dasharray="0.18 0.05"',
      ),
    );

    canvas.darkness('#46517c', 0.72, [
      [2, 11, 12, 0.97],
      [15, 8.6, 7, 0.88],
      [15.2, 2.8, 3, 0.7],
      [27.4, 5, 6, 0.85],
      [30.2, 11.8, 4.4, 0.85],
      [23.4, 16.6, 5, 0.6],
      [11.6, 17.8, 4, 0.45],
    ]);
    canvas.glow(18.4, 7, 5, '#ffa64a', 0.6);
    canvas.glow(27.6, 5.7, 3.4, '#ffc26b', 0.45);
    canvas.glow(30.3, 11.6, 3.6, '#7fe39a', 0.32);
    canvas.glow(28.1, 13.4, 1.8, '#7fe39a', 0.35);
    canvas.glow(15.2, 2.6, 2.6, '#cfe6f2', 0.35);
    canvas.glow(23, 17, 4, '#4fc4b8', 0.22);
    for (const [x, y] of [
      [10.4, 5.5],
      [20.4, 8.9],
      [22, 5.1],
      [28.9, 7.7],
      [19.2, 13.3],
    ] as const) {
      canvas.glow(x, y, 2.6, '#ffb45a', 0.42);
    }
  },
};
