import {
  CREATURE_TYPES,
  HIT_POINTS_MAX,
  HitPointChange,
  ItemStack,
  QUANTITY_MAX,
  type Health,
  type Purse,
} from '@app/dnd5e';
import { z } from 'zod';
import { Sharers } from './character.js';
import type { Combat } from './combat.js';
import { CreatureId } from './creature.js';
import type { Fog } from './fog.js';
import { ITEM_SYMBOLS } from './item.js';

/**
 * The board of a table: a scene (a map image with a square grid) and the tokens
 * on it. Token positions are in grid squares from the grid's origin, so they
 * survive a change of the grid's size.
 */

export const SCENE_NAME_MAX = 60;
export const TOKEN_NAME_MAX = 40;
export const SCENES_MAX = 60;
export const TOKENS_MAX = 200;
/** Bounds of the initiative bonus of a token without a sheet. */
export const INITIATIVE_BONUS_MAX = 20;

/** Limits of an uploaded image. The server stores its own smaller copy. */
export const IMAGE_BYTES_MAX = 25 * 1024 * 1024;
/** A small file can hold a huge picture; larger ones are refused before being decoded. */
export const IMAGE_PIXELS_MAX = 150_000_000;
/** Longest side of a stored map: detailed when zoomed in, and still fine for phones. */
export const MAP_SIDE_MAX = 6144;
export const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'] as const;

export const GRID_SIZE_MIN = 8;
export const GRID_SIZE_MAX = 1024;
/** Whether grid lines are drawn light, for dark maps, or dark, for light ones. */
export const GRID_TONES = ['light', 'dark'] as const;

/** How many squares wide a token is. */
export const TOKEN_SIZES = [0.5, 1, 2, 3, 4] as const;
export type TokenSize = (typeof TOKEN_SIZES)[number];

/** Ring colors, told apart from each other and from most maps. */
export const TOKEN_COLORS = [
  '#ff7d5c',
  '#c5d88c',
  '#5cc8ff',
  '#ffd166',
  '#c79bff',
  '#ff8fc4',
  '#5fe0a5',
  '#e8ebe4',
] as const;

/** What a token without a picture can show instead of the initial of its name. */
export const TOKEN_SYMBOLS = [...CREATURE_TYPES, ...ITEM_SYMBOLS];
export type TokenSymbol = (typeof TOKEN_SYMBOLS)[number];

export const GridSchema = z.strictObject({
  /** Side of a square, in pixels of the map image. */
  size: z.number().min(GRID_SIZE_MIN).max(GRID_SIZE_MAX),
  /** Where the first square starts, in pixels of the map image; less than one square. */
  offsetX: z.number().min(0).max(GRID_SIZE_MAX),
  offsetY: z.number().min(0).max(GRID_SIZE_MAX),
  visible: z.boolean(),
  tone: z.enum(GRID_TONES),
});
export type Grid = z.infer<typeof GridSchema>;

export const SceneInput = z.strictObject({
  name: z.string().trim().min(1).max(SCENE_NAME_MAX),
  grid: GridSchema,
});
export type SceneInput = z.infer<typeof SceneInput>;

/** Every map of the campaign, in the order the game master wants them. */
export const SceneOrderInput = z.strictObject({ sceneIds: z.array(z.uuid()).max(SCENES_MAX) });
export type SceneOrderInput = z.infer<typeof SceneOrderInput>;

/** How many there are of an item on the map, and what is noted about it. */
export const TokenStackInput = ItemStack.pick({ quantity: true, note: true });
export type TokenStackInput = z.infer<typeof TokenStackInput>;

export const ActiveSceneInput = z.strictObject({ sceneId: z.uuid() });
export type ActiveSceneInput = z.infer<typeof ActiveSceneInput>;

export const TokenInput = z.strictObject({
  name: z.string().trim().min(1).max(TOKEN_NAME_MAX),
  size: z.literal(TOKEN_SIZES),
  color: z.enum(TOKEN_COLORS),
  /**
   * Null for the initial. Players see it, so it is its own choice and not read from the
   * creature or the item: a disguise would not last otherwise.
   */
  symbol: z.enum(TOKEN_SYMBOLS).nullable(),
  /** The player who may move it besides the game master. */
  ownerId: z.uuid().nullable(),
  /** Only the game master knows about a hidden token. */
  hidden: z.boolean(),
  /** The sheet it stands for. Players receive it only of the tokens that players play. */
  characterId: z.uuid().nullable(),
  /** What creature it is, instead of a character. Only the game master receives it. */
  creatureId: CreatureId.nullable(),
  /** Its own hit points; the ones of a character are on the sheet. */
  maxHitPoints: z.int().min(1).max(HIT_POINTS_MAX).nullable(),
  /** Added to its initiative when there is no sheet. Only the game master receives it. */
  initiativeBonus: z.int().min(-INITIATIVE_BONUS_MAX).max(INITIATIVE_BONUS_MAX),
  /**
   * Whether players may take the item it is; null for a token that is no item. One that is
   * has no owner, sheet, creature or hit points.
   */
  takeable: z.boolean().nullable(),
  /**
   * Whether the item it is holds others, like a chest: players open it instead of taking it,
   * and `takeable` says whether they may.
   */
  holds: z.boolean(),
});
export type TokenInput = z.infer<typeof TokenInput>;

const Position = { x: z.number(), y: z.number() };
export const NewTokenInput = TokenInput.extend(Position);
export type NewTokenInput = z.infer<typeof NewTokenInput>;

/** Puts a creature on the map, near a position; the rest comes from the creature. */
export const CreatureTokenInput = z.strictObject({
  creatureId: CreatureId,
  hidden: z.boolean(),
  ...Position,
});
export type CreatureTokenInput = z.infer<typeof CreatureTokenInput>;

/** Puts an item on the map, near a position; its name and looks come from the item. */
export const ItemTokenInput = z.strictObject({
  item: ItemStack,
  /** The token it lies in instead, such as a chest; the position does not matter then. */
  insideId: z.uuid().nullable(),
  hidden: z.boolean(),
  ...Position,
});
export type ItemTokenInput = z.infer<typeof ItemTokenInput>;

/** Puts an item of the map in another one, or with null back on the map beside it. */
export const InsideInput = z.strictObject({ insideId: z.uuid().nullable() });
export type InsideInput = z.infer<typeof InsideInput>;

export interface Token extends Omit<TokenInput, 'maxHitPoints' | 'holds'> {
  readonly id: string;
  /** Null without hit points of its own. Only the game master receives it. */
  readonly health: Health | null;
  /**
   * What lies there, for a token that is an item. Only the game master receives it: until
   * someone takes it, players know its name and its looks.
   */
  readonly item: ItemStack | null;
  /**
   * The coins that lie with an item. Players know only the ones in something open: the
   * others are a surprise for whoever takes the item.
   */
  readonly coins: Purse | null;
  /** Whether an item that holds others is open; null for a token that holds nothing. */
  readonly open: boolean | null;
  /**
   * The token it lies in, instead of on the map. Its position means nothing until it comes
   * out, and players receive it only while that one is open.
   */
  readonly insideId: string | null;
  /** The top left corner, in squares. */
  readonly x: number;
  readonly y: number;
  /** An uploaded picture or one of the platform; the id does not tell which creature it is. */
  readonly imageId: string | null;
}

export interface Scene {
  readonly id: string;
  readonly name: string;
  /** For players of a scene with fog, a picture with only what was revealed. */
  readonly imageId: string;
  /** Pixels of the map image. */
  readonly width: number;
  readonly height: number;
  readonly grid: Grid;
  /** Null without fog, and always for players: they receive what is left of the map. */
  readonly fog: Fog | null;
}

/** What one person sees on the table. */
export interface Board {
  readonly scene: Scene;
  readonly tokens: readonly Token[];
  /** The fight in this scene, if there is one. */
  readonly combat: Combat | null;
}

/** Every scene of a campaign; only the game master receives it. */
export interface SceneList {
  /** The scene the players see. */
  readonly activeId: string | null;
  readonly scenes: readonly Pick<Scene, 'id' | 'name' | 'imageId'>[];
}

export interface CreatedItem {
  readonly id: string;
}

/** Sent by the client while a token is dragged and once more when it is dropped. */
export const MoveMessage = z.strictObject({
  id: z.uuid(),
  ...Position,
  /** False while dragging. */
  done: z.boolean(),
});
export type MoveMessage = z.infer<typeof MoveMessage>;

/** Opens an item that holds others, or closes it, which only the game master does. */
export const OpenMessage = z.strictObject({ tokenId: z.uuid(), open: z.boolean() });
export type OpenMessage = z.infer<typeof OpenMessage>;

/** What is taken: the item itself or, of one that is open, all it holds or only its coins. */
export const TAKEN_PARTS = ['item', 'contents', 'coins'] as const;
export type TakenPart = (typeof TAKEN_PARTS)[number];

/** A character takes from the map: one of who asks or, for the game master, any. */
export const TakeMessage = z.strictObject({
  tokenId: z.uuid(),
  characterId: z.uuid(),
  part: z.enum(TAKEN_PARTS),
  /** Who shares the coins with them. */
  among: Sharers,
});
export type TakeMessage = z.infer<typeof TakeMessage>;

/** Where something goes that a character lets go of. */
export const DropGoal = z.union([
  /** On the map: within reach of their token or, for the game master, anywhere. */
  z.strictObject(Position),
  /** Into a chest or the like, or to the character a token stands for, in the same reach. */
  z.strictObject({ tokenId: z.uuid() }),
]);
export type DropGoal = z.infer<typeof DropGoal>;

/** A character lets go of something they carry. */
export const DropMessage = z.strictObject({
  characterId: z.uuid(),
  /** Which of their items, by its id on the sheet. */
  itemId: z.uuid(),
  /** Some of a stack, or all of it. */
  quantity: z.int().min(1).max(QUANTITY_MAX),
  /** Null for a free place beside their token. */
  to: DropGoal.nullable(),
});
export type DropMessage = z.infer<typeof DropMessage>;

/** The game master changes the hit points of a token. */
export const HealthMessage = z.strictObject({ tokenId: z.uuid(), change: HitPointChange });
export type HealthMessage = z.infer<typeof HealthMessage>;

export interface TokenMoved {
  readonly id: string;
  readonly x: number;
  readonly y: number;
}

/** The game master looks at a scene without showing it to the players; null follows them. */
export const ViewMessage = z.strictObject({ sceneId: z.uuid().nullable() });
export type ViewMessage = z.infer<typeof ViewMessage>;

/** Snaps a position to the grid; tokens smaller than a square also fit its quarters. */
export function snapToGrid(position: number, size: TokenSize): number {
  const step = size < 1 ? size : 1;
  return Math.round(position / step) * step;
}

/** Whether two tokens touch, also at a corner, or have less than a square between them. */
export function areBeside(
  a: Pick<Token, 'x' | 'y' | 'size'>,
  b: Pick<Token, 'x' | 'y' | 'size'>,
): boolean {
  const gap = (from: number, to: number) => Math.max(to - (from + a.size), from - (to + b.size));
  return Math.max(gap(a.x, b.x), gap(a.y, b.y)) < 1;
}

/** The nearest position that keeps the center of a token on the map. */
export function keepOnMap(
  { width, height, grid }: Pick<Scene, 'width' | 'height' | 'grid'>,
  size: TokenSize,
  { x, y }: { readonly x: number; readonly y: number },
): { x: number; y: number } {
  const clamp = (value: number, offset: number, length: number) =>
    Math.min(
      (length - offset) / grid.size - size / 2,
      Math.max(-offset / grid.size - size / 2, value),
    );
  return { x: clamp(x, grid.offsetX, width), y: clamp(y, grid.offsetY, height) };
}

/** Squares of the size most published maps are drawn with, most detailed first. */
const COMMON_SIZES = [140, 100, 70, 50];
const USUAL_COLUMNS = 30;

/** The square size that dimensions in the file name give, as in "Taverna 30x20.png". */
export function gridSizeIn(fileName: string, width: number, height: number): number | undefined {
  for (const [, columns, rows] of fileName.matchAll(/(\d{1,3})\s*[x×]\s*(\d{1,3})(?!\d)/gi)) {
    const size = width / Number(columns);
    const inRange = size >= GRID_SIZE_MIN && size <= GRID_SIZE_MAX;
    // Numbers that do not match the image's shape mean something else.
    if (inRange && Math.abs(height / size - Number(rows)) < 0.5) return size;
  }
  return undefined;
}

/**
 * A first guess of a map's square size in pixels: the one in the file name, else a common
 * size that divides the image evenly, else squares that make an ordinary map.
 */
export function guessGridSize(width: number, height: number, fileName: string): number {
  const written = gridSizeIn(fileName, width, height);
  if (written) return written;
  const common = COMMON_SIZES.find(
    (size) => width % size === 0 && height % size === 0 && width / size >= 8,
  );
  if (common) return common;
  const size = Math.round(Math.max(width, height) / USUAL_COLUMNS);
  return Math.min(GRID_SIZE_MAX, Math.max(GRID_SIZE_MIN, size));
}

/** A scene name from its file name, without the extension and the dimensions. */
export function sceneNameFrom(fileName: string): string {
  const name = fileName
    .replace(/\.[a-z0-9]{1,5}$/i, '')
    .replace(/[[(]?\d{1,3}\s*[x×]\s*\d{1,3}(?!\d)[\])]?/gi, ' ')
    .replace(/[_\s]+/g, ' ')
    .replace(/^[\s-]+|[\s-]+$/g, '');
  return name.slice(0, SCENE_NAME_MAX).trim();
}
