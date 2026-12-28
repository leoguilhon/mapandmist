import type { CoverBiome } from '@app/shared';
import { CORE_WIDTH, elevationAt, findPlaces, PALETTES, type Point } from './terrain.js';

type Rgb = readonly [number, number, number];

function rgb(hex: string): Rgb {
  const value = Number.parseInt(hex.slice(1), 16);
  return [value >> 16, (value >> 8) & 255, value & 255];
}

const mix = (a: number, b: number, amount: number) => a + (b - a) * amount;

/** Height steps between contour lines; every fourth line is drawn stronger. */
const LEVELS = 16;
/** Grid cells in one map unit. */
const GRID_CELLS = 9;
const MARKER = '#8fdcdc';

export interface MapDrawing {
  readonly biome: CoverBiome;
  readonly seed: number;
}

/** How map units land on the canvas: the core is centered and always fits. */
interface View {
  readonly width: number;
  readonly height: number;
  /** Pixels in one map unit. */
  readonly unit: number;
}

/** Draws a contour map that fills the canvas, at the canvas' own pixel size. */
export function drawMap(canvas: HTMLCanvasElement, { biome, seed }: MapDrawing): void {
  const context = canvas.getContext('2d');
  const { width, height } = canvas;
  if (!context || width === 0 || height === 0) return;
  const view = { width, height, unit: Math.min(height, width / CORE_WIDTH) };
  drawGround(context, view, { biome, seed });
  drawGrid(context, view);
  drawRoute(context, view, findPlaces(seed, PALETTES[biome].shore));
}

function drawGround(
  context: CanvasRenderingContext2D,
  { width, height, unit }: View,
  { biome, seed }: MapDrawing,
): void {
  const palette = PALETTES[biome];
  const [deep, shallow, low, high, line] = [
    rgb(palette.deep),
    rgb(palette.shallow),
    rgb(palette.low),
    rgb(palette.high),
    rgb(palette.line),
  ];

  // One extra column and row, to measure the slope at the far edges.
  const stride = width + 1;
  const field = new Float32Array(stride * (height + 1));
  for (let y = 0; y <= height; y += 1) {
    for (let x = 0; x <= width; x += 1) {
      field[y * stride + x] = elevationAt((x - width / 2) / unit, (y - height / 2) / unit, seed);
    }
  }

  const image = context.createImageData(width, height);
  const lineWidth = Math.max(0.8, unit / 420);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const index = y * stride + x;
      const here = field[index]!;
      const slopeX = field[index + 1]! - here;
      const slopeY = field[index + stride]! - here;
      const slope = Math.hypot(slopeX, slopeY);

      const ground = here >= palette.shore;
      const from = ground ? low : deep;
      const to = ground ? high : shallow;
      const range = ground
        ? (here - palette.shore) / (1 - palette.shore)
        : (here / palette.shore) ** 2;
      // Flat tints between lines, like a printed relief map, lit from the top left.
      const tint = Math.floor(range * 7) / 7;
      const light = ground
        ? 1 - Math.max(-0.22, Math.min(0.22, (slopeX + slopeY) * unit * 0.06))
        : 1;

      const level = here * LEVELS;
      const nearest = Math.round(level);
      const pixelsAway = Math.abs(level - nearest) / Math.max(slope * LEVELS, 1e-6);
      const strong = nearest % 4 === 0;
      const contour = Math.max(0, 1 - Math.max(0, pixelsAway - lineWidth * (strong ? 0.6 : 0.3)));
      const contourAlpha = contour * (strong ? 0.42 : 0.2) * (ground ? 1 : 0.5);

      const shoreAway = Math.abs(here - palette.shore) / Math.max(slope, 1e-6);
      const shoreAlpha = Math.max(0, 1 - Math.max(0, shoreAway - lineWidth * 0.8)) * 0.75;
      const alpha = Math.max(contourAlpha, shoreAlpha);

      const pixel = (y * width + x) * 4;
      for (let channel = 0; channel < 3; channel += 1) {
        const color = mix(from[channel]!, to[channel]!, tint) * light;
        image.data[pixel + channel] = mix(color, line[channel]!, alpha);
      }
      image.data[pixel + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
}

/** The square grid of a battle map. */
function drawGrid(context: CanvasRenderingContext2D, { width, height, unit }: View): void {
  const cell = unit / GRID_CELLS;
  context.beginPath();
  for (let x = (width / 2) % cell; x < width; x += cell) {
    context.moveTo(x, 0);
    context.lineTo(x, height);
  }
  for (let y = (height / 2) % cell; y < height; y += cell) {
    context.moveTo(0, y);
    context.lineTo(width, y);
  }
  context.strokeStyle = 'rgb(255 255 255 / 7%)';
  context.lineWidth = Math.max(1, unit / 700);
  context.stroke();
}

/** A dashed journey between the marked places, ending where the group stands now. */
function drawRoute(
  context: CanvasRenderingContext2D,
  { width, height, unit }: View,
  places: readonly Point[],
): void {
  const stops = places.map(({ x, y }) => ({ x: width / 2 + x * unit, y: height / 2 + y * unit }));
  const last = stops.at(-1);
  const first = stops[0];
  if (!first || !last) return;

  const size = unit / 100;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(first.x, first.y);
  stops.slice(1).forEach((stop, index) => {
    const start = stops[index]!;
    const bend = (index % 2 === 0 ? 1 : -1) * 0.18;
    context.quadraticCurveTo(
      (start.x + stop.x) / 2 + (stop.y - start.y) * bend,
      (start.y + stop.y) / 2 - (stop.x - start.x) * bend,
      stop.x,
      stop.y,
    );
  });
  context.setLineDash([size * 1.6, size * 2.2]);
  context.lineWidth = size * 0.7;
  context.strokeStyle = 'rgb(255 255 255 / 80%)';
  context.stroke();
  context.setLineDash([]);

  for (const { x, y } of stops.slice(0, -1)) {
    context.beginPath();
    context.arc(x, y, size * 1.3, 0, Math.PI * 2);
    context.fillStyle = '#ffffff';
    context.fill();
  }

  // The group's token.
  context.beginPath();
  context.arc(last.x, last.y, size * 3.4, 0, Math.PI * 2);
  context.fillStyle = 'rgb(15 20 24 / 85%)';
  context.fill();
  context.lineWidth = size * 1.1;
  context.strokeStyle = MARKER;
  context.stroke();
  context.beginPath();
  context.arc(last.x, last.y, size * 1.2, 0, Math.PI * 2);
  context.fillStyle = MARKER;
  context.fill();
}
