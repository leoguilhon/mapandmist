import type { MapDrawing } from '../../canvas.ts';
import { gangway, scattered, ship } from '../../scenery.ts';
import { circle, curve, line, randomFrom, rect, type Point } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as s from './things.ts';

/** Two ships tied to each other in the open sea: the honest one is the one with onions. */
export const sideBySide: MapDrawing = {
  columns: 34,
  rows: 20,
  draw(canvas) {
    const random = randomFrom(619);
    s.sea(canvas, canvas.everything, {
      deep: '#2a7381',
      dark: '#17495c',
      light: '#7cc0b8',
      ripples: 0.34,
    });
    // The water each ship pushes aside, and the shadow of what swims between them.
    const wake = (x: number, y: number, long: number, wide: number) =>
      [1, 0.72, 0.45].map((part, index) =>
        t.stroke(
          curve([
            [-3, y - wide * (0.5 + part * 0.35)],
            [x, y - wide * (0.56 + part * 0.1)],
            [x + long * 0.42, y - wide * 0.34],
            [x + long * 0.54, y],
            [x + long * 0.42, y + wide * 0.34],
            [x, y + wide * (0.56 + part * 0.1)],
            [-3, y + wide * (0.5 + part * 0.35)],
          ]),
          '#e9f5ee',
          0.55 - index * 0.12,
          `opacity="${0.1 + index * 0.07}"`,
        ),
      );
    canvas.add(...wake(18.6, 5.2, 27, 7.4), ...wake(14.6, 14.8, 24, 7));
    canvas.add(
      ...(
        [
          [28.6, 11, 200, 1.3],
          [2.6, 9.4, 20, 1.1],
        ] as const
      ).map(
        ([x, y, turn, size]) =>
          `<g opacity="0.5">${s.fish(x, y, turn, size, '#1b4350')}</g>` +
          t.turned(x, y, turn, t.inked('M0.12 0L-0.24 -0.1L-0.3 0.05Z', '#6d7f86', 0.03)),
      ),
    );

    // The Laughing Shark, painted red and kept clean.
    ship(canvas, [18.6, 5.2, 0], [27, 7.4], random, {
      color: '#8c5040',
      deck: [
        // The cabin of the captain, without its roof.
        `<g clip-path="${canvas.clip(rect(-12.6, -2.6, 5.4, 5.2))}">${t.planks([-12.6, -2.6, 5.4, 5.2], random, { color: '#7a4a34', along: 'y' })}</g>`,
        t.rug(-11.4, -1.2, 3, 2.4, '#8c3b35'),
        t.wall(rect(-12.6, -2.6, 5.4, 5.2), { width: 0.3, color: '#a5684a' }),
        t.door(-7.2, 0, 90, 1.1),
        t.windowIn(-12.6, 0, 90, 1.4),
        t.bed(-11.6, -1.6, 90, { cloth: '#7f2f2c', width: 1.1, length: 1.7 }),
        t.table(-9.4, 1.5, 1.7, 1, random),
        t.candle(-9, 1.4),
        t.stool(-9.4, 0.65),
        t.chest(-12, 1.9, 90),
        // The deck.
        s.mast(-4.2, 0, 7.4, { cloth: '#b5483a', radius: 0.4 }),
        s.mast(3.4, 0, 7.6, { cloth: '#b5483a', radius: 0.42 }),
        s.mast(9.2, 0, 4.6, { cloth: '#b5483a', radius: 0.28 }),
        s.helm(-6.2, -1.2),
        s.hatch(-0.4, 0, 2, 1.6),
        s.ballista(6.2, 2.1, 90),
        s.ballista(0.4, -2.4, -90),
        s.coil(-2.4, -2.3),
        s.coil(5.2, -2, 0.36),
        t.barrel(-5.6, -2.5, 0.32),
        t.barrel(-4.9, -2.7, 0.3),
        t.crate(1.9, -2.6, 0.7, 10),
        t.crate(7.6, -1.5, 0.75, -8),
        t.stroke('M13.2 0L15 0', t.INK, 0.36),
        t.stroke('M13.2 0L15 0', '#7a5433', 0.24),
      ],
    });
    // The Stubborn Mule, which has never been painted.
    ship(canvas, [14.6, 14.8, 0], [24, 7], random, {
      color: '#8d7358',
      deck: [
        s.mast(-3.4, 0, 6.8, { cloth: '#d8ccb0', radius: 0.4 }),
        s.mast(4.6, 0, 6.2, { cloth: '#d8ccb0', radius: 0.36 }),
        s.helm(-9.6, 0),
        s.hatch(0.6, 0.2, 2.2, 1.8, true),
        ...(
          [
            [-6.8, -2.2, 0.85, 5],
            [-5.9, -2.3, 0.75, -9],
            [-6.4, 2.3, 0.85, 3],
            [2.6, 2.3, 0.8, 9],
            [3.5, 2.2, 0.7, -5],
          ] as const
        ).map(([x, y, size, turn]) => t.crate(x, y, size, turn)),
        t.sack(-5.4, 2.4, random, '#c9925a'),
        t.sack(-4.7, 2.5, random, '#c9925a'),
        t.sack(2, -2.6, random, '#c9925a'),
        // Onions, everywhere.
        ...Array.from({ length: 26 }, () => {
          const [x, y] = [random.between(-7, 7), random.between(-2.6, 2.8)];
          return (
            t.inked(circle(x, y, 0.12), random.pick(['#cf9a5a', '#b8744a', '#e0c08a']), 0.02) +
            t.fill(circle(x - 0.02, y - 0.05, 0.03), '#6b4527')
          );
        }),
        s.coil(-8, 2, 0.38),
        s.coil(7, -1.4, 0.32),
        t.barrel(-10.4, 1.6, 0.32),
        t.barrel(-10.5, -1.6, 0.32),
        t.stroke('M11.6 0L13.2 0', t.INK, 0.34),
        t.stroke('M11.6 0L13.2 0', '#7a5433', 0.22),
      ],
    });
    // The planks and hooks that hold them together.
    canvas.raised(
      [
        gangway([10.3, 8.3], [10.3, 11.9], random, 1),
        gangway([17.4, 8.3], [17.4, 11.9], random, 1),
      ],
      0.35,
      0.7,
    );
    const hooks: readonly (readonly [Point, Point])[] = [
      [
        [7.6, 8.4],
        [8.2, 11.9],
      ],
      [
        [13.4, 8.5],
        [12.8, 11.7],
      ],
      [
        [20.6, 8.5],
        [19.6, 11.8],
      ],
    ];
    canvas.raised(
      hooks.flatMap(([from, to]) => [
        s.rope(from, to, 0.1),
        t.stroke(
          line([
            [to[0] - 0.2, to[1] - 0.1],
            [to[0], to[1] + 0.12],
            [to[0] + 0.2, to[1] - 0.1],
          ]),
          '#3c3a40',
          0.08,
        ),
      ]),
      0.15,
    );
    canvas.add(
      t.waves(
        scattered(random, 60, [0.4, 0.4, 33, 19.2], { apart: 1.2 }).filter(
          ([x, y]) =>
            !(x > 4.6 && x < 33 && y > 1.2 && y < 9.2) && !(x > 2 && x < 28 && y > 11 && y < 18.6),
        ),
        random,
        '#eef8f1',
        0.45,
      ),
    );
    canvas.darkness('#7f87a8', 0.34, [
      [17, 10, 20, 1],
      [6, 6, 8, 0.8],
      [28, 14, 8, 0.8],
    ]);
    canvas.glow(9.6, 6.6, 2.4, '#ffc26b', 0.35);
    canvas.glow(17, 9, 14, '#ffe9bd', 0.12);
    s.fog(
      canvas,
      [
        [33, 17, 5.4, 0.8],
        [29.6, 19.6, 4, 0.6],
        [0.6, 1.4, 4.6, 0.7],
        [0, 19.4, 3.6, 0.55],
        [33.6, 1, 3, 0.5],
      ],
      '#e3e9e6',
    );
  },
};
