import type { Canvas } from '../../canvas.ts';
import {
  circle,
  curve,
  line,
  onCircle,
  polygon,
  rect,
  ring,
  type Point,
  type Random,
} from '../../shapes.ts';
import * as t from '../../things.ts';

/** What the maps of a city of bridges, fog and music have in common. */

type Box = readonly [x: number, y: number, width: number, height: number];

/** A street of small round stones, still wet. */
export function cobbles(
  canvas: Canvas,
  shape: string,
  random: Random,
  { color = '#6d6f78', dark = '#3b3d47' } = {},
): void {
  const across = 5;
  const size = 2 / across;
  const stones = Array.from({ length: across * across }, (_, index) => {
    const row = Math.floor(index / across);
    const x = (index % across) * size + (row % 2) * size * 0.5 - size * 0.25;
    const tone = t.blend(color, random() < 0.5 ? dark : '#b9bac0', random() * 0.35);
    const stone = (left: number) =>
      `<rect x="${left + 0.025}" y="${row * size + 0.025}" width="${size - 0.05}" height="${size - 0.05}" rx="0.13" fill="${tone}"/>`;
    // One that leaves the tile on the right comes back in on the left.
    return stone(x) + (x + size > 2 ? stone(x - 2) : '') + (x < 0 ? stone(x + 2) : '');
  });
  const tile = canvas.define(
    (id) =>
      `<pattern id="${id}" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(4)">` +
      `<rect width="2" height="2" fill="${dark}"/>${stones.join('')}</pattern>`,
  );
  canvas.add(`<path d="${shape}" fill="url(#${tile})"/>`);
  canvas.roughen(
    shape,
    { frequency: 0.22, octaves: 3, color: '#23242e', amount: 0.55 },
    { frequency: 0.5, octaves: 2, color: '#a9b4c4', amount: 0.22, contrast: 5 },
  );
}

/** A tiled roof from above, with its ridge along the longer side. */
export function roof(
  [x, y, width, height]: Box,
  random: Random,
  { color = '#5b3f3a', chimney = true } = {},
): string {
  const wide = width >= height;
  const [long, short] = wide ? [width, height] : [height, width];
  const rows = Math.max(2, Math.round(short / 0.34));
  const tiles = Array.from({ length: rows }, (_, row) => {
    const at = (row / rows) * short;
    // The half that faces away from the moon is darker.
    const shade = at < short / 2 ? 0.05 + (at / short) * 0.3 : 0.55 - (at / short) * 0.25;
    return (
      t.fill(rect(0, at, long, short / rows), t.blend(color, '#14131c', shade)) +
      t.stroke(
        line([
          [0, at],
          [long, at],
        ]),
        t.INK,
        0.025,
        `opacity="0.7" stroke-dasharray="${random.between(0.16, 0.24)} 0.03"`,
      )
    );
  }).join('');
  const ridge = line([
    [0, short / 2],
    [long, short / 2],
  ]);
  const smoke = [random.between(0.2, 0.8) * long, short * random.pick([0.28, 0.72])] as const;
  const content =
    tiles +
    t.stroke(ridge, t.INK, 0.2) +
    t.stroke(ridge, t.blend(color, '#d8c0a8', 0.3), 0.12, 'stroke-dasharray="0.4 0.05"') +
    t.stroke(rect(0, 0, long, short), t.INK, 0.08) +
    (chimney
      ? t.inked(rect(smoke[0] - 0.28, smoke[1] - 0.24, 0.56, 0.48), '#77706c', 0.05) +
        t.fill(rect(smoke[0] - 0.15, smoke[1] - 0.12, 0.3, 0.24), '#17141a')
      : '');
  return wide
    ? `<g transform="translate(${x} ${y})">${content}</g>`
    : `<g transform="translate(${x + width} ${y}) rotate(90)">${content}</g>`;
}

/** A lamp on its post; the light around it is drawn later, over the darkness. */
export const lamp = (x: number, y: number, lit = true): string =>
  t.inked(circle(x, y, 0.2), '#2b2c34', 0.04) +
  t.inked(circle(x, y, 0.12), lit ? '#ffd58a' : '#4a5563', 0.02) +
  [0, 90]
    .map((turn) => t.turned(x, y, turn, t.fill(rect(-0.2, -0.015, 0.4, 0.03), '#2b2c34')))
    .join('');

/** Banks of fog, thicker in the middle. */
export function fog(
  canvas: Canvas,
  patches: readonly (readonly [x: number, y: number, radius: number, strength?: number])[],
  color = '#c3cbd8',
): void {
  for (const [x, y, radius, strength = 0.4] of patches) {
    const cloud = canvas.gradient([
      [0, color, strength],
      [0.5, color, strength * 0.55],
      [1, color, 0],
    ]);
    canvas.add(
      `<ellipse cx="${x}" cy="${y}" rx="${radius * 1.35}" ry="${radius * 0.8}" fill="${cloud}"/>`,
    );
  }
}

/** The black carriage with its curtains drawn, without horses; its front is to the right. */
export function carriage(x: number, y: number, degrees: number): string {
  const wheel = (cx: number, cy: number) =>
    t.inked(rect(cx - 0.42, cy - 0.08, 0.84, 0.16), '#3a2c26', 0.035);
  return t.turned(
    x,
    y,
    degrees,
    wheel(-0.75, -0.78) +
      wheel(-0.75, 0.78) +
      wheel(0.75, -0.72) +
      wheel(0.75, 0.72) +
      t.stroke(
        line([
          [1.2, 0],
          [2.6, 0],
        ]),
        '#4a372b',
        0.12,
      ) +
      t.inked(
        polygon([
          [-1.35, -0.62],
          [0.75, -0.62],
          [1, -0.4],
          [1, 0.4],
          [0.75, 0.62],
          [-1.35, 0.62],
        ]),
        '#1f1d27',
        0.06,
      ) +
      t.stroke(rect(-1.15, -0.44, 1.7, 0.88), '#6b5a86', 0.04, 'opacity="0.8"') +
      t.inked(rect(0.98, -0.38, 0.42, 0.76), '#4b2f3a', 0.04) +
      t.inked(circle(1.12, -0.52, 0.09), '#ffd58a', 0.02) +
      t.inked(circle(1.12, 0.52, 0.09), '#ffd58a', 0.02),
  );
}

/** A round table with a cloth, and what stands on it. */
export function clothTable(x: number, y: number, radius: number, color = '#d9d2c4'): string {
  return (
    t.inked(circle(x, y, radius), color, 0.045) +
    t.stroke(circle(x, y, radius * 0.78), t.blend(color, '#6a6070', 0.35), 0.025, 'opacity="0.7"') +
    t.inked(circle(x - radius * 0.35, y + radius * 0.2, 0.09), '#8f2f3a', 0.015) +
    t.inked(circle(x + radius * 0.3, y - radius * 0.32, 0.09), '#c8a24a', 0.015)
  );
}

/** A tall mirror on a wall: a bright line in a golden frame. */
export function mirror(x: number, y: number, degrees = 0, width = 1.4): string {
  return t.turned(
    x,
    y,
    degrees,
    t.inked(rect(-width / 2, -0.15, width, 0.3), '#b48a3c', 0.035) +
      t.inked(rect(-width / 2 + 0.1, -0.085, width - 0.2, 0.17), '#cfe3ee', 0.015) +
      t.stroke(
        line([
          [-width * 0.25, 0.04],
          [-width * 0.05, -0.04],
        ]),
        '#ffffff',
        0.03,
      ),
  );
}

/** A picture on a wall; one without a face is only its frame around the dark. */
export function portrait(x: number, y: number, degrees: number, color: string): string {
  return t.turned(
    x,
    y,
    degrees,
    t.inked(rect(-0.42, -0.13, 0.84, 0.26), '#9a7430', 0.03) +
      t.fill(rect(-0.34, -0.07, 0.68, 0.14), color),
  );
}

/** A clipped plant in a tub. */
export function tub(x: number, y: number, radius: number, random: Random): string {
  return t.inked(circle(x, y, radius * 0.75), '#7a5a44', 0.04) + t.bush(x, y, radius, random);
}

/** A musician of brass, turned to the front of the stage, with what it plays. */
export function musician(
  x: number,
  y: number,
  degrees: number,
  plays: 'fiddle' | 'drum' | 'horn' | 'cello',
): string {
  const wood = '#7d4526';
  const instrument = {
    fiddle:
      t.inked(circle(0.24, -0.12, 0.13), wood, 0.025) +
      t.inked(circle(0.38, -0.2, 0.1), wood, 0.025) +
      t.stroke(
        line([
          [0.08, 0.2],
          [0.46, -0.02],
        ]),
        '#e8dcc0',
        0.03,
      ),
    drum:
      t.inked(circle(0.4, 0, 0.27), '#8c3b35', 0.04) + t.inked(circle(0.4, 0, 0.21), '#e6dcc4', 0),
    horn:
      t.stroke(circle(0.3, 0.06, 0.15), '#e0b552', 0.07) +
      t.inked(circle(0.46, 0.2, 0.12), '#e0b552', 0.025),
    cello:
      t.inked(circle(0.36, 0.06, 0.2), wood, 0.03) +
      t.inked(circle(0.62, 0.06, 0.15), wood, 0.03) +
      t.stroke(
        line([
          [0.32, -0.24],
          [0.36, 0.34],
        ]),
        '#e8dcc0',
        0.03,
      ),
  }[plays];
  return t.turned(
    x,
    y,
    degrees,
    t.inked(circle(0, 0, 0.27), '#8a6a30', 0.04) +
      t.inked(circle(0, 0, 0.19), '#b98f42', 0.02) +
      t.inked(circle(0.02, 0, 0.13), '#d9b765', 0.02) +
      t.fill(circle(-0.03, -0.05, 0.04), '#fff0c4') +
      instrument,
  );
}

/** A pair of shoes, one never quite beside the other. */
export function shoes(x: number, y: number, degrees: number, color: string): string {
  const shoe = (left: number, up: number) =>
    `<ellipse cx="${left}" cy="${up}" rx="0.07" ry="0.15" fill="${color}" stroke="${t.INK}" stroke-width="0.022"/>` +
    `<ellipse cx="${left}" cy="${up + 0.05}" rx="0.038" ry="0.06" fill="#1f1a20"/>`;
  return t.turned(x, y, degrees, shoe(-0.09, 0) + shoe(0.09, 0.04));
}

/** A sheet of music, lying where it fell. */
export function score(x: number, y: number, degrees: number): string {
  return t.turned(
    x,
    y,
    degrees,
    t.inked(rect(-0.16, -0.21, 0.32, 0.42), '#e9dfc6', 0.02) +
      [-0.12, -0.02, 0.08]
        .map((at) => t.fill(rect(-0.11, at, 0.22, 0.03), '#5a4a48', 'opacity="0.7"'))
        .join(''),
  );
}

/** A stall of the feast, with a striped cloth over it. */
export function stall(
  x: number,
  y: number,
  degrees: number,
  [first, second]: readonly [string, string],
  width = 2,
): string {
  const count = 6;
  const strip = width / count;
  return t.turned(
    x,
    y,
    degrees,
    Array.from({ length: count }, (_, index) =>
      t.inked(rect(-width / 2 + index * strip, -0.6, strip, 1.2), index % 2 ? first : second, 0.02),
    ).join('') + t.stroke(rect(-width / 2, -0.6, width, 1.2), t.INK, 0.055),
  );
}

/** Small flags on a string between two points. */
export function bunting(from: Point, to: Point, sag = 0.5): string {
  const colors = ['#b8453f', '#d9a441', '#4f7f8c', '#7a5a86'];
  const count = Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / 0.42);
  const at = (part: number): Point => [
    from[0] + (to[0] - from[0]) * part,
    from[1] + (to[1] - from[1]) * part + Math.sin(part * Math.PI) * sag,
  ];
  const string = Array.from({ length: count + 1 }, (_, index) => at(index / count));
  return (
    t.stroke(curve(string), '#e8dcc0', 0.03) +
    string
      .slice(0, -1)
      .map(([x, y], index) =>
        t.inked(
          polygon([
            [x, y],
            [x + 0.28, y + 0.02],
            [x + 0.14, y + 0.32],
          ]),
          colors[index % colors.length]!,
          0.015,
        ),
      )
      .join('')
  );
}

/** Rags, thrown over each other. */
export function rags(x: number, y: number, radius: number, random: Random, count = 9): string {
  const colors = ['#8c4a44', '#5d6f7f', '#a38a54', '#6d5a7c', '#56705a', '#9a8f80'];
  return Array.from({ length: count }, () => {
    const at = onCircle([x, y], radius * random() ** 0.6, random.between(0, 7));
    return t.inked(
      curve(ring(at, random.between(0.28, 0.5), 7, random, 0.3), true),
      random.pick(colors),
      0.03,
    );
  }).join('');
}

/** A pool of light on the ground, for lamps and windows. */
export function lights(
  canvas: Canvas,
  spots: readonly (readonly [x: number, y: number])[],
  radius = 2.6,
  color = '#ffbe6b',
  opacity = 0.45,
): void {
  for (const [x, y] of spots) canvas.glow(x, y, radius, color, opacity);
}
