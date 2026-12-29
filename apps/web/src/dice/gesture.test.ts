import { DiceThrow, THROW_SPEED_MAX } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { speedOf, type Footprint } from './gesture.js';

/** A hand that passes through these places, one every ten milliseconds, and then lets go. */
const trailOf = (count: number, at: (step: number) => readonly [number, number]) =>
  Array.from({ length: count }, (_, step): Footprint => {
    const [x, y] = at(step);
    return { x, y, at: step * 10 };
  });

const isValid = (speed: ReturnType<typeof speedOf>) =>
  DiceThrow.safeParse({ seed: 1, x: 0.5, y: 0.5, turned: 0, ...speed }).success;

describe('the gesture that throws the dice', () => {
  it('gives them its direction and its speed', () => {
    const { vx, vy, twist } = speedOf(
      trailOf(10, (step) => [step * 0.2, step * -0.1]),
      90,
    );
    expect(vx).toBeCloseTo(20);
    expect(vy).toBeCloseTo(-10);
    expect(twist).toBeCloseTo(0);
  });

  it('only counts how it moved at the end', () => {
    // First to the left, then to the right.
    const trail = trailOf(40, (step) => (step < 20 ? [-step, 0] : [step - 40, 0]));
    expect(speedOf(trail, 390).vx).toBeGreaterThan(0);
  });

  it('lets them fall when the hand holds still before letting go', () => {
    const trail = trailOf(10, (step) => [step, step]);
    expect(speedOf(trail, 500)).toEqual({ vx: 0, vy: 0, twist: 0 });
    expect(speedOf([], 0)).toEqual({ vx: 0, vy: 0, twist: 0 });
  });

  it('spins them the way its path turns', () => {
    const circle = (direction: number) =>
      trailOf(9, (step) => [Math.cos(step * 0.2), direction * Math.sin(step * 0.2)]);
    expect(speedOf(circle(1), 80).twist).toBeGreaterThan(2);
    expect(speedOf(circle(-1), 80).twist).toBeLessThan(-2);
  });

  it('never throws harder than the server allows', () => {
    const wild = speedOf(
      trailOf(5, (step) => [step * 900, step * -700 * (step % 2)]),
      40,
    );
    expect(Math.hypot(wild.vx, wild.vy)).toBeCloseTo(THROW_SPEED_MAX);
    expect(isValid(wild)).toBe(true);
    // All of it at the same instant, as some mice report.
    const instant = [0, 1, 2, 3, 4].map((x): Footprint => ({ x: x * 40, y: 0, at: 7 }));
    const { vx } = speedOf(instant, 7);
    expect(vx).toBe(THROW_SPEED_MAX);
    expect(isValid(speedOf(instant, 7))).toBe(true);
  });
});
