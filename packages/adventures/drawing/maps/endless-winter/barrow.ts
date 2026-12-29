import type { MapDrawing } from '../../canvas.ts';
import { hollows, paved } from '../../scenery.ts';
import { circle, curve, line, randomFrom, rect, ring } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

/** Under a white hill: the smith who beat the first winter, and those who came for her drum. */
export const barrow: MapDrawing = {
  columns: 34,
  rows: 22,
  draw(canvas) {
    const random = randomFrom(415);
    const entry = [1.5, 9, 5, 4] as const;
    const hall = [9, 5.5, 13, 11] as const;
    const smithy = [10, 0.8, 6, 3.2] as const;
    const offerings = [16.5, 18, 6, 3.2] as const;
    const tomb = [25.5, 6, 7, 10] as const;
    const corridors = [
      [6.4, 10, 2.7, 2],
      [12, 3.9, 2, 1.7],
      [18.5, 16.4, 2, 1.7],
      [21.9, 10, 3.7, 2],
    ] as const;
    const floors = [entry, hall, smithy, offerings, tomb, ...corridors].map(([x, y, a, b]) =>
      rect(x, y, a, b),
    );
    const all = floors.join('');
    hollows(canvas, floors, { rock: '#5a6b78', deep: '#18222b', wall: '#8a9aa5' });
    paved(canvas, entry, random, { color: '#8296a2', cracked: 0.3 });
    paved(canvas, hall, random, { color: '#7f939f', cracked: 0.25 });
    paved(canvas, smithy, random, { color: '#83817c', cracked: 0.2 });
    paved(canvas, offerings, random, { color: '#7b8c96', cracked: 0.35 });
    paved(canvas, tomb, random, { color: '#a08f7d', cracked: 0.1 });
    for (const corridor of corridors) paved(canvas, corridor, random, { color: '#7a8b95' });
    canvas.roughen(
      [entry, hall, offerings, ...corridors].map(([x, y, a, b]) => rect(x, y, a, b)).join(''),
      { frequency: 0.3, octaves: 3, color: '#cfe8f2', amount: 0.55, contrast: 4 },
      { frequency: 0.9, color: '#3b5f73', amount: 0.35, contrast: 5 },
    );
    // A great drum cut into the floor of the hall, with a groove for each beat.
    canvas.add(
      t.stroke(circle(15.5, 11, 3), '#2d4452', 0.16, 'opacity="0.7"'),
      t.stroke(
        circle(15.5, 11, 2.6),
        '#d9c08a',
        0.05,
        'opacity="0.55" stroke-dasharray="0.3 0.22"',
      ),
      t.stroke(circle(15.5, 11, 1.2), '#2d4452', 0.1, 'opacity="0.6"'),
    );
    canvas.sunken(all, 0.7, 0.7);
    canvas.add(t.rug(26.4, 10, 3, 2, '#8a4a2c'));

    canvas.raised([
      t.steps([1.55, 11, 2, 2], -90, { count: 5, color: '#c3d2da' }),
      w.drift(1.7, 9.5, 0.9, 0.5, random),
      w.drift(1.8, 12.5, 0.9, 0.5, random),
      t.statue(5.8, 9.6, 180, '#a9b9c2'),
      t.statue(5.8, 12.4, 180, '#a9b9c2'),
      // The guests who froze where they stood.
      ...(
        [
          [10.5, 6.5, 4],
          [16.5, 6.5, -6],
          [19.5, 6.5, 8],
          [10.5, 15.5, -4],
          [13.5, 15.5, 5],
          [16.5, 15.5, -8],
        ] as const
      ).map(([x, y, turn]) => w.frozenBody(x, y, turn)),
      w.frozenBody(21, 15, 4, 1.9),
      ...(
        [
          [9.6, 8.6, 0.5],
          [21.4, 6.4, 0.6],
          [21.3, 12.9, 0.4],
          [9.7, 13.5, 0.45],
        ] as const
      ).map(([x, y, size]) => w.shards(x, y, size, random)),
      t.bones(17.6, 8.6, random),
      t.rock(12, 13.4, 0.22, random, '#93a5af'),
      // The door that listens.
      t.inked(rect(22.05, 9.3, 0.5, 3.4), '#5e6a70', 0.05),
      t.pillar(21.2, 9.2, 0.38, '#a8b6bd'),
      t.pillar(21.2, 12.8, 0.38, '#a8b6bd'),
      // Her smithy, colder than any other.
      t.hearth(13, 1.25, 0, 1.9),
      t.inked(rect(12.4, 2.5, 1.2, 0.5), '#565c63', 0.05),
      t.inked(rect(12.65, 2.4, 0.7, 0.7), '#7d848c', 0.04),
      t.barrel(10.5, 1.4, 0.32),
      t.table(11.1, 3.3, 1.5, 0.7, random),
      t.bookshelf(15.7, 2.4, 1.8, 90, random),
      t.sack(14.8, 3.5, random, '#5a5560'),
      // What the village used to bring.
      ...(
        [
          [17.1, 18.6],
          [18, 18.5],
          [22, 18.7],
          [21.9, 20.7],
        ] as const
      ).map(
        ([x, y]) =>
          t.inked(circle(x, y, 0.26), '#9a6a45', 0.04) + t.fill(circle(x, y, 0.14), '#2b1b12'),
      ),
      t.table(19.5, 20.6, 2.4, 0.7, random, { color: '#77685a' }),
      t.candle(18.8, 20.6),
      t.candle(20.2, 20.6),
      t.chest(17.3, 20.4, 90),
      // Hilda, with her back to the fire she kept.
      t.inked(rect(28.6, 8.6, 3.2, 4.8), '#b3a28e', 0.07),
      t.inked(rect(28.9, 8.9, 2.6, 4.2), '#c9baa5', 0.04),
      t.sarcophagus(30.2, 11, 90, { color: '#dccfba', length: 2.4 }),
      t.inked(circle(27.1, 7.4, 0.55), '#6a5b4d', 0.05),
      t.inked(circle(27.1, 14.6, 0.55), '#6a5b4d', 0.05),
      t.fill(curve(ring([27.1, 7.4], 0.34, 9, random, 0.3), true), '#f0903a'),
      t.fill(curve(ring([27.1, 14.6], 0.34, 9, random, 0.3), true), '#f0903a'),
      t.fill(curve(ring([27.1, 7.4], 0.17, 7, random, 0.3), true), '#ffdc78'),
      t.fill(curve(ring([27.1, 14.6], 0.17, 7, random, 0.3), true), '#ffdc78'),
      t.banner(29, 6.1, 0, '#a35a2c'),
      t.banner(31, 6.1, 0, '#a35a2c'),
      t.banner(30, 15.9, 180, '#a35a2c'),
    ]);
    canvas.raised(
      [
        t.door(6.5, 11, 90, 1.8, '#5d6d76'),
        t.door(13, 5.5, 0, 1.8, '#6b5a48'),
        t.door(19.5, 16.5, 0, 1.8, '#6b5a48'),
        t.torch(9.2, 9.6),
        t.stroke(
          line([
            [22.3, 9.5],
            [22.3, 12.5],
          ]),
          '#1c1614',
          0.04,
        ),
      ],
      0.15,
    );
    canvas.darkness('#3f5486', 0.72, [
      [3.4, 11, 4.6, 0.9],
      [15.5, 11, 8.6, 0.85],
      [13, 2.4, 3.6, 0.6],
      [19.5, 19.6, 3.6, 0.6],
      [29, 11, 6.6, 0.98],
    ]);
    canvas.glow(1.8, 11, 4, '#e6f3ff', 0.35);
    canvas.glow(15.5, 11, 5, '#9fdcf2', 0.35);
    canvas.glow(27.1, 7.4, 4, '#ffa64a', 0.5);
    canvas.glow(27.1, 14.6, 4, '#ffa64a', 0.5);
    canvas.glow(19.5, 20.4, 2.2, '#ffc26b', 0.4);
  },
};
