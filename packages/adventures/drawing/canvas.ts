import sharp from 'sharp';
import { rect } from './shapes.ts';

/** Pixels of a square of the grid. */
export const SQUARE = 80;
const PREVIEW_WIDTH = 720;

export interface MapDrawing {
  readonly columns: number;
  readonly rows: number;
  /** Everything between the ground and the light, in grid squares. */
  readonly draw: (canvas: Canvas) => void;
}

interface Texture {
  /** Cycles in a square: low for patches, high for grain. */
  readonly frequency: number | readonly [x: number, y: number];
  readonly octaves?: number;
  readonly color: string;
  /** How much of it is there, from 0 to 1. */
  readonly amount: number;
  readonly contrast?: number;
}

/**
 * An SVG document whose unit is a square of the grid. Everything here is drawn by
 * code, so a map can be changed and made again.
 */
export class Canvas {
  readonly columns: number;
  readonly rows: number;
  private readonly defs: string[] = [];
  private readonly body: string[] = [];
  private count = 0;

  constructor(columns: number, rows: number) {
    this.columns = columns;
    this.rows = rows;
  }

  add(...parts: string[]): void {
    this.body.push(...parts);
  }

  define(create: (id: string) => string): string {
    const id = `d${(this.count += 1)}`;
    this.defs.push(create(id));
    return id;
  }

  get everything(): string {
    return rect(0, 0, this.columns, this.rows);
  }

  /** Past the edges, so that what is drawn along the outline stays out of sight. */
  get beyond(): string {
    return rect(-3, -3, this.columns + 6, this.rows + 6);
  }

  gradient(stops: readonly (readonly [offset: number, color: string, opacity?: number])[]): string {
    const list = stops.map(([at, color, opacity = 1]) => stop(at, color, opacity)).join('');
    return `url(#${this.define((id) => `<radialGradient id="${id}">${list}</radialGradient>`)})`;
  }

  clip(path: string): string {
    return `url(#${this.define((id) => `<clipPath id="${id}"><path d="${path}"/></clipPath>`)})`;
  }

  /** Fills an outline and roughens it with noise. */
  ground(path: string, color: string, ...textures: Texture[]): void {
    this.add(`<path d="${path}" fill="${color}"/>`);
    this.roughen(path, ...textures);
  }

  roughen(path: string, ...textures: Texture[]): void {
    const clip = this.clip(path);
    for (const { frequency, octaves = 4, color, amount, contrast = 3 } of textures) {
      const [x, y] = typeof frequency === 'number' ? [frequency, frequency] : frequency;
      const [red, green, blue] = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16) / 255);
      // Noise is around one half; this turns it into how much of the color shows.
      const shift = 0.5 - contrast / 2;
      const filter = this.define(
        (id) =>
          `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
          `<feTurbulence type="fractalNoise" baseFrequency="${x / SQUARE} ${y / SQUARE}" numOctaves="${octaves}" seed="${this.count}"/>` +
          `<feColorMatrix values="0 0 0 0 ${red} 0 0 0 0 ${green} 0 0 0 0 ${blue} ${contrast} 0 0 0 ${shift}"/></filter>`,
      );
      // In pixels, which is what noise is made in.
      this.add(
        `<g clip-path="${clip}"><g transform="scale(${1 / SQUARE})" opacity="${amount}">` +
          `<rect width="${this.columns * SQUARE}" height="${this.rows * SQUARE}" filter="url(#${filter})"/></g></g>`,
      );
    }
  }

  /** Things that stand on the ground and shade it. */
  raised(parts: readonly string[], height = 0.12, opacity = 0.5): void {
    const filter = this.define(
      (id) =>
        `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${this.columns}" height="${this.rows}" color-interpolation-filters="sRGB">` +
        `<feGaussianBlur in="SourceAlpha" stdDeviation="${height * 0.7}" result="blur"/>` +
        `<feOffset in="blur" dx="${height * 0.8}" dy="${height * 1.2}" result="shade"/>` +
        `<feComponentTransfer in="shade" result="soft"><feFuncR type="linear" slope="0" intercept="0.03"/><feFuncG type="linear" slope="0" intercept="0.02"/><feFuncB type="linear" slope="0" intercept="0.05"/><feFuncA type="linear" slope="${opacity}"/></feComponentTransfer>` +
        `<feMerge><feMergeNode in="soft"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,
    );
    this.add(`<g filter="url(#${filter})">${parts.join('')}</g>`);
  }

  /** Darkens a floor along its walls. The outline may have several parts that touch. */
  sunken(path: string, depth = 0.5, opacity = 0.6): void {
    const blur = this.define(
      (id) =>
        `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${this.columns}" height="${this.rows}"><feGaussianBlur stdDeviation="${depth * 0.45}"/></filter>`,
    );
    const outside = this.define(
      (id) =>
        `<mask id="${id}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="${this.columns + 4}" height="${this.rows + 4}">` +
        `<path d="${rect(-2, -2, this.columns + 4, this.rows + 4)}" fill="#fff"/>` +
        `<path d="${path}" transform="translate(${depth * 0.15} ${depth * 0.35})"/></mask>`,
    );
    this.add(
      `<g clip-path="${this.clip(path)}"><g filter="url(#${blur})" opacity="${opacity}">` +
        `<path d="${rect(-2, -2, this.columns + 4, this.rows + 4)}" fill="#08060a" mask="url(#${outside})"/></g></g>`,
    );
  }

  /** Warm light around a point. */
  glow(x: number, y: number, radius: number, color = '#ffb45a', opacity = 0.5): void {
    const fill = this.gradient([
      [0, color, opacity],
      [0.35, color, opacity * 0.5],
      [1, color, 0],
    ]);
    this.add(
      `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" style="mix-blend-mode:screen"/>`,
    );
  }

  /** Darkness over everything, except around the lights. */
  darkness(
    color: string,
    opacity: number,
    lights: readonly (readonly [x: number, y: number, radius: number, strength?: number])[],
  ): void {
    const holes = lights
      .map(([x, y, radius, strength = 1]) => {
        const fill = this.gradient([
          [0, '#000000', strength],
          [0.45, '#000000', strength * 0.65],
          [1, '#000000', 0],
        ]);
        return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}"/>`;
      })
      .join('');
    const mask = this.define(
      (id) =>
        `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${this.columns}" height="${this.rows}"><path d="${this.everything}" fill="#fff"/>${holes}</mask>`,
    );
    this.add(
      `<path d="${this.everything}" fill="${color}" opacity="${opacity}" mask="url(#${mask})" style="mix-blend-mode:multiply"/>`,
    );
  }

  toString(): string {
    const [width, height] = [this.columns * SQUARE, this.rows * SQUARE];
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${this.columns} ${this.rows}">` +
      `<defs>${this.defs.join('')}</defs>${this.body.join('')}</svg>`
    );
  }
}

const stop = (at: number, color: string, opacity: number) =>
  `<stop offset="${at}" stop-color="${color}" stop-opacity="${opacity}"/>`;

/** Draws a map and writes it beside a small copy for the list of campaigns. */
export async function save({ columns, rows, draw }: MapDrawing, file: string): Promise<number> {
  const canvas = new Canvas(columns, rows);
  draw(canvas);
  const picture = sharp(Buffer.from(canvas.toString()), { unlimited: true }).flatten();
  const pixels = await picture.png({ compressionLevel: 1 }).toBuffer();
  const [{ size }] = await Promise.all([
    sharp(pixels).webp({ quality: 82, effort: 5 }).toFile(`${file}.webp`),
    sharp(pixels)
      .resize({ width: PREVIEW_WIDTH })
      .webp({ quality: 78, effort: 5 })
      .toFile(`${file}-small.webp`),
  ]);
  return size;
}
