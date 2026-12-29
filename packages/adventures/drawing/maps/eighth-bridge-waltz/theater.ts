import type { MapDrawing } from '../../canvas.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  polygon,
  randomFrom,
  rect,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as c from './things.ts';

type Room = readonly [x: number, y: number, width: number, height: number];

const THEATER: Room = [5.5, 1.5, 27.5, 19];
const COSTUMES: Room = [5.5, 12.5, 7.5, 8];
const SCENERY: Room = [5.5, 1.5, 7.5, 11];
const STAGE: Room = [13, 1.5, 10, 19];
const HOUSE: Room = [23, 1.5, 10, 19];
/** The part of the stage that turns, with half of the scenery on each side. */
const TURNTABLE: Point = [17.6, 11];

const LAMPS = [
  [23.1, 5.2],
  [23.1, 7.1],
  [23.1, 9],
  [23.1, 13],
  [23.1, 14.9],
  [23.1, 16.8],
] as const;

/** A theater at midnight: the show goes on, and nobody has bought a ticket. */
export const theater: MapDrawing = {
  columns: 34,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(888);
    c.cobbles(canvas, canvas.beyond, random, { color: '#666874' });

    canvas.add(
      t.planks([...COSTUMES], random, { color: '#7d5b4c' }),
      t.planks([...SCENERY], random, { color: '#7f6549', along: 'y' }),
      t.planks([...STAGE], random, { color: '#a07a52', along: 'y', board: 0.26 }),
      t.fill(rect(...HOUSE), '#5f2a34'),
    );
    canvas.roughen(rect(...HOUSE), { frequency: 0.5, color: '#2c1220', amount: 0.55 });
    canvas.roughen(rect(...STAGE), { frequency: 0.35, color: '#3a2418', amount: 0.32 });
    canvas.sunken(rect(...THEATER), 0.6, 0.6);

    // The turntable: a wood by night on one side, a castle hall on the other.
    const [mx, my] = TURNTABLE;
    const half = (from: number) =>
      polygon(
        Array.from({ length: 25 }, (_, index) =>
          onCircle(TURNTABLE, 3.4, from + (index / 24) * Math.PI),
        ),
      );
    canvas.raised(
      [
        t.inked(circle(mx, my, 3.55), '#5b4030', 0.06),
        t.inked(circle(mx, my, 3.4), '#8d6b48', 0.03),
      ],
      0.08,
      0.5,
    );
    canvas.add(t.fill(half(Math.PI * 0.5), '#5f7a4e'), t.fill(half(Math.PI * 1.5), '#8d8594'));
    canvas.roughen(half(Math.PI * 0.5), { frequency: 1.2, color: '#2f4a2c', amount: 0.7 });
    canvas.add(
      ...Array.from({ length: 7 }, (_, index) =>
        t.stroke(
          line([
            [mx, my - 3 + index],
            [mx + Math.sqrt(3.4 ** 2 - (index - 3) ** 2), my - 3 + index],
          ]),
          '#4c4655',
          0.03,
        ),
      ),
      t.stroke(circle(mx, my, 3.4), '#d9b26a', 0.07, 'opacity="0.75" stroke-dasharray="0.3 0.2"'),
    );
    canvas.raised(
      [
        t.inked(rect(mx - 0.12, my - 3.3, 0.24, 6.6), '#6b4a30', 0.05),
        t.tree(16.2, 9.2, 0.75, random),
        t.tree(15.4, 11.2, 0.85, random),
        t.tree(16.4, 12.8, 0.7, random),
        t.bush(16.8, 10.7, 0.34, random),
        t.pillar(18.9, 9, 0.34, '#d6cbb4'),
        t.pillar(18.9, 13, 0.34, '#d6cbb4'),
        // A throne of cardboard.
        t.inked(rect(19.9, 10.5, 0.8, 1), '#c9a45c', 0.05),
        t.inked(rect(20.35, 10.65, 0.3, 0.7), '#7d2f3c', 0.03),
      ],
      0.22,
      0.55,
    );

    // Trapdoors, the painted sea, and the moon that gives the theater its name.
    canvas.add(
      t.trapdoor(14.6, 5.2, random),
      t.trapdoor(20.6, 5.6, random, true),
      t.trapdoor(14.6, 16.6, random),
      t.trapdoor(20.8, 16.4, random),
    );
    const sea = (y: number, color: string) =>
      t.inked(
        curve([
          ...Array.from({ length: 19 }, (_, index): Point => [
            13.5 + index * 0.45,
            y + (index % 2 ? 0.13 : -0.13),
          ]),
        ]) + `L21.6 ${y + 0.36}L13.5 ${y + 0.36}Z`,
        color,
        0.035,
      );
    canvas.raised(
      [
        sea(18.5, '#3f7389'),
        t.turned(
          17.4,
          18.75,
          -6,
          t.inked(
            polygon([
              [-0.9, -0.1],
              [0.9, -0.1],
              [0.6, 0.28],
              [-0.6, 0.28],
            ]),
            '#8a5a34',
            0.04,
          ) +
            t.inked(
              polygon([
                [0, -1.1],
                [0.7, -0.2],
                [0, -0.2],
              ]),
              '#e6dcc4',
              0.03,
            ),
        ),
        sea(19.1, '#4f8a9c'),
        sea(19.7, '#6ba3ad'),
        t.stroke(
          line([
            [13.4, 2.9],
            [22.6, 2.9],
          ]),
          '#5b4030',
          0.09,
        ),
        t.stroke(
          line([
            [17.6, 2.9],
            [17.6, 3.3],
          ]),
          '#e8dcc0',
          0.04,
        ),
        t.inked('M17.9 3.25A1 1 0 1 0 17.9 5.05A0.78 0.78 0 1 1 17.9 3.25Z', '#f2e2ac', 0.045),
        ...[13.9, 15.1, 19.6, 21.2].map((x, index) =>
          t.inked(
            rect(x, 2.75, 0.9, 0.3),
            ['#7d2f3c', '#3f5a68', '#7d2f3c', '#4f5a48'][index]!,
            0.03,
          ),
        ),
        c.lamp(22.2, 3.2),
        c.lamp(22.2, 18.4),
      ],
      0.18,
      0.5,
    );

    // The crank that keeps the music going.
    canvas.raised([
      t.gear(17.6, 5.9, 0.42, 12, '#b08a4a'),
      t.stroke(
        line([
          [17.6, 5.9],
          [17.1, 5.55],
        ]),
        '#3c3a40',
        0.11,
      ),
      t.inked(circle(17.1, 5.55, 0.12), '#8a5a34', 0.03),
    ]);

    // The pit, and the ones who never miss a night.
    const pit = polygon([
      [23.4, 4.6],
      [24.6, 5.2],
      [25.9, 7.6],
      [26.3, 11],
      [25.9, 14.4],
      [24.6, 16.8],
      [23.4, 17.4],
    ]);
    canvas.add(t.fill(pit, '#3a2a28'));
    canvas.sunken(pit, 0.35, 0.8);
    canvas.raised(
      [
        t.stroke(pit, t.INK, 0.24),
        t.stroke(pit, '#8a5a34', 0.15),
        ...(
          [
            [24.1, 6, 'fiddle'],
            [24.9, 7.2, 'fiddle'],
            [24.1, 7.6, 'horn'],
            [25.3, 8.7, 'cello'],
            [24.3, 9.3, 'fiddle'],
            [24.3, 12.7, 'horn'],
            [25.3, 13.3, 'drum'],
            [24.1, 14.4, 'cello'],
            [24.9, 14.8, 'fiddle'],
            [24.1, 16, 'horn'],
          ] as const
        ).map(([x, y, plays]) => c.musician(x, y, 180 + (11 - y) * 8, plays)),
        // The drum of pins that all of them follow.
        t.inked(rect(25, 10.2, 0.8, 1.6), '#9a7430', 0.05),
        ...Array.from({ length: 18 }, () =>
          t.fill(circle(random.between(25.08, 25.72), random.between(10.3, 11.7), 0.03), '#f2dc9a'),
        ),
        // The podium.
        t.inked(rect(21.7, 10.3, 1.2, 1.4), '#7d2f3c', 0.05),
        t.inked(rect(21.82, 10.42, 0.96, 1.16), '#93434c', 0.02),
      ],
      0.15,
      0.55,
    );

    // Rows of seats, bent around the stage.
    canvas.add(t.planks([26.9, 10.4, 6, 1.2], random, { color: '#6d4038' }));
    canvas.raised(
      [28, 29, 30, 31, 32].flatMap((x, row) =>
        Array.from({ length: 15 }, (_, index) => {
          const y = 3 + index * 1.14;
          const bend = ((y - 11) / 8) ** 2 * 1.1;
          if (Math.abs(y - 11) < 1.1 || y > 19.8) return '';
          return t.turned(
            x - bend,
            y,
            (y - 11) * -2,
            t.inked(rect(-0.3, -0.36, 0.6, 0.72), row % 2 ? '#8c3540' : '#7a2c38', 0.04) +
              t.inked(rect(0.12, -0.36, 0.18, 0.72), '#5c1f2b', 0.03),
          );
        }),
      ),
      0.1,
      0.5,
    );

    // Costumes: racks of clothes, a mirror with candles, a table to sew.
    const rack = (x: number, y: number, degrees: number, colors: readonly string[]) =>
      t.turned(
        x,
        y,
        degrees,
        colors
          .map((color, index) => t.inked(rect(-1.3 + index * 0.44, -0.3, 0.36, 0.6), color, 0.03))
          .join('') +
          t.stroke(
            line([
              [-1.4, 0],
              [1.4, 0],
            ]),
            '#c9a45c',
            0.05,
          ),
      );
    canvas.add(t.rug(8.1, 15.4, 2.6, 2, '#5a4a6e'));
    canvas.raised([
      rack(7.8, 13.6, 0, ['#8c3b45', '#c9a45c', '#4f6f7f', '#6d5a7c', '#d9cdb4', '#56705a']),
      rack(11, 13.6, 0, ['#3f4a5e', '#a3583f', '#d9b9c4', '#7a8f6a', '#5d3a44', '#c9a45c']),
      rack(10.8, 19.6, 0, ['#6e2f3c', '#6e2f3c', '#53406e', '#53406e', '#53406e', '#2f3440']),
      t.table(7.2, 19.3, 1.9, 0.8, random),
      c.mirror(6.05, 14.9, 90, 1.4),
      t.stool(6.7, 14.9),
      t.crate(12.4, 16, 0.7, 6),
      t.barrel(12.4, 18.6, 0.3),
      t.candle(7.6, 19.2),
      ...['#8c3b45', '#d9cdb4', '#3f4a5e', '#c9a45c'].map((color, index) =>
        c.shoes(9.4 + index * 0.5, 17.9, index * 12 - 15, color),
      ),
    ]);

    // Scenery: half a ship, a dragon's head, a wheel of wind and four ropes.
    canvas.raised([
      t.table(8.2, 9.6, 2.6, 1.1, random),
      t.stool(8.2, 10.6),
      t.turned(
        8.4,
        3.6,
        -4,
        t.inked(
          polygon([
            [-1.9, -0.4],
            [1.9, -0.4],
            [1.4, 0.5],
            [-1.5, 0.5],
          ]),
          '#8a5a34',
          0.05,
        ) + [-1.1, 0, 1.1].map((x) => t.inked(circle(x, 0.05, 0.15), '#e8cf8a', 0.03)).join(''),
      ),
      t.turned(
        7.2,
        6.7,
        18,
        t.inked(
          curve(
            [
              [-0.9, -0.3],
              [-0.2, -0.65],
              [0.6, -0.4],
              [1.2, -0.12],
              [1.2, 0.16],
              [0.5, 0.4],
              [-0.3, 0.6],
              [-0.9, 0.3],
            ],
            true,
          ),
          '#6d8f5a',
          0.05,
        ) +
          t.inked(circle(0.15, -0.3, 0.12), '#f2e2ac', 0.03) +
          t.inked(circle(0.15, 0.24, 0.12), '#f2e2ac', 0.03) +
          t.inked(
            polygon([
              [-0.7, -0.4],
              [-1.2, -0.75],
              [-0.4, -0.55],
            ]),
            '#d9cdb4',
            0.03,
          ) +
          t.inked(
            polygon([
              [-0.7, 0.4],
              [-1.2, 0.75],
              [-0.4, 0.5],
            ]),
            '#d9cdb4',
            0.03,
          ),
      ),
      t.gear(8, 9.5, 0.3, 11, '#b08a4a'),
      t.gear(8.7, 9.7, 0.21, 9, '#8f98a4'),
      t.gear(10.9, 3.3, 0.6, 14, '#b08a4a'),
      t.gear(11.8, 3.9, 0.38, 10, '#8f98a4'),
      t.crate(6.4, 11.6, 0.8, 4),
      t.crate(7.3, 11.7, 0.65, -8),
      t.barrel(12.3, 11.7, 0.32),
      t.sack(9.6, 11.7, random),
      t.candle(9.1, 9.3),
      // Four ropes, each with the color of what it moves.
      t.inked(rect(12.35, 4.9, 0.3, 4.2), '#5b4030', 0.04),
      ...['#e0b552', '#4f8a9c', '#5f8a4e', '#d9dce6'].map(
        (color, index) =>
          t.stroke(
            line([
              [12.5, 5.4 + index],
              [11.7, 5.5 + index],
            ]),
            '#cbb58a',
            0.08,
          ) + t.inked(circle(11.7, 5.5 + index, 0.17), color, 0.035),
      ),
    ]);

    canvas.raised(
      [
        t.wall(rect(...THEATER), { color: '#8a7a7c', width: 0.6, blocks: 0.9 }),
        ...[
          [
            [5.5, 12.5],
            [13, 12.5],
          ],
          [
            [13, 1.5],
            [13, 20.5],
          ],
          [
            [23, 1.5],
            [23, 4.2],
          ],
          [
            [23, 17.8],
            [23, 20.5],
          ],
        ].map((points) =>
          t.wall(line(points as unknown as Point[]), { color: '#8d7d78', width: 0.3, blocks: 0.7 }),
        ),
        t.door(5.5, 16.6, 90, 1.3),
        t.door(9.6, 12.5, 0, 1.2),
        t.door(13, 10.4, 90, 1.6, '#5c6068'),
        t.door(33, 11, 90, 2),
        t.windowIn(5.5, 9.6, 90),
        // The curtain, drawn back.
        ...[
          [23, 4.6],
          [23, 17.4],
        ].flatMap(([x, y]) =>
          [-0.3, 0, 0.3].map((at) => t.inked(circle(x!, y! + at, 0.24), '#93343f', 0.04)),
        ),
        c.lamp(4.7, 14.4),
        c.lamp(4.7, 18.8),
        // Posters by the stage door.
        ...[7.4, 8.6].map((y, index) =>
          t.inked(rect(5.02, y, 0.16, 0.9), index ? '#d9b26a' : '#c9b8a0', 0.03),
        ),
        t.crate(1.2, 3, 0.9, 8),
        t.crate(2.1, 3.3, 0.7, -14),
        t.barrel(1.1, 20.4, 0.35),
        t.sack(4.5, 11.4, random),
      ],
      0.25,
      0.6,
    );

    canvas.darkness('#454a7c', 0.7, [
      [17.8, 11, 7.6, 1],
      [18, 5, 4.6, 0.8],
      [18, 17, 4.6, 0.8],
      [24.6, 11, 5.2, 0.8],
      [9, 16, 5, 0.85],
      [9, 7, 5.4, 0.75],
      [4.4, 14.4, 3, 0.75],
      [4.4, 18.8, 3, 0.75],
      [30, 11, 5, 0.35],
    ]);
    canvas.glow(17.6, 11, 6.4, '#ffd9a0', 0.42);
    canvas.glow(17.6, 4.2, 3.4, '#f2e8c4', 0.35);
    c.lights(canvas, LAMPS, 1.9);
    c.lights(
      canvas,
      [
        [4.7, 14.4],
        [4.7, 18.8],
        [7.6, 19.2],
        [9.1, 9.3],
        [22.2, 3.2],
        [22.2, 18.4],
      ],
      2.2,
    );
    c.fog(canvas, [
      [1, 6, 3.4, 0.45],
      [2.2, 12, 3, 0.35],
      [1, 17.6, 3.4, 0.4],
      [17, 21.6, 5, 0.3],
    ]);
  },
};
