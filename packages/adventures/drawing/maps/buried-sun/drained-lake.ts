import type { MapDrawing } from '../../canvas.ts';
import { caves, scattered, water } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  polygon,
  randomFrom,
  rect,
  ring,
  rough,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as d from './things.ts';

const ISLAND: Point = [22, 12];
/** Where the channels of the seven wells come in; the one that still runs comes last. */
const CHANNELS: readonly (readonly Point[])[] = [
  [
    [12.4, 0],
    [13.4, 4],
    [16, 7.2],
    [18.2, 9.6],
  ],
  [
    [20.6, 0],
    [20.8, 4],
    [21.4, 7.4],
  ],
  [
    [12, 24],
    [13.6, 20],
    [16.4, 16.4],
    [18.4, 14.4],
  ],
  [
    [21, 24],
    [20.6, 20],
    [21.4, 16.6],
  ],
  [
    [28.4, 0],
    [27.8, 4.2],
    [26, 7.6],
    [24.8, 9],
  ],
  [
    [28.8, 24],
    [27.6, 19.6],
    [25.8, 16.4],
    [24.8, 15],
  ],
  [
    [36, 12.4],
    [31.6, 12.2],
    [26.8, 12],
  ],
];

/** A lake under the desert, almost drunk to the bottom, and who drank it. */
export const drainedLake: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(733);
    canvas.ground(
      canvas.everything,
      '#241d24',
      { frequency: 0.3, color: '#473a3e', amount: 0.6 },
      { frequency: 1.2, color: '#0f0b10', amount: 0.55, contrast: 5 },
    );
    const cavern = curve(
      rough(
        [
          [5, 8.6],
          [7, 4.4],
          [11, 2],
          [17, 1.2],
          [24, 1.2],
          [30, 2.2],
          [34, 5.4],
          [35, 9.6],
          [35, 14.6],
          [33.6, 19],
          [29.6, 21.8],
          [24, 22.8],
          [16.4, 22.8],
          [10.4, 21.8],
          [7, 19.4],
          [5, 15.4],
        ],
        random,
        { step: 1.1, amount: 0.24 },
      ),
      true,
    );
    const landing = rect(-1, 10.6, 8.4, 2.8);
    const mouths = CHANNELS.map(([from, to]) => {
      const [dx, dy] = [to![0] - from![0], to![1] - from![1]];
      const long = Math.hypot(dx, dy);
      const [nx, ny] = [(-dy / long) * 0.75, (dx / long) * 0.75];
      return polygon([
        [from![0] - dx * 0.2 - nx, from![1] - dy * 0.2 - ny],
        [to![0] - nx, to![1] - ny],
        [to![0] + nx, to![1] + ny],
        [from![0] - dx * 0.2 + nx, from![1] - dy * 0.2 + ny],
      ]);
    });
    caves(canvas, [cavern, landing, ...mouths], { floor: '#a58d6b', rock: '#75604f' });

    // The shore goes down to what was the bottom of the lake.
    const bottom: Point[] = rough(
      [
        [9.4, 9.4],
        [11, 6],
        [15, 3.8],
        [22, 3.2],
        [28.6, 4],
        [32.4, 7.4],
        [33, 12],
        [32.2, 16.8],
        [28.6, 20],
        [22, 20.8],
        [14.8, 20.4],
        [11, 18],
        [9.4, 14.8],
      ],
      random,
      { step: 1.2, amount: 0.25 },
    );
    const bed = curve(bottom, true);
    canvas.add(
      t.stroke(bed, '#d9c39a', 1.1, 'opacity="0.35"'),
      t.stroke(bed, '#e8dcc0', 0.3, 'opacity="0.55"'),
    );
    canvas.ground(
      bed,
      '#6f6a62',
      { frequency: 0.3, octaves: 3, color: '#3e4246', amount: 0.75 },
      { frequency: 0.7, color: '#9a8f7c', amount: 0.35 },
      { frequency: 4, octaves: 2, color: '#26262a', amount: 0.35, contrast: 5 },
    );
    canvas.add(
      `<g clip-path="${canvas.clip(bed)}">${d.cracks(random, 330, [9, 3, 24.5, 18], { within: bottom, color: '#1d1c20', opacity: 0.55 })}</g>`,
      // Lines of salt, one for each week.
      ...[0.9, 0.8].map((part) =>
        t.stroke(
          curve(
            bottom.map(([x, y]): Point => [
              ISLAND[0] + (x - ISLAND[0]) * part,
              ISLAND[1] + (y - ISLAND[1]) * part,
            ]),
            true,
          ),
          '#e8dcc0',
          0.09,
          'opacity="0.3" stroke-dasharray="1.4 0.5 0.6 0.4"',
        ),
      ),
    );
    canvas.sunken(bed, 0.8, 0.55);

    // Channels of cut stone: six are dry, and one still brings him something to drink.
    CHANNELS.forEach((channel) => {
      const path = curve(channel);
      canvas.add(
        t.stroke(path, t.INK, 1.16),
        t.stroke(path, '#b39a72', 1.06),
        t.stroke(path, '#d3bb90', 1.06, 'stroke-dasharray="0.6 0.08" opacity="0.4"'),
        t.stroke(path, t.INK, 0.62),
        t.stroke(path, '#5f564c', 0.54),
      );
    });

    // What is left of the water lies around the island.
    const moat = curve(
      rough(ring(ISLAND, 5.5, 18, random, 0.06), random, { step: 1.1, amount: 0.14 }),
      true,
    );
    canvas.add(t.stroke(moat, '#2a2a2e', 0.7, 'opacity="0.55"'));
    water(canvas, moat, { deep: '#1c5a68', dark: '#0f2c38', light: '#59b0ac', foam: 0.45 });
    const running = curve(CHANNELS.at(-1)!);
    canvas.add(
      t.stroke(running, '#1f6270', 0.5),
      t.stroke(running, '#8fd0cc', 0.12, 'opacity="0.7" stroke-dasharray="0.8 0.5 0.3 0.4"'),
    );

    // The road over the mud, and the island with its steps.
    paved(canvas, landing, random);
    canvas.raised(
      [
        `<g clip-path="${canvas.clip(rect(7.2, 11, 11, 2))}">${t.flagstones([7, 11, 12, 2], random, { color: '#c4a878', cracked: 0.3 })}</g>` +
          t.stroke(rect(7.2, 11, 11, 2), t.INK, 0.07),
      ],
      0.22,
      0.6,
    );
    // A stretch of it fell in, and stones were left to jump on.
    const gap = polygon(
      rough(
        [
          [11.4, 10.8],
          [14, 10.8],
          [13.7, 13.2],
          [11.7, 13.2],
        ],
        random,
        { step: 0.6, amount: 0.16 },
      ),
    );
    canvas.ground(gap, '#4c4a48', { frequency: 0.8, color: '#26262a', amount: 0.7 });
    canvas.add(t.stroke(gap, t.INK, 0.06));
    canvas.sunken(gap, 0.6, 0.6);
    canvas.raised([
      t.rock(12.2, 11.6, 0.42, random, '#c4a878'),
      t.rock(13.1, 12.3, 0.4, random, '#c4a878'),
    ]);
    canvas.raised(
      [4.3, 3.55, 2.8].map((radius, index) => {
        const step = circle(...ISLAND, radius);
        return (
          t.inked(step, t.blend('#a5865a', '#ecd3a0', index / 2.4), 0.09) +
          (index === 2
            ? `<g clip-path="${canvas.clip(step)}">${t.flagstones([19, 9, 6, 6], random, { color: '#e0c792', cracked: 0.08 })}</g>`
            : '')
        );
      }),
      0.3,
      0.6,
    );
    canvas.add(
      ...Array.from({ length: 24 }, (_, index) => {
        const at = (index / 24) * Math.PI * 2;
        return t.stroke(
          line([onCircle(ISLAND, 3.62, at), onCircle(ISLAND, 4.24, at)]),
          t.INK,
          0.03,
          'opacity="0.4"',
        );
      }),
      t.stroke(circle(...ISLAND, 2.45), '#d9a03a', 0.1, 'opacity="0.85"'),
    );
    canvas.raised(
      [
        t.sarcophagus(21.8, 12, 90, { open: true, color: '#e6c06a', length: 2.5 }),
        // The heart of the disc, standing at his head.
        t.inked(rect(23.75, 11.1, 0.6, 1.8), '#a88a5c', 0.06),
        d.sunDisc(24.15, 12, 0.95, false),
        ...[45, 135, 225, 315].map((turn) => {
          const [x, y] = onCircle(ISLAND, 3.18, (turn * Math.PI) / 180);
          return d.column(x, y, 0.4, random, turn !== 135);
        }),
        d.jar(21, 9.9, 0.26, { color: '#c98f2f' }),
        d.jar(22.9, 14.2, 0.26, { color: '#c98f2f' }),
      ],
      0.2,
      0.6,
    );

    // Boats that carried a king, and now lie on their side.
    const boat = (x: number, y: number, turn: number, long: number, color: string) =>
      t.turned(
        x,
        y,
        turn,
        t.inked(
          curve(
            [
              [-long / 2, 0],
              [-long * 0.2, -0.62],
              [long * 0.24, -0.56],
              [long / 2, 0],
              [long * 0.24, 0.56],
              [-long * 0.2, 0.62],
            ],
            true,
          ),
          t.blend(color, '#1c1614', 0.35),
          0.07,
        ) +
          t.inked(
            curve(
              [
                [-long * 0.4, 0],
                [-long * 0.17, -0.42],
                [long * 0.2, -0.38],
                [long * 0.4, 0],
                [long * 0.2, 0.38],
                [-long * 0.17, 0.42],
              ],
              true,
            ),
            '#3b2a20',
            0.03,
          ) +
          [-0.22, 0, 0.2]
            .map((at) => t.inked(rect(long * at - 0.09, -0.46, 0.18, 0.92), color, 0.025))
            .join(''),
      );
    canvas.raised(
      [
        boat(14.6, 7.2, 28, 3.6, '#a5764a'),
        boat(29.8, 17.2, -52, 3, '#8a6a4a'),
        d.mirror(8.4, 12, 0),
        d.mirror(17.6, 4.2, 80),
        d.mirror(17.6, 19.8, -80),
        ...(
          [
            [6.8, 9.2],
            [6.8, 14.8],
          ] as const
        ).map(([x, y]) => t.statue(x, y, 0, '#cbb083')),
        ...(
          [
            [10.6, 8, 0.6],
            [12.2, 16.8, 0.8],
            [15.6, 17.8, 0.55],
            [25.6, 5.2, 0.7],
            [30.6, 8.6, 0.8],
            [31.6, 14.6, 0.55],
            [25.4, 19.4, 0.7],
            [16.4, 5.4, 0.4],
            [9.4, 18.6, 0.5],
            [33.2, 7, 0.45],
          ] as const
        ).map(([x, y, radius]) => t.rock(x, y, radius, random, '#8a7562')),
        t.bones(12.8, 9, random),
        t.bones(28.2, 6.6, random),
        t.bones(13.4, 18.8, random),
        t.bones(30.8, 11, random),
        t.bones(24.2, 18.4, random),
        ...(
          [
            [9.2, 7],
            [9.9, 6.6],
            [32.8, 9.6],
            [8.6, 17],
          ] as const
        ).map(([x, y]) => d.jar(x, y, 0.27)),
      ],
      0.22,
      0.6,
    );
    canvas.add(
      ...scattered(random, 60, [9, 3, 24, 18], { within: bottom, apart: 0.8 })
        .filter(([x, y]) => Math.hypot(x - 22, y - 12) > 6.2 && !(x < 18.4 && y > 10.6 && y < 13.4))
        .map((at) => t.rock(...at, random.between(0.06, 0.14), random, '#8f8474')),
    );

    canvas.darkness('#3f3f78', 0.74, [
      [4, 12, 7, 0.95],
      [9.4, 12, 5, 0.7],
      [22, 12, 8, 0.95],
      [17.6, 4.2, 4.4, 0.65],
      [17.6, 19.8, 4.4, 0.65],
      [29, 7, 5, 0.4],
      [29, 17, 5, 0.4],
    ]);
    d.beam(
      canvas,
      [
        [-1, 12],
        [8.3, 12],
      ],
      0.6,
      0.7,
    );
    canvas.glow(8.4, 12, 3.6, '#ffe6a0', 0.5);
    canvas.glow(22, 12, 6.4, '#58c8c0', 0.32);
    for (const [x, y] of [
      [18.8, 8.8],
      [25.2, 8.8],
      [18.8, 15.2],
      [25.2, 15.2],
    ] as const) {
      canvas.add(t.torch(x, y));
      canvas.glow(x, y, 2.2, '#8fe0d0', 0.45);
    }
  },
};

/** The landing has the same stones as the halls above it. */
function paved(
  canvas: Parameters<MapDrawing['draw']>[0],
  shape: string,
  random: ReturnType<typeof randomFrom>,
): void {
  canvas.add(
    `<g clip-path="${canvas.clip(shape)}">${t.flagstones([-1, 10, 8, 4], random, { color: '#c9ad7d', cracked: 0.2 })}</g>`,
  );
}
