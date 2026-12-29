import type { MapDrawing } from '../../canvas.ts';
import { gangway, scattered, ship } from '../../scenery.ts';
import {
  circle,
  curve,
  inside,
  line,
  polygon,
  randomFrom,
  rect,
  ring,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

/** A frozen lake with huts of fishermen, the den of a bear and a barge caught in the ice. */
export const frozenLake: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(311);
    w.snow(canvas, canvas.everything);
    const shore: Point[] = [
      ...w.roughLine(
        [
          [7.4, -3],
          [7, 2],
          [8.2, 6],
          [6.6, 10],
          [7.4, 13.4],
          [6.4, 17],
          [8.6, 20.4],
          [13, 22.2],
          [20, 22.6],
          [27, 22],
          [34, 23],
          [40, 22.4],
        ],
        random,
      ),
      [40, -3],
    ];
    const lake = curve(shore, true);
    canvas.add(t.stroke(lake, '#9eb4c2', 1.4, 'opacity="0.6"'));
    w.lakeIce(canvas, lake, random, [8, 0, 28, 22]);
    canvas.add(t.stroke(lake, '#f4fafc', 0.4, 'opacity="0.8"'));
    // Snow the wind swept together on the ice.
    canvas.add(
      ...scattered(random, 22, [9, 1, 26, 20], { apart: 3 }).map(([x, y]) =>
        t.fill(
          curve(
            [
              [x - 1.3, y],
              [x - 0.4, y - 0.25],
              [x + 1.2, y - 0.1],
              [x + 0.5, y + 0.22],
            ],
            true,
          ),
          '#eef5f8',
          'opacity="0.6"',
        ),
      ),
    );
    const road = curve([
      [-1, 11.4],
      [3, 11.8],
      [6.6, 11.6],
      [11, 11.2],
      [16, 11.8],
      [21, 11.4],
    ]);
    canvas.add(
      t.stroke(road, '#c8d6dd', 1.5, 'opacity="0.6"'),
      w.sledTracks([
        [-1, 11.2],
        [3, 11.6],
        [6.6, 11.4],
        [11, 11],
        [16, 11.6],
        [20.6, 11.2],
      ]),
    );

    // Thin ice: darker, with the cracks of every step on it.
    for (const [x, y, wide, tall] of [
      [21.4, 6.4, 2.2, 1.7],
      [18.6, 15.4, 2, 1.5],
      [31.6, 18.4, 2.4, 1.6],
    ] as const) {
      const patch = curve(
        Array.from({ length: 10 }, (_, i): Point => {
          const angle = (i / 10) * Math.PI * 2;
          const reach = random.between(0.85, 1.12);
          return [x + Math.cos(angle) * wide * reach, y + Math.sin(angle) * tall * reach];
        }),
        true,
      );
      canvas.add(
        t.fill(patch, '#2f6a83', 'opacity="0.75"'),
        t.stroke(patch, '#d9edf4', 0.07, 'opacity="0.7"'),
      );
      canvas.add(
        w.cracks([x, y], tall * 1.1, random),
        w.cracks([x + 0.5, y - 0.4], tall * 0.8, random),
      );
    }

    // The huts of the fishermen, without a roof.
    const huts: readonly (readonly [number, number, number, number])[] = [
      [11, 3, 3.6, 3],
      [15.6, 5.4, 3, 2.8],
      [11.6, 7.4, 2.8, 2.6],
    ];
    for (const box of huts) {
      canvas.add(t.planks(box, random, { color: '#8a6a4c' }));
      canvas.sunken(rect(...box), 0.4, 0.55);
    }
    canvas.raised([
      w.hole(12, 5, 0.42, random),
      t.bed(13.9, 4, 0, { width: 0.8, length: 1.6, cloth: '#5f7f86' }),
      t.barrel(11.5, 3.5, 0.28),
      w.hole(17.6, 7, 0.42, random),
      t.crate(16.2, 5.9, 0.6, 7),
      t.crate(16.2, 7.6, 0.55, -8),
      t.sack(17.9, 5.9, random),
      w.hole(13, 9, 0.4, random),
      t.stool(12.2, 8.2),
      t.crate(13.9, 7.9, 0.5, 5),
      t.campfire(15.2, 9.9, random),
      t.stool(14.4, 10.3),
      t.stool(15.8, 10.6),
      w.sled(18.8, 9.9, -12, random),
    ]);
    canvas.raised(
      [
        ...huts.map((box) => t.wall(rect(...box), { color: '#8f7658', width: 0.26, blocks: 0.9 })),
        t.gap(13, 6, 0, 0.9, '#8a6a4c'),
        t.gap(15.6, 6.9, 90, 0.9, '#8a6a4c'),
        t.gap(14.4, 8.8, 90, 0.9, '#8a6a4c'),
      ],
      0.25,
      0.5,
    );

    // The bear: a ridge of ice pushed up against the southern shore.
    const den: Point[] = [
      [11, 17.6],
      [13, 16.6],
      [15.2, 17.4],
      [15.6, 19.4],
      [14, 20.6],
      [11.6, 20.2],
    ];
    canvas.raised(
      [
        t.fill(curve(den, true), '#7f97a6', `stroke="${t.INK}" stroke-width="0.07"`),
        t.fill(
          curve(
            den.map(([x, y]): Point => [13.3 + (x - 13.3) * 0.72, 18.7 + (y - 18.7) * 0.7]),
            true,
          ),
          '#5d7484',
          'opacity="0.8"',
        ),
        t.inked(curve(ring([13.4, 18.9], 1.05, 12, random, 0.2), true), '#a08f63', 0.04),
        ...(
          [
            [10.4, 17.2, 1],
            [11.6, 16.2, 0.9],
            [13.2, 15.7, 1.1],
            [15.2, 16.1, 1],
            [16.4, 17.6, 1.1],
            [16.6, 19.4, 0.9],
            [15.4, 20.9, 1],
            [10.2, 19, 0.9],
            [11, 20.9, 1.1],
            [13.2, 21.4, 1],
          ] as const
        ).map(([x, y, size]) => w.shards(x, y, size, random)),
        t.bones(12.2, 19.4, random),
        t.bones(14.4, 18, random),
      ],
      0.3,
      0.5,
    );
    canvas.raised([
      w.sled(9.4, 15, 62, random, false),
      t.sack(10.2, 14.4, random),
      t.stroke(
        line([
          [8.8, 16],
          [9.8, 16.4],
        ]),
        '#6b4527',
        0.1,
      ),
    ]);

    // A barge that wanted to reach the other side before the winter and did not.
    canvas.raised(
      Array.from({ length: 16 }, (_, index) => {
        const angle = (index / 16) * Math.PI * 2;
        return w.shards(
          28 + Math.cos(angle) * 6.6,
          10.4 + Math.sin(angle) * 3.1,
          random.between(0.5, 0.95),
          random,
        );
      }),
      0.2,
      0.4,
    );
    ship(canvas, [28, 10.4, 4], [13, 5.6], random, {
      color: '#80654c',
      deck: [
        t.inked(rect(-5.9, -1.7, 3.6, 3.4), '#6d4f36', 0.06),
        t.planks([-5.7, -1.5, 3.2, 3], random, { color: '#997552' }),
        t.stroke(rect(-5.8, -1.6, 3.4, 3.2), '#4a2f1d', 0.18),
        t.gap(-2.4, 0, 90, 1.1, '#997552'),
        t.table(-4.3, -0.7, 1.3, 0.8, random),
        t.stool(-4.4, 0.15),
        t.bed(-5.1, 0.7, 90, { width: 0.8, length: 1.5, cloth: '#7a3a34' }),
        t.inked(circle(0.4, 0, 0.36), '#6b4527', 0.06),
        t.inked(circle(0.4, 0, 0.16), '#8f6a44', 0.03),
        t.trapdoor(2.2, -0.9, random),
        w.woodpile(-1, -1.9, 1.7),
        w.woodpile(-1, 1.9, 1.7),
        w.woodpile(3.4, 1.2, 1.5),
        t.crate(3.6, -1.1, 0.7, 11),
        t.barrel(4.4, 0.2, 0.32),
        t.torch(-1.9, -1.2),
        t.torch(1.4, 1.9),
      ],
    });
    canvas.raised(
      [
        gangway([26.8, 15.6], [27.2, 12.8], random, 1.1),
        t.campfire(20.4, 13, random),
        t.stool(21.3, 13.4),
        t.crate(22.6, 13.7, 0.7, 12),
        t.tent(23.6, 15.9, 78, { color: '#8f8166' }),
      ],
      0.2,
    );

    canvas.raised(
      [
        t.rock(5.2, 8.4, 0.6, random, '#8c97a0'),
        t.rock(7, 14.6, 0.5, random, '#8c97a0'),
        w.drift(4.6, 14.8, 1.6, 0.7, random),
        t.inked(rect(5.9, 9.7, 0.14, 1), '#5e3f26', 0.03),
        t.inked(
          polygon([
            [5.4, 9.6],
            [6.5, 9.6],
            [6.8, 9.85],
            [6.5, 10.1],
            [5.4, 10.1],
          ]),
          '#8a6242',
          0.04,
        ),
      ],
      0.2,
    );
    const open: Point[] = [
      [-1, 9.4],
      [8, 9],
      [9, 13.8],
      [-1, 14],
    ];
    canvas.raised(
      scattered(random, 40, [-0.4, -0.4, 36.6, 25], { without: [shore, open], apart: 1.6 })
        .filter((at) => !inside([at[0] + 0.8, at[1] - 0.8], shore))
        .map((at) => w.fir(...at, random.between(0.8, 1.5), random)),
      0.45,
      0.5,
    );

    canvas.darkness('#5a6c9c', 0.5, [
      [4, 11.6, 9, 0.85],
      [15, 9, 8, 0.9],
      [27, 10.6, 9.5, 0.95],
      [13.4, 18.6, 5, 0.6],
    ]);
    canvas.glow(15.2, 9.9, 4, '#ffa64a', 0.5);
    canvas.glow(20.4, 13, 4, '#ffa64a', 0.5);
    canvas.glow(26.2, 9.1, 3, '#ffb45a', 0.45);
    canvas.glow(29.2, 12.4, 3, '#ffb45a', 0.45);
  },
};
