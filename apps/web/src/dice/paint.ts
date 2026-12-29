import {
  BufferGeometry,
  CanvasTexture,
  Float32BufferAttribute,
  SRGBColorSpace,
  Vector3,
} from 'three';
import { marksOf, solidOf, type Face, type Mark, type Solid, type SolidKind } from './solids.js';
import { paintOf, type Piece } from './throw.js';

/** What the dice look like: their rounded edges, their color and the numbers on them. */

export const NUMBER_FONT = "'Oxanium Variable', system-ui, sans-serif";
const CELL = 192;
/** Of the width of a cell; keeps the colors of its neighbors out when it is drawn small. */
const CELL_MARGIN = 1.12;
const BEVEL = 0.055;
/** The size of the numbers, in units of the table. */
const NUMBER_SIZE: Record<SolidKind, number> = {
  d4: 0.72,
  d6: 1.1,
  d8: 0.82,
  d10: 0.66,
  d12: 0.78,
  d20: 0.56,
};

export interface Colors {
  readonly body: string;
  readonly ink: string;
}

const DARK_INK = '#2b2117';
const LIGHT_INK = '#f6efdf';
/** The soft colors of the site, so that a d8 is told from a d10 at a glance. */
const BODY: Record<SolidKind, string> = {
  d4: '#bdc98f',
  d6: '#ebe0c8',
  d8: '#a4cbca',
  d10: '#c1b6dd',
  d12: '#dcac93',
  d20: '#e8c080',
};
/** Each d100 has its own color, dark for the tens and light for the units; never the one of a d10. */
const PAIRS = [
  ['#2f6064', '#a4cbca'],
  ['#5b6833', '#c5d09b'],
  ['#7c4c37', '#dcac93'],
  ['#7b5b28', '#e8c080'],
  ['#4a5154', '#ebe0c8'],
  ['#73414c', '#dfaab0'],
] as const;

/** `pair` counts the d100 of a roll. */
export function colorsOf({ kind, paint }: Piece, pair: number): Colors {
  if (paint === 'numbers') return { body: BODY[kind], ink: DARK_INK };
  const [tens, units] = PAIRS[pair % PAIRS.length]!;
  return paint === 'tens' ? { body: tens, ink: LIGHT_INK } : { body: units, ink: DARK_INK };
}

const columnsOf = ({ faces }: Solid) => Math.ceil(Math.sqrt(faces.length + 1));

/** The directions of a cell of the picture on its face. */
function cellFrame({ normal, center, corners }: Face, solid: Solid, mark: Mark) {
  const up = mark.up;
  const right = up.clone().cross(normal);
  const radius = Math.max(...corners.map((corner) => solid.corners[corner]!.distanceTo(center)));
  const place = (at: Vector3) => {
    const from = at.clone().sub(center);
    return { x: from.dot(right), y: from.dot(up) };
  };
  return { up, right, place, scale: CELL / (2 * radius * CELL_MARGIN) };
}

/** A die with slightly rounded edges, whose flat sides are where the physics has them. */
export function shapeOf(kind: SolidKind): BufferGeometry {
  const solid = solidOf(kind);
  const { corners, faces } = solid;
  const marks = marksOf(solid);
  const columns = columnsOf(solid);
  const size = columns * CELL;
  const positions: number[] = [];
  const normals: number[] = [];
  const pictures: number[] = [];

  /** The corners of every face, a little inside it. */
  const inner = faces.map(({ corners: around }) =>
    around.map((corner, index) => {
      const at = corners[corner]!;
      const to = (step: number) =>
        corners[around[(index + step + around.length) % around.length]!]!.clone()
          .sub(at)
          .normalize();
      const [before, after] = [to(-1), to(1)];
      const half = before.angleTo(after) / 2;
      return before
        .add(after)
        .normalize()
        .multiplyScalar(BEVEL / Math.sin(half))
        .add(at);
    }),
  );
  const innerOf = (face: number, corner: number) =>
    inner[face]![faces[face]!.corners.indexOf(corner)]!;

  function add(at: Vector3, normal: Vector3, u: number, v: number) {
    positions.push(at.x, at.y, at.z);
    normals.push(normal.x, normal.y, normal.z);
    pictures.push(u / size, 1 - v / size);
  }
  /** Fills a flat area with triangles from its first corner. */
  function fill<Corner>(around: readonly Corner[], put: (corner: Corner) => void) {
    for (let index = 1; index < around.length - 1; index += 1) {
      put(around[0]!);
      put(around[index]!);
      put(around[index + 1]!);
    }
  }
  /** The last cell has no number: edges and corners take its color. */
  const plain = {
    x: ((faces.length % columns) + 0.5) * CELL,
    y: (Math.floor(faces.length / columns) + 0.5) * CELL,
  };
  /** Its normals are the ones of the faces it joins, which makes it look round. */
  const joint = ([face, corner]: readonly [number, number]) =>
    add(innerOf(face, corner), faces[face]!.normal, plain.x, plain.y);

  faces.forEach((face, index) => {
    const mark = marks.find((one) => one.face === index)!;
    const { place, scale } = cellFrame(face, solid, mark);
    fill(inner[index]!, (at) => {
      const { x, y } = place(at);
      const left = ((index % columns) + 0.5) * CELL;
      const top = (Math.floor(index / columns) + 0.5) * CELL;
      add(at, face.normal, left + x * scale, top - y * scale);
    });
    face.corners.forEach((corner, at) => {
      const next = face.corners[(at + 1) % face.corners.length]!;
      const other = faces.findIndex(
        (one, position) =>
          position !== index && one.corners.includes(corner) && one.corners.includes(next),
      );
      // Every edge belongs to two faces and is drawn once.
      if (other < index) return;
      fill(
        [
          [index, next],
          [index, corner],
          [other, corner],
          [other, next],
        ] as const,
        joint,
      );
    });
  });

  corners.forEach((at, corner) => {
    const outwards = at.clone().normalize();
    const aside = Math.abs(outwards.z) < 0.7 ? new Vector3(0, 0, 1) : new Vector3(1, 0, 0);
    const right = aside.cross(outwards).normalize();
    const up = outwards.clone().cross(right);
    const angle = (face: number) => {
      const { normal } = faces[face]!;
      return Math.atan2(normal.dot(up), normal.dot(right));
    };
    const around = faces
      .flatMap((face, index) => (face.corners.includes(corner) ? [index] : []))
      .sort((a, b) => angle(a) - angle(b));
    fill(
      around.map((face) => [face, corner] as const),
      joint,
    );
  });

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(pictures, 2));
  return geometry;
}

/** The color of a die with its numbers, one cell for each face. */
export function pictureOf(piece: Pick<Piece, 'kind' | 'paint'>, colors: Colors): CanvasTexture {
  const solid = solidOf(piece.kind);
  const columns = columnsOf(solid);
  const canvas = document.createElement('canvas');
  canvas.width = columns * CELL;
  canvas.height = columns * CELL;
  const context = canvas.getContext('2d')!;
  context.fillStyle = colors.body;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const texts = paintOf(piece);
  const marks = marksOf(solid);
  // Only where there is a 9 can a 6 be taken for one.
  const isAmbiguous = (text: string) => (text === '6' || text === '9') && texts.includes('9');

  solid.faces.forEach((face, index) => {
    const onFace = marks.filter((mark) => mark.face === index);
    const { up, right, place, scale } = cellFrame(face, solid, onFace[0]!);
    context.save();
    context.translate(((index % columns) + 0.5) * CELL, (Math.floor(index / columns) + 0.5) * CELL);
    // A little lighter in the middle, like something held many times.
    const shine = context.createRadialGradient(0, 0, 0, 0, 0, CELL * 0.55);
    shine.addColorStop(0, 'rgb(255 255 255 / 16%)');
    shine.addColorStop(1, 'rgb(0 0 0 / 7%)');
    context.fillStyle = shine;
    context.fillRect(-CELL / 2, -CELL / 2, CELL, CELL);
    context.fillStyle = colors.ink;
    context.textAlign = 'center';
    const height = NUMBER_SIZE[piece.kind] * scale;
    context.font = `700 ${height}px ${NUMBER_FONT}`;
    for (const mark of onFace) {
      const text = texts[mark.place]!;
      const { x, y } = place(mark.at);
      context.save();
      context.translate(x * scale, -y * scale);
      context.rotate(Math.atan2(mark.up.dot(right), mark.up.dot(up)));
      const { actualBoundingBoxAscent: ascent, actualBoundingBoxDescent: descent } =
        context.measureText(text);
      const lift = isAmbiguous(text) ? height * 0.07 : 0;
      context.fillText(text, 0, (ascent - descent) / 2 - lift);
      if (lift) {
        const width = height * 0.46;
        context.fillRect(-width / 2, ascent / 2 + height * 0.06, width, height * 0.09);
      }
      context.restore();
    }
    context.restore();
  });
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
