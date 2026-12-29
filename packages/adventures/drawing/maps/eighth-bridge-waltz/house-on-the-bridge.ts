import type { MapDrawing } from '../../canvas.ts';
import { paved, water } from '../../scenery.ts';
import { circle, curve, line, polygon, randomFrom, rect, ring, rough } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as c from './things.ts';

type Room = readonly [x: number, y: number, width: number, height: number];

const HOUSE: Room = [8, 2.5, 21, 19];
const HALL: Room = [8, 7, 5.5, 9];
const CLOAKS: Room = [8, 16, 5.5, 5.5];
const GALLERY: Room = [8, 2.5, 13.5, 4.5];
const STUDY: Room = [21.5, 2.5, 7.5, 4.5];
const BALLROOM: Room = [13.5, 7, 11, 9];
const SALON: Room = [24.5, 7, 4.5, 9];
const DINING: Room = [13.5, 16, 9, 5.5];
const KITCHEN: Room = [22.5, 16, 6.5, 5.5];
const GARDEN: Room = [29, 7.5, 5.6, 9];

const CANDLES = [
  [14.3, 7.8],
  [23.7, 7.8],
  [14.3, 15.2],
  [23.7, 15.2],
  [15.4, 18.8],
  [18, 18.8],
  [20.6, 18.8],
  [9, 8],
  [9, 15],
  [27.8, 4.6],
  [26.8, 12.4],
] as const;

/** A great house in the middle of a bridge that is there for one hour. */
export const houseOnTheBridge: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(1808);
    water(canvas, canvas.beyond, {
      ...{ deep: '#1f3547', dark: '#101c29', light: '#6f93a6', foam: 0 },
    });

    // The bridge: it arrives from the city and ends where it was broken.
    const deck = polygon([
      [-1, 9],
      [7, 9],
      [7, 1.6],
      [30, 1.6],
      [30, 6.6],
      [35.2, 6.6],
      [35, 9.4],
      [35.5, 11],
      [34.9, 13.6],
      [35.3, 17.4],
      [30, 17.4],
      [30, 22.4],
      [7, 22.4],
      [7, 14],
      [-1, 14],
    ]);
    canvas.raised([t.fill(deck, '#5d5b62')], 0.7, 0.8);
    canvas.add(
      `<g clip-path="${canvas.clip(deck)}">${t.flagstones([-1, 1, 38, 22], random, { color: '#83828a', cracked: 0.18 })}</g>`,
    );
    canvas.sunken(deck, 0.3, 0.4);
    canvas.raised(
      [
        t.wall(
          line([
            [-1, 9],
            [7, 9],
          ]),
          { color: '#8d8a88', width: 0.42 },
        ),
        t.wall(
          line([
            [-1, 14],
            [7, 14],
          ]),
          { color: '#8d8a88', width: 0.42 },
        ),
        ...[1, 4].flatMap((x) => [c.lamp(x, 9), c.lamp(x, 14)]),
        t.statue(6.4, 9.6, 90),
        t.statue(6.4, 13.4, 90),
        c.carriage(2.6, 10.2, 180),
      ],
      0.25,
      0.6,
    );

    const checkered = ([x, y, w, h]: Room, [first, second]: readonly [string, string]) => {
      const tiles: string[] = [];
      for (let column = 0; column < w; column += 0.5) {
        for (let row = 0; row < h; row += 0.5) {
          const color = (column * 2 + row * 2) % 2 === 0 ? first : second;
          tiles.push(t.fill(rect(x + column, y + row, 0.5, 0.5), color));
        }
      }
      canvas.add(...tiles);
      canvas.roughen(rect(x, y, w, h), { frequency: 0.5, color: '#2a2430', amount: 0.35 });
    };
    checkered(HALL, ['#d6cfc4', '#4a4350']);
    canvas.add(
      t.planks([...CLOAKS], random, { color: '#7a5c4a' }),
      t.planks([...GALLERY], random, { color: '#6d4a40' }),
      t.planks([...STUDY], random, { color: '#7a5640', along: 'y' }),
      t.planks([...SALON], random, { color: '#6d5a58', along: 'y' }),
      t.planks([...DINING], random, { color: '#754f42' }),
    );
    paved(canvas, KITCHEN, random, { color: '#97908a' });

    // The floor of the ballroom is made of thirteen rays of wood.
    const [dx, dy, dw, dh] = BALLROOM;
    const [mx, my] = [dx + dw / 2, dy + dh / 2];
    canvas.add(
      `<g clip-path="${canvas.clip(rect(...BALLROOM))}">${Array.from({ length: 26 }, (_, index) => {
        const [a, b] = [index, index + 1].map((at) => (at / 26) * Math.PI * 2 - Math.PI / 2);
        return t.inked(
          polygon([
            [mx, my],
            [mx + Math.cos(a!) * 9, my + Math.sin(a!) * 9],
            [mx + Math.cos(b!) * 9, my + Math.sin(b!) * 9],
          ]),
          index % 2 ? '#a47d58' : '#7f5b43',
          0.025,
        );
      }).join('')}</g>`,
      t.stroke(circle(mx, my, 3.6), '#d9b26a', 0.1, 'opacity="0.8"'),
      t.stroke(circle(mx, my, 3.25), '#d9b26a', 0.03, 'opacity="0.8"'),
      t.inked(circle(mx, my, 0.8), '#c9a45c', 0.04),
      t.inked(circle(mx, my, 0.55), '#3a3246', 0.03),
    );
    canvas.roughen(rect(...BALLROOM), { frequency: 0.4, color: '#2c1c1c', amount: 0.3 });
    canvas.sunken(rect(...HOUSE), 0.6, 0.6);

    canvas.add(
      t.rug(9.7, 7.6, 2.1, 7.8, '#6e2f3c'),
      t.rug(9.2, 4.1, 11.2, 1.4, '#6e2f3c'),
      t.rug(23.2, 3.9, 3, 2, '#3f4a68'),
      t.rug(25.6, 9.4, 2.4, 2.8, '#4f3f62'),
    );
    canvas.raised([
      // Hall and cloakroom.
      t.pillar(8.9, 9.4, 0.3, '#c9c2b8'),
      t.pillar(12.6, 9.4, 0.3, '#c9c2b8'),
      t.pillar(8.9, 13.6, 0.3, '#c9c2b8'),
      t.pillar(12.6, 13.6, 0.3, '#c9c2b8'),
      t.table(10.6, 17.2, 3, 0.7, random, { color: '#5f3f2c' }),
      ...Array.from({ length: 9 }, (_, index) =>
        t.inked(
          curve(ring([8.75 + index * 0.52, 20.9], 0.3, 7, random, 0.2), true),
          ['#5d3a44', '#3f4a5e', '#4f5a48', '#6a5a44'][index % 4]!,
          0.035,
        ),
      ),
      t.stroke(
        line([
          [8.5, 20.9],
          [13.1, 20.9],
        ]),
        '#c9a45c',
        0.06,
      ),
      t.chest(8.7, 18.9, 90),
      // The dais of the music, with its keyboard.
      t.inked(rect(21.9, 9.6, 2.4, 3.8), '#5f4032', 0.06),
      t.inked(
        polygon([
          [22.3, 10.3],
          [24, 10.3],
          [24, 11.6],
          [23.2, 12.7],
          [22.3, 12.7],
        ]),
        '#2b2129',
        0.05,
      ),
      t.fill(rect(22.34, 10.5, 0.24, 2), '#efe6d2'),
      t.stool(21.85, 11.5, 0.24, '#6e2f3c'),
      // Supper for thirteen.
      t.table(18, 18.8, 7, 1.5, random, { color: '#5f3a2c' }),
      t.fill(rect(14.7, 18.35, 6.6, 0.9), '#ddd5c6', 'opacity="0.92"'),
      ...[15.1, 16.25, 17.4, 18.55, 19.7, 20.85].flatMap((x) => [
        t.stool(x, 17.75, 0.22, '#6e2f3c'),
        t.stool(x, 19.85, 0.22, '#6e2f3c'),
        t.inked(circle(x, 18.52, 0.13), '#c8ccd2', 0.015),
        t.inked(circle(x, 19.08, 0.13), '#c8ccd2', 0.015),
      ]),
      t.stool(14.05, 18.8, 0.28, '#c9a45c'),
      t.table(18, 16.55, 2.6, 0.55, random, { color: '#5f3f2c' }),
      // The kitchen, very clean.
      t.hearth(28.4, 18.6, 90, 2),
      t.table(25.4, 18.7, 2.4, 1, random),
      t.barrel(23.1, 20.9, 0.32),
      t.barrel(23.85, 20.9, 0.32),
      t.sack(28.2, 20.9, random),
      t.bookshelf(26, 21.15, 1.6, 0, random),
      // The study.
      t.table(24.7, 4.9, 1.9, 0.9, random, { color: '#5a3828' }),
      t.stool(24.7, 4.1, 0.26, '#6e2f3c'),
      t.bookshelf(23.4, 2.85, 2.4, 0, random),
      t.bookshelf(26.2, 2.85, 2.4, 0, random),
      t.chest(28.1, 3.5, 90, '#4a3a4a'),
      t.inked(circle(27.8, 4.6, 0.3), '#5a3828', 0.04),
      // The salon.
      c.clothTable(26.8, 12.8, 0.75),
      t.stool(26.8, 11.7, 0.22),
      t.stool(26.8, 13.9, 0.22),
      t.table(25.9, 7.65, 1.8, 0.6, random, { color: '#5a3828' }),
      c.tub(25.9, 7.65, 0.3, random),
    ]);

    const inner = { color: '#8f8088', width: 0.3, blocks: 0.7 };
    canvas.raised(
      [
        t.wall(rect(...HOUSE), { color: '#8b8594', width: 0.6, blocks: 0.9 }),
        ...[
          [
            [13.5, 7],
            [13.5, 21.5],
          ],
          [
            [8, 7],
            [29, 7],
          ],
          [
            [8, 16],
            [29, 16],
          ],
          [
            [21.5, 2.5],
            [21.5, 7],
          ],
          [
            [24.5, 7],
            [24.5, 16],
          ],
          [
            [22.5, 16],
            [22.5, 21.5],
          ],
        ].map((points) => t.wall(line(points as [number, number][]), inner)),
        t.door(8, 11.5, 90, 2),
        t.door(13.5, 11.5, 90, 2),
        t.door(10.7, 7, 0, 1.1),
        t.door(10.7, 16, 0, 1.1),
        t.door(21.5, 4.8, 90, 1),
        t.door(18, 16, 0, 1.5),
        t.door(22.5, 19, 90, 1),
        t.door(24.5, 14.6, 90, 1.1),
        t.door(27.6, 16, 0, 1),
        t.door(27.6, 7, 0, 1),
        t.door(29, 12, 90, 1.4),
        t.windowIn(8, 4.8, 90),
        t.windowIn(8, 19, 90),
        ...[15, 21, 26].map((x) => t.windowIn(x, 21.5)),
        ...[
          [10, 2.5, '#d8b89a'],
          [12, 2.5, '#d8b89a'],
          [14, 2.5, '#17141a'],
          [16, 2.5, '#17141a'],
          [18, 2.5, '#17141a'],
          [20, 2.5, '#17141a'],
          [13, 7, '#17141a'],
          [16.4, 7, '#17141a'],
          [19.6, 7, '#17141a'],
        ].map(([x, y, color]) =>
          c.portrait(x as number, (y as number) + (y === 7 ? -0.2 : 0.3), 0, color as string),
        ),
        ...[15.6, 19, 22.4].map((x) => c.mirror(x, 7.28, 0, 1.6)),
        ...[14.9, 21].map((x) => c.mirror(x, 15.72, 0, 1.6)),
      ],
      0.25,
      0.6,
    );

    // The garden of glass at the broken end.
    const [gx, gy, gw, gh] = GARDEN;
    canvas.ground(
      rect(...GARDEN),
      '#5c6b52',
      { frequency: 0.4, color: '#33402f', amount: 0.6 },
      { frequency: 3, octaves: 2, color: '#8a9a6a', amount: 0.35, contrast: 4 },
    );
    paved(canvas, [gx, 11.3, 4.4, 1.4], random, { color: '#8f8d92' });
    canvas.sunken(rect(...GARDEN), 0.4, 0.45);
    canvas.raised([
      ...(
        [
          [30, 8.6, 0.6],
          [31.4, 8.4, 0.52],
          [33.5, 8.7, 0.62],
          [30, 15.2, 0.6],
          [31.5, 15.6, 0.5],
          [33.6, 15.2, 0.62],
        ] as const
      ).map(([x, y, radius]) => c.tub(x, y, radius, random)),
      ...Array.from({ length: 22 }, () => {
        const [x, y] = random.pick([
          [30, 8.6],
          [31.4, 8.4],
          [33.5, 8.7],
          [30, 15.2],
          [31.5, 15.6],
          [33.6, 15.2],
        ] as const);
        return t.inked(
          circle(x + random.between(-0.42, 0.42), y + random.between(-0.42, 0.42), 0.085),
          '#eceaf2',
          0.012,
        );
      }),
      t.inked(circle(33.3, 12, 0.72), '#8f8d92', 0.06),
      t.inked(circle(33.3, 12, 0.5), '#5a7f8c', 0.04),
    ]);
    canvas.add(t.fill(rect(...GARDEN), '#cfe6ee', 'opacity="0.1"'));
    canvas.raised(
      [
        ...[0, 1, 2, 3, 4].map((step) =>
          t.stroke(
            line([
              [gx + (step * gw) / 4, gy],
              [gx + (step * gw) / 4, gy + gh],
            ]),
            '#cfd8dc',
            0.045,
            'opacity="0.65"',
          ),
        ),
        ...[1, 2, 3].map((step) =>
          t.stroke(
            line([
              [gx, gy + (step * gh) / 4],
              [gx + gw, gy + (step * gh) / 4],
            ]),
            '#cfd8dc',
            0.045,
            'opacity="0.65"',
          ),
        ),
        t.stroke(rect(...GARDEN), t.INK, 0.24),
        t.stroke(rect(...GARDEN), '#aeb9be', 0.15),
      ],
      0.2,
      0.45,
    );
    canvas.raised([t.door(29, 12, 90, 1.4)]);
    const rubble = rough(ring([35, 5.6], 0.5, 6, random), random, { step: 0.4, amount: 0.08 });
    canvas.raised([
      t.inked(polygon(rubble), '#77747a', 0.05),
      t.rock(34.6, 19, 0.4, random, '#77747a'),
      t.rock(33.4, 18.4, 0.3, random, '#77747a'),
    ]);

    canvas.darkness('#4c4f80', 0.66, [
      [19, 11.5, 6.8, 0.95],
      [10.7, 11.5, 4.6, 0.8],
      [18, 18.8, 5, 0.85],
      [26, 18.6, 3.8, 0.75],
      [25.4, 4.8, 3.8, 0.75],
      [14.6, 4.8, 4.6, 0.45],
      [10.6, 18.8, 3, 0.55],
      [26.8, 12, 3.6, 0.7],
      [31.8, 12, 4.4, 0.65],
      [1, 11.5, 3.4, 0.6],
      [4.4, 11.5, 3.4, 0.6],
    ]);
    canvas.glow(19, 11.5, 5.4, '#ffcf8a', 0.42);
    canvas.glow(28.2, 18.6, 3, '#ff9d45', 0.45);
    c.lights(canvas, CANDLES, 2);
    c.lights(
      canvas,
      [
        [1, 9],
        [4, 9],
        [1, 14],
        [4, 14],
      ],
      2.4,
    );
    canvas.glow(31.8, 12, 4, '#bcd3ee', 0.28);
    c.fog(canvas, [
      [2, 4, 4.6, 0.5],
      [3, 19.4, 4.6, 0.5],
      [33.4, 3, 3.6, 0.45],
      [33.6, 21.4, 3.8, 0.5],
      [18, 0.4, 5, 0.35],
      [18, 23.6, 5, 0.35],
      [0, 11.5, 2, 0.4],
    ]);
  },
};
