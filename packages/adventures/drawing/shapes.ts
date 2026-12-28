/** Outlines in grid squares, as SVG path data. */

export type Point = readonly [x: number, y: number];

export interface Random {
  /** From 0 up to 1. */
  (): number;
  between(low: number, high: number): number;
  pick<Item>(items: readonly Item[]): Item;
}

/** The same seed always draws the same map. */
export function randomFrom(seed: number): Random {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
  return Object.assign(next, {
    between: (low: number, high: number) => low + next() * (high - low),
    pick: <Item>(items: readonly Item[]) => items[Math.floor(next() * items.length)]!,
  });
}

const n = (value: number) => Math.round(value * 1000) / 1000;

export function polygon(points: readonly Point[]): string {
  return `M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
}

export function line(points: readonly Point[]): string {
  return `M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}`;
}

export function rect(x: number, y: number, width: number, height: number): string {
  return `M${n(x)} ${n(y)}h${n(width)}v${n(height)}h${n(-width)}Z`;
}

export function circle(x: number, y: number, radius: number): string {
  const r = n(radius);
  // Clockwise like the rest, or overlapping outlines would cancel each other.
  return `M${n(x - radius)} ${n(y)}a${r} ${r} 0 1 1 ${n(2 * radius)} 0a${r} ${r} 0 1 1 ${n(-2 * radius)} 0Z`;
}

/** A smooth curve through every point. */
export function curve(points: readonly Point[], closed = false): string {
  const count = points.length;
  const at = (index: number): Point =>
    closed ? points[(index + count) % count]! : points[Math.min(count - 1, Math.max(0, index))]!;
  const parts = [`M${n(points[0]![0])} ${n(points[0]![1])}`];
  for (let index = 0; index < (closed ? count : count - 1); index += 1) {
    const [before, from, to, after] = [at(index - 1), at(index), at(index + 1), at(index + 2)];
    const first = [from[0] + (to[0] - before[0]) / 6, from[1] + (to[1] - before[1]) / 6];
    const second = [to[0] - (after[0] - from[0]) / 6, to[1] - (after[1] - from[1]) / 6];
    parts.push(`C${[...first, ...second, ...to].map(n).join(' ')}`);
  }
  return parts.join('') + (closed ? 'Z' : '');
}

/** Points between the corners, moved a little, so an outline looks like nature made it. */
export function rough(
  points: readonly Point[],
  random: Random,
  { step = 0.8, amount = 0.18, closed = true } = {},
): Point[] {
  const corners = closed ? [...points, points[0]!] : points;
  return corners.slice(0, -1).flatMap((from, index) => {
    const to = corners[index + 1]!;
    const count = Math.max(1, Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / step));
    return Array.from({ length: count }, (_, place): Point => {
      const part = place / count;
      return [
        from[0] + (to[0] - from[0]) * part + random.between(-amount, amount),
        from[1] + (to[1] - from[1]) * part + random.between(-amount, amount),
      ];
    });
  });
}

export function roughShape(
  points: readonly Point[],
  random: Random,
  options?: { step?: number; amount?: number },
): string {
  return curve(rough(points, random, options), true);
}

/** Corners of a round shape whose radius varies. */
export function ring(
  [x, y]: Point,
  radius: number,
  count: number,
  random: Random,
  vary = 0.15,
): Point[] {
  const turn = random.between(0, Math.PI * 2);
  return Array.from({ length: count }, (_, index): Point => {
    const angle = turn + (index / count) * Math.PI * 2;
    const reach = radius * random.between(1 - vary, 1 + vary);
    return [x + Math.cos(angle) * reach, y + Math.sin(angle) * reach];
  });
}

export function onCircle([x, y]: Point, radius: number, angle: number): Point {
  return [x + Math.cos(angle) * radius, y + Math.sin(angle) * radius];
}

export function inside([x, y]: Point, corners: readonly Point[]): boolean {
  let result = false;
  corners.forEach(([fromX, fromY], index) => {
    const [toX, toY] = corners[(index + 1) % corners.length]!;
    if (fromY > y !== toY > y && x < ((toX - fromX) * (y - fromY)) / (toY - fromY) + fromX) {
      result = !result;
    }
  });
  return result;
}
