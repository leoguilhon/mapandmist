import type { MapDrawing } from '../../canvas.ts';
import { scattered, water } from '../../scenery.ts';
import { circle, curve, onCircle, randomFrom, ring, rough, type Point } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

/** Where the five stones stand, in the order of a life. */
const CENTER: Point = [18, 9.5];
const STONES = [-90, -18, 54, 126, 198].map((degrees) =>
  onCircle(CENTER, 3.7, (degrees * Math.PI) / 180),
);

/** Paths cut through the thickest wood, an old circle, and what sleeps under a fallen giant. */
export const elderStones: MapDrawing = {
  columns: 34,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(223);
    w.forestFloor(canvas);
    const way: Point[] = rough(
      [
        [-3, 14.6],
        [3, 14.4],
        [5.6, 13],
        [8, 12.4],
        [11.4, 13.4],
        [12.4, 16],
        [11.4, 18.8],
        [8, 19.8],
        [4.8, 18.6],
        [4, 17],
        [-3, 17.4],
      ],
      random,
      { step: 1.6, amount: 0.25 },
    );
    const rise: Point[] = [
      [10.6, 13.6],
      [12.8, 9.6],
      [14.6, 10.2],
      [12.6, 15.4],
    ];
    const circleOf = ring(CENTER, 5.4, 16, random, 0.05);
    const east: Point[] = rough(
      [
        [22.4, 9.6],
        [25, 11.4],
        [26.4, 11.4],
        [28.4, 10.4],
        [31.4, 11.2],
        [32.6, 14],
        [31.6, 17.4],
        [28.4, 18.8],
        [25, 17.4],
        [24, 14.6],
        [21.4, 12.6],
      ],
      random,
      { step: 1.6, amount: 0.25 },
    );
    const hidden: Point[] = [
      [20, 5.4],
      [24, 2.6],
      [29, 2.6],
      [37, 3.8],
      [37, 6],
      [29, 5],
      [24.8, 5],
      [22, 7.6],
    ];
    const clearings = [way, rise, circleOf, east, hidden];

    // Water that comes out from under the stones and goes back into the dark.
    const bed: Point[] = [
      [15.4, -1],
      [15.8, 2],
      [14.2, 5],
      [12, 6.4],
      [8.6, 8.4],
      [6.2, 10],
      [5.6, 13],
      [6.2, 16.6],
      [5.2, 20],
      [6, 24],
    ];
    const bank = (side: number) =>
      bed.map(([x, y], index): Point => {
        const [ax, ay] = bed[Math.max(0, index - 1)]!;
        const [bx, by] = bed[Math.min(bed.length - 1, index + 1)]!;
        const long = Math.hypot(bx - ax, by - ay);
        return [x - ((by - ay) / long) * 0.48 * side, y + ((bx - ax) / long) * 0.48 * side];
      });
    for (const path of [
      [
        [-2, 16],
        [3, 15.8],
        [7, 15.4],
        [10.6, 14.6],
        [12.6, 12],
        [14.4, 10],
      ],
      [
        [21.6, 10.6],
        [24, 12.4],
        [27, 13.8],
      ],
      [
        [21, 6.4],
        [24.6, 3.8],
        [29, 3.8],
        [36, 5],
      ],
    ] as const) {
      w.trail(canvas, path, 1.5);
    }
    const stream = curve([...bank(1), ...bank(-1).reverse()], true);
    canvas.add(t.stroke(stream, '#2e2a1c', 0.55, 'opacity="0.7"'));
    water(canvas, stream, { deep: '#2b5f5c', dark: '#15352f', light: '#79b09a', foam: 0.5 });

    // The turf of the circle, kept short by nobody.
    const turf = curve(ring(CENTER, 4.9, 20, random, 0.04), true);
    canvas.ground(
      turf,
      '#66803f',
      { frequency: 0.4, color: '#43592c', amount: 0.6 },
      { frequency: 1.6, color: '#a7b45c', amount: 0.3, contrast: 5 },
      { frequency: 5, octaves: 2, color: '#2f4221', amount: 0.4, contrast: 4 },
    );
    canvas.add(
      t.stroke(circle(...CENTER, 3.7), '#3f5229', 0.6, 'opacity="0.4"'),
      t.stroke(circle(...CENTER, 1.5), '#b9c98a', 0.05, 'opacity="0.5" stroke-dasharray="0.3 0.2"'),
      ...clearings.flatMap((area) =>
        w.undergrowth(random, [0, 0, 34, 22], {
          ...{ ferns: 26, caps: 7, tufts: 90, within: area },
          without: [ring(CENTER, 5.2, 14, random, 0.02)],
        }),
      ),
      // A ring of mushrooms nobody planted.
      ...Array.from({ length: 13 }, (_, index) =>
        w.mushrooms(...onCircle(CENTER, 2.3, (index / 13) * 6.284), random, '#c9b2d8'),
      ),
    );

    // The hollow: bare earth, feathers, and bones, under the roots of what fell.
    const den = curve(ring([28.4, 14.2], 2.9, 14, random, 0.1), true);
    canvas.ground(
      den,
      '#5a4731',
      { frequency: 0.6, color: '#2e2319', amount: 0.7 },
      { frequency: 3, octaves: 2, color: '#8a7350', amount: 0.3, contrast: 5 },
    );
    canvas.sunken(den, 1.1, 0.75);
    canvas.add(
      ...scattered(random, 26, [26, 12, 5, 5], { apart: 0.35 }).map(([x, y]) =>
        t.turned(
          x,
          y,
          random.between(0, 360),
          t.fill(
            'M-0.16 0C-0.06 -0.07 0.1 -0.06 0.18 0C0.1 0.06 -0.06 0.07 -0.16 0Z',
            random.pick(['#cdb894', '#8d765a', '#efe6d2']),
          ),
        ),
      ),
    );
    canvas.raised([
      t.inked(curve(ring([29.6, 15], 1.15, 13, random, 0.12), true), '#7a6238', 0.05),
      ...Array.from({ length: 26 }, () => {
        const at = random.between(0, 7);
        return t.stroke(
          curve([
            onCircle([29.6, 15], 0.85, at),
            onCircle([29.6, 15], 1.15, at + 0.4),
            onCircle([29.6, 15], 0.95, at + 0.8),
          ]),
          random.pick(['#a58a52', '#4f3d24', '#8b7040']),
          0.06,
        );
      }),
      t.bones(26.6, 15.6, random),
      t.bones(30.6, 12.4, random),
      t.bones(27.2, 12.4, random),
      // A pack that nobody finished.
      t.sack(31, 13.4, random, '#7a5a3c'),
    ]);

    canvas.raised(
      [
        // The stones; the fourth one was used to scratch a back, and fell.
        ...STONES.map(([x, y], index) =>
          index === 3
            ? w.standingStone(x - 0.5, y + 0.35, 24, random, {
                long: 2.3,
                wide: 0.95,
                mark: '#8fa08a',
              })
            : w.standingStone(x, y, index * 72, random),
        ),
        // Two ways over the water, one of them cut by an axe.
        w.fallenTrunk([4.4, 15.8], [7.6, 15.5], 0.95, random),
        w.fallenTrunk([8.8, 6.6], [10.6, 9.8], 0.8, random),
        ...(
          [
            [2.4, 13.9, 0.4],
            [11.6, 12.2, 0.35],
            [22.6, 13.4, 0.4],
            [25.2, 16.6, 0.45],
            [16.2, 13.8, 0.3],
          ] as const
        ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#7f8676')),
        // The pine with a man in it, and what he dropped on the way up.
        w.trunk(9.4, 16.8, 0.8, random, { color: '#7a5638', roots: 9, reach: 2 }),
        t.turned(
          7.6,
          18.2,
          35,
          t.inked('M-0.5 -0.05h1v0.1h-1Z', '#8a5f39', 0.03) +
            t.inked('M0.32 -0.26l0.26 0.04v0.44l-0.26 0.04Z', '#aab0b6', 0.03),
        ),
      ],
      0.25,
      0.6,
    );
    w.thicket(canvas, random, clearings, { trunks: 34, crowns: 420, size: [1.1, 1.9] });
    canvas.raised(
      [
        // The giant that fell, roots and all: they are the roof of the hollow.
        w.trunk(26.4, 19.2, 1.3, random, { reach: 2.1, roots: 11, color: '#5f4835' }),
        w.fallenTrunk([26.6, 19.4], [35.4, 17.6], 2.2, random),
        // The crown of the pine, thin enough to see through.
      ],
      0.45,
      0.7,
    );
    canvas.add(`<g opacity="0.42">${w.crown(9.6, 16.4, 1.7, random)}</g>`);

    canvas.darkness('#3a4a58', 0.72, [
      [2, 15.8, 6, 0.7],
      [9, 16, 5.6, 0.75],
      [18, 9.5, 8.4, 1],
      [28.4, 14.4, 4.6, 0.5],
      [28, 4, 5, 0.35],
      [23, 4.4, 4, 0.4],
    ]);
    w.shaft(canvas, 17, 8, [6.5, 2.4], 0.45);
    w.shaft(canvas, 20, 11, [5, 1.3], 0.35);
    w.shaft(canvas, 8.4, 14.6, [4.4, 1.1], 0.32);
    w.shaft(canvas, 2.2, 15.4, [3.6, 0.9], 0.26);
    w.shaft(canvas, 27.2, 12.6, [3, 0.7], 0.22);
    for (const at of STONES) canvas.glow(...at, 1.5, '#bfeec0', 0.3);
  },
};
