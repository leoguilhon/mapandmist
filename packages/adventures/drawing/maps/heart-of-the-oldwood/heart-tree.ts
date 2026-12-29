import type { MapDrawing } from '../../canvas.ts';
import { caves, scattered, water } from '../../scenery.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  randomFrom,
  ring,
  rough,
  type Point,
} from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

const HEART: Point = [26, 12];
const HALL: Point = [12.6, 12];
/** Between these two there is nothing under your feet. */
const INNER = 4.7;
const OUTER = 6.9;
const degrees = (at: number) => (at * Math.PI) / 180;

/** Inside the oldest tree: its roots, its rings, and what beats in the middle. */
export const heartTree: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(239);
    canvas.ground(
      canvas.everything,
      '#4a3222',
      { frequency: 0.3, color: '#2a1b12', amount: 0.7 },
      { frequency: [0.5, 3], octaves: 3, color: '#7a5636', amount: 0.3, contrast: 5 },
    );
    // Eight hundred years, one line for each few.
    canvas.add(
      ...Array.from({ length: 34 }, (_, index) =>
        t.stroke(
          curve(ring(HEART, 9.4 + index * 0.62, 44, random, 0.008), true),
          index % 5 === 0 ? '#1d120b' : '#8a6440',
          index % 5 === 0 ? 0.12 : 0.05,
          'opacity="0.4"',
        ),
      ),
    );
    const wood = (corners: readonly Point[]) =>
      curve(rough(corners, random, { step: 1, amount: 0.16 }), true);
    const tunnel = wood([
      [-2, 10.8],
      [3, 10.4],
      [8, 10.8],
      [8.6, 13.4],
      [3, 13.8],
      [-2, 13.6],
    ]);
    const hall = curve(ring(HALL, 5, 26, random, 0.025), true);
    const cell = curve(ring([12.6, 3.4], 2.3, 14, random, 0.07), true);
    const nest = curve(ring([12, 20.6], 2.6, 14, random, 0.08), true);
    const up = wood([
      [11.8, 5],
      [13.4, 5],
      [13.5, 8],
      [11.7, 8],
    ]);
    const down = wood([
      [11.4, 16],
      [13, 16],
      [13, 18.8],
      [11.2, 18.8],
    ]);
    const door = wood([
      [16.8, 10.9],
      [19.4, 10.8],
      [19.4, 13.2],
      [16.8, 13.1],
    ]);
    const chamber = curve(ring(HEART, 9, 34, random, 0.018), true);
    const floors = [tunnel, hall, cell, nest, up, down, door, chamber];
    const all = floors.join('');
    caves(canvas, floors, { floor: '#94704a', rock: '#5f4229', rim: 1 });
    canvas.ground(tunnel, '#6d573f', { frequency: 0.7, color: '#36291d', amount: 0.7 });
    canvas.ground(nest, '#5c4a35', { frequency: 0.9, color: '#2a2018', amount: 0.75 });
    canvas.add(
      w.growthRings(...HALL, 4.7, random, { count: 17 }),
      w.growthRings(12.6, 3.4, 2, random, { count: 7 }),
      w.growthRings(...HEART, 8.7, random, { count: 26, color: '#7a5230' }),
    );

    // The drop around the heart, with roots across it.
    const drop = `${circle(...HEART, OUTER)}${circle(...HEART, INNER)}`;
    const dropClip = canvas.define(
      (id) => `<clipPath id="${id}"><path d="${drop}" clip-rule="evenodd"/></clipPath>`,
    );
    canvas.add(
      `<path d="${drop}" fill="#120b0a" fill-rule="evenodd"/>`,
      `<g clip-path="url(#${dropClip})">`,
      ...Array.from({ length: 40 }, (_, index) => {
        const at = degrees(index * 9 + random.between(-3, 3));
        const outer = index % 2 === 0;
        return t.stroke(
          line([
            onCircle(HEART, outer ? OUTER : INNER, at),
            onCircle(HEART, outer ? OUTER - 0.9 : INNER + 0.7, at + 0.03),
          ]),
          '#4a3222',
          0.14,
          'opacity="0.8"',
        );
      }),
      ...[0.35, 0.8].map((step) =>
        t.stroke(circle(...HEART, OUTER - step), '#000000', 0.5, 'opacity="0.35"'),
      ),
      t.stroke(circle(...HEART, (INNER + OUTER) / 2), '#ff9a3a', 0.5, 'opacity="0.1"'),
      '</g>',
      t.stroke(circle(...HEART, OUTER), t.INK, 0.12),
      t.stroke(circle(...HEART, INNER), t.INK, 0.12),
      t.stroke(circle(...HEART, INNER - 0.08), '#c79a62', 0.08, 'opacity="0.7"'),
    );
    canvas.sunken(all, 0.9, 0.7);
    // Two roots that met in the middle, from the wall and from the heart, make each bridge.
    canvas.raised(
      [180, 62, -62].flatMap((at, index) => {
        const wide = index === 0 ? 2.3 : 1.45;
        const along = (far: number, turn: number) => onCircle(HEART, far, degrees(at + turn));
        const out = [OUTER + 2.4, OUTER + 0.4, INNER + 1, INNER - 0.4, INNER - 1.5];
        const back = [INNER - 2.2, INNER - 0.2, INNER + 1.2, OUTER, OUTER + 1.1];
        return [
          w.root(
            back.map((far, step) => along(far, [-3, 0, 1.5, 3, 7][step]!)),
            wide * 0.95,
            '#6f4e31',
          ),
          w.root(
            out.map((far, step) => along(far, [2, 0, -1, 0, 5][step]!)),
            wide,
            '#8a6440',
          ),
          ...[-0.22, 0.05, 0.28].map((side) =>
            t.stroke(
              curve(
                [OUTER + 0.7, OUTER - 0.4, INNER + 0.6, INNER - 0.3].map((far) =>
                  onCircle(HEART, far, degrees(at) + (side * wide) / far),
                ),
              ),
              side > 0.1 ? '#b48a58' : '#4a3222',
              0.05,
              'opacity="0.7"',
            ),
          ),
        ];
      }),
      0.5,
      0.75,
    );

    // Sap, gold and slow, in the places where the tree was hurt.
    const pools = [
      ring([32.9, 9], 0.95, 11, random, 0.18),
      ring([31.8, 17], 1.05, 11, random, 0.18),
      ring([20.4, 17], 0.8, 10, random, 0.18),
      ring([9.4, 14.6], 0.7, 10, random, 0.18),
    ].map((corners) => curve(corners, true));
    for (const pool of pools) {
      water(canvas, pool, { deep: '#d9922e', dark: '#8a4a16', light: '#ffdf8a', foam: 0.4 });
      canvas.add(t.stroke(pool, t.INK, 0.06));
    }

    // The heart: a knot as big as a cart, with gold in its cracks and a thorn in its side.
    const knot = ring(HEART, 2, 20, random, 0.06);
    const scaled = (part: number) =>
      curve(
        knot.map(([x, y]): Point => [
          HEART[0] + (x - HEART[0]) * part,
          HEART[1] + (y - HEART[1]) * part,
        ]),
        true,
      );
    canvas.raised(
      [
        ...Array.from({ length: 9 }, (_, index) => {
          const at = degrees(index * 40 + 14);
          return w.root(
            [1.3, 2.2, 3.1, 4.1].map((far, step) => onCircle(HEART, far, at + step * 0.09)),
            0.8,
            '#8a6038',
          );
        }),
        t.inked(scaled(1), '#a9713a', 0.09),
        t.fill(scaled(0.8), '#c98a42'),
        t.fill(scaled(0.55), '#eeb55a'),
        t.fill(scaled(0.28), '#ffe2a0'),
        ...Array.from({ length: 14 }, (_, index) => {
          const at = degrees(index * 26 + random.between(-6, 6));
          return t.stroke(
            curve([
              onCircle(HEART, 0.5, at),
              onCircle(HEART, 1.1, at + 0.16),
              onCircle(HEART, 1.85, at - 0.05),
            ]),
            index % 2 ? '#ffd27a' : '#6b3f1c',
            0.07,
          );
        }),
      ],
      0.35,
      0.7,
    );
    canvas.raised([
      w.brambles(
        [26, 12, -2, -10].map((at) => onCircle(HEART, 8, degrees(at))),
        random,
        { width: 1.1, stems: 6 },
      ),
      w.brambles(
        [128, 112, 96].map((at) => onCircle(HEART, 7.9, degrees(at))),
        random,
        { width: 0.9, stems: 5 },
      ),
      w.brambles(
        [-128, -110, -96].map((at) => onCircle(HEART, 7.9, degrees(at))),
        random,
        { width: 0.9, stems: 5 },
      ),
    ]);

    // Roots in the way in, and things that live in them.
    canvas.raised([
      w.root(
        [
          [-1, 10.2],
          [2, 11],
          [4.6, 10.8],
          [7, 11.6],
        ],
        0.6,
      ),
      w.root(
        [
          [-1, 14.2],
          [1.8, 13],
          [4, 13.4],
          [6.4, 12.8],
        ],
        0.6,
      ),
      w.root(
        [
          [8.6, 8.6],
          [9.4, 9.6],
          [9.2, 11],
        ],
        0.5,
        '#7a5636',
      ),
      w.root(
        [
          [16.4, 15.6],
          [15.4, 14.8],
          [15.4, 13.4],
        ],
        0.5,
        '#7a5636',
      ),
      w.mushrooms(3.4, 12.9, random, '#c79a5a'),
      w.mushrooms(5.8, 11.4, random, '#8d6fa0'),
      w.mushrooms(8.7, 10.2, random, '#c79a5a'),
      // The cell: bars of living wood, and gold that has set hard.
      ...[-0.6, -0.2, 0.2, 0.6].map((at) =>
        t.inked(circle(12.6 + at, 5.35, 0.13), '#6b4a2c', 0.04),
      ),
      t.fill(
        curve(ring([12.6, 2.9], 1.05, 12, random, 0.12), true),
        '#f0ac3e',
        `opacity="0.6" stroke="${t.INK}" stroke-width="0.05"`,
      ),
      t.fill(curve(ring([12.4, 2.7], 0.55, 9, random, 0.15), true), '#ffe2a0', 'opacity="0.6"'),
      // The nest of the borers.
      ...scattered(random, 12, [10, 18.8, 4, 3.8], { apart: 0.7 }).map(([x, y]) =>
        t.rock(x, y, random.between(0.1, 0.22), random, '#a57f55'),
      ),
      t.bones(10.6, 21.6, random),
      t.bones(13.4, 20, random),
      ...[0, 1, 2].map((index) =>
        t.inked(circle(13.2 + index * 0.4, 21.9 - index * 0.25, 0.22), '#d9d3b0', 0.035),
      ),
      // Four marks on the rings, where somebody once stood.
      ...[200, 250, 300, 340].map((at, index) => {
        const [x, y] = onCircle(HALL, [4, 3.1, 2.2, 1.2][index]!, degrees(at));
        return t.fill(curve(ring([x, y], 0.26, 9, random, 0.15), true), '#ffcf6b', 'opacity="0.8"');
      }),
    ]);

    canvas.darkness('#4a3560', 0.7, [
      [2, 12, 4.4, 0.6],
      [12.6, 12, 6.4, 0.9],
      [12.6, 3.2, 3.4, 0.8],
      [12, 20.6, 3.4, 0.4],
      [18.4, 12, 3, 0.5],
      [26, 12, 11, 1],
    ]);
    canvas.glow(...HEART, 8.6, '#ffb04a', 0.6);
    canvas.glow(...HEART, 3.4, '#ffd98a', 0.5);
    canvas.glow(12.6, 2.9, 3, '#ffb84a', 0.55);
    canvas.glow(...HALL, 5.4, '#ffcf8a', 0.3);
    for (const [x, y] of [
      [32.9, 9],
      [31.8, 17],
      [20.4, 17],
      [9.4, 14.6],
    ] as const) {
      canvas.glow(x, y, 2.4, '#ffb04a', 0.45);
    }
    // The thorn, last of all, because no light falls on it. It rots what it touches.
    canvas.add(
      ...Array.from({ length: 9 }, (_, index) => {
        const at = -74 + index * 17;
        return t.stroke(
          curve([
            onCircle(HEART, 0.35, degrees(at)),
            onCircle(HEART, 1, degrees(at + random.between(-9, 9))),
            onCircle(HEART, random.between(1.4, 2), degrees(at + random.between(-12, 12))),
          ]),
          '#1b1420',
          random.between(0.05, 0.11),
          'opacity="0.85"',
        );
      }),
    );
    canvas.raised(
      [
        t.inked(
          'M25.7 12.25C26.9 11.7 28 10.6 28.75 9C29.1 9.05 29.45 9.25 29.75 9.5' +
            'C30 9.75 30.15 10.1 30.2 10.45C28.9 11.5 27.3 12.25 25.7 12.25Z',
          '#1d1724',
          0.07,
        ),
        t.stroke('M26.3 12C27.5 11.4 28.6 10.4 29.2 9.3', '#8d78b4', 0.09, 'opacity="0.9"'),
        t.stroke('M27 12.02C28.2 11.7 29.2 11.1 29.95 10.4', '#0b080e', 0.1, 'opacity="0.8"'),
        // Where it was cut from her.
        t.inked(
          'M28.75 9C29.2 8.85 30.4 9.95 30.2 10.45C29.6 10.5 28.6 9.5 28.75 9Z',
          '#4a3d55',
          0.05,
        ),
      ],
      0.35,
      0.85,
    );
    canvas.glow(3.4, 12.8, 1.8, '#ffd08a', 0.35);
    canvas.glow(5.8, 11.4, 1.6, '#c9a2ff', 0.3);
  },
};
