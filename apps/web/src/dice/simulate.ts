import type { DiceThrow } from '@app/shared';
import {
  Body,
  ContactMaterial,
  ConvexPolyhedron,
  Material,
  NaiveBroadphase,
  Plane,
  Quaternion as PhysicsTurn,
  Vec3,
  World,
  type GSSolver,
} from 'cannon-es';
import { Quaternion, Vector3 } from 'three';
import { solidOf, type SolidKind } from './solids.js';
import { launch, type Piece, type Pose, type TableSize } from './throw.js';

/** A whole throw, worked out before anyone sees it. */
export interface Recording {
  /** In seconds. */
  readonly duration: number;
  /** The face every die lies on at the end. */
  readonly liesOn: readonly number[];
  /** Whether every die lies flat on the table, and none on another or against it. */
  readonly settled: boolean;
  /** Where a die is after so many seconds. */
  readonly poseAt: (die: number, time: number) => Pose;
}

const STEP = 1 / 120;
/** Every second step is kept, and what lies between is worked out. */
const KEPT_STEPS = 2;
const LONGEST = 5;
/** So many steps without moving are the end of it. */
const STILL_STEPS = 10;
const ATTEMPTS = 6;
/** Position and turn. */
const NUMBERS_KEPT = 7;

/** Heavier than on earth for this size: the dice should not float across the screen. */
const GRAVITY = 70;
/** From this speed on, dice that lean on something are helped to lie flat. */
const CALM_SPEED = 6;
const FLAT = 0.9997;
const ON_TABLE = 0.04;

const shapes = new Map<SolidKind, ConvexPolyhedron>();

function shapeOf(kind: SolidKind): ConvexPolyhedron {
  const known = shapes.get(kind);
  if (known) return known;
  const { corners, faces } = solidOf(kind);
  // Of two opposite faces one is enough to tell shapes apart.
  const axes = faces
    .map(({ normal }) => normal)
    .filter((one, index, all) => !all.slice(0, index).some((other) => one.dot(other) < -0.9999));
  const shape = new ConvexPolyhedron({
    vertices: corners.map(({ x, y, z }) => new Vec3(x, y, z)),
    faces: faces.map((face) => [...face.corners]),
    axes: axes.map(({ x, y, z }) => new Vec3(x, y, z)),
  });
  shapes.set(kind, shape);
  return shape;
}

const DIE = new Material('die');
const FLOOR = new Material('floor');
const EDGE = new Material('edge');

function makeTable({ width, depth }: TableSize): World {
  const world = new World({ gravity: new Vec3(0, 0, -GRAVITY) });
  world.broadphase = new NaiveBroadphase();
  (world.solver as GSSolver).iterations = 20;
  const touch = (one: Material, other: Material, friction: number, restitution: number) =>
    world.addContactMaterial(
      new ContactMaterial(one, other, {
        ...{ friction, restitution },
        ...{ contactEquationStiffness: 1e8, contactEquationRelaxation: 3 },
        frictionEquationStiffness: 1e8,
      }),
    );
  touch(DIE, FLOOR, 0.3, 0.35);
  // Smooth, so that nothing stays leaning on them.
  touch(DIE, EDGE, 0, 0.6);
  touch(DIE, DIE, 0, 0.4);
  const wall = (material: Material, at: [number, number, number], normal: Vec3) => {
    const body = new Body({ mass: 0, material, shape: new Plane() });
    body.position.set(...at);
    body.quaternion.setFromVectors(new Vec3(0, 0, 1), normal);
    world.addBody(body);
  };
  wall(FLOOR, [0, 0, 0], new Vec3(0, 0, 1));
  wall(EDGE, [0, 0, 0], new Vec3(1, 0, 0));
  wall(EDGE, [width, 0, 0], new Vec3(-1, 0, 0));
  wall(EDGE, [0, 0, 0], new Vec3(0, 1, 0));
  wall(EDGE, [0, depth, 0], new Vec3(0, -1, 0));
  return world;
}

/** The face that looks down the most, where it looks, and whether the die lies flat on it. */
function footing(kind: SolidKind, { position, quaternion }: Body) {
  const { faces, inradius } = solidOf(kind);
  const turn = new Quaternion(quaternion.x, quaternion.y, quaternion.z, quaternion.w);
  let face = 0;
  let normal = new Vector3(0, 0, 1);
  faces.forEach((one, index) => {
    const looks = one.normal.clone().applyQuaternion(turn);
    if (looks.z >= normal.z) return;
    face = index;
    normal = looks;
  });
  const isFlat = -normal.z > FLAT && position.z - inradius < ON_TABLE;
  return { face, normal, isFlat };
}

/**
 * Dice that came to lean on each other slide apart, and those on an edge tip over to the side
 * they already hang to. It happens while they still move, as part of how they roll.
 */
function helpToLieFlat(pieces: readonly Piece[], bodies: readonly Body[], waited: number): boolean {
  const footings = bodies.map((body, index) => footing(pieces[index]!.kind, body));
  if (footings.every(({ isFlat }) => isFlat)) return true;
  const pushes = bodies.map(() => new Vec3());
  bodies.forEach((body, index) => {
    const { isFlat, normal } = footings[index]!;
    if (isFlat) return;
    bodies.forEach((other, at) => {
      const reach =
        solidOf(pieces[index]!.kind).circumradius + solidOf(pieces[at]!.kind).circumradius;
      if (other === body || body.position.distanceTo(other.position) > reach + 0.1) return;
      const away = body.position.vsub(other.position);
      away.z = 0;
      if (away.normalize() < 1e-6) away.set(1, 0, 0);
      pushes[index] = pushes[index]!.vadd(away);
      pushes[at] = pushes[at]!.vsub(away);
    });
    const lever = new Vector3(normal.x, normal.y, normal.z).cross(new Vector3(0, 0, -1));
    const lean = lever.length();
    if (lean < 1e-4) return;
    const strength = 30 * Math.min(2, 1 + waited) * Math.min(1, lean * 20 + 0.2);
    lever.multiplyScalar(strength / lean);
    body.torque.vadd(new Vec3(lever.x, lever.y, lever.z), body.torque);
  });
  const strength = 30 * Math.min(3, 1 + 2 * waited);
  bodies.forEach((body, index) => {
    const push = pushes[index]!;
    if (push.normalize() > 0) body.force.vadd(push.scale(strength), body.force);
  });
  return false;
}

function attemptThrow(
  thrown: DiceThrow,
  pieces: readonly Piece[],
  table: TableSize,
  attempt: number,
): Recording {
  const world = makeTable(table);
  const bodies = launch(thrown, pieces, table, attempt).map((start, index) => {
    const body = new Body({
      ...{ mass: 1, material: DIE, shape: shapeOf(pieces[index]!.kind) },
      ...{ linearDamping: 0.1, angularDamping: 0.3 },
      position: new Vec3(start.position.x, start.position.y, start.position.z),
      velocity: new Vec3(start.velocity.x, start.velocity.y, start.velocity.z),
      angularVelocity: new Vec3(start.spin.x, start.spin.y, start.spin.z),
      quaternion: new PhysicsTurn(start.turn.x, start.turn.y, start.turn.z, start.turn.w),
    });
    world.addBody(body);
    return body;
  });

  const kept: number[] = [];
  const keep = () => {
    for (const { position, quaternion } of bodies) {
      kept.push(position.x, position.y, position.z);
      kept.push(quaternion.x, quaternion.y, quaternion.z, quaternion.w);
    }
  };
  keep();
  let still = 0;
  let waited = 0;
  for (let step = 1; step * STEP < LONGEST && still < STILL_STEPS; step += 1) {
    const isCalm = bodies.every(({ velocity }) => velocity.length() < CALM_SPEED);
    const isFlat = isCalm && helpToLieFlat(pieces, bodies, waited);
    if (isCalm && !isFlat) waited += STEP;
    world.step(STEP);
    const moves = bodies.some(
      ({ velocity, angularVelocity }) => velocity.length() > 0.2 || angularVelocity.length() > 0.25,
    );
    still = moves || !isFlat ? 0 : still + 1;
    if (step % KEPT_STEPS === 0) keep();
  }
  // The last moment counts, whichever step it was.
  keep();

  const frames = kept.length / NUMBERS_KEPT / bodies.length;
  const duration = (frames - 1) * STEP * KEPT_STEPS;
  const poses = Float32Array.from(kept);
  const poseIn = (die: number, frame: number): Pose => {
    const [x, y, z, qx, qy, qz, qw] = poses.subarray(
      (frame * bodies.length + die) * NUMBERS_KEPT,
    ) as unknown as [number, number, number, number, number, number, number];
    return { position: new Vector3(x, y, z), turn: new Quaternion(qx, qy, qz, qw) };
  };
  return {
    duration,
    liesOn: bodies.map((body, index) => footing(pieces[index]!.kind, body).face),
    settled: still === STILL_STEPS,
    poseAt: (die, time) => {
      const at = Math.min(frames - 1, Math.max(0, time / (STEP * KEPT_STEPS)));
      const frame = Math.min(frames - 2, Math.floor(at));
      const from = poseIn(die, frame);
      const to = poseIn(die, frame + 1);
      from.position.lerp(to.position, at - frame);
      from.turn.slerp(to.turn, at - frame);
      return from;
    },
  };
}

/**
 * Works out a throw to its end. In the rare one where a die would stay on top of another, it
 * is worked out again with a slightly different spin: nobody has seen it yet.
 */
export function simulate(thrown: DiceThrow, pieces: readonly Piece[], table: TableSize): Recording {
  let last = attemptThrow(thrown, pieces, table, 0);
  for (let attempt = 1; attempt < ATTEMPTS && !last.settled; attempt += 1) {
    last = attemptThrow(thrown, pieces, table, attempt);
  }
  return last;
}
