import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { colorsOf, shapeOf } from './paint.js';
import { SOLID_KINDS, solidOf } from './solids.js';
import { piecesOf } from './throw.js';

describe.each(SOLID_KINDS)('the drawing of a %s', (kind) => {
  const solid = solidOf(kind);
  const shape = shapeOf(kind);
  const position = shape.getAttribute('position');
  const triangles = Array.from({ length: position.count / 3 }, (_, triangle) =>
    [0, 1, 2].map((corner) => new Vector3().fromBufferAttribute(position, triangle * 3 + corner)),
  );
  const crossOf = ([a, b, c]: readonly Vector3[]) => b!.clone().sub(a!).cross(c!.clone().sub(a!));

  it('shows its outside everywhere', () => {
    for (const triangle of triangles) {
      expect(crossOf(triangle).dot(triangle[0]!)).toBeGreaterThan(0);
    }
  });

  it('is closed: its sides cancel each other out', () => {
    const sum = triangles.reduce((total, one) => total.add(crossOf(one)), new Vector3());
    expect(sum.length()).toBeLessThan(1e-6);
  });

  it('has every flat side where the physics has it', () => {
    for (const { normal, center } of solid.faces) {
      const flat = triangles.filter((one) =>
        one.every((corner) => Math.abs(corner.clone().sub(center).dot(normal)) < 1e-6),
      );
      expect(flat.length).toBeGreaterThan(0);
    }
    for (const corner of triangles.flat()) {
      for (const { normal, center } of solid.faces) {
        expect(corner.clone().sub(center).dot(normal)).toBeLessThan(1e-6);
      }
    }
  });
});

it('gives every d100 colors that no other d10 of the roll has', () => {
  const pairs = piecesOf([10, 100, 100, 100, 100, 100]);
  const colors = pairs.map((piece, index) => colorsOf(piece, Math.floor((index - 1) / 2)).body);
  expect(new Set(colors).size).toBe(pairs.length);
});
