import type { CreatureType, School } from '@app/dnd5e';
import type { ItemSymbol } from '@app/shared';

/**
 * The symbols of the game, drawn for it: what stands for a creature, an item or a
 * spell that has no picture. They are plain shapes in one color, so the same ones
 * serve the page and the map.
 */

/** The side of the square every symbol is drawn in. */
export const SYMBOL_SIDE = 48;
/** How much of the color the soft layers take. */
export const SOFT = 0.45;

export interface Layer {
  /** An SVG path. Where two parts of one overlap there is a hole. */
  readonly d: string;
  /** Paler than the rest. */
  readonly soft?: boolean;
  /** Drawn as a line this wide instead of filled. */
  readonly line?: number;
  /** Turned by so many degrees around the middle. */
  readonly turn?: number;
}
export type Shape = readonly Layer[];

export type SymbolName = CreatureType | School | ItemSymbol;

const MIDDLE = SYMBOL_SIDE / 2;
const round = (value: number) => Math.round(value * 100) / 100;

const dot = (x: number, y: number, radius: number) => oval(x, y, radius, radius);

function oval(x: number, y: number, across: number, up: number, turn = 0): string {
  const angle = (turn * Math.PI) / 180;
  const dx = round(across * Math.cos(angle));
  const dy = round(across * Math.sin(angle));
  const arc = `a${across} ${up} ${turn} 1 0`;
  return `M${round(x - dx)} ${round(y - dy)}${arc} ${2 * dx} ${2 * dy}${arc} ${-2 * dx} ${-2 * dy}z`;
}

const bar = (x: number, y: number, width: number, height: number) =>
  `M${x} ${y}h${width}v${height}h${-width}z`;

/** A star with four points, as light is drawn. */
function spark(x: number, y: number, size: number): string {
  const waist = round(size * 0.22);
  const points = [
    [0, -size],
    [waist, -waist],
    [size, 0],
    [waist, waist],
    [0, size],
    [-waist, waist],
    [-size, 0],
    [-waist, -waist],
  ];
  return `M${points.map(([dx, dy]) => `${round(x + dx!)} ${round(y + dy!)}`).join('L')}z`;
}

/** Closes the right half of a shape, from the middle to the middle, with its reflection. */
function whole(half: string): string {
  const steps = [...half.matchAll(/([MLC])([^MLC]*)/g)].map(([, command, numbers]) => {
    const values = numbers!.trim().split(/\s+/).map(Number);
    const points = values.flatMap((value, index) =>
      index % 2 === 0 ? [[value, values[index + 1]!] as const] : [],
    );
    return { command: command!, points };
  });
  const back = steps
    .map(({ command, points }, index) => ({
      command,
      // The way back ends where the step began.
      points: [...points.slice(0, -1).reverse(), steps[index - 1]?.points.at(-1) ?? points[0]!],
    }))
    .slice(1)
    .reverse();
  const write = ({ command, points }: (typeof back)[number]) =>
    command + points.map(([x, y]) => `${round(SYMBOL_SIDE - x)} ${y}`).join(' ');
  return `${half}${back.map(write).join('')}z`;
}

/** The same path on the other side of the middle. Only for M, L, C and z, not for ovals. */
function reflected(path: string): string {
  return path.replace(
    /(-?[\d.]+)([ ,]+)(-?[\d.]+)/g,
    (_, x: string, gap: string, y: string) => `${round(SYMBOL_SIDE - Number(x))}${gap}${y}`,
  );
}
const both = (path: string) => path + reflected(path);

/** Corners in a full turn of a spiral, enough not to be seen. */
const SPIRAL_STEPS = 32;

function spiral(from: number, to: number, turns: number, start = 0): string {
  const steps = Math.round(turns * SPIRAL_STEPS);
  const points = Array.from({ length: steps + 1 }, (_, step) => {
    const radius = from + ((to - from) * step) / steps;
    const angle = start + (step / SPIRAL_STEPS) * 2 * Math.PI;
    return `${round(MIDDLE + radius * Math.cos(angle))} ${round(MIDDLE + radius * Math.sin(angle))}`;
  });
  return `M${points.join('L')}`;
}

/** Straight lines around a point, as light leaves something. */
function rays(
  x: number,
  y: number,
  [from, to]: readonly [number, number],
  degrees: readonly number[],
): string {
  return degrees
    .map((degree) => {
      const angle = (degree * Math.PI) / 180;
      const at = (radius: number) =>
        `${round(x + radius * Math.cos(angle))} ${round(y + radius * Math.sin(angle))}`;
      return `M${at(from)}L${at(to)}`;
    })
    .join('');
}

const arrow = (x: number, top: number, bottom: number) => [
  `M${x} ${top}L${x + 3.6} ${top + 9}L${x} ${top + 7}L${x - 3.6} ${top + 9}z`,
  bar(x - 1, top + 7, 2, bottom - top - 10),
  `M${x} ${bottom - 10}L${x + 3.4} ${bottom - 7}L${x + 3.4} ${bottom}L${x} ${bottom - 3}L${x - 3.4} ${bottom}L${x - 3.4} ${bottom - 7}z`,
];

export const SHAPES: Readonly<Record<SymbolName, Shape>> = {
  // Creatures

  aberration: [
    { d: dot(24, 18, 14) + dot(24, 18, 8.4) + dot(24, 18, 4.4) },
    {
      d: both('M20 33C21 38 15 39 16 45M13 29.5C12 35 6 34 5 41'),
      line: 3.6,
    },
    { d: 'M24 34C26 38 22 41 24 45', line: 3.6, soft: true },
  ],
  beast: [
    { d: whole('M24 24.5C30 24.5 37.5 31 37 37.5C36.5 43.5 29.5 42.5 24 41') },
    { d: oval(30, 13, 4.1, 6.4, 8) + oval(18, 13, 4.1, 6.4, -8) },
    { d: oval(39, 22, 3.6, 5.8, 24) + oval(9, 22, 3.6, 5.8, -24) },
  ],
  celestial: [
    { d: oval(24, 6.5, 8, 2.8), line: 2.6, soft: true },
    {
      d: both(
        'M28 21C32 14 38 10.5 46 10C46 15 44.5 18.5 41.5 21L43.5 21.5C42.5 26 40 29 36.5 30.5L38 31.5C36 35.5 32.5 38 28 38.5C27 33 27 26 28 21z',
      ),
    },
    { d: whole('M24 14L26 27L24 45') },
  ],
  construct: [
    {
      d:
        whole('M24 5L35 5L40 11L40 27L36 32L36 43L24 43') +
        bar(12.5, 16.5, 7.5, 5.5) +
        bar(28, 16.5, 7.5, 5.5) +
        bar(17, 30.5, 14, 2.4) +
        bar(17, 35.5, 14, 2.4),
    },
    { d: bar(3.5, 14, 3.5, 11) + bar(41, 14, 3.5, 11), soft: true },
  ],
  dragon: [
    {
      d:
        whole(
          'M24 13L28 12C34 11 38 8 41 2C44 10 42 16 36.5 19.5L44 21.5L37 27L38 32L33 33L30 41C28.5 44 26 45.5 24 45.5',
        ) +
        both('M27.5 25.5L34.5 21L33.5 27z') +
        both('M26 38.5L28.6 36.6L28 40z'),
    },
  ],
  elemental: [
    { d: oval(24, 9.5, 17, 5), line: 3.6 },
    { d: 'M10 19C15 24.5 32 24.5 38 18', line: 3.8, soft: true },
    { d: 'M14 27C19 32 30 32 35 26', line: 3.8 },
    { d: 'M20 35C23 38.5 29 38 32 34', line: 3.8, soft: true },
    { d: 'M25 42C26 44 29 43.5 30 41.5', line: 3.6 },
  ],
  fey: [
    { d: both('M26.5 24C27 13 35 5.5 45 6C47 17 41 26 30 26.5z' + 'M33 18L39 12L38.5 19z') },
    { d: both('M27 28.5C34 28 40 32 39.5 38.5C36 44.5 28.5 41 26.5 33z'), soft: true },
    { d: oval(24, 28, 1.7, 12) },
    { d: both('M24.6 17C25 11 27 7 30.5 4.5'), line: 1.8 },
  ],
  fiend: [
    {
      d:
        whole(
          'M24 17C28 17 31 17.5 33.5 19C38 16 40 11 38 3C46 10 47 21 39.5 26.5C39.5 35 33 42 24 46',
        ) +
        both('M26.5 29L35.5 24.5L34 31z') +
        'M16.5 35C21 37 27 37 31.5 35L29.5 40.5L27.5 38L24 38.8L20.5 38L18.5 40.5z',
    },
  ],
  giant: [
    {
      d:
        whole(
          'M24 3C28.5 3 30.5 6 30.3 10.5C38 10.5 43.5 15 44 23L43 34.5C42.5 38.5 37 38.5 36.6 34.5L36 25L34 29L35.5 45L27 45L25.5 34L24 34',
        ) + both('M25.6 9L29 7.6L28.4 10.4z'),
    },
    { d: both('M39.5 45L42.7 38.5L46 45z'), soft: true },
  ],
  humanoid: [
    {
      d:
        whole('M24 3C33 6 37 14 36 22C35.6 25.5 34.5 27.5 33 29.5C39.5 32 43 37 43.5 45L24 45') +
        whole('M24 11.5C29 13.5 31 17.5 30.5 22C30 26 27.5 29 24 30.5'),
    },
    { d: whole('M24 14.5C27.3 16 28.7 19 28.3 22C27.9 25 26.3 27 24 28.2'), soft: true },
  ],
  monstrosity: [
    {
      d:
        whole('M24 9L28 4L31.5 9.5L38 6L38.5 13.5L45 16L41.5 22C43 35 36 44 24 44') +
        both('M27.5 20L36 15.5L35 22z') +
        'M10.5 26L37.5 26L34.5 31.5L36 34L32 34.5L31 39L27 35.5L24 40L21 35.5L17 39L16 34.5L12 34L13.5 31.5z',
    },
    { d: 'M14 26L19 26L16.5 31zM21.5 26L26.5 26L24 31.5zM29 26L34 26L31.5 31z' },
  ],
  ooze: [
    {
      d:
        'M2.5 42.5C2.5 37.5 7 38 8 32C10 18 14 9.5 23.5 9.5C34 9.5 37 19 39 31C40 37.5 45.5 37 45.5 42.5C45.5 46 2.5 46 2.5 42.5z' +
        dot(18.5, 22, 4) +
        dot(27.5, 17.5, 2.2) +
        dot(29.5, 28.5, 3.4),
    },
    { d: dot(38.5, 11, 3) + dot(32.5, 4.5, 1.8) + dot(8, 15, 2.2), soft: true },
  ],
  plant: [
    { d: 'M24 45C24 36 24 30 25 23', line: 3.2 },
    { d: 'M23 28.5C12 30 5 22 4 9C10 15 17 21 23 28.5z' },
    { d: 'M4 9C16 8 25 15.5 23 28.5C17 21 10 15 4 9z', soft: true },
    { d: 'M26 34C25.5 23.5 33 16.5 44.5 17.5C38.5 22 32 27 26 34z', soft: true },
    { d: 'M44.5 17.5C44 28.5 36.5 35.5 26 34C32 27 38.5 22 44.5 17.5z' },
  ],
  undead: [
    {
      d:
        whole('M24 4C35 4 42 11.5 42 21C42 26 40 29.5 36.5 32L36.5 37L33 38L33 44L24 44') +
        both('M27.5 20C29 17 35.5 16.5 36.5 21C37 25 34 27.5 31 27C28 26.5 26.8 23.5 27.5 20z') +
        whole('M24 27.5L27 33.5L24 32.5') +
        bar(18.6, 38.5, 1.5, 5.5) +
        bar(23.25, 38.5, 1.5, 5.5) +
        bar(27.9, 38.5, 1.5, 5.5),
    },
  ],

  // Items

  sword: [
    { d: 'M24 -7L24 32L19.8 32L19.8 -1z', turn: 45 },
    { d: 'M24 -7L28.2 -1L28.2 32L24 32z', soft: true, turn: 45 },
    { d: 'M13 34.8L35 34.8', line: 4.2, turn: 45 },
    { d: 'M24 38L24 46', line: 3.6, turn: 45 },
    { d: dot(24, 50.5, 3.4), turn: 45 },
  ],
  bow: [
    { d: 'M9 6C13 9 17 5.5 23 8C33 12 37 17 40.5 25.5C42.5 31 39 35 42 39', line: 3.6 },
    { d: 'M9 6L42 39', line: 1.5, soft: true },
    { d: 'M9 39L37 11', line: 2.6 },
    { d: 'M44 4L40.5 16L32 7.5z' },
    { d: 'M13.5 34.5L12.5 41.5L5.5 44.5L3.5 42.5L6.5 35.5z' },
  ],
  cuirass: [
    {
      d:
        whole(
          'M24 12.5C28 12.5 31 9.5 31.5 3.5L38.5 5.5C37 11 37.5 16.5 42.5 20C41 25 38.5 27 38 30.5L24 33.5',
        ) +
        bar(23.2, 16, 1.6, 17) +
        dot(15.2, 9.5, 1.3) +
        dot(32.8, 9.5, 1.3),
    },
    { d: both('M25 35.8L38 33L38.5 37L25 40z') },
    { d: both('M25 42.2L39 39.2L41 44L25 47.4z'), soft: true },
  ],
  shield: [
    {
      d:
        whole('M24 2.5C30 6.5 36 8 43 8C43.5 27 37 39.5 24 46') +
        whole('M24 7.3C29 10 33.5 11.5 39 11.8C38.5 26.5 33.5 36 24 41.4'),
    },
    { d: 'M22.8 10.5L22.8 37.5C15.5 32.5 12 25 11.5 14.7C15.5 14 19.5 12.5 22.8 10.5z' },
    {
      d: 'M25.2 10.5L25.2 37.5C32.5 32.5 36 25 36.5 14.7C32.5 14 28.5 12.5 25.2 10.5z',
      soft: true,
    },
  ],
  ammunition: [
    { d: arrow(24, 2, 46)[0]! + arrow(12.5, 8, 42)[0]! + arrow(35.5, 8, 42)[0]! },
    { d: arrow(24, 2, 46)[1]! + arrow(12.5, 8, 42)[1]! + arrow(35.5, 8, 42)[1]! },
    { d: arrow(24, 2, 46)[2]! + arrow(12.5, 8, 42)[2]! + arrow(35.5, 8, 42)[2]! },
    { d: 'M9 23.5L39 23.5', line: 3.4, soft: true },
  ],
  gear: [
    { d: 'M18.5 9L18.5 6.5C18.5 2.8 29.5 2.8 29.5 6.5L29.5 9', line: 3 },
    {
      d: 'M11 24L11 20C11 12.5 16 9 24 9C32 9 37 12.5 37 20L37 24L28 24L28 21.5L20 21.5L20 24z',
    },
    {
      d:
        'M11 26.5L20 26.5L20 29.5L28 29.5L28 26.5L37 26.5L37 41C37 43.5 35.5 45 33 45L15 45C12.5 45 11 43.5 11 41z' +
        bar(16.5, 34, 15, 2.2),
    },
    {
      d: 'M8.5 27L8.5 42C5.5 42 4 40.5 4 38L4 31C4 28.5 5.5 27 8.5 27zM39.5 27L39.5 42C42.5 42 44 40.5 44 38L44 31C44 28.5 42.5 27 39.5 27z',
      soft: true,
    },
  ],
  tool: [
    {
      d: 'M20.5 -4L27.5 -4L27.5 17L25.5 20L25.5 27L22.5 27L22.5 20L20.5 17z',
      turn: 45,
      soft: true,
    },
    { d: 'M20.5 29L27.5 29L28.5 49C28.5 53 19.5 53 19.5 49z', turn: 45, soft: true },
    { d: 'M14 -4L32 -4L38 2.5L38 8L14 8z', turn: -45 },
    { d: 'M24 11L24 50', line: 5, turn: -45 },
  ],
  mount: [
    {
      d:
        whole(
          'M24 3C36.5 3 44 12 43 24C42.4 31.5 39.5 37.5 37.5 45.5L28 43C30.5 36 33.5 31 33.5 24C33.5 17 30 12.5 24 12.5',
        ) + both(nails([36, 13.5], [39, 21], [37.6, 29], [35, 36.5])),
    },
  ],
  potion: [
    { d: 'M19 3L29 3', line: 4.4 },
    {
      d:
        whole('M24 8L29.5 8L29.5 17C37 19.5 42 25.5 42 32C42 40.5 34.5 46 24 46') +
        whole('M24 11L26.5 11L26.5 19.2C34 21 38.8 26 38.8 32C38.8 38.5 33 42.8 24 42.8'),
    },
    {
      d:
        'M11.5 31C16 28 20 33.5 25 31.5C29 29.8 32 28.5 36.5 31C36.8 37 32 40.6 24 40.6C16 40.6 11.2 37 11.5 31z' +
        dot(20, 36, 1.7) +
        dot(28, 35, 2.3),
      soft: true,
    },
    { d: dot(26, 25.5, 1.8) + dot(21.5, 22, 1.2) },
  ],
  scroll: [
    { d: 'M9 7.5L39 7.5', line: 7 },
    { d: 'M9 40.5L39 40.5', line: 7 },
    { d: bar(11, 13, 26, 22), soft: true },
    { d: 'M16 18.5L32 18.5M16 24L32 24M16 29.5L26 29.5', line: 2.2 },
  ],
  ring: [
    { d: dot(24, 31, 15) + dot(24, 31, 10) },
    { d: 'M17 2.5L23 2.5L18.5 9.5L11.5 9.5zM31 2.5L25 2.5L29.5 9.5L36.5 9.5z', soft: true },
    { d: 'M24 3.5L27.5 9.5L20.5 9.5zM12.5 11.5L35.5 11.5L24 22z' },
  ],
  rod: [
    { d: dot(24, 1, 6), turn: 45 },
    {
      d: 'M15.5 6C12 -5 17.5 -9.5 24 -9.5C30.5 -9.5 36 -5 32.5 6',
      line: 2.8,
      turn: 45,
      soft: true,
    },
    { d: 'M18 11.5L30 11.5', line: 3.6, turn: 45 },
    { d: bar(21, 15, 6, 11) + bar(21, 30, 6, 10), turn: 45, soft: true },
    { d: 'M19.5 28L28.5 28M19.5 42L28.5 42', line: 3, turn: 45 },
    { d: 'M20.5 45.5L27.5 45.5L24 53z', turn: 45 },
  ],
  staff: [
    { d: 'M24 54L24 12C24 -2 40 -4 40 6C40 14 30.5 13 31.5 6', line: 4, turn: 45 },
    { d: 'M24 26L24 34', line: 7, turn: 45, soft: true },
    { d: spark(15, 13, 6) + spark(7, 24, 3.6), soft: true },
  ],
  wand: [
    { d: 'M22.3 12L25.7 12L26.6 34L21.4 34z', turn: 45 },
    { d: 'M21.2 36L26.8 36L27.4 52L20.6 52z', turn: 45, soft: true },
    { d: spark(36, 12, 9.5) },
    { d: spark(20, 9, 4.6) + spark(40, 28, 4.6), soft: true },
  ],
  wondrous: [
    { d: both('M31 20C37 16 40 10 40 2'), line: 2.6, soft: true },
    { d: dot(24, 30, 15) + spark(24, 30, 11) },
    { d: dot(24, 30, 2.4) },
  ],

  // Schools of magic

  abjuration: [
    { d: whole('M24 2.5C30 6.5 36 8 43 8C43.5 27 37 39.5 24 46'), line: 2.6, soft: true },
    {
      d: whole('M24 9.5C28 12 32.5 13.2 37 13.4C37 26 33 34.5 24 39.6') + spark(24, 23.5, 8.4),
    },
  ],
  conjuration: [
    { d: spiral(2, 20.5, 2.3, 0.4), line: 3.8 },
    { d: spark(41, 8, 5.4) + spark(7, 41, 4.4), soft: true },
  ],
  divination: [
    {
      d:
        whole('M24 17C33 17 40.5 23 45.5 30C40.5 37 33 43 24 43') +
        whole('M24 20.4C31 20.4 36.8 24.6 41 30C36.8 35.4 31 39.6 24 39.6'),
    },
    { d: dot(24, 30, 7.6) + dot(26.4, 27.6, 2.2) },
    { d: rays(24, 30, [18.5, 26], [-90, -122, -58]), line: 2.8, soft: true },
  ],
  enchantment: [
    {
      d: whole('M24 16C27 8.5 35 7 39.5 11.5C46 18.5 40 28 24 41') + spark(24, 22.5, 7),
    },
    { d: spark(41, 38, 5) + spark(7, 38, 5) + spark(24, 5.5, 3.6), soft: true },
  ],
  evocation: [
    { d: burst(24, 24, 22.5, 13, 9), soft: true },
    { d: 'M28 4L12 27L22 27L19 44L36 20L26 20z' },
  ],
  illusion: [
    {
      d: 'M23 7C17 7 11 8.5 6 6C4 22 9 38 23 44L23 36C19 35.5 16 33.5 14 30.5C17 31.5 20 32 23 32zM10 19C13 15.5 17.5 16 20 20C17 22 12.5 22 10 19z',
    },
    {
      d: 'M25 7C31 7 37 8.5 42 6C44 22 39 38 25 44L25 36C29 35.5 32 33.5 34 30.5C31 31.5 28 32 25 32zM38 19C35 15.5 30.5 16 28 20C31 22 35.5 22 38 19z',
      soft: true,
    },
  ],
  necromancy: [
    {
      d:
        'M24 3C34 3 39 10.5 39 21L41 45L34.5 40L29.5 45.5L24 40L18.5 45.5L13.5 40L7 45L9 21C9 10.5 14 3 24 3z' +
        both('M27 17.5C29 15 33.5 16 33.5 20C33.5 24 28.5 25 27 21.5z') +
        oval(24, 29.5, 2.8, 4),
    },
  ],
  transmutation: [
    { d: dot(24, 24, 20.5), line: 2.6, soft: true },
    { d: 'M24 6L40 33.5L8 33.5z', line: 3.4 },
    { d: dot(24, 24.8, 5.2) },
  ],
};

function nails(...points: readonly (readonly [number, number])[]): string {
  return points
    .map(([x, y]) => `M${x} ${y - 1.7}L${x + 1.2} ${y}L${x} ${y + 1.7}L${x - 1.2} ${y}z`)
    .join('');
}

/** A star with many points, for what explodes. */
function burst(x: number, y: number, far: number, near: number, points: number): string {
  const corners = Array.from({ length: points * 2 }, (_, index) => {
    const angle = (index / points) * Math.PI - Math.PI / 2;
    const radius = index % 2 === 0 ? far : near;
    return `${round(x + radius * Math.cos(angle))} ${round(y + radius * Math.sin(angle))}`;
  });
  return `M${corners.join('L')}z`;
}
