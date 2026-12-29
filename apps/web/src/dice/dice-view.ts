import type { DiceThrow, ThrownRoll } from '@app/shared';
import { rolledDice, type RollResult } from '@app/dice';
import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
  type CanvasTexture,
  type Quaternion,
} from 'three';
import type { Point } from '../board/geometry.js';
import { GESTURE_MS, limit, speedOf, type Footprint } from './gesture.js';
import { colorsOf, NUMBER_FONT, pictureOf, shapeOf } from './paint.js';
import { showing } from './showing.js';
import { simulate, type Recording } from './simulate.js';
import { solidOf, type SolidKind } from './solids.js';
import {
  HAND_HEIGHT,
  keepOverTable,
  piecesOf,
  spotsInHand,
  turnsInHand,
  type Piece,
  type TableSize,
} from './throw.js';

export interface DiceListener {
  /** The dice left the hand; false when that reached nobody, and they go back to it. */
  readonly onThrow: (thrown: DiceThrow) => boolean;
  /** The dice of this message lie still, or will never be seen. */
  readonly onSettled: (messageId: string) => void;
}

interface Die {
  readonly piece: Piece;
  readonly mesh: Mesh<BufferGeometry, MeshStandardMaterial>;
}

/** Dice that wait on the table, or are held over it. */
interface Hand {
  readonly sides: readonly number[];
  readonly dice: readonly Die[];
  readonly seed: number;
  /** Where the pointer holds them; none while they lie there. */
  held: { x: number; y: number } | undefined;
  turned: number;
  /** Where the pointer was lately, to know how fast it moves. */
  trail: readonly Footprint[];
}

/** Dice that were thrown. */
interface Flight {
  readonly thrown: DiceThrow;
  readonly dice: readonly Die[];
  /** The table it was thrown on, which may have another size by now. */
  readonly table: TableSize;
  readonly recording: Recording;
  /** How far every die was from where the throw starts, which it makes up for in the air. */
  readonly gaps: readonly Vector3[];
  /** The message with the roll, and how it turns the dice; the thrower gets it a moment later. */
  answer: { id: string; turns: readonly Quaternion[]; kept: readonly boolean[] } | undefined;
  /** Seconds of the throw that were shown, and that went by since it was over. */
  clock: number;
  rested: number;
  isDone: boolean;
  timer: ReturnType<typeof setTimeout> | undefined;
}

const FIELD_OF_VIEW = 24;
/** How many pixels a unit of the table takes. */
const UNIT = { least: 26, most: 50 };
/** Between the walls of the table and the edges of its place, where tall dice would be cut off. */
const RIM = 0.6;
/** Where the dice wait, from the bottom of the table: above a panel that covers its lower half. */
const HOME_HEIGHT = { free: 0.46, covered: 0.68 };
/** Between the dice that wait beside each other. */
const WAITING_APART = 2.6;
/** What the bars at the top take from the page, in pixels; the dice wait below them. */
const BARS_HEIGHT = 200;
const GAP_SECONDS = 0.16;
/** How long the dice lie there to be read, and how long they take to go. */
const REST_SECONDS = 2.6;
const FADE_SECONDS = 0.4;
/** Without an answer for this long there will not be one. */
const PATIENCE_MS = 8000;

/**
 * The dice over the table. It draws them, lets a hand throw them and shows every throw; it
 * never knows a number before the server says it.
 */
export class DiceView {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 1, 200);
  private readonly lantern = new DirectionalLight('#ffe3b8', 2.3);
  private readonly floor = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ opacity: 0.42 }));
  private readonly shapes = new Map<SolidKind, BufferGeometry>();
  private readonly pictures = new Map<string, CanvasTexture>();
  private readonly watching: ResizeObserver;
  private table: TableSize = { width: 1, depth: 1 };
  private unit = UNIT.most;
  private home = HOME_HEIGHT.free;
  private hand: Hand | undefined;
  private flights: Flight[] = [];
  private frame: number | undefined;
  private before = 0;

  /** Throws when this browser cannot draw in three dimensions. */
  constructor(
    private readonly host: HTMLElement,
    private readonly listener: DiceListener,
    /** Someone who asked for less motion sees the dice only where they end up. */
    private readonly isStill: () => boolean,
  ) {
    this.renderer = new WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    this.renderer.shadowMap.enabled = true;
    this.renderer.domElement.setAttribute('aria-hidden', 'true');
    host.prepend(this.renderer.domElement);
    this.lantern.castShadow = true;
    this.lantern.shadow.mapSize.set(2048, 2048);
    this.lantern.shadow.radius = 5;
    this.lantern.shadow.normalBias = 0.03;
    this.floor.receiveShadow = true;
    this.scene.add(new HemisphereLight('#eef3f2', '#75695a', 1.7));
    this.scene.add(this.lantern, this.lantern.target, this.floor);
    this.watching = new ResizeObserver(() => this.fit());
    this.watching.observe(host);
    this.fit();
  }

  /** The numbers are painted once, so their font has to be there first. */
  static async prepare(): Promise<void> {
    // Without it they are painted with another font.
    await document.fonts.load(`700 48px ${NUMBER_FONT}`, '0123456789').catch(() => undefined);
  }

  destroy(): void {
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
    this.watching.disconnect();
    for (const { timer } of this.flights) clearTimeout(timer);
    for (const shape of this.shapes.values()) shape.dispose();
    for (const picture of this.pictures.values()) picture.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  /** The dice that wait to be thrown; the same ones stay where they are. */
  setHand(sides: readonly number[] | undefined): void {
    if (this.hand && sides?.join() === this.hand.sides.join()) return;
    if (this.hand) this.remove(this.hand.dice);
    this.hand = undefined;
    if (sides) {
      const [seed] = crypto.getRandomValues(new Uint32Array(1));
      this.hand = {
        ...{ sides, seed: seed!, dice: this.makeDice(piecesOf(sides)) },
        ...{ held: undefined, turned: 0, trail: [] },
      };
      this.placeHandle();
    }
    this.host.toggleAttribute('data-held', false);
    this.wake();
  }

  /** Whether something covers the lower half of the table. */
  setCovered(covered: boolean): void {
    this.home = covered ? HOME_HEIGHT.covered : HOME_HEIGHT.free;
    this.placeHandle();
    this.wake();
  }

  /** A pointer took the dice. */
  lift(at: Point, time: number): void {
    if (!this.hand) return;
    this.hand.trail = [];
    this.host.toggleAttribute('data-held', true);
    this.carry(at, time);
  }

  carry(at: Point, time: number): void {
    const { hand } = this;
    if (!hand) return;
    const point = this.overTable(at);
    hand.held = point;
    hand.trail = [
      ...hand.trail.filter((one) => time - one.at < 2 * GESTURE_MS),
      { ...point, at: time },
    ];
    this.wake();
  }

  /** The dice go back to where they waited. */
  putBack(): void {
    if (!this.hand) return;
    this.hand.held = undefined;
    this.hand.turned = 0;
    this.host.toggleAttribute('data-held', false);
    this.wake();
  }

  /** The pointer let go of the dice: how it moved until now is how they fly. */
  letGo(time: number): void {
    const { hand } = this;
    if (!hand?.held) return;
    const { width, depth } = this.table;
    const { x, y } = keepOverTable(hand.held, hand.dice.length, this.table);
    this.throwHand({
      ...{ seed: hand.seed, turned: hand.turned },
      ...{ x: limit(x / width, 0, 1), y: limit(y / depth, 0, 1) },
      ...speedOf(hand.trail, time),
    });
  }

  /** Throws the waiting dice for someone who uses the keyboard, or would rather not aim. */
  throwForMe(): boolean {
    if (!this.hand) return false;
    const angle = Math.PI * (0.15 + 0.7 * Math.random());
    const speed = 20 + 14 * Math.random();
    return this.throwHand({
      ...{ seed: this.hand.seed, turned: 4 + 12 * Math.random() },
      ...{ x: 0.5, y: this.home, twist: 12 * (Math.random() - 0.5) },
      ...{ vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed },
    });
  }

  /** Shows the throw of a roll, whether it began here or comes from someone else. */
  watch({ message, thrown }: ThrownRoll): void {
    const { id, content } = message;
    if (this.flights.some(({ answer }) => answer?.id === id)) return;
    if (content.kind !== 'roll') return this.listener.onSettled(id);
    const pieces = piecesOf(rolledDice(content.result).map(({ sides }) => sides));
    const mine = this.flights.find(
      (flight) => !flight.answer && flight.thrown.seed === thrown.seed,
    );
    // The sheet may have changed since the dice were picked up.
    const isSame = mine && namesOf(mine.dice.map(({ piece }) => piece)) === namesOf(pieces);
    if (mine && !isSame) this.end(mine);
    const flight = mine && isSame ? mine : this.start(thrown, this.makeDice(pieces));
    this.answer(flight, id, content.result);
  }

  /** The server did not roll what was thrown last: those dice are gone. */
  forget(): void {
    for (const flight of this.flights) if (!flight.answer) this.end(flight);
    this.wake();
  }

  private throwHand(thrown: DiceThrow): boolean {
    const { hand } = this;
    if (!hand) return false;
    if (!this.listener.onThrow(thrown)) {
      this.putBack();
      return false;
    }
    this.hand = undefined;
    this.host.toggleAttribute('data-held', false);
    const flight = this.start(thrown, hand.dice, true);
    flight.timer = setTimeout(() => this.end(flight), PATIENCE_MS);
    return true;
  }

  private start(thrown: DiceThrow, dice: readonly Die[], fromHand = false): Flight {
    // What lies there was read by now, and would be in the way.
    for (const other of this.flights) {
      if (other.isDone) other.rested = Math.max(other.rested, REST_SECONDS);
    }
    const recording = simulate(
      thrown,
      dice.map(({ piece }) => piece),
      this.table,
    );
    const flight: Flight = {
      ...{ thrown, dice, recording, answer: undefined, timer: undefined },
      table: this.table,
      gaps: dice.map(({ mesh }, index) =>
        fromHand ? mesh.position.clone().sub(recording.poseAt(index, 0).position) : new Vector3(),
      ),
      ...{ clock: 0, rested: 0, isDone: false },
    };
    this.flights.push(flight);
    this.wake();
    return flight;
  }

  private answer(flight: Flight, id: string, result: RollResult): void {
    const rolled = rolledDice(result);
    const pieces = flight.dice.map(({ piece }) => piece);
    clearTimeout(flight.timer);
    flight.answer = {
      id,
      turns: showing(pieces, flight.recording.liesOn, rolled),
      kept: pieces.map(({ die }) => rolled[die]!.kept),
    };
    // Pages in the background draw nothing, and the roll must not get lost there.
    const left = this.isStill() ? 0 : flight.recording.duration - flight.clock;
    flight.timer = setTimeout(() => this.settle(flight), (left + 1) * 1000);
    this.wake();
  }

  private settle(flight: Flight): void {
    if (flight.isDone || !flight.answer) return;
    flight.isDone = true;
    clearTimeout(flight.timer);
    flight.clock = flight.recording.duration;
    this.listener.onSettled(flight.answer.id);
    this.wake();
  }

  private end(flight: Flight): void {
    clearTimeout(flight.timer);
    this.remove(flight.dice);
    this.flights = this.flights.filter((other) => other !== flight);
    this.wake();
  }

  private makeDice(pieces: readonly Piece[]): readonly Die[] {
    let pairs = -1;
    return pieces.map((piece) => {
      if (piece.paint === 'tens') pairs += 1;
      const colors = colorsOf(piece, pairs);
      const key = `${piece.kind} ${piece.paint} ${colors.body}`;
      const picture = this.pictures.get(key) ?? pictureOf(piece, colors);
      this.pictures.set(key, picture);
      const shape = this.shapes.get(piece.kind) ?? shapeOf(piece.kind);
      this.shapes.set(piece.kind, shape);
      const material = new MeshStandardMaterial({
        map: picture,
        roughness: 0.42,
        transparent: true,
      });
      const mesh = new Mesh(shape, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
      return { piece, mesh };
    });
  }

  private remove(dice: readonly Die[]): void {
    for (const { mesh } of dice) {
      this.scene.remove(mesh);
      mesh.material.dispose();
    }
  }

  /** Makes the table as large as its place on the page. */
  private fit(): void {
    const { clientWidth, clientHeight } = this.host;
    const [wide, high] = [Math.max(1, clientWidth), Math.max(1, clientHeight)];
    this.unit = limit(Math.min(wide, high) / 10, UNIT.least, UNIT.most);
    const width = Math.max(1, wide / this.unit - 2 * RIM);
    const depth = Math.max(1, high / this.unit - 2 * RIM);
    this.table = { width, depth };
    this.renderer.setSize(wide, high);
    const distance = this.distance();
    this.camera.aspect = wide / high;
    this.camera.position.set(width / 2, depth / 2, distance);
    this.camera.near = Math.max(1, distance - 30);
    this.camera.far = distance + 5;
    this.camera.updateProjectionMatrix();
    this.floor.scale.set(width * 1.5, depth * 1.5, 1);
    this.floor.position.set(width / 2, depth / 2, 0);
    // From the upper left, like the light of the painted maps.
    this.lantern.target.position.set(width / 2, depth / 2, 0);
    this.lantern.position.set(width / 2 - 9, depth / 2 + 12, 24);
    const reach = Math.hypot(width, depth) / 2 + 4;
    Object.assign(this.lantern.shadow.camera, {
      ...{ left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 60 + reach },
    });
    this.lantern.shadow.camera.updateProjectionMatrix();
    this.placeHandle();
    this.wake();
  }

  private distance(): number {
    return (this.table.depth / 2 + RIM) / Math.tan((FIELD_OF_VIEW * Math.PI) / 360);
  }

  /** What a point of the window covers, as high as a hand holds the dice. */
  private overTable({ x, y }: Point): { x: number; y: number } {
    const { left, bottom } = this.host.getBoundingClientRect();
    const { width, depth } = this.table;
    const distance = this.distance();
    const nearer = (distance - HAND_HEIGHT) / distance;
    return {
      x: width / 2 + ((x - left) / this.unit - RIM - width / 2) * nearer,
      y: depth / 2 + ((bottom - y) / this.unit - RIM - depth / 2) * nearer,
    };
  }

  /** Where the dice wait, side by side in rows. */
  private waitingSpots(count: number) {
    const { width, depth } = this.table;
    const fit = Math.max(1, Math.floor(width / WAITING_APART));
    const columns = Math.min(count, fit, Math.ceil(Math.sqrt(count * 1.8)));
    const rows = Math.ceil(count / columns);
    const half = (rows * WAITING_APART) / 2;
    const highest = depth - BARS_HEIGHT / this.unit - half;
    const middle = Math.max(half, Math.min(depth * this.home, highest));
    const spots = Array.from({ length: count }, (_, index) => {
      const row = Math.floor(index / columns);
      const inRow = Math.min(columns, count - row * columns);
      return {
        x: width / 2 + ((index % columns) - (inRow - 1) / 2) * WAITING_APART,
        y: middle - (row - (rows - 1) / 2) * WAITING_APART,
      };
    });
    return { spots, columns, rows, middle };
  }

  /** The page puts what takes the dice, and what it says about them, around this place. */
  private placeHandle(): void {
    if (!this.hand) return;
    const { columns, rows, middle } = this.waitingSpots(this.hand.dice.length);
    const { style } = this.host;
    style.setProperty('--hand-bottom', `${(middle + RIM) * this.unit}px`);
    style.setProperty('--hand-width', `${(columns * WAITING_APART + 0.6) * this.unit}px`);
    style.setProperty('--hand-height', `${(rows * WAITING_APART + 0.6) * this.unit}px`);
  }

  private wake(): void {
    if (this.frame !== undefined) return;
    this.before = performance.now();
    this.frame = requestAnimationFrame((now) => this.draw(now));
  }

  private draw(now: number): void {
    this.frame = undefined;
    const seconds = Math.min(0.1, Math.max(0, now - this.before) / 1000);
    const handMoves = this.drawHand(seconds);
    for (const flight of [...this.flights]) this.drawFlight(flight, seconds);
    this.renderer.render(this.scene, this.camera);
    if (!handMoves && this.flights.length === 0) return;
    this.before = now;
    this.frame = requestAnimationFrame((next) => this.draw(next));
  }

  /** Returns whether there is more to come. */
  private drawHand(seconds: number): boolean {
    const { hand } = this;
    if (!hand) return false;
    const { dice, held, seed } = hand;
    if (held && !this.isStill()) {
      // They shake as much as the hand does, and slow down with it.
      const trail = hand.trail.filter(({ at }) => performance.now() - at < 2 * GESTURE_MS);
      const [first] = trail;
      const last = trail.at(-1);
      const way = first && last ? Math.hypot(last.x - first.x, last.y - first.y) : 0;
      const pace = way / Math.max(0.05, ((last?.at ?? 0) - (first?.at ?? 0)) / 1000);
      hand.turned = (hand.turned + seconds * Math.min(16, 4 + pace * 0.5)) % 10_000;
    }
    const turns = turnsInHand(
      dice.map(({ piece }) => piece),
      seed,
      hand.turned,
    );
    const waiting = this.waitingSpots(dice.length).spots;
    const inHand = spotsInHand(dice.length);
    const middle = held && keepOverTable(held, dice.length, this.table);
    let moves = middle !== undefined;
    dice.forEach(({ piece, mesh }, index) => {
      const spot = waiting[index]!;
      const goal = middle
        ? inHand[index]!.clone().add(new Vector3(middle.x, middle.y, HAND_HEIGHT))
        : new Vector3(spot.x, spot.y, solidOf(piece.kind).inradius);
      const isNew = mesh.position.lengthSq() === 0;
      if (isNew || this.isStill()) mesh.position.copy(goal);
      else mesh.position.lerp(goal, 1 - Math.exp(-20 * seconds));
      mesh.quaternion.copy(turns[index]!);
      if (mesh.position.distanceTo(goal) > 0.01) moves = true;
    });
    return moves;
  }

  private drawFlight(flight: Flight, seconds: number): void {
    const { recording, answer, dice, gaps } = flight;
    if (flight.isDone) {
      flight.rested += seconds;
      if (flight.rested > REST_SECONDS + FADE_SECONDS) return this.end(flight);
    } else if (this.isStill()) {
      if (!answer) return;
      flight.clock = recording.duration;
    } else {
      // Slower and slower until the number is known, long before the dice show it.
      const pace = answer ? 1 : limit((recording.duration * 0.6 - flight.clock) / 0.25, 0, 1);
      flight.clock = Math.min(recording.duration, flight.clock + seconds * pace);
    }
    if (answer && flight.clock >= recording.duration) this.settle(flight);
    const gone = limit((flight.rested - REST_SECONDS) / FADE_SECONDS, 0, 1);
    const gap = limit(1 - flight.clock / GAP_SECONDS, 0, 1);
    // Both stay in the middle of the page.
    const right = (this.table.width - flight.table.width) / 2;
    const up = (this.table.depth - flight.table.depth) / 2;
    dice.forEach(({ mesh }, index) => {
      const { position, turn } = recording.poseAt(index, flight.clock);
      mesh.position.copy(position).addScaledVector(gaps[index]!, gap);
      mesh.position.x += right;
      mesh.position.y += up;
      mesh.quaternion.copy(turn);
      if (answer) mesh.quaternion.multiply(answer.turns[index]!);
      const isDropped = flight.isDone && answer?.kept[index] === false;
      mesh.material.opacity = (isDropped ? 0.35 : 1) * (1 - gone);
      mesh.castShadow = gone === 0;
    });
  }
}

const namesOf = (pieces: readonly Piece[]) =>
  pieces.map(({ kind, paint }) => `${kind} ${paint}`).join();
