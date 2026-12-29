import { Matrix4, Quaternion, Vector3 } from 'three';

/** The shapes of the dice, with the place of every number on them. */

export const SOLID_KINDS = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20'] as const;
export type SolidKind = (typeof SOLID_KINDS)[number];

export interface Face {
  /** Its corners, counterclockwise from outside. */
  readonly corners: readonly number[];
  readonly normal: Vector3;
  readonly center: Vector3;
}

export interface Solid {
  readonly kind: SolidKind;
  /** Around the middle of the die, in units of the table: about one centimeter. */
  readonly corners: readonly Vector3[];
  readonly faces: readonly Face[];
  /** What the die shows while it lies on each face: 0 stands for its first number. */
  readonly places: readonly number[];
  /** From the middle to every face, and to the corner farthest away. */
  readonly inradius: number;
  readonly circumradius: number;
}

/** Where a number is painted. */
export interface Mark {
  readonly place: number;
  readonly face: number;
  readonly at: Vector3;
  /** Which way its top points, along the face. */
  readonly up: Vector3;
}

const GOLDEN = (1 + Math.sqrt(5)) / 2;
const SIGNS = [1, -1];
const point = (x: number, y: number, z: number) => new Vector3(x, y, z);
/** The two corners a cycle of three coordinates apart, for the solids of the golden ratio. */
const cycle = (a: number, b: number) => [point(0, a, b), point(a, b, 0), point(b, 0, a)];
const cube = () => SIGNS.flatMap((x) => SIGNS.flatMap((y) => SIGNS.map((z) => point(x, y, z))));

const CORNERS: Record<SolidKind, () => Vector3[]> = {
  d4: () => [point(1, 1, 1), point(1, -1, -1), point(-1, 1, -1), point(-1, -1, 1)],
  d6: cube,
  d8: () => SIGNS.flatMap((s) => [point(s, 0, 0), point(0, s, 0), point(0, 0, s)]),
  // Ten kites between two tips. This height of the corners around keeps every kite flat.
  d10: () => [
    ...SIGNS.map((s) => point(0, 0, s)),
    ...Array.from({ length: 10 }, (_, index) => {
      const angle = (index * Math.PI) / 5;
      const height = (index % 2 ? -1 : 1) * Math.tan(Math.PI / 10) ** 2;
      return point(Math.cos(angle), Math.sin(angle), height);
    }),
  ],
  d12: () => [
    ...cube(),
    ...SIGNS.flatMap((a) => SIGNS.flatMap((b) => cycle(a / GOLDEN, b * GOLDEN))),
  ],
  d20: () => SIGNS.flatMap((a) => SIGNS.flatMap((b) => cycle(a, b * GOLDEN))),
};

/** How far the faces are from the middle, so that the dice look like one set. */
const INRADIUS: Record<SolidKind, number> = {
  d4: 0.42,
  d6: 0.76,
  d8: 0.72,
  d10: 0.8,
  d12: 0.92,
  d20: 1,
};

/**
 * The number on top while a die lies on each of its faces, in the order `facesOf` finds them.
 * As on real dice, two opposite faces add up to one more than the highest number.
 */
const NUMBERS: Record<SolidKind, readonly number[]> = {
  d4: [1, 2, 3, 4],
  d6: [1, 2, 3, 4, 5, 6],
  d8: [1, 5, 7, 3, 6, 2, 4, 8],
  d10: [1, 9, 8, 5, 4, 6, 7, 2, 10, 3],
  d12: [1, 11, 7, 9, 10, 8, 3, 6, 5, 4, 2, 12],
  d20: [20, 14, 8, 16, 6, 2, 4, 18, 10, 12, 11, 5, 13, 17, 15, 7, 3, 9, 19, 1],
};

const CLOSE = 1e-6;

/** The flat sides of the convex shape around these corners. */
function facesOf(corners: readonly Vector3[]): Face[] {
  const faces: Face[] = [];
  const known = new Set<string>();
  corners.forEach((a, first) =>
    corners.slice(first + 1).forEach((b, offset) =>
      corners.slice(first + offset + 2).forEach((c) => {
        const normal = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
        if (normal.dot(a) < 0) normal.negate();
        const distance = normal.dot(a);
        // Not a side: some of the shape is beyond it.
        if (corners.some((corner) => normal.dot(corner) > distance + CLOSE)) return;
        const on = corners.flatMap((corner, index) =>
          normal.dot(corner) > distance - CLOSE ? [index] : [],
        );
        if (known.has(on.join())) return;
        known.add(on.join());
        faces.push(faceOf(corners, on, normal));
      }),
    ),
  );
  return faces;
}

function faceOf(corners: readonly Vector3[], on: readonly number[], normal: Vector3): Face {
  const middle = on
    .reduce((sum, index) => sum.add(corners[index]!), new Vector3())
    .divideScalar(on.length);
  const right = corners[on[0]!]!.clone().sub(middle).normalize();
  const up = normal.clone().cross(right);
  const angle = (index: number) => {
    const from = corners[index]!.clone().sub(middle);
    return Math.atan2(from.dot(up), from.dot(right));
  };
  const around = on.toSorted((a, b) => angle(a) - angle(b));
  return { corners: around, normal, center: centerOf(around.map((index) => corners[index]!)) };
}

/** The middle of the area, not of the corners: the kites of a d10 are longer on one side. */
function centerOf([first, ...rest]: readonly Vector3[]): Vector3 {
  const sum = new Vector3();
  let total = 0;
  rest.slice(1).forEach((next, index) => {
    const before = rest[index]!;
    const area = before.clone().sub(first!).cross(next.clone().sub(first!)).length();
    sum.addScaledVector(first!.clone().add(before).add(next).divideScalar(3), area);
    total += area;
  });
  return sum.divideScalar(total);
}

function makeSolid(kind: SolidKind): Solid {
  const shape = CORNERS[kind]();
  const [face] = facesOf(shape);
  const scale = INRADIUS[kind] / face!.normal.dot(face!.center);
  const corners = shape.map((corner) => corner.multiplyScalar(scale));
  return {
    kind,
    corners,
    faces: facesOf(corners),
    places: NUMBERS[kind].map((number) => number - 1),
    inradius: INRADIUS[kind],
    circumradius: Math.max(...corners.map((corner) => corner.length())),
  };
}

const made = new Map<SolidKind, Solid>();

export function solidOf(kind: SolidKind): Solid {
  const known = made.get(kind) ?? makeSolid(kind);
  made.set(kind, known);
  return known;
}

/** The face across the die; a d4 has a corner there instead. */
function oppositeOf({ faces }: Solid, { normal }: Face): number {
  return faces.findIndex((other) => other.normal.dot(normal) < -1 + CLOSE);
}

/** Every number painted on a die. */
export function marksOf(solid: Solid): readonly Mark[] {
  const { kind, corners, faces, places } = solid;
  return faces.flatMap((face, index): Mark[] => {
    const towards = (to: Vector3) => to.clone().sub(face.center).normalize();
    if (kind === 'd4') {
      // It lies on a face and points at its number with a corner: that number is around it.
      return face.corners.map((corner) => ({
        place: places[faces.findIndex((other) => !other.corners.includes(corner))]!,
        face: index,
        at: face.center.clone().lerp(corners[corner]!, 0.48),
        up: towards(corners[corner]!),
      }));
    }
    const [first, second] = face.corners.map((corner) => corners[corner]!);
    // The tips of a d10 are its first two corners.
    const tip = face.corners.find((corner) => corner < 2);
    const top =
      kind === 'd6'
        ? first!.clone().add(second!).divideScalar(2)
        : kind === 'd10'
          ? corners[tip!]!
          : first!;
    const place = places[oppositeOf(solid, face)]!;
    return [{ place, face: index, at: face.center, up: towards(top) }];
  });
}

/** The axes of a face, seen from outside with one of its corners to the right. */
function frameOf({ corners }: Solid, { center, normal }: Face, corner: number): Quaternion {
  const right = corners[corner]!.clone().sub(center).normalize();
  const up = normal.clone().cross(right);
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(right, up, normal));
}

/**
 * How to turn a die so that one of its faces takes the place of another and the die still
 * fills exactly the same space. Nothing is painted anew: it is the same die, picked up another
 * way round.
 */
export function turnOnto(solid: Solid, from: number, to: number): Quaternion {
  const { corners, faces } = solid;
  const back = frameOf(solid, faces[from]!, faces[from]!.corners[0]!).invert();
  for (const corner of faces[to]!.corners) {
    const turn = frameOf(solid, faces[to]!, corner).multiply(back);
    const fits = corners.every((one) => {
      const moved = one.clone().applyQuaternion(turn);
      return corners.some((other) => other.distanceTo(moved) < 1e-4);
    });
    if (fits) return turn;
  }
  throw new Error(`No face of a ${solid.kind} takes the place of another.`);
}

/** How to turn a die that lies on a face so that it shows this place. */
export function turnToShow(solid: Solid, liesOn: number, place: number): Quaternion {
  return turnOnto(solid, solid.places.indexOf(place), liesOn);
}
