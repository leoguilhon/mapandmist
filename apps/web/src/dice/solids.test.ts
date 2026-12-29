import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { marksOf, SOLID_KINDS, solidOf, turnOnto, turnToShow } from './solids.js';

const DOWN = new Vector3(0, 0, -1);
const SIDES = { d4: 4, d6: 6, d8: 8, d10: 10, d12: 12, d20: 20 };
/** Corners of every face, and all the corners of the die. */
const SHAPE = { d4: [3, 4], d6: [4, 8], d8: [3, 6], d10: [4, 12], d12: [5, 20], d20: [3, 12] };
/** The numbers beside each number of a d20, as on the ones people buy. */
const BESIDE = [
  ...['7 13 19', '12 18 20', '16 17 19', '11 14 18', '13 15 18', '9 14 16', '1 15 17'],
  ...['10 16 20', '6 11 19', '8 12 17', '4 9 13', '2 10 15', '1 5 11', '4 6 20', '5 7 12'],
  ...['3 6 8', '3 7 10', '2 4 5', '1 3 9', '2 8 14'],
];

describe.each(SOLID_KINDS)('a %s', (kind) => {
  const solid = solidOf(kind);
  const { corners, faces, places, inradius } = solid;

  it('has the faces and corners of the real one', () => {
    const [perFace, all] = SHAPE[kind];
    expect(faces).toHaveLength(SIDES[kind]);
    expect(corners).toHaveLength(all!);
    for (const face of faces) {
      expect(face.corners).toHaveLength(perFace!);
      // Flat, all as far from the middle, and in order seen from outside.
      for (const corner of face.corners) {
        expect(corners[corner]!.dot(face.normal)).toBeCloseTo(inradius, 6);
      }
      face.corners.forEach((corner, index) => {
        const next = corners[face.corners[(index + 1) % perFace!]!]!;
        const turn = corners[corner]!.clone().sub(face.center).cross(next.clone().sub(face.center));
        expect(turn.dot(face.normal)).toBeGreaterThan(0);
      });
    }
  });

  it('has every number once, and opposite faces that add up to the same', () => {
    expect(places.toSorted((a, b) => a - b)).toEqual(faces.map((_, index) => index));
    if (kind === 'd4') return;
    faces.forEach(({ normal }, index) => {
      const opposite = faces.findIndex((other) => other.normal.dot(normal) < -0.9999);
      expect(places[index]! + places[opposite]! + 2).toBe(SIDES[kind] + 1);
    });
  });

  it('shows on top the number it stands for on every face it lies on', () => {
    const marks = marksOf(solid);
    faces.forEach(({ normal }, index) => {
      const lying = new Quaternion().setFromUnitVectors(normal, DOWN);
      const heights = marks.map(({ at, place }) => ({
        place,
        height: at.clone().applyQuaternion(lying).z,
      }));
      const top = Math.max(...heights.map(({ height }) => height));
      const shown = heights.filter(({ height }) => height > top - 1e-6);
      // Around the corner of a d4 the number is there three times.
      expect(shown).toHaveLength(kind === 'd4' ? 3 : 1);
      expect(new Set(shown.map(({ place }) => place))).toEqual(new Set([places[index]]));
    });
  });

  it('paints its numbers along the faces, inside them', () => {
    for (const { face, at, up } of marksOf(solid)) {
      const { normal, corners: around } = faces[face]!;
      expect(up.length()).toBeCloseTo(1, 6);
      expect(up.dot(normal)).toBeCloseTo(0, 6);
      expect(at.dot(normal)).toBeCloseTo(inradius, 6);
      around.forEach((corner, index) => {
        const from = corners[corner]!;
        const side = corners[around[(index + 1) % around.length]!]!.clone().sub(from);
        const inwards = normal.clone().cross(side).normalize();
        expect(at.clone().sub(from).dot(inwards)).toBeGreaterThan(0.1);
      });
    }
  });

  it('turns any face onto any other and still fills the same space', () => {
    faces.forEach((from, index) =>
      faces.forEach((to, other) => {
        const turn = turnOnto(solid, index, other);
        expect(from.normal.clone().applyQuaternion(turn).distanceTo(to.normal)).toBeLessThan(1e-4);
        for (const corner of corners) {
          const moved = corner.clone().applyQuaternion(turn);
          expect(Math.min(...corners.map((one) => one.distanceTo(moved)))).toBeLessThan(1e-4);
        }
      }),
    );
  });

  it('can show any number, whichever face it lies on', () => {
    faces.forEach(({ normal }, liesOn) =>
      faces.forEach((_, place) => {
        const turn = turnToShow(solid, liesOn, place);
        const below = faces.findIndex(
          (face) => face.normal.clone().applyQuaternion(turn).distanceTo(normal) < 1e-3,
        );
        expect(places[below]).toBe(place);
      }),
    );
  });
});

describe('a d20', () => {
  it('has its numbers where people expect them', () => {
    const solid = solidOf('d20');
    const number = (face: number) => 1 + marksOf(solid).find((mark) => mark.face === face)!.place;
    solid.faces.forEach(({ corners }, index) => {
      const beside = solid.faces.flatMap((other, at) =>
        other.corners.filter((corner) => corners.includes(corner)).length === 2 ? [number(at)] : [],
      );
      expect(beside.toSorted((a, b) => a - b).join(' ')).toBe(BESIDE[number(index) - 1]);
    });
  });
});
