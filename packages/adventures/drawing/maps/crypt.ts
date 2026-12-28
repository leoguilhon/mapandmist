import type { MapDrawing } from '../canvas.ts';
import { hollows, paved } from '../scenery.ts';
import { circle, curve, line, randomFrom, rect, ring } from '../shapes.ts';
import * as t from '../things.ts';

/** The tomb of a knight under a hill, forgotten by everyone but the dead. */
export const crypt: MapDrawing = {
  columns: 32,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(59);
    const entry = [2, 10, 5, 5] as const;
    const hall = [9, 8, 10, 9] as const;
    const kings = [10, 1.5, 8, 4.5] as const;
    const charnel = [10, 19, 8, 4] as const;
    const tomb = [22, 7, 8, 11] as const;
    const corridors = [
      [6.9, 11.5, 2.2, 2],
      [13, 5.9, 2, 2.2],
      [13, 16.9, 2, 2.2],
      [18.9, 11.5, 3.2, 2],
    ] as const;
    const rooms = [entry, hall, kings, charnel, tomb];
    const floors = [...rooms, ...corridors].map(([x, y, w, h]) => rect(x, y, w, h));
    const all = floors.join('');

    hollows(canvas, floors, { wall: '#868a8f' });
    paved(canvas, entry, random, { color: '#7f7f82', cracked: 0.25 });
    paved(canvas, hall, random, { color: '#86888f', cracked: 0.25 });
    paved(canvas, kings, random, { color: '#8f8d86' });
    paved(canvas, charnel, random, { color: '#72706c', cracked: 0.4 });
    paved(canvas, tomb, random, { color: '#949aa6', cracked: 0.12 });
    for (const corridor of corridors) paved(canvas, corridor, random, { color: '#74757a' });
    canvas.roughen(
      all,
      { frequency: 0.25, color: '#2b2f38', amount: 0.55 },
      { frequency: 0.7, octaves: 3, color: '#5d7a4c', amount: 0.2, contrast: 5 },
      { frequency: 1.4, color: '#1f1b1d', amount: 0.3, contrast: 5 },
    );
    // Earth fallen in where the ghouls dug.
    canvas.ground(curve(ring([16.6, 21.6], 1.35, 12, random, 0.2), true), '#5a4837', {
      frequency: 1.5,
      color: '#2c211a',
      amount: 0.6,
    });
    canvas.add(t.rug(23.4, 11.6, 3.4, 1.8, '#31466e'));
    canvas.sunken(all, 0.7, 0.75);

    canvas.raised([
      // The way in, down from the hillside.
      t.steps([2.05, 12.5, 2.4, 2], -90, { count: 6, color: '#a5a39b' }),
      t.statue(6.3, 10.7, 180, '#a4a8a6'),
      t.statue(6.3, 14.3, 180, '#a4a8a6'),
      // The hall of the dead: the men who rode with the knight.
      ...(
        [
          [11.4, 10],
          [16.6, 10],
          [11.4, 15],
          [16.6, 15],
        ] as const
      ).map(([x, y]) => t.pillar(x, y, 0.45, '#a2a5ab')),
      t.sarcophagus(9.8, 9.6, 0, { open: true }),
      t.sarcophagus(9.8, 15.4, 0),
      t.sarcophagus(18.2, 9.6, 0),
      t.sarcophagus(18.2, 15.4, 0, { open: true }),
      t.sarcophagus(13.9, 9.1, 90, { open: true }),
      t.bones(12.4, 12.8, random),
      t.bones(15.8, 11.6, random),
      t.rock(12.6, 15.8, 0.22, random),
      t.rock(15.6, 13.6, 0.18, random),
      // Three statues and the plate that must be pressed.
      t.statue(11.6, 2.6, 0, '#b0aa9a'),
      t.statue(14, 2.6, 0, '#b0aa9a'),
      t.statue(16.4, 2.6, 0, '#b0aa9a'),
      ...[11.6, 14, 16.4].map((x) => t.inked(circle(x, 4, 0.36), '#6f6c66', 0.05)),
      t.inked(rect(10.05, 4.9, 0.4, 0.9), '#5c5852', 0.03),
      t.inked(rect(17.55, 4.9, 0.4, 0.9), '#5c5852', 0.03),
      // Bones to the ceiling.
      ...(
        [
          [10.7, 19.7],
          [11.6, 19.6],
          [12.4, 22.5],
          [11.2, 22.4],
          [10.6, 21.2],
          [15.4, 19.6],
          [14.6, 22.4],
          [17.4, 19.7],
        ] as const
      ).map(([x, y]) => t.bones(x, y, random)),
      t.crate(13.2, 22.5, 0.7, 12, '#7a5a3c'),
      ...Array.from({ length: 6 }, () =>
        t.rock(random.between(15.6, 17.6), random.between(20.8, 22.6), 0.2, random),
      ),
      // The knight himself.
      t.inked(rect(25.2, 10, 4.2, 5), '#a9afba', 0.07),
      t.inked(rect(25.5, 10.3, 3.6, 4.4), '#bcc1cb', 0.04),
      t.sarcophagus(27.5, 12.5, 90, { color: '#d5d8de', length: 2.5 }),
      ...(
        [
          [23.2, 8.4],
          [23.2, 16.6],
          [28.8, 8.4],
          [28.8, 16.6],
        ] as const
      ).map(([x, y]) => t.pillar(x, y, 0.45, '#b0b5bf')),
      t.banner(26, 7.1, 0, '#31466e'),
      t.banner(26, 17.9, 180, '#31466e'),
      t.statue(29.2, 10.8, 90, '#c0c4cc'),
      t.statue(29.2, 14.2, 90, '#c0c4cc'),
      ...(
        [
          [25.7, 10.6],
          [25.7, 14.4],
        ] as const
      ).map(([x, y]) => t.candle(x, y)),
    ]);
    // Cobwebs in the corners.
    for (const [x, y, dx, dy] of [
      [9, 8, 1, 1],
      [19, 17, -1, -1],
      [10, 19, 1, 1],
      [2, 15, 1, -1],
      [18, 1.5, -1, 1],
    ] as const) {
      const reach = [0.45, 0.8, 1.15];
      canvas.add(
        ...reach.map((r) =>
          t.stroke(
            curve([
              [x + dx * r, y],
              [x + dx * r * 0.55, y + dy * r * 0.55],
              [x, y + dy * r],
            ]),
            '#e8e8ee',
            0.025,
            'opacity="0.5"',
          ),
        ),
        ...[0.15, 0.5, 0.85].map((part) =>
          t.stroke(
            line([
              [x, y],
              [x + dx * 1.25 * part, y + dy * 1.25 * (1 - part)],
            ]),
            '#e8e8ee',
            0.025,
            'opacity="0.5"',
          ),
        ),
      );
    }
    canvas.raised(
      [
        t.door(7, 12.5, 90, 1.8, '#6a6d72'),
        t.door(14, 8, 0, 1.8),
        t.door(14, 17, 0, 1.8, '#5b4632'),
        t.door(22, 12.5, 90, 1.8, '#8a8f98'),
        t.torch(9.2, 12.0),
        t.torch(18.8, 13.2),
        t.torch(15.4, 6.1),
      ],
      0.15,
    );

    canvas.darkness('#474e74', 0.78, [
      [4, 12.5, 4.6, 0.85],
      [14, 12.5, 7, 0.8],
      [14, 3.6, 4.6, 0.8],
      [14, 21, 4, 0.45],
      [26, 12.5, 6.6, 0.95],
      [20.4, 12.5, 2.6, 0.4],
    ]);
    canvas.glow(2.4, 12.5, 4.2, '#dfe8ff', 0.35);
    canvas.glow(9.3, 12, 3.2, '#8fd6ff', 0.4);
    canvas.glow(18.7, 13.2, 3.2, '#8fd6ff', 0.4);
    canvas.glow(15.4, 6.1, 2.4, '#8fd6ff', 0.35);
    canvas.glow(27.5, 12.5, 4.6, '#bcd8ff', 0.5);
  },
};
