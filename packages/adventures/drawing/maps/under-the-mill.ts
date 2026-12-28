import type { MapDrawing } from '../canvas.ts';
import { hollows, paved, water } from '../scenery.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  randomFrom,
  rect,
  ring,
  rough,
  type Point,
} from '../shapes.ts';
import * as t from '../things.ts';

const DOOR: Point = [20.5, 13.5];

/** The cellar of the mill and the old halls under it, down to the sealed door. */
export const underTheMill: MapDrawing = {
  columns: 30,
  rows: 20,
  draw(canvas) {
    const random = randomFrom(23);
    const cellar = [2, 2, 7, 6] as const;
    const gallery = [12, 2, 7, 6] as const;
    const cell = [22, 2, 5, 5] as const;
    const dormitory = [2, 11, 7, 6] as const;
    const corridors = [
      [8.9, 4, 3.2, 2],
      [18.9, 4, 3.2, 1],
      [5, 7.9, 1, 3.2],
      [8.9, 13, 7, 2],
    ] as const;
    const passage = curve(
      rough(
        [
          [15, 7.9],
          [16, 7.9],
          [17.3, 9.2],
          [18.6, 10],
          [17, 11],
          [15.6, 9.6],
        ],
        random,
        { step: 0.7, amount: 0.1 },
      ),
      true,
    );
    const hall = circle(...DOOR, 5.5);
    const rooms = [cellar, gallery, cell, dormitory];
    const floors = [...rooms, ...corridors]
      .map(([x, y, w, h]) => rect(x, y, w, h))
      .concat(passage, hall);
    const all = floors.join('');

    hollows(canvas, floors);
    paved(canvas, cellar, random, { color: '#8d8577' });
    paved(canvas, dormitory, random, { color: '#857d72' });
    paved(canvas, gallery, random, { color: '#8c8c90', cracked: 0.25 });
    paved(canvas, cell, random, { color: '#77736f' });
    for (const corridor of corridors) paved(canvas, corridor, random, { color: '#7d776d' });
    canvas.ground(passage, '#786f64', { frequency: 0.8, color: '#4a423c', amount: 0.6 });
    canvas.add(
      `<g clip-path="${canvas.clip(hall)}">${t.flagstones([15, 8, 12, 12], random, { color: '#7c818a', cracked: 0.3 })}</g>`,
    );
    canvas.roughen(
      all,
      { frequency: 0.25, color: '#2b2f38', amount: 0.55 },
      { frequency: 1.4, color: '#1f1b1d', amount: 0.3, contrast: 5 },
    );

    // Grey flour everywhere the stone was carried.
    const flour = [
      ring([6.4, 5], 1.9, 12, random, 0.3),
      ring([24, 13.5], 1.7, 10, random, 0.35),
      ring([10.4, 5], 0.9, 9, random, 0.4),
    ];
    canvas.add(...flour.map((shape) => t.fill(curve(shape, true), '#dcd9d2', 'opacity="0.4"')));

    // A ring of water around the door, with two slabs over it.
    water(canvas, circle(...DOOR, 4.35), { deep: '#1c5262', foam: 0.5 });
    canvas.add(
      `<g clip-path="${canvas.clip(circle(...DOOR, 3.35))}">${t.flagstones([16, 9, 9, 9], random, { color: '#8a8f98', cracked: 0.2 })}</g>`,
    );
    canvas.add(
      t.stroke(circle(...DOOR, 3.35), t.INK, 0.1),
      t.stroke(circle(...DOOR, 4.35), t.INK, 0.1),
    );
    canvas.raised([
      ...[-0.45, 0.45].map((side) =>
        t.inked(rect(15.95, DOOR[1] + side - 0.42, 1.5, 0.84), '#9aa0a6', 0.05),
      ),
      t.turned(17.95, 10.75, 47, t.inked(rect(-0.95, -0.5, 1.9, 1), '#9aa0a6', 0.05)),
    ]);
    canvas.sunken(all, 0.7, 0.75);

    // The door: a stone disk as wide as a house, worn thin on one side.
    const marks = Array.from({ length: 24 }, (_, index) => {
      const at = (index / 24) * Math.PI * 2;
      const [from, to] = [onCircle(DOOR, 1.75, at), onCircle(DOOR, 2.1, at + (index % 3) * 0.05)];
      return t.stroke(line([from, to]), '#9ff0e2', 0.07, 'opacity="0.85"');
    });
    canvas.raised([
      t.inked(circle(...DOOR, 2.4), '#6c717c', 0.1),
      t.inked(circle(...DOOR, 1.55), '#5b606c', 0.06),
      t.stroke(circle(...DOOR, 2.25), '#b7bdc6', 0.04, 'opacity="0.6"'),
      ...marks,
      ...[0, 1, 2].map((index) => {
        const at = (index / 3) * Math.PI * 2 - Math.PI / 2;
        // Three hands, one for each family that closed it.
        const [x, y] = onCircle(DOOR, 0.92, at);
        return t.turned(
          x,
          y,
          (at * 180) / Math.PI + 90,
          t.fill(
            curve(
              [
                [-0.17, 0.2],
                [-0.2, -0.02],
                [-0.12, -0.12],
                [0.12, -0.12],
                [0.2, -0.02],
                [0.17, 0.2],
              ],
              true,
            ),
            '#343945',
          ) +
            [-0.15, -0.05, 0.05, 0.15]
              .map((f) =>
                t.stroke(
                  line([
                    [f, -0.1],
                    [f * 1.25, -0.34],
                  ]),
                  '#343945',
                  0.075,
                ),
              )
              .join('') +
            t.stroke(
              line([
                [0.18, 0.06],
                [0.33, -0.08],
              ]),
              '#343945',
              0.075,
            ),
        );
      }),
      t.inked(circle(...DOOR, 0.36), '#20242e', 0.05),
      t.stroke(
        line([
          [20.6, 13.7],
          [21.3, 14.5],
          [21.9, 14.7],
          [22.7, 15.5],
        ]),
        '#12151c',
        0.09,
      ),
      t.stroke(
        line([
          [21.3, 14.5],
          [21.2, 15.2],
        ]),
        '#12151c',
        0.05,
      ),
    ]);
    canvas.raised(
      [
        t.gear(24.15, 13.5, 1.55, 18, '#8a5f3a', 0.1, 5),
        t.inked(rect(24.15, 13.3, 3.2, 0.4), '#5e3f26', 0.05),
        t.inked(circle(24.15, 13.5, 0.4), '#b98b3d', 0.05),
        t.gear(23.2, 10.9, 0.75, 12, '#a5763f', 0.2, 4),
      ],
      0.2,
      0.6,
    );

    canvas.raised([
      // The cellar: the shaft of the mill comes down here.
      t.gear(6.5, 4.6, 1.3, 16, '#8a5f3a', 0, 6),
      t.gear(7.75, 6.25, 0.62, 9, '#a5763f', 0.3, 4),
      t.inked(rect(3, 2.4, 0.12, 1.3), '#a47a4c', 0.03),
      t.inked(rect(3.7, 2.4, 0.12, 1.3), '#a47a4c', 0.03),
      ...[2.6, 2.95, 3.3].map((y) => t.inked(rect(2.95, y, 0.92, 0.12), '#b98c5a', 0.025)),
      ...(
        [
          [2.6, 6.4],
          [2.5, 7.3],
          [3.3, 7.4],
          [2.7, 5.6],
        ] as const
      ).map(([x, y]) => t.sack(x, y, random, '#b9b3a4')),
      t.barrel(8.4, 2.6),
      t.barrel(7.6, 2.55, 0.28),
      t.crate(4.4, 7.4, 0.7, -8),
      // The gallery of the relief.
      ...(
        [
          [13.5, 3.9],
          [17.5, 3.9],
          [13.5, 6.4],
          [17.5, 6.4],
        ] as const
      ).map(([x, y]) => t.pillar(x, y, 0.38, '#9c9ca0')),
      t.inked(rect(14, 2.04, 3, 0.42), '#b2aea2', 0.05),
      ...[14.5, 15.5, 16.5].map((x) => t.inked(circle(x, 2.25, 0.13), '#6d6a64', 0.02)),
      t.candle(14.2, 2.75),
      t.candle(16.8, 2.75),
      // The cell.
      t.bed(26.2, 5.7, 180, { width: 0.8, length: 1.6, cloth: '#7d7260' }),
      t.inked(circle(22.7, 6.3, 0.22), '#6f6a62', 0.04),
      t.stool(24.6, 3, 0.2),
      t.bones(22.8, 2.6, random),
      // Where the followers sleep.
      ...(
        [
          [2.9, 12.2, 90],
          [2.9, 13.6, 90],
          [2.9, 15, 90],
        ] as const
      ).map(([x, y, turn], index) =>
        t.bed(x, y, turn - 180, {
          width: 0.8,
          length: 1.6,
          cloth: ['#4f6d74', '#5d5672', '#4f6d74'][index]!,
        }),
      ),
      t.table(6.4, 14.2, 1.7, 1, random),
      t.stool(5.3, 14.1),
      t.stool(7.5, 14.4),
      t.stool(6.5, 13.4),
      t.candle(6.6, 14.1),
      t.chest(7.9, 16.3, 180),
      t.barrel(8.4, 11.6),
      t.crate(7.6, 11.5, 0.65, 10),
      t.inked(rect(4, 16.55, 1.6, 0.4), '#5c3a20', 0.04),
    ]);
    canvas.raised(
      [
        t.door(9, 5, 90, 1.8),
        t.door(5.5, 8, 0, 0.9),
        t.door(19, 4.5, 90, 0.9),
        t.door(22, 4.5, 90, 0.9, '#5d6066'),
        t.door(5.5, 11, 0, 0.9),
        t.door(9, 14, 90, 1.8),
        ...(
          [
            [16.6, 11.1],
            [24.4, 17.4],
            [16.9, 16.7],
          ] as const
        ).map(([x, y]) => t.pillar(x, y, 0.4, '#8f949c')),
      ],
      0.15,
    );

    canvas.darkness('#4d5478', 0.75, [
      [5.5, 4.8, 5, 0.85],
      [15.5, 3.4, 5, 0.85],
      [24.5, 4.4, 3.4, 0.5],
      [6.2, 14.2, 5, 0.9],
      [20.5, 13.5, 7.5, 0.85],
      [10.5, 5, 2, 0.3],
      [12, 14, 2.6, 0.35],
    ]);
    canvas.glow(...DOOR, 5, '#4fe0cf', 0.42);
    canvas.glow(6.6, 14.1, 3.4, '#ffb45a', 0.5);
    canvas.glow(4.6, 2.7, 3, '#ffb45a', 0.35);
    canvas.glow(14.2, 2.75, 2.4, '#ffc26b', 0.4);
    canvas.glow(16.8, 2.75, 2.4, '#ffc26b', 0.4);
  },
};
