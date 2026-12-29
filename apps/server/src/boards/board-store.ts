import { Inject, Injectable } from '@nestjs/common';
import { changeHealth, Health, ItemStack, Purse, type HitPointChange } from '@app/dnd5e';
import { Fog, keepOnMap, type Grid, type Scene, type Token, type TokenInput } from '@app/shared';
import { Fight } from '../combat/fight.js';
import {
  Prisma,
  type Image,
  type Scene as SceneRow,
  type Token as TokenRow,
} from '../generated/prisma/client.js';
import { DATABASE, type Database } from '../store/database.js';
import { pictureIdOf } from './token-columns.js';

/** A scene with the id players get its map under while there is fog. */
export interface StoredScene {
  readonly scene: Scene;
  readonly veilId: string | null;
}

export interface StoredScenes {
  /** The scene the players see. */
  readonly activeId: string | null;
  readonly scenes: readonly StoredScene[];
}

const SCENE_ORDER: Prisma.SceneOrderByWithRelationInput[] = [
  { position: 'asc' },
  { createdAt: 'asc' },
  { id: 'asc' },
];

/** The scene as its game master sees it. */
export function sceneOf(row: SceneRow & { image: Image }): Scene {
  return {
    id: row.id,
    name: row.name,
    imageId: row.imageId,
    width: row.image.width,
    height: row.image.height,
    grid: {
      size: row.gridSize,
      offsetX: row.gridOffsetX,
      offsetY: row.gridOffsetY,
      visible: row.gridVisible,
      tone: row.gridTone as Grid['tone'],
    },
    fog: row.veilId === null ? null : Fog.parse(row.fogAreas),
  };
}

export function tokenOf(row: TokenRow): Token {
  return {
    id: row.id,
    name: row.name,
    x: row.x,
    y: row.y,
    size: row.size as TokenInput['size'],
    color: row.color as TokenInput['color'],
    symbol: row.symbol as TokenInput['symbol'],
    hidden: row.hidden,
    ownerId: row.ownerId,
    imageId: pictureIdOf(row),
    characterId: row.characterId,
    creatureId: row.creatureId ?? row.monsterId,
    health: row.health === null ? null : Health.parse(row.health),
    initiativeBonus: row.initiativeBonus,
    item: row.item === null ? null : ItemStack.parse(row.item),
    takeable: row.item === null ? null : row.takeable,
    coins: row.coins === null ? null : Purse.parse(row.coins),
    open: row.open,
    insideId: row.insideId,
  };
}

/** What a live table reads and writes. */
@Injectable()
export class BoardStore {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  /** In the order the game master gave them. */
  async scenes(campaignId: string): Promise<StoredScenes> {
    const campaign = await this.db.campaign.findUnique({
      where: { id: campaignId },
      include: { scenes: { include: { image: true }, orderBy: SCENE_ORDER } },
    });
    return {
      activeId: campaign?.activeSceneId ?? null,
      scenes: campaign?.scenes.map((row) => ({ scene: sceneOf(row), veilId: row.veilId })) ?? [],
    };
  }

  /** Oldest token first: newer ones are drawn on top. */
  async tokens(sceneId: string): Promise<Token[]> {
    const rows = await this.db.token.findMany({
      where: { sceneId },
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    });
    return rows.map(tokenOf);
  }

  async fight(sceneId: string): Promise<Fight | null> {
    const scene = await this.db.scene.findUnique({
      where: { id: sceneId },
      select: { fight: true },
    });
    return scene?.fight ? Fight.parse(scene.fight) : null;
  }

  /** The scene may have been deleted in the meantime. */
  async saveFight(sceneId: string, fight: Fight | null): Promise<void> {
    await this.db.scene.updateMany({
      where: { id: sceneId },
      data: { fight: fight ?? Prisma.DbNull },
    });
  }

  /** The token may have been deleted in the meantime. */
  async savePosition(id: string, x: number, y: number): Promise<void> {
    await this.db.token.updateMany({ where: { id }, data: { x, y } });
  }

  /** The token may have been deleted in the meantime, or hold nothing anymore. */
  async setOpen(id: string, open: boolean): Promise<void> {
    await this.db.token.updateMany({ where: { id, open: { not: null } }, data: { open } });
  }

  /** Changes the hit points a token has now; undefined when it has none of its own. */
  async changeHealth(id: string, change: HitPointChange): Promise<Health | undefined> {
    return this.db.$transaction(async (db) => {
      await db.$queryRaw`SELECT 1 FROM "Token" WHERE "id" = ${id}::uuid FOR UPDATE`;
      const row = await db.token.findUnique({ where: { id }, select: { health: true } });
      if (!row?.health) return undefined;
      const health = changeHealth(Health.parse(row.health), change);
      await db.token.update({ where: { id }, data: { health } });
      return health;
    });
  }
}

/** Pins are placed by their middle, tokens by their corner. */
export function middleOnMap(
  scene: Pick<Scene, 'width' | 'height' | 'grid'>,
  { x, y }: { readonly x: number; readonly y: number },
) {
  const corner = keepOnMap(scene, 1, { x: x - 0.5, y: y - 0.5 });
  return { x: corner.x + 0.5, y: corner.y + 0.5 };
}
