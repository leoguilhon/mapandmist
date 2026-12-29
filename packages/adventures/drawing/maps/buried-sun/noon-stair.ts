import type { MapDrawing } from '../../canvas.ts';
import { hollows, paved } from '../../scenery.ts';
import { circle, curve, line, polygon, randomFrom, rect, ring } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as d from './things.ts';

const ENTRY = [2, 9, 4.5, 6] as const;
const SCALES = [6.4, 10.7, 6.7, 2.6] as const;
const SERVANTS = [13, 7, 8, 10] as const;
const CLOCK = [12.5, 1.4, 9, 4] as const;
const GIFTS = [12.5, 18.6, 9, 4] as const;
const FEAST = [23.4, 5, 8, 14] as const;

/** The upper halls of a pyramid, all of gold stone and in one straight line to the dark. */
export const noonStair: MapDrawing = {
  columns: 34,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(631);
    const links = [
      [16.1, 5.3, 1.8, 1.8],
      [16.1, 16.9, 1.8, 1.8],
      [20.9, 10.7, 2.6, 2.6],
      [31.3, 10.7, 4, 2.6],
    ] as const;
    const rooms = [ENTRY, SERVANTS, CLOCK, GIFTS, FEAST];
    const boxes = [...rooms, SCALES, ...links];
    const floors = boxes.map(([x, y, w, h]) => rect(x, y, w, h));
    const all = floors.join('');
    hollows(canvas, floors, { rock: '#8a6a45', wall: '#cfaa6c', deep: '#2a1c14', thick: 0.55 });
    // The blocks the whole thing is made of.
    const outside = canvas.define(
      (id) =>
        `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="34" height="24"><path d="${canvas.everything}" fill="#fff"/><path d="${all}" fill="#000" stroke="#000" stroke-width="1.3"/></mask>`,
    );
    const blocks: string[] = [];
    for (let row = 0; row < 12; row += 1) {
      for (let x = row % 2 === 0 ? -1.5 : 0; x < 34; x += 3) {
        blocks.push(
          t.fill(
            rect(x + 0.05, row * 2 + 0.05, 2.9, 1.9),
            t.blend('#8a673f', random() < 0.5 ? '#4a3322' : '#b98f58', random() * 0.45),
            `stroke="${t.INK}" stroke-width="0.05"`,
          ),
        );
      }
    }
    canvas.add(`<g mask="url(#${outside})" opacity="0.62">${blocks.join('')}</g>`);

    paved(canvas, ENTRY, random, { color: '#d9b981' });
    paved(canvas, SCALES, random, { color: '#cbaa74', cracked: 0.05 });
    paved(canvas, SERVANTS, random, { color: '#cfae78', cracked: 0.14 });
    paved(canvas, CLOCK, random, { color: '#b99a6b', cracked: 0.2 });
    paved(canvas, GIFTS, random, { color: '#b99a6b', cracked: 0.2 });
    paved(canvas, FEAST, random, { color: '#d3b079', cracked: 0.1 });
    for (const link of links) paved(canvas, link, random, { color: '#bd9c69' });
    canvas.roughen(
      all,
      { frequency: 0.25, color: '#6b4a30', amount: 0.45 },
      { frequency: 1.4, color: '#2b1f1a', amount: 0.25, contrast: 5 },
    );
    // Plates of the floor that are not all the same: some have a cup on them, some an eye.
    const plates: string[] = [];
    for (let column = 0; column < 6; column += 1) {
      for (let row = 0; row < 2; row += 1) {
        const [x, y] = [7.2 + column * 0.92, 11.1 + row * 0.95];
        plates.push(t.inked(rect(x, y, 0.82, 0.85), '#dcbd85', 0.035));
        plates.push(
          (column + row) % 2 === 0
            ? t.stroke(
                curve([
                  [x + 0.22, y + 0.25],
                  [x + 0.26, y + 0.55],
                  [x + 0.41, y + 0.62],
                  [x + 0.56, y + 0.55],
                  [x + 0.6, y + 0.25],
                ]),
                '#2f6169',
                0.06,
              )
            : t.stroke(
                curve(
                  [
                    [x + 0.15, y + 0.42],
                    [x + 0.41, y + 0.24],
                    [x + 0.67, y + 0.42],
                    [x + 0.41, y + 0.6],
                  ],
                  true,
                ),
                '#8c3b35',
                0.045,
              ) + t.fill(circle(x + 0.41, y + 0.42, 0.08), '#8c3b35'),
        );
      }
    }
    canvas.add(...plates);
    // The line the light takes, laid in gold through every room.
    canvas.add(
      ...(
        [
          [2.4, 6.6],
          [13.1, 31.4],
        ] as const
      ).map(
        ([from, to]) =>
          t.stroke(
            line([
              [from, 12],
              [to, 12],
            ]),
            '#8a5a2c',
            0.3,
            'opacity="0.7"',
          ) +
          t.stroke(
            line([
              [from, 12],
              [to, 12],
            ]),
            '#f0c75c',
            0.16,
          ),
      ),
      t.rug(24.5, 6.3, 5.8, 3.6, '#2f6169'),
      t.rug(24.5, 14.1, 5.8, 3.6, '#2f6169'),
    );
    canvas.sunken(all, 0.8, 0.7);

    // Sand that ran out of the wall in the room of the clock.
    const heap = curve(ring([19.6, 3.6], 1.5, 13, random, 0.2), true);
    canvas.add(`<g clip-path="${canvas.clip(rect(...CLOCK))}">`);
    d.sand(canvas, heap);
    canvas.add('</g>');

    canvas.raised([
      // The way in from the face of the pyramid.
      t.steps([2.05, 12, 2.6, 1.7], -90, { count: 5, color: '#e3c892' }),
      t.statue(5.4, 9.9, 180, '#d9bd8a'),
      t.statue(5.4, 14.1, 180, '#d9bd8a'),
      d.mirror(4.6, 12, 0),
      // Those who served him in life stand in their boxes along the walls.
      ...[8.2, 9.9, 14.1, 15.8].flatMap((y, index) => [
        t.sarcophagus(14.15, y, 90, { open: index === 1, color: '#cda86c', length: 1.8 }),
        t.sarcophagus(19.85, y, -90, { open: index === 2, color: '#cda86c', length: 1.8 }),
      ]),
      d.column(15.9, 9.3, 0.42, random),
      d.column(18.1, 9.3, 0.42, random),
      d.column(15.9, 14.7, 0.42, random),
      d.column(18.1, 14.7, 0.42, random, false),
      d.mirror(17, 12, 60),
      t.bones(16.2, 15.8, random),
      // The clock: a great wheel, and the two cones that empty into the room.
      t.gear(17, 3.3, 1.15, 16, '#b98a3c', 0.2),
      t.gear(18.55, 2.35, 0.6, 9, '#8f6a34', 0.1, 4),
      t.inked(rect(13.1, 1.9, 0.7, 0.7), '#8a5a2c', 0.05),
      t.stroke(
        line([
          [13.45, 2.25],
          [14.1, 2.8],
        ]),
        '#d9ae52',
        0.13,
      ),
      t.inked(circle(14.1, 2.8, 0.14), '#f0cd74', 0.03),
      ...(
        [
          [13.4, 4.7],
          [20.8, 2],
        ] as const
      ).map(([x, y]) => t.inked(circle(x, y, 0.34), '#2a1d18', 0.09)),
      // What people gave him when they still loved him.
      t.crate(13.3, 19.4, 0.8, 5, '#a5764a'),
      t.crate(14.2, 19.3, 0.65, -10, '#a5764a'),
      ...(
        [
          [13.1, 21.9],
          [13.8, 22.1],
          [14.5, 21.9],
          [18.6, 19.2],
          [19.3, 19.2],
        ] as const
      ).map(([x, y], index) =>
        d.jar(x, y, 0.3, { color: ['#b8703f', '#2f6169', '#c98f2f'][index % 3]! }),
      ),
      t.table(16.9, 21.7, 2.4, 0.8, random, { color: '#8a5a34' }),
      t.chest(20.5, 19.5, 0),
      t.chest(20.5, 21.5, 0),
      t.coins(19.4, 21.4, 0.5, random, 22),
      t.statue(18.9, 22.1, 0, '#d9bd8a'),
      // The feast: a table for forty, and nothing on the plates but dust.
      t.table(27.4, 8.1, 4.4, 1.2, random, { color: '#7a4f2c' }),
      t.table(27.4, 15.9, 4.4, 1.2, random, { color: '#7a4f2c' }),
      ...[8.1, 15.9].flatMap((y) =>
        [25.7, 26.55, 27.4, 28.25, 29.1].flatMap((x) => [
          t.inked(circle(x, y - 0.3, 0.13), '#d9ae52', 0.02),
          t.inked(circle(x, y + 0.3, 0.13), '#d9ae52', 0.02),
          t.stool(x, y - 1, 0.2, '#b98a4c'),
          t.stool(x, y + 1, 0.2, '#b98a4c'),
        ]),
      ),
      ...(
        [
          [24.6, 10.3],
          [30.2, 10.3],
          [24.6, 13.7],
          [30.2, 13.7],
        ] as const
      ).map(([x, y]) => d.column(x, y, 0.46, random)),
      t.bones(26.5, 7, random),
      t.bones(28.3, 17, random),
      d.jar(30.8, 5.7, 0.38, { color: '#c98f2f' }),
      d.jar(30.8, 6.6, 0.32, { color: '#c98f2f' }),
      d.jar(30.8, 18.3, 0.38, { color: '#c98f2f' }),
      d.jar(24, 5.6, 0.32, { color: '#2f6169' }),
      d.jar(24, 18.3, 0.32, { color: '#2f6169' }),
      d.mirror(30.6, 12, 180),
      ...[25.8, 29].flatMap((x) => [
        t.banner(x, 5.1, 0, '#a5492f'),
        t.banner(x, 18.9, 180, '#a5492f'),
      ]),
      t.steps([31.6, 12, 2.4, 2.4], -90, { count: 8, color: '#cfae78' }),
    ]);
    canvas.raised(
      [
        t.door(6.5, 12, 90, 2.4, '#b98a4c'),
        t.door(13, 12, 90, 2.4, '#8a5f39'),
        t.door(17, 7, 0, 1.7, '#8a5f39'),
        t.door(17, 17, 0, 1.7, '#8a5f39'),
        t.door(23.3, 12, 90, 2.4, '#d9ae52'),
      ],
      0.15,
    );
    for (const [x, y, turn] of [
      [9.7, 10.62, 180],
      [9.7, 13.38, 0],
    ] as const) {
      canvas.add(d.mural(x, y, 5.6, turn, random));
    }
    // Slots in the walls beside the plates.
    canvas.add(
      ...[7.6, 9.4, 11.2].flatMap((x) =>
        [11.02, 12.98].map((y) => t.fill(polygon(ring([x, y], 0.07, 6, random, 0.1)), t.INK)),
      ),
    );

    canvas.darkness('#6a5880', 0.66, [
      [4.4, 12, 5.4, 0.98],
      [9.7, 12, 4, 0.6],
      [17, 12, 6, 0.75],
      [17, 3.4, 4.6, 0.6],
      [17, 20.6, 4.6, 0.6],
      [27.4, 8, 5, 0.75],
      [27.4, 16, 5, 0.75],
      [30.6, 12, 4, 0.6],
    ]);
    d.beam(
      canvas,
      [
        [0, 12],
        [4.5, 12],
      ],
      0.6,
      0.75,
    );
    canvas.glow(4.4, 12, 4, '#ffe6a0', 0.55);
    for (const [x, y] of [
      [13.5, 9],
      [20.5, 9],
      [13.5, 15],
      [20.5, 15],
      [23.9, 8.4],
      [23.9, 15.6],
      [31, 8.4],
      [31, 15.6],
      [13, 3.4],
      [21, 20.5],
    ] as const) {
      canvas.add(t.torch(x, y));
      canvas.glow(x, y, 2.6, '#8fd0c0', 0.42);
    }
  },
};
