import type { MapDrawing } from '../../canvas.ts';
import { gangway, paved, ship, water } from '../../scenery.ts';
import { circle, curve, line, polygon, randomFrom, rect, ring, rough } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as c from './things.ts';

/** Where the quay ends and the river begins. */
const SHORE = 13.4;
/** The arch of the bridge, high above everything between these two columns. */
const ARCH = [9.6, 10.8] as const;
const PIER = [24.2, 3.6, 6.6, 8.6] as const;

const LANTERNS = [
  [5.4, 4.2],
  [10.2, 7.6],
  [19.4, 5.4],
  [20, 11.6],
  [12.6, 12.4],
] as const;

/** A market of rags on the quay under a bridge, and what is left of another bridge beside it. */
export const seventhBridge: MapDrawing = {
  columns: 32,
  rows: 20,
  draw(canvas) {
    const random = randomFrom(707);
    paved(canvas, [0, 0, 32, SHORE + 0.4], random, { color: '#7c7a7c', cracked: 0.24 });
    canvas.roughen(
      rect(0, 0, 32, SHORE + 0.4),
      { frequency: 0.24, octaves: 3, color: '#2a2b35', amount: 0.6 },
      { frequency: 1.3, octaves: 2, color: '#4c5a46', amount: 0.35, contrast: 5 },
    );

    // The street above, held by its wall.
    const street = rect(-1, -1, 34, 2.5);
    c.cobbles(canvas, street, random, { color: '#5b5d68', dark: '#33343e' });
    canvas.raised(
      [
        t.wall(
          line([
            [-1, 1.7],
            [33, 1.7],
          ]),
          { color: '#77747a', width: 0.6, blocks: 0.9 },
        ),
        t.gap(3.4, 1.7, 0, 1.9, '#77747a'),
      ],
      0.45,
      0.7,
    );
    canvas.raised([t.steps([3.4, 1.4, 1.8, 2.5], 0, { count: 7, color: '#8b888b' })]);

    const river = rect(-1, SHORE, 34, 8);
    water(canvas, river, { deep: '#24414f', dark: '#13242d', light: '#6f98a2', foam: 0.3 });
    canvas.raised(
      [
        t.wall(
          line([
            [-1, SHORE],
            [33, SHORE],
          ]),
          { color: '#8a8788', width: 0.36 },
        ),
      ],
      0.2,
      0.6,
    );

    // The feet of the bridge stand in the river, with a point against the current.
    const foot = (x: number) =>
      t.inked(
        polygon([
          [x - 1.5, 16.4],
          [x, 14.9],
          [x + 1.5, 16.4],
          [x + 1.5, 21],
          [x - 1.5, 21],
        ]),
        '#7f7b7b',
        0.08,
      ) +
      t.stroke(
        line([
          [x - 1.5, 17.6],
          [x + 1.5, 17.6],
        ]),
        t.INK,
        0.03,
        'opacity="0.6"',
      ) +
      t.stroke(
        line([
          [x - 1.5, 18.8],
          [x + 1.5, 18.8],
        ]),
        t.INK,
        0.03,
        'opacity="0.6"',
      );
    canvas.raised([foot(15)], 0.35, 0.6);
    canvas.raised(
      [t.pillar(10.6, 3.2, 0.75, '#8a8685'), t.pillar(19.4, 3.2, 0.75, '#8a8685')],
      0.4,
      0.7,
    );

    // A barge that goes nowhere: somebody lives in it.
    ship(canvas, [5.6, 16.4, 0], [9, 3.2], random, {
      color: '#6f5a4a',
      deck: [
        t.inked(rect(-3.4, -0.95, 2.6, 1.9), '#5d4a3f', 0.05),
        t.stroke(
          line([
            [-3.4, 0],
            [-0.8, 0],
          ]),
          '#8a705a',
          0.08,
        ),
        t.barrel(0.3, 0.8, 0.28),
        t.crate(0.9, -0.8, 0.6, 9),
        c.rags(2.2, 0.1, 0.5, random, 6),
      ],
    });
    canvas.raised([gangway([6.6, 13.2], [6.6, 15.2], random, 1)], 0.15);
    const boat = (x: number, y: number, degrees: number) =>
      t.turned(
        x,
        y,
        degrees,
        t.inked(
          curve(
            [
              [-1.3, -0.35],
              [0, -0.6],
              [1.4, 0],
              [0, 0.6],
              [-1.3, 0.35],
            ],
            true,
          ),
          '#7d5b40',
          0.06,
        ) +
          t.inked(rect(-0.75, -0.42, 0.26, 0.84), '#a07a55', 0.025) +
          t.inked(rect(0.1, -0.46, 0.26, 0.92), '#a07a55', 0.025),
      );
    canvas.raised([boat(19.6, 14.4, 4), boat(23, 15.2, -9)], 0.18);

    // The market: everything on it had another owner.
    canvas.add(t.rug(13.2, 8.4, 3.6, 2.9, '#7f4048'), t.rug(6.2, 9.6, 2, 1.4, '#4f5f7f'));
    canvas.raised([
      c.stall(7.2, 5.4, -4, ['#6d5a7c', '#c9bda4'], 2.4),
      c.stall(13.4, 5.2, 3, ['#8d4a4a', '#c9bda4'], 2.4),
      c.stall(2.2, 8.6, 88, ['#56705a', '#c9bda4'], 2.2),
      c.rags(15, 9.2, 1.25, random, 20),
      t.inked(rect(14.45, 8.35, 1.1, 1.05), '#6d4526', 0.05),
      t.inked(rect(14.45, 8.2, 1.1, 0.26), '#8f6a3c', 0.04),
      t.campfire(12, 10.6, random),
      t.stool(11, 10.2),
      t.stool(11.2, 11.4),
      t.stool(13, 11.5),
      t.table(17.8, 7.4, 1.6, 0.9, random, { degrees: 12 }),
      t.stool(17.3, 8.4),
      t.stool(18.6, 6.7),
      t.crate(8.9, 4, 0.75, 6),
      t.crate(4.9, 11.6, 0.75, -7),
      t.barrel(4.2, 12.3, 0.32),
      t.barrel(16.7, 3.6, 0.32),
      t.sack(15.8, 3.5, random),
      t.sack(8.4, 11.9, random),
      c.rags(17.6, 12, 0.6, random, 7),
      t.bed(21.2, 3.5, 90, { cloth: '#6d5a7c', width: 0.8, length: 1.6 }),
      t.bed(21.2, 4.6, 90, { cloth: '#56705a', width: 0.8, length: 1.6 }),
      ...LANTERNS.map(([x, y]) => c.lamp(x, y)),
    ]);
    canvas.add(
      c.bunting([5.4, 4.2], [10.6, 3.2], 0.4),
      c.bunting([10.6, 3.2], [19.4, 3.2], 0.6),
      ...[
        [
          [10.2, 7.6],
          [13.4, 6.6],
        ],
        [
          [17.4, 5.6],
          [20, 8.6],
        ],
      ].map((points) => t.stroke(line(points as [number, number][]), '#cabfa4', 0.03)),
    );

    // The foot of a bridge that is not there anymore, broken open on one side.
    const [px, py, pw, ph] = PIER;
    const inside = rect(...PIER);
    canvas.add(`<path d="${rect(px - 0.6, py - 0.6, pw + 1.2, ph + 1.2)}" fill="#4a464b"/>`);
    paved(canvas, PIER, random, { color: '#77757f', cracked: 0.4 });
    canvas.roughen(
      inside,
      { frequency: 0.4, color: '#1f2630', amount: 0.55 },
      { frequency: 1.2, octaves: 2, color: '#4f6b52', amount: 0.5, contrast: 5 },
    );
    canvas.sunken(inside, 0.8, 0.8);
    water(
      canvas,
      curve(
        rough(ring([27.2, 9.8], 1.35, 9, random, 0.18), random, { step: 0.5, amount: 0.08 }),
        true,
      ),
      { deep: '#1d3440', dark: '#101d25', light: '#5b8088', foam: 0.25 },
    );
    canvas.raised([
      ...(
        [
          [25.2, 4.6, 0.45],
          [26.1, 4.3, 0.35],
          [25, 5.6, 0.3],
          [30.1, 11.4, 0.4],
          [29.5, 11.7, 0.28],
          [23.3, 9.6, 0.4],
          [22.6, 8.5, 0.28],
          [23.2, 6.8, 0.32],
        ] as const
      ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#77747a')),
      // The board of the toll, and the box that was under it.
      t.turned(
        28.4,
        4.4,
        -8,
        t.planks([-0.9, -0.3, 1.8, 0.6], random, { color: '#6b5440' }) +
          t.stroke(rect(-0.9, -0.3, 1.8, 0.6), t.INK, 0.04) +
          t.stroke(
            line([
              [-0.6, 0],
              [0.6, 0],
            ]),
            '#d8c49a',
            0.06,
            'stroke-dasharray="0.16 0.1"',
          ),
      ),
      t.chest(29.8, 6.1, 90, '#5a4a40'),
      t.bones(26, 11.4, random),
      t.pillar(29.9, 8.4, 0.34, '#8a8685'),
    ]);
    canvas.raised(
      [t.wall(rect(...PIER), { color: '#84807f', width: 0.7, blocks: 0.95 })],
      0.35,
      0.7,
    );
    // The hole somebody made in its wall, with the floor going through.
    paved(canvas, [px - 0.62, 7.5, 1.3, 1.7], random, { color: '#85828a', cracked: 0.5 });
    canvas.raised(
      (
        [
          [24, 7.35, 0.26],
          [24.5, 7.4, 0.2],
          [23.9, 9.35, 0.24],
          [24.45, 9.3, 0.28],
        ] as const
      ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#8a8685')),
    );

    // The shade of the bridge lies on everything between its two railings.
    const [ax, aw] = ARCH;
    const under = rect(ax, -1, aw, 22);
    canvas.add(t.fill(under, '#0c0d16', 'opacity="0.3"'));
    for (const x of [ax, ax + aw]) {
      canvas.add(
        t.stroke(
          line([
            [x, -1],
            [x, 21],
          ]),
          '#b9b4b0',
          0.5,
          'opacity="0.14"',
        ),
        t.stroke(
          line([
            [x, -1],
            [x, 21],
          ]),
          '#e2ddd4',
          0.3,
          'opacity="0.1" stroke-dasharray="0.6 0.12"',
        ),
      );
    }

    canvas.darkness('#495178', 0.76, [
      [12, 10.6, 6.5, 1],
      [15, 8.6, 4, 0.6],
      ...LANTERNS.map(([x, y]) => [x, y, 4.2, 0.85] as const),
      [5, 16.4, 3.4, 0.45],
      [27.4, 8, 4.4, 0.4],
    ]);
    canvas.glow(12, 10.6, 4.8, '#ff9d45', 0.55);
    c.lights(canvas, LANTERNS, 3);
    canvas.add(t.inked(circle(3.6, 15.5, 0.09), '#ffd58a', 0.02));
    canvas.glow(3.6, 15.5, 1.8, '#ffbe6b', 0.45);
    c.fog(canvas, [
      [28, 17.4, 5, 0.5],
      [19, 18.6, 4, 0.4],
      [10.6, 18.8, 3, 0.32],
      [1, 18.8, 3, 0.4],
      [31.4, 1.6, 3, 0.35],
      [22, 7.2, 2.2, 0.25],
    ]);
  },
};
