import type { DiceThrow } from '@app/shared';
import { THROW_SPEED_MAX, THROW_TWIST_MAX } from '@app/shared';

/** Where the hand with the dice was at a moment, in units of the table and milliseconds. */
export interface Footprint {
  readonly x: number;
  readonly y: number;
  readonly at: number;
}

/** How far back a gesture is looked at when the dice are let go. */
export const GESTURE_MS = 90;

export const limit = (value: number, least: number, most: number) =>
  Math.min(most, Math.max(least, value));

/** How a hand moved in the moment before it let go: how fast, and how its path was turning. */
export function speedOf(
  footprints: readonly Footprint[],
  time: number,
): Pick<DiceThrow, 'vx' | 'vy' | 'twist'> {
  const trail = footprints.filter(({ at }) => time - at < GESTURE_MS);
  const [first] = trail;
  const last = trail.at(-1);
  // Held still, they only fall.
  if (!first || !last || trail.length < 2) return { vx: 0, vy: 0, twist: 0 };
  const seconds = Math.max(0.016, (time - first.at) / 1000);
  const vx = (last.x - first.x) / seconds;
  const vy = (last.y - first.y) / seconds;
  const slower = Math.min(1, THROW_SPEED_MAX / Math.max(1e-6, Math.hypot(vx, vy)));
  const allowed = (speed: number) => limit(speed * slower, -THROW_SPEED_MAX, THROW_SPEED_MAX);
  const middle = trail[Math.floor(trail.length / 2)]!;
  const way = (from: typeof first, to: typeof first) => Math.atan2(to.y - from.y, to.x - from.x);
  const bend = way(middle, last) - way(first, middle);
  const isCurve = trail.length > 3;
  const turning = isCurve ? Math.atan2(Math.sin(bend), Math.cos(bend)) / seconds : 0;
  return {
    ...{ vx: allowed(vx), vy: allowed(vy) },
    twist: limit(turning, -THROW_TWIST_MAX, THROW_TWIST_MAX),
  };
}
