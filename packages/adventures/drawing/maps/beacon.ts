import type { MapDrawing } from '../canvas.ts';
import { hollows, paved } from '../scenery.ts';
import { circle, curve, line, randomFrom, rect, ring, rough, type Point } from '../shapes.ts';
import * as t from '../things.ts';

const TOWER: Point = [8, 6.5];
const STABLE = [1.6, 12.6, 4.2, 3.6] as const;
const LAMP: Point = [22.5, 4.9];
/** Where the hillside ends, and the top of the tower and its cellar are drawn beside it. */
const EDGE = 15.4;
/** Between the top of the tower and what lies under it. */
const SPLIT = 9.9;

/** A round watchtower on a mountain pass: its yard and hall, its lamp room and its cellar. */
export const beacon: MapDrawing = {
  columns: 30,
  rows: 20,
  draw(canvas) {
    const random = randomFrom(41);

    // Under the tower: the store with a barred corner, a passage and the crypt.
    const store = [16.8, 12, 5.2, 6] as const;
    const crypt = [24, 11.7, 5, 6.8] as const;
    const passage = [21.9, 14, 2.2, 2] as const;
    const below = [store, crypt, passage].map(([x, y, w, h]) => rect(x, y, w, h));
    hollows(canvas, below);
    paved(canvas, store, random, { color: '#8d8577' });
    paved(canvas, crypt, random, { color: '#868992', cracked: 0.2 });
    paved(canvas, passage, random, { color: '#7d776d' });
    canvas.roughen(
      below.join(''),
      { frequency: 0.3, color: '#2b2a35', amount: 0.5 },
      { frequency: 1.4, color: '#1f1b1d', amount: 0.3, contrast: 5 },
    );
    canvas.sunken(below.join(''), 0.7, 0.75);
    canvas.raised([
      t.steps([17.7, 12.05, 1.2, 1.7], 0, { count: 5 }),
      t.barrel(19.2, 12.55),
      t.barrel(19.95, 12.5, 0.3),
      t.chest(21.1, 12.7),
      t.sack(21.5, 16.6, random),
      t.sack(21.4, 17.4, random, '#b9b3a4'),
      t.crate(21.4, 13.7, 0.7, 6, '#9a7048'),
      ...Array.from({ length: 7 }, () =>
        t.inked(
          circle(21.4 + random.between(-0.22, 0.22), 13.7 + random.between(-0.22, 0.22), 0.09),
          random.pick(['#b8432f', '#c96b35', '#a9a23f']),
          0.02,
        ),
      ),
      t.bed(17.35, 17.1, 0, { width: 0.8, length: 1.5, cloth: '#7d7260' }),
      t.stool(19.5, 17.5, 0.2),
      t.torch(16.95, 14.7),
    ]);
    canvas.raised(
      [
        t.bars([16.8, 15.9], [19.95, 15.9]),
        t.bars([19.95, 15.9], [19.95, 18]),
        t.door(22, 15, 90, 1.7),
        t.door(24, 15, 90, 1.7, '#5d6066'),
      ],
      0.15,
    );
    canvas.add(t.rug(25.9, 14.2, 1.2, 2.4, '#4a5570'));
    canvas.raised([
      t.sarcophagus(25.1, 13, 0, { open: true }),
      t.sarcophagus(27.9, 13, 0),
      t.pillar(24.7, 17.9, 0.32, '#9c9ca0'),
      t.pillar(28.3, 17.9, 0.32, '#9c9ca0'),
      t.inked(circle(26.5, 17.4, 0.62), '#9aa0a6', 0.06),
      t.inked(circle(26.5, 17.4, 0.44), '#b7bcc1', 0.04),
      ...(
        [
          [27.9, 14.2],
          [27.65, 14.3],
          [28.1, 14.35],
        ] as const
      ).map(([x, y], index) =>
        t.inked(circle(x, y, 0.09), ['#d9c25a', '#c8d5e8', '#c77f9b'][index]!, 0.02),
      ),
    ]);

    // The top of the tower, with nothing around it but the mist.
    const sky = rect(EDGE, 0, 30 - EDGE, SPLIT);
    canvas.ground(
      sky,
      '#46546b',
      { frequency: [0.1, 0.22], octaves: 4, color: '#8fa0b4', amount: 0.7, contrast: 4 },
      { frequency: 0.3, octaves: 3, color: '#222b40', amount: 0.55 },
    );
    const room = circle(...LAMP, 3.6);
    canvas.add(t.stroke(room, '#dfe7ee', 2.2, 'opacity="0.12"'));
    canvas.add(
      `<g clip-path="${canvas.clip(room)}">${t.planks([18, 1, 9, 8], random, { color: '#8f6b4a' })}</g>`,
    );
    canvas.sunken(room, 0.6, 0.6);
    canvas.raised([
      t.spiralStair(19.9, 4.9, 0.72, '#93683f', 0.4),
      t.inked(circle(...LAMP, 1.02), '#8f8a80', 0.07),
      t.inked(circle(...LAMP, 0.8), '#b98b3d', 0.05),
      t.inked(circle(...LAMP, 0.6), '#262329', 0.04),
      ...[0, 45, 90, 135].map((degrees) =>
        t.turned(...LAMP, degrees, t.inked(rect(-0.62, -0.035, 1.24, 0.07), '#7a5b2a', 0.02)),
      ),
      t.barrel(24.9, 6.7, 0.32),
      t.barrel(24.3, 7.35, 0.3),
      t.crate(22.4, 2.0, 0.65, -8),
      // The bucket it was put out with.
      t.inked(circle(21.35, 6.1, 0.22), '#7a5433', 0.04),
      t.fill(circle(21.35, 6.1, 0.14), '#39606b'),
    ]);
    canvas.add(
      t.fill(curve(ring([22, 6.1], 0.55, 10, random, 0.35), true), '#4d7f8c', 'opacity="0.45"'),
    );
    canvas.raised([t.wall(circle(...LAMP, 3.75), { width: 0.5, color: '#a9a294' })], 0.3, 0.6);

    // The hillside, up to where the other drawings begin.
    const outside = rect(0, 0, EDGE, 20);
    const clip = canvas.clip(outside);
    const within = (...parts: string[]) => `<g clip-path="${clip}">${parts.join('')}</g>`;
    canvas.ground(
      outside,
      '#7d8a5c',
      { frequency: 0.14, octaves: 3, color: '#55694a', amount: 0.75 },
      { frequency: 0.35, color: '#a7a286', amount: 0.5 },
      { frequency: 5, octaves: 2, color: '#38452b', amount: 0.35, contrast: 4 },
    );
    const paths = [
      curve([
        [9, 21],
        [9.1, 18],
        [8.7, 15.2],
        [8, 12.8],
        [8, 10.6],
      ]),
      curve([
        [8.8, 15.6],
        [7.6, 14.7],
        [5.8, 14.4],
      ]),
    ];
    canvas.add(
      within(
        t.fill(circle(...TOWER, 5.2), '#a39870', 'opacity="0.5"'),
        ...paths.map((path) => t.stroke(path, '#8d8262', 1.9, 'opacity="0.55"')),
        ...paths.map((path) => t.stroke(path, '#b0a27c', 1.35, 'opacity="0.95"')),
        ...paths.map((path) =>
          t.stroke(path, '#857751', 0.06, 'opacity="0.6" stroke-dasharray="0.9 0.5 0.3 0.7"'),
        ),
        ...Array.from({ length: 110 }, () =>
          t.grassTuft(
            random.between(0.2, EDGE - 0.4),
            random.between(0.4, 19.8),
            random,
            random.pick(['#4a5f38', '#677a45', '#3a5030']),
          ),
        ),
      ),
    );

    const [left, top, width, height] = STABLE;
    canvas.add(t.planks([left, top, width, height], random, { color: '#8c6647' }));
    canvas.sunken(rect(left, top, width, height), 0.5, 0.55);
    canvas.add(
      t.fill(
        curve(
          rough(
            [
              [1.8, 12.8],
              [4, 12.8],
              [3.7, 14.6],
              [1.8, 14.7],
            ],
            random,
            { amount: 0.14 },
          ),
          true,
        ),
        '#cfae5c',
      ),
      ...Array.from({ length: 60 }, () => {
        const at: Point = [random.between(1.9, 3.8), random.between(12.95, 14.5)];
        const turn = random.between(-0.2, 0.2);
        return t.stroke(
          line([at, [at[0] + 0.22, at[1] + turn]]),
          random.pick(['#8f6a24', '#f3d684']),
          0.035,
        );
      }),
    );
    canvas.raised([
      t.barrel(5.2, 13.2),
      t.crate(2.2, 15.6, 0.75, 7),
      t.inked(rect(3.3, 15.4, 1.6, 0.5), '#6b4527', 0.05),
      t.fill(rect(3.4, 15.5, 1.4, 0.3), '#39606b'),
    ]);

    const hall = circle(...TOWER, 3.7);
    canvas.add(
      `<g clip-path="${canvas.clip(hall)}">${t.flagstones([4, 2, 9, 9], random, { color: '#a39a88' })}</g>`,
    );
    canvas.sunken(hall, 0.6, 0.6);
    canvas.add(t.rug(6.1, 5.9, 2.6, 1.9, '#7f4038'));
    canvas.raised([
      t.hearth(8, 3.25, 0, 1.5),
      t.table(7.4, 6.8, 1.7, 1, random),
      t.stool(8.55, 6.2),
      t.stool(6.25, 6.9),
      t.stool(7.4, 7.7),
      t.bookshelf(4.75, 6.2, 1.3, 90, random),
      t.spiralStair(10.4, 5.1, 0.8, '#93683f', 2.4),
      t.trapdoor(5.8, 8.5, random, true),
      t.bed(10.5, 7.8, 0, { width: 0.85, length: 1.6, cloth: '#a8483c' }),
      t.barrel(6, 3.75, 0.3),
    ]);

    canvas.raised(
      [
        t.wall(rect(left, top, width, height), { color: '#a08465', width: 0.34 }),
        t.door(5.8, 14.4, 90, 1.1),
        t.wall(circle(...TOWER, 3.95), { width: 0.62, color: '#a9a294' }),
        t.door(8, 10.45, 0, 1.1),
        t.windowIn(4.05, 6.5, 90),
        t.windowIn(11.95, 6.5, 90),
      ],
      0.22,
      0.6,
    );
    canvas.raised(
      [
        t.inked(circle(12.9, 12.6, 0.8), '#8f897d', 0.07),
        t.inked(circle(12.9, 12.6, 0.54), '#123039', 0.05),
        t.inked(rect(11.95, 12.52, 1.9, 0.15), '#6b4527', 0.03),
        t.barrel(5.2, 11.3, 0.32),
        ...(
          [
            [14.6, 9.2, 0.5],
            [13.9, 17.4, 0.55],
            [1.2, 9.6, 0.5],
            [6, 18.6, 0.4],
            [12.7, 1.3, 0.55],
            [14.7, 14.8, 0.4],
          ] as const
        ).map(([x, y, radius]) => t.rock(x, y, radius, random)),
      ].map((thing) => within(thing)),
      0.15,
    );
    canvas.raised(
      (
        [
          [1.1, 1.3, 1.5],
          [3.4, 0.6, 1.1],
          [0.5, 5.2, 1.3],
          [1, 18.8, 1.5],
          [3.6, 19.2, 1.1],
          [14.6, 4.4, 1.1],
          [14.8, 0.6, 1.2],
          [12.9, 19.3, 1.2],
          [0.4, 11.2, 0.9],
        ] as const
      ).map(([x, y, radius]) => within(t.tree(x, y, radius, random, ['#243d33', '#6c8a5c']))),
      0.38,
      0.5,
    );

    canvas.add(
      t.fill(rect(EDGE - 0.08, 0, 0.16, 20), t.INK),
      t.fill(rect(EDGE, SPLIT - 0.08, 30 - EDGE, 0.16), t.INK),
    );
    canvas.darkness('#6675a6', 0.6, [
      [8, 6.5, 6.5, 0.95],
      [3.7, 14.4, 3.6, 0.7],
      [9, 16.5, 5, 0.5],
      [22.5, 4.9, 5.4, 0.75],
      [18.6, 14.6, 5, 0.85],
      [26.5, 15.8, 5, 0.9],
      [23, 15, 2.4, 0.5],
    ]);
    canvas.glow(8, 3.6, 4.4, '#ff9d45', 0.55);
    canvas.glow(17, 14.7, 3.6, '#ffa64a', 0.5);
    canvas.glow(26.5, 17.4, 3.8, '#ffd27a', 0.6);

    // The mist lies over the hillside, and stays away from the tower and the path.
    const mist = canvas.define(
      (id) =>
        `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.55"/></filter>`,
    );
    canvas.add(
      within(
        ...(
          [
            [0.6, 7.8, 1.7],
            [14.8, 7, 1.5],
            [14.2, 16, 1.6],
            [1.6, 10.4, 1.1],
            [5.4, 19.6, 1.4],
            [14.6, 11.4, 1.1],
          ] as const
        ).map(([x, y, radius]) =>
          t.fill(
            curve(ring([x, y], radius, 11, random, 0.25), true),
            '#cfd9e6',
            `opacity="0.4" filter="url(#${mist})"`,
          ),
        ),
      ),
    );
  },
};
