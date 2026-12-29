import type { MapDrawing } from '../../canvas.ts';
import { scattered } from '../../scenery.ts';
import {
  circle,
  curve,
  inside,
  line,
  polygon,
  randomFrom,
  rect,
  ring,
  rough,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

/** A stone bridge over a gorge, and the home of whoever asks for the toll. */
export const trollBridge: MapDrawing = {
  columns: 34,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(523);
    w.snow(canvas, canvas.everything);
    const all = canvas.everything;
    w.trodden(
      canvas,
      curve([
        [-1, 12.6],
        [4, 11.8],
        [9, 11],
        [13, 11],
      ]),
      1.9,
      all,
    );
    w.trodden(
      canvas,
      curve([
        [20.6, 11],
        [24, 10.6],
        [27, 8.4],
        [30, 6.6],
        [35, 5.8],
      ]),
      1.9,
      all,
    );
    w.trodden(
      canvas,
      curve([
        [21.6, 11.4],
        [22.6, 13.4],
        [24, 14.8],
      ]),
      1,
      all,
    );

    // The gorge, with a frozen river at its bottom.
    const west = w.roughLine(
      [
        [13.6, -3],
        [12.4, 2],
        [13.2, 6],
        [12.6, 9.4],
        [13, 12.6],
        [12, 16],
        [13.4, 19.4],
        [12.8, 25],
      ],
      random,
      0.3,
    );
    const east = w.roughLine(
      [
        [20.6, 25],
        [21.4, 19.6],
        [20.2, 16.4],
        [21.2, 12.8],
        [20.8, 9.2],
        [21.8, 5.4],
        [20.4, 2],
        [21, -3],
      ],
      random,
      0.3,
    );
    const gorge = [...west, ...east];
    const edge = curve(gorge, true);
    canvas.add(t.stroke(edge, '#8fa4b3', 1.2, 'opacity="0.7"'));
    canvas.ground(
      edge,
      '#4a5c69',
      { frequency: [0.9, 0.2], octaves: 3, color: '#1a2832', amount: 0.85 },
      { frequency: [1.8, 0.4], octaves: 2, color: '#9db4c1', amount: 0.35, contrast: 5 },
    );
    const river = curve(
      [
        ...west.map(([x, y]): Point => [x + 2.5 + Math.sin(y) * 0.3, y]),
        ...east.map(([x, y]): Point => [x - 2.6 + Math.sin(y) * 0.3, y]),
      ],
      true,
    );
    const inGorge = canvas.clip(edge);
    canvas.add(`<g clip-path="${inGorge}">`);
    canvas.add(t.fill(river, '#5f97b0'), t.stroke(river, '#d9edf4', 0.16, 'opacity="0.7"'));
    canvas.roughen(
      river,
      { frequency: [0.8, 0.25], octaves: 3, color: '#24586f', amount: 0.75 },
      { frequency: 1.2, octaves: 2, color: '#e6f4f9', amount: 0.35, contrast: 5 },
    );
    canvas.add('</g>');
    canvas.sunken(edge, 1.8, 0.9);
    // A waterfall that stopped in the middle of falling.
    canvas.raised(
      Array.from({ length: 12 }, (_, index) => {
        const x = 14 + index * 0.55;
        const long = random.between(1.4, 3);
        return t.inked(
          polygon([
            [x - 0.34, -0.2],
            [x + 0.34, -0.2],
            [x + random.between(-0.1, 0.1), long],
          ]),
          t.blend('#bfe3ef', '#6fa9c2', random()),
          0.04,
        );
      }),
      0.2,
      0.5,
    );

    // The bridge, one arch of old stone.
    const bridge = rect(12.2, 9.5, 9.6, 3);
    canvas.raised(
      [
        `<g clip-path="${canvas.clip(bridge)}">${t.flagstones([12, 9, 10, 4], random, { color: '#98a1a6', cracked: 0.3 })}</g>` +
          t.wall(
            line([
              [12.2, 9.5],
              [21.8, 9.5],
            ]),
            { color: '#a3abae', width: 0.42 },
          ) +
          t.wall(
            line([
              [12.2, 12.5],
              [21.8, 12.5],
            ]),
            { color: '#a3abae', width: 0.42 },
          ),
      ],
      0.8,
      0.85,
    );
    canvas.add(t.fill(rect(12.2, 9.8, 9.6, 2.4), '#e8f1f5', 'opacity="0.35"'));
    canvas.raised([
      ...(
        [
          [12.4, 9.4],
          [12.4, 12.6],
          [21.6, 9.4],
          [21.6, 12.6],
        ] as const
      ).map(([x, y]) => t.pillar(x, y, 0.42, '#a9b2b6')),
      w.shards(16, 9.5, 0.4, random),
      w.shards(18.6, 12.5, 0.45, random),
      // The bar of the toll, and the bowl to pay it into.
      t.inked(rect(19.6, 9.8, 0.24, 2.4), '#7a4c2a', 0.05),
      t.inked(circle(20.4, 10.2, 0.34), '#8d6a3f', 0.05),
      t.coins(20.4, 10.2, 0.22, random, 7),
    ]);

    // The den of the troll, dug into the eastern side.
    const den = curve(
      rough(
        [
          [22.8, 15],
          [25.2, 14],
          [28.6, 14.4],
          [31, 16.2],
          [30.8, 19.2],
          [28, 20.6],
          [24.6, 20.2],
          [22.8, 18],
        ],
        random,
        { step: 1, amount: 0.2 },
      ),
      true,
    );
    canvas.add(
      t.fill(den, t.INK, `stroke="${t.INK}" stroke-width="1.05"`),
      t.stroke(den, '#66747d', 0.9),
      t.stroke(den, '#c8d8e0', 0.4, 'opacity="0.55" stroke-dasharray="0.9 0.2 0.4 0.15"'),
    );
    canvas.ground(
      den,
      '#7d7568',
      { frequency: 0.5, color: '#4c463e', amount: 0.65 },
      { frequency: 3, octaves: 2, color: '#2a2622', amount: 0.35, contrast: 5 },
    );
    canvas.sunken(den, 0.9, 0.7);
    canvas.raised([
      t.fill(
        polygon([
          [22.5, 14.9],
          [23.9, 14],
          [24.4, 15],
          [23, 16],
        ]),
        '#867f73',
      ),
      t.inked(curve(ring([28.9, 17.2], 1.35, 13, random, 0.16), true), '#7c6844', 0.05),
      t.inked(curve(ring([28.9, 17.2], 0.95, 12, random, 0.16), true), '#a58c5a', 0.03),
      t.campfire(25.8, 17.2, random),
      t.inked(circle(27, 19.4, 0.5), '#55585e', 0.06),
      t.inked(circle(27, 19.4, 0.36), '#7a5a34', 0.03),
      t.bones(24.2, 19, random),
      t.bones(26.2, 15.2, random),
      ...(
        [
          [24, 17.2],
          [24.6, 15.8],
          [29.8, 15.6],
          [28.4, 19.8],
        ] as const
      ).map(([x, y]) => t.stool(x, y, 0.18, '#8f7f6a')),
      t.wheel(30, 19, 0.45),
      t.crate(23.8, 18, 0.6, 14),
      t.sack(29.4, 19.9, random),
      t.torch(24.8, 14.2),
    ]);

    // Up on a ledge, somebody else who thinks that the bridge is theirs.
    const ledge = curve(
      rough(
        [
          [24, 1],
          [28, 0.6],
          [31.6, 1.6],
          [31, 4],
          [27.4, 4.6],
          [24.2, 3.8],
        ],
        random,
        { step: 1, amount: 0.2 },
      ),
      true,
    );
    canvas.raised([t.fill(ledge, '#9aa7af', `stroke="${t.INK}" stroke-width="0.08"`)], 0.5, 0.6);
    canvas.roughen(
      ledge,
      { frequency: 0.6, color: '#e8f1f5', amount: 0.7 },
      { frequency: 2, octaves: 2, color: '#5d6a72', amount: 0.4, contrast: 5 },
    );
    canvas.raised([
      w.shards(24.4, 1.4, 0.4, random),
      t.grassTuft(29, 2.3, random, '#8a8a5a'),
      t.grassTuft(26.4, 3.7, random, '#8a8a5a'),
      t.rock(30.9, 1.4, 0.45, random, '#97a3ab'),
    ]);

    // The customs house of a kingdom that is gone.
    const house = [6, 5, 5, 4] as const;
    canvas.add(
      `<g clip-path="${canvas.clip(rect(...house))}">${t.flagstones([6, 5, 5, 4], random, { color: '#8f979b', cracked: 0.4 })}</g>`,
    );
    canvas.sunken(rect(...house), 0.5, 0.6);
    canvas.raised([
      t.wall(
        line([
          [6, 7.4],
          [6, 5],
          [11, 5],
          [11, 6],
        ]),
        { color: '#a3abae', width: 0.45 },
      ),
      t.wall(
        line([
          [11, 8.2],
          [11, 9],
          [9.4, 9],
        ]),
        { color: '#a3abae', width: 0.45 },
      ),
      t.wall(
        line([
          [7.8, 9],
          [6, 9],
          [6, 8.6],
        ]),
        { color: '#a3abae', width: 0.45 },
      ),
      t.rock(11.3, 7, 0.4, random, '#97a3ab'),
      t.rock(5.7, 8, 0.32, random, '#97a3ab'),
      t.table(9.6, 5.8, 1.6, 0.7, random, { degrees: 5 }),
      t.chest(6.7, 5.6),
      w.drift(8, 6.9, 1.3, 0.6, random),
    ]);

    const road: Point[] = [
      [-1, 9.8],
      [5.4, 9.6],
      [5.4, 4.4],
      [12, 4.4],
      [12.6, 13.4],
      [-1, 14.6],
    ];
    const other: Point[] = [
      [20.6, 8.6],
      [25.4, 7],
      [30, 4.4],
      [35, 3.6],
      [35, 8],
      [29, 9.4],
      [25, 12.8],
      [32.4, 13],
      [32.6, 21.4],
      [22, 21.6],
      [20.6, 14],
    ];
    const high: Point[] = [
      [23, -1],
      [33, -1],
      [32.6, 5.6],
      [23, 5.6],
    ];
    canvas.raised(
      scattered(random, 60, [-0.4, -0.4, 34.8, 23], {
        without: [gorge, road, other, high],
        apart: 1.6,
      })
        .filter(
          ([x, y]) =>
            ![
              [x + 1, y],
              [x - 1, y],
            ].some((at) => inside(at as unknown as Point, gorge)),
        )
        .map((at) => w.fir(...at, random.between(0.8, 1.45), random)),
      0.45,
      0.5,
    );
    canvas.darkness('#54669a', 0.52, [
      [5, 11, 9, 0.9],
      [17, 11, 7, 0.75],
      [27, 7, 8, 0.85],
      [26.6, 17.2, 5.6, 0.95],
    ]);
    canvas.glow(25.8, 17.2, 4.6, '#ffa64a', 0.6);
    canvas.glow(24.8, 14.2, 2.4, '#ffb45a', 0.4);
  },
};
