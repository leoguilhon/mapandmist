import type { MapDrawing } from '../../canvas.ts';
import { scattered, water } from '../../scenery.ts';
import { circle, curve, inside, line, randomFrom, ring, rough, type Point } from '../../shapes.ts';
import * as t from '../../things.ts';
import * as w from './things.ts';

/** The platforms, high in the giants that grow from the bottom: where, how wide, how thick. */
const PLATFORMS = [
  [8.6, 8, 2.3, 1],
  [15.6, 5.8, 2.1, 0.9],
  [16.4, 12.4, 1.9, 0.85],
  [23.4, 8.6, 2.6, 1.15],
  [30.6, 6.2, 2, 0.9],
] as const;

/** A ravine full of webs, and what the elves built above it. */
export const webRavine: MapDrawing = {
  columns: 36,
  rows: 24,
  draw(canvas) {
    const random = randomFrom(227);
    w.forestFloor(canvas, '#445431');
    // The ravine, far below: everything in it is colder and darker.
    const rim: Point[] = rough(
      [
        [4.6, 4.4],
        [9, 1.4],
        [16, 0.6],
        [24, 1.2],
        [31, 1],
        [38, 1.6],
        [38, 20.6],
        [33.6, 22.2],
        [27.6, 21],
        [22, 21.8],
        [15, 22.4],
        [9, 21.4],
        [5.4, 18.4],
        [4.8, 14.6],
        [3.6, 11.4],
        [4.8, 8.4],
      ],
      random,
      { step: 1.3, amount: 0.35 },
    );
    const ravine = curve(rim, true);
    canvas.add(
      t.stroke(ravine, '#2b2a1e', 2.4, 'opacity="0.6"'),
      t.stroke(ravine, '#6f6a58', 1.3, 'opacity="0.9"'),
      t.stroke(ravine, t.INK, 0.9),
    );
    canvas.ground(
      ravine,
      '#5d664c',
      { frequency: 0.2, octaves: 3, color: '#222b24', amount: 0.85 },
      { frequency: 0.6, color: '#6b6a55', amount: 0.4, contrast: 4 },
      { frequency: 4, octaves: 2, color: '#141a16', amount: 0.45, contrast: 4 },
    );
    const inRavine = canvas.clip(ravine);
    const bed: Point[] = [
      [38, 9.6],
      [32, 11],
      [28.6, 13.6],
      [24, 15],
      [19.6, 15.6],
      [14.4, 16.6],
      [10.4, 16.4],
      [7.4, 14],
      [6.4, 11.4],
    ];
    const bank = (side: number) =>
      bed.map(([x, y], index): Point => {
        const [ax, ay] = bed[Math.max(0, index - 1)]!;
        const [bx, by] = bed[Math.min(bed.length - 1, index + 1)]!;
        const long = Math.hypot(bx - ax, by - ay);
        const wide = index === bed.length - 1 ? 0.2 : 0.6;
        return [x - ((by - ay) / long) * wide * side, y + ((bx - ax) / long) * wide * side];
      });
    const stream = curve([...bank(1), ...bank(-1).reverse()], true);
    canvas.add(`<g clip-path="${inRavine}">`, t.stroke(stream, '#1d2119', 0.7, 'opacity="0.7"'));
    water(canvas, stream, { deep: '#29504f', dark: '#122b2c', light: '#6c9c8f', foam: 0.4 });
    canvas.add('</g>');

    const floorBox = [5, 2, 31, 19] as const;
    canvas.raised([
      ...w.undergrowth(random, floorBox, { ferns: 46, caps: 16, tufts: 60, within: rim }),
      ...scattered(random, 26, floorBox, { within: rim, apart: 1.8 }).map(([x, y]) =>
        t.rock(x, y, random.between(0.18, 0.5), random, '#6f7466'),
      ),
      // The pantry of the weavers.
      w.fallenTrunk([9.4, 19.2], [16.4, 18.4], 1.1, random),
      w.web(12.6, 19.8, 2.4, random, 0.6),
      w.web(16.4, 20, 1.8, random, 0.5),
      w.cocoon(10.6, 20.4, 12, random),
      w.cocoon(12.6, 20.7, -8, random),
      w.cocoon(14.6, 20.2, 24, random),
      w.cocoon(16.8, 19.6, -30, random),
      t.bones(18, 20.6, random),
      t.bones(11.6, 18.1, random),
      t.sack(18.4, 19.2, random, '#7a5a3c'),
    ]);
    // Their nest: a cave under the bank, hung with grey curtains.
    const nest = ring([31.2, 17.4], 3.3, 15, random, 0.1);
    canvas.ground(curve(nest, true), '#3b3a36', {
      ...{ frequency: 0.8, color: '#171719', amount: 0.7 },
    });
    canvas.sunken(curve(nest, true), 1.4, 0.85);
    // Boulders around it, but for the way in from the north-west.
    const stones = randomFrom(231);
    canvas.raised(
      ring([31.2, 17.4], 3.5, 22, stones, 0.05)
        .filter(([x, y]) => x > 30.4 || y > 18)
        .map(([x, y]) => t.rock(x, y, stones.between(0.3, 0.6), stones, '#7d8272')),
      0.35,
      0.6,
    );
    canvas.raised([
      w.web(29.4, 15.6, 2.2, random, 0.7),
      w.web(33.4, 19.2, 2, random, 0.75),
      w.web(33, 15.4, 1.5, random, 0.6),
      w.web(29.6, 19.6, 1.7, random, 0.65),
      ...[0, 1, 2, 3, 4, 5].map((index) =>
        t.inked(
          circle(32.6 + (index % 3) * 0.42, 17.2 + Math.floor(index / 3) * 0.42, 0.2),
          '#e6e4d6',
          0.03,
        ),
      ),
      w.cocoon(30.2, 20, 70, random),
      t.bones(29.2, 17.6, random),
    ]);
    canvas.sunken(ravine, 2.2, 0.75);
    // Mist and shade between the floor and the bridges.
    canvas.roughen(ravine, { frequency: 0.12, octaves: 3, color: '#8fa59a', amount: 0.3 });
    canvas.add(t.fill(ravine, '#101c1c', 'opacity="0.12"'));

    // The way in on the west bank, and steps cut by elves for longer legs.
    w.trail(
      canvas,
      [
        [-2, 9.4],
        [2, 9.6],
        [4.2, 8.6],
      ],
      1.6,
    );
    w.trail(
      canvas,
      [
        [2, 9.6],
        [2.6, 13],
        [4.2, 15.6],
      ],
      1.3,
    );
    canvas.raised([
      t.steps([4.1, 15.8, 1.6, 2.8], -62, { count: 8, color: '#8d8a78' }),
      t.inked(circle(4.3, 7.2, 0.2), '#6f5a45', 0.04),
      t.inked(circle(4.6, 9, 0.2), '#6f5a45', 0.04),
    ]);
    canvas.add(...w.undergrowth(random, [0, 1, 4, 21], { ferns: 12, caps: 4, tufts: 34 }));

    // Webs strung from tree to tree, under the bridges.
    canvas.raised(
      [
        w.web(12.2, 9.6, 2.5, random, 0.55),
        w.web(19.8, 9.6, 2.6, random, 0.6),
        w.web(26.6, 5.2, 2, random, 0.5),
        w.web(19.6, 3.8, 1.7, random, 0.45),
        w.web(27.2, 11, 1.9, random, 0.5),
      ],
      0.6,
      0.35,
    );
    canvas.raised(
      [
        w.ropeBridge([4.5, 8.1], [6.5, 8], random, { missing: 0 }),
        w.ropeBridge([10.7, 7.1], [13.7, 6.4], random),
        w.ropeBridge([15.8, 7.8], [16.2, 10.6], random, { missing: 0.3 }),
        w.ropeBridge([18.2, 11.8], [21.2, 9.9], random),
        w.ropeBridge([25.9, 7.7], [28.7, 6.9], random, { missing: 0.16 }),
        // The short way, which ends in the air.
        w.ropeBridge([17.7, 5.8], [19.2, 6.4], random, { missing: 0.45 }),
      ],
      1.1,
      0.5,
    );
    canvas.raised(
      PLATFORMS.map(([x, y, radius, bark]) => w.platform(canvas, x, y, radius, random, bark)),
      1.3,
      0.6,
    );
    canvas.raised([
      // The watch post: a roof of leaves, a bench, and a horn on its hook.
      t.table(24.9, 7.2, 1.2, 0.6, random, { degrees: 40, color: '#a08a62' }),
      t.bed(24.7, 9.9, -60, { width: 0.7, length: 1.5, cloth: '#5a7a52' }),
      t.banner(22.4, 6.5, -20, '#4d6f5a'),
      t.chest(15.2, 4.4, -10, '#7d6a45'),
      t.crate(8.4, 6.2, 0.6, 12),
      w.web(31, 7.7, 0.9, random, 0.6),
    ]);

    const west: Point[] = [
      [-4, 5.6],
      [2, 6.4],
      [4.4, 6.4],
      [4.8, 11],
      [6, 17.8],
      [2.6, 17.6],
      [1, 12],
      [-4, 11.6],
    ];
    w.thicket(canvas, random, [rim, west], { trunks: 22, crowns: 300, size: [1.1, 1.9] });
    // Leaves above everything, at the height of the platforms.
    canvas.raised(
      scattered(random, 60, [6, 0, 31, 23], { apart: 2 })
        .filter(
          ([x, y]) =>
            inside([x, y], rim) &&
            (y < 2.6 || y > 22.3 || x > 34.6 || (y > 12 && y < 14 && x > 10 && x < 13)),
        )
        .map((at) => w.crown(...at, random.between(0.8, 1.3), random)),
      0.9,
      0.5,
    );
    canvas.darkness('#3a5060', 0.62, [
      [2, 9.6, 6, 0.8],
      [8.6, 8, 4.6, 0.8],
      [15.6, 5.8, 4.2, 0.75],
      [16.4, 12.4, 3.8, 0.65],
      [23.4, 8.6, 5, 0.9],
      [30.6, 6.2, 4, 0.65],
      [13.4, 19.6, 5.4, 0.7],
      [31.2, 17.4, 4.4, 0.6],
      [22, 17, 5, 0.4],
    ]);
    w.shaft(canvas, 22.6, 6.6, [5.6, 1.5], 0.4);
    w.shaft(canvas, 8, 6.4, [4.6, 1.1], 0.35);
    w.shaft(canvas, 14.6, 18, [4.4, 0.9], 0.24);
    w.shaft(canvas, 30.4, 5, [4, 0.8], 0.26);
    canvas.add(
      t.stroke(
        line([
          [23.9, 6.2],
          [24.1, 6.6],
        ]),
        '#d6b25a',
        0.09,
      ),
    );
  },
};
