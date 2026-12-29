import type { MapDrawing } from '../../canvas.ts';
import { circle, curve, line, randomFrom, rect, ring, type Point } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

const INN = [4, 6, 14, 9] as const;
const STABLE = [21, 9, 8, 7] as const;
const DRUM_HOUSE = [26, 4, 2.5] as const;

/** An inn deep in the snow, with its stable and the round house of a drum. */
export const copperKettle: MapDrawing = {
  columns: 32,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(207);
    w.snow(canvas, canvas.everything);
    const all = canvas.everything;
    w.trodden(
      canvas,
      curve([
        [-1, 19.4],
        [5, 18.6],
        [10.6, 18],
        [17, 18.6],
        [24, 18.4],
        [33, 19.6],
      ]),
      2,
      all,
    );
    w.trodden(
      canvas,
      curve([
        [10.6, 15],
        [10.7, 16.4],
        [10.6, 18],
      ]),
      1.3,
      all,
    );
    w.trodden(
      canvas,
      curve([
        [18, 12.6],
        [19.4, 12.8],
        [21, 12.6],
      ]),
      1,
      all,
    );
    w.trodden(
      canvas,
      curve([
        [19.4, 12.6],
        [20, 8.4],
        [22.4, 6],
        [23.8, 5],
      ]),
      0.8,
      all,
    );
    canvas.add(
      w.sledTracks([
        [28.3, 4.8],
        [30, 6],
        [30.8, 9],
        [31, 13],
        [30.6, 17],
        [33, 19.2],
      ]),
    );

    const [left, top, , height] = INN;
    canvas.add(
      t.planks([left, top, 9.5, height], random, { color: '#94694a' }),
      t.planks([13.5, 10.5, 4.5, 4.5], random, { color: '#87603f', along: 'y' }),
      `<g clip-path="${canvas.clip(rect(13.5, top, 4.5, 4.5))}">${t.flagstones([13, 6, 5, 5], random, { color: '#9b9488' })}</g>`,
    );
    canvas.sunken(rect(...INN), 0.55, 0.55);
    canvas.add(t.rug(7.2, 8.8, 3, 3.2, '#4e6b7c'));
    canvas.raised([
      // The great kettle hangs over a fire in the middle of the room.
      t.inked(circle(8.7, 10.4, 1.05), '#7d766c', 0.06),
      t.campfire(8.7, 10.4, random),
      t.inked(circle(8.7, 10.4, 0.42), '#b46a35', 0.06),
      t.inked(circle(8.7, 10.4, 0.28), '#6d3d1d', 0.03),
      t.stroke(
        line([
          [7.6, 9.3],
          [9.8, 11.5],
        ]),
        '#3c3a40',
        0.08,
      ),
      t.table(5.8, 7.6, 2, 1, random),
      t.table(11.4, 7.6, 2, 1, random),
      t.table(5.8, 13.2, 2, 1, random),
      t.table(11.2, 13.3, 1.5, 1.5, random, { degrees: 9 }),
      ...(
        [
          [5.2, 6.7],
          [6.4, 6.7],
          [5.3, 8.5],
          [6.4, 8.5],
          [10.8, 8.5],
          [12, 8.5],
          [5.2, 12.3],
          [6.5, 12.3],
          [5.2, 14.2],
          [10, 13.5],
          [12.4, 13.2],
          [11.4, 12.1],
        ] as const
      ).map(([x, y]) => t.stool(x, y)),
      ...(
        [
          [5.9, 7.5],
          [11.5, 7.6],
          [5.7, 13.2],
          [11.2, 13.3],
        ] as const
      ).map(([x, y]) => t.candle(x, y)),
      // The kitchen and the counter.
      t.table(13.1, 9.2, 0.65, 2.1, random, { color: '#6d4526' }),
      t.hearth(15.8, 6.55, 0, 1.8),
      t.table(16, 8.8, 1.9, 0.9, random),
      t.barrel(17.4, 7, 0.32),
      t.barrel(17.4, 7.8, 0.32),
      t.sack(14.1, 7, random),
      // The back room, where the wood is counted now.
      t.bed(14.4, 13.7, 0, { cloth: '#7a5a78' }),
      t.bed(17.2, 13.7, 0, { cloth: '#5f7f86' }),
      t.chest(15.8, 14.4),
      w.woodpile(15.8, 11, 1),
    ]);
    const timber = { color: '#8e7355', width: 0.3 };
    canvas.raised(
      [
        t.wall(rect(...INN), { color: '#8a6d4e', width: 0.46, blocks: 1.1 }),
        t.wall(
          line([
            [13.5, 6],
            [13.5, 7.9],
          ]),
          timber,
        ),
        t.wall(
          line([
            [13.5, 10.3],
            [13.5, 15],
          ]),
          timber,
        ),
        t.wall(
          line([
            [13.5, 10.5],
            [18, 10.5],
          ]),
          timber,
        ),
        t.door(10.6, 15, 0, 1.4),
        t.door(13.5, 11.8, 90, 0.9),
        t.door(18, 9.6, 90, 0.9),
        t.door(15, 10.5, 0, 0.9),
        ...[6, 13].map((x) => t.windowIn(x, 15)),
        ...[6.4, 11].map((x) => t.windowIn(x, 6)),
        t.windowIn(4, 10.4, 90),
      ],
      0.25,
      0.55,
    );

    // The stable: straw, stalls and a door that will not close.
    canvas.ground(
      rect(...STABLE),
      '#8a744c',
      { frequency: 0.8, color: '#5a4a30', amount: 0.6 },
      { frequency: [1, 5], octaves: 2, color: '#d0b26a', amount: 0.55, contrast: 5 },
    );
    canvas.sunken(rect(...STABLE), 0.6, 0.6);
    canvas.raised([
      ...[23.7, 26.3].map((x) =>
        t.stroke(
          line([
            [x, 9.2],
            [x, 11.6],
          ]),
          '#5e3f26',
          0.16,
        ),
      ),
      t.inked(rect(21.6, 9.35, 1.5, 0.45), '#6b4527', 0.04),
      t.inked(rect(24.3, 9.35, 1.5, 0.45), '#6b4527', 0.04),
      t.inked(rect(26.9, 9.35, 1.5, 0.45), '#6b4527', 0.04),
      t.inked(curve(ring([27.6, 14.5], 0.95, 11, random, 0.18), true), '#b99a52', 0.04),
      t.sack(22, 15.2, random),
      t.barrel(22.9, 15.3, 0.32),
      t.torch(25, 15.75),
    ]);
    canvas.raised(
      [
        t.wall(rect(...STABLE), { color: '#7d6348', width: 0.36, blocks: 1.2 }),
        t.gap(21, 12.6, 90, 1.7, '#8a744c'),
        t.turned(20.5, 11.5, -35, t.inked(rect(-0.1, -0.8, 0.2, 1.6), '#7a4c2a', 0.04)),
        t.door(29, 13, 90, 1.2),
      ],
      0.25,
      0.55,
    );

    // The round house of the drum, broken open from outside.
    const [dx, dy, dr] = DRUM_HOUSE;
    const round = circle(dx, dy, dr);
    canvas.add(
      `<g clip-path="${canvas.clip(round)}">${t.planks([23, 1, 6, 6], random, { color: '#9a7a58' })}</g>`,
    );
    canvas.sunken(round, 0.5, 0.6);
    canvas.raised([
      t.inked(circle(dx, dy, 1.15), '#7a5433', 0.06),
      t.stroke(circle(dx, dy, 0.85), '#d8c49a', 0.05, 'stroke-dasharray="0.2 0.16"'),
      t.stroke(
        line([
          [dx - 0.9, dy - 0.5],
          [dx + 0.8, dy + 0.6],
        ]),
        '#4c2f1d',
        0.12,
      ),
      t.stroke(
        line([
          [dx - 0.7, dy + 0.7],
          [dx + 0.7, dy - 0.7],
        ]),
        '#4c2f1d',
        0.12,
      ),
      t.banner(dx - 1.2, dy - 1.95, 28, '#8c3b35'),
      t.banner(dx + 1.2, dy - 1.95, -28, '#b98a2e'),
    ]);
    canvas.raised(
      [
        t.wall(round, { color: '#93765a', width: 0.4, blocks: 0.8 }),
        t.door(23.62, 4.75, 73, 1, '#7a4c2a'),
        t.gap(28.35, 4.8, 109, 1.7, '#8a7458'),
        ...Array.from({ length: 8 }, () =>
          t.turned(
            random.between(28.4, 30),
            random.between(3.6, 6),
            random.between(0, 180),
            t.inked(rect(-0.3, -0.05, 0.6, 0.1), '#7a5433', 0.025),
          ),
        ),
      ],
      0.25,
      0.55,
    );

    // The yard: firewood under lock, a frozen well, paper flowers on a pole.
    canvas.raised([
      w.woodpile(2.4, 11.6, 3, 90),
      t.inked(circle(19.8, 16.4, 0.75), '#8f978f', 0.07),
      t.inked(circle(19.8, 16.4, 0.5), '#c9e4ee', 0.04),
      w.cracks([19.8, 16.4], 0.45, random, '#5b8799'),
      t.inked(circle(6.6, 17.2, 0.16), '#6b4527', 0.04),
      ...Array.from({ length: 10 }, (_, index) => {
        const [x, y] = [6.6 + Math.cos(index * 0.63) * 0.75, 17.2 + Math.sin(index * 0.63) * 0.75];
        return t.inked(
          circle(x, y, 0.13),
          ['#d86b6b', '#e2b84a', '#8fb2d8', '#e7a9c0'][index % 4]!,
          0.02,
        );
      }),
      w.sled(14.2, 17, 8, random),
      t.barrel(3.4, 15.6, 0.32),
    ]);
    canvas.raised(
      [
        w.drift(11, 5.3, 3.2, 0.55, random),
        w.drift(3.2, 7.4, 0.55, 1.7, random),
        w.drift(25, 8.35, 2.8, 0.45, random),
        w.drift(16.6, 15.75, 1.3, 0.45, random),
        w.drift(29.6, 15.4, 0.5, 1.1, random),
      ],
      0.15,
      0.3,
    );
    const house: Point[] = [
      [2.4, 3.8],
      [30.6, 0],
      [31.4, 21],
      [17, 21],
      [2, 21],
      [-1, 21],
      [-1, 17],
      [1.4, 16],
    ];
    canvas.raised(
      [
        ...w.firsAround(random, 16, [0, -0.3, 22, 4], [], [0.9, 1.5]),
        ...w.firsAround(random, 5, [-0.4, 4, 1.8, 11], [house], [0.8, 1.2]),
        ...w.firsAround(random, 9, [0, 20.9, 32, 1.4], [], [0.7, 1.2]),
      ],
      0.45,
      0.5,
    );

    canvas.darkness('#4c5a86', 0.7, [
      [9, 10.4, 9.5, 0.95],
      [15.8, 8, 4.4, 0.75],
      [15.8, 13, 3.4, 0.5],
      [25, 13, 5.6, 0.7],
      [26, 4, 4, 0.6],
      [10.6, 17.6, 6, 0.6],
    ]);
    canvas.glow(8.7, 10.4, 6, '#ffa64a', 0.55);
    canvas.glow(15.8, 6.9, 2.8, '#ffa64a', 0.45);
    canvas.glow(25, 15.6, 3.4, '#ffb45a', 0.45);
    canvas.glow(10.6, 15.6, 2.6, '#ffc26b', 0.35);
    for (const [x, y] of [
      [5.9, 7.5],
      [11.5, 7.6],
      [5.7, 13.2],
      [11.2, 13.3],
    ] as const) {
      canvas.glow(x, y, 1.8, '#ffc26b', 0.35);
    }
  },
};
