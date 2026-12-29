import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import {
  DEFAULT_LANGUAGE,
  fullHealth,
  hasCoins,
  resizeHealth,
  squaresOf,
  type Health,
  type Language,
  type Purse,
} from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import {
  addFogArea,
  Fog,
  faceOf,
  followLook,
  GRID_SIZE_MAX,
  GRID_SIZE_MIN,
  guessGridSize,
  keepOnMap,
  SCENES_MAX,
  TOKEN_COLORS,
  TOKENS_MAX,
  type CreatedItem,
  type CreatureTokenInput,
  type FogArea,
  type ItemTokenInput,
  type NewTokenInput,
  type SceneInput,
  type Token,
  type TokenInput,
  type TokenStackInput,
} from '@app/shared';
import { CharacterStore } from '../characters/character-store.js';
import { CreatureStore } from '../creatures/creature-store.js';
import { isInGroup } from '../campaigns/access.js';
import { Prisma, type Token as TokenRow } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { ImagesService } from '../images/images.service.js';
import { PictureStore } from '../pictures/picture-store.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { middleOnMap, sceneOf, tokenOf } from './board-store.js';
import { freeSpot } from './free-spot.js';
import { fitPicture } from './new-picture.js';
import {
  creatureColumns,
  isChest,
  itemColumns,
  pictureColumns,
  recounted,
} from './token-columns.js';
import { freeName, nextName } from './token-names.js';

/** Below this brightness a map is dark and gets light grid lines. */
const DARK_BELOW = 128;

/**
 * What the game master changes on the boards of a campaign. Callers check that
 * the person is the game master; the live table then tells everyone.
 */
@Injectable()
export class BoardsService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(ImagesService) private readonly images: ImagesService,
    @Inject(CharacterStore) private readonly characters: CharacterStore,
    @Inject(CreatureStore) private readonly creatures: CreatureStore,
    @Inject(PictureStore) private readonly pictures: PictureStore,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  /** A new scene is the last one, and stays private until the game master shows it. */
  async addScene(
    campaignId: string,
    { name, fileName }: { name: string; fileName: string },
    upload: Buffer,
  ): Promise<CreatedItem> {
    if ((await this.db.scene.count({ where: { campaignId } })) >= SCENES_MAX) {
      throw refuse('limit-reached');
    }
    const last = await this.db.scene.aggregate({
      where: { campaignId },
      _max: { position: true },
    });
    const scene = await this.images.store(upload, 'map', (image) => {
      const guess = guessGridSize(image.originalWidth, image.originalHeight, fileName);
      const size = (guess * image.row.width) / image.originalWidth;
      return this.db.scene.create({
        data: {
          name,
          position: (last._max.position ?? -1) + 1,
          gridSize: Math.min(GRID_SIZE_MAX, Math.max(GRID_SIZE_MIN, size)),
          gridTone: image.brightness < DARK_BELOW ? 'light' : 'dark',
          campaign: { connect: { id: campaignId } },
          image: { create: { ...image.row, campaignId } },
        },
      });
    });
    this.tables.refreshBoard(campaignId);
    return { id: scene.id };
  }

  async updateScene(
    campaignId: string,
    sceneId: string,
    { name, grid }: SceneInput,
  ): Promise<void> {
    const { count } = await this.db.scene.updateMany({
      where: { id: sceneId, campaignId },
      data: {
        name,
        gridSize: grid.size,
        // Moving the grid by a whole square changes nothing.
        gridOffsetX: grid.offsetX % grid.size,
        gridOffsetY: grid.offsetY % grid.size,
        gridVisible: grid.visible,
        gridTone: grid.tone,
      },
    });
    if (count === 0) throw refuse('not-found');
    this.tables.refreshBoard(campaignId);
  }

  /** Changes the picture under everything that is on a map, which stays on its squares. */
  async replaceImage(
    campaignId: string,
    sceneId: string,
    fileName: string,
    upload: Buffer,
  ): Promise<void> {
    // Before the picture is worked on.
    if (!(await this.db.scene.findFirst({ where: { id: sceneId, campaignId } }))) {
      throw refuse('not-found');
    }
    await this.images.store(upload, 'map', ({ row, originalWidth, originalHeight }) =>
      this.db.$transaction(async (db) => {
        await db.$queryRaw`SELECT 1 FROM "Scene" WHERE "id" = ${sceneId}::uuid FOR UPDATE`;
        const before = await db.scene.findFirst({
          where: { id: sceneId, campaignId },
          include: { image: true, tokens: true, pages: true },
        });
        if (!before) throw refuse('not-found');
        const { width, height } = row;
        const { fogAreas, ...grid } = fitPicture(sceneOf(before), Fog.parse(before.fogAreas), {
          ...{ fileName, originalWidth, originalHeight, width, height },
        });
        const after = await db.scene.update({
          where: { id: sceneId },
          data: {
            ...grid,
            fogAreas,
            // Players must not be served the map under the fog as it was.
            veilId: before.veilId && randomUUID(),
            image: { create: { ...row, campaignId } },
          },
          include: { image: true },
        });
        // A smaller map must not leave anything out of reach.
        for (const token of before.tokens.map(tokenOf)) {
          const place = keepOnMap(sceneOf(after), token.size, token);
          if (place.x === token.x && place.y === token.y) continue;
          await db.token.update({ where: { id: token.id }, data: place });
        }
        for (const page of before.pages) {
          await db.storyPage.update({
            where: { id: page.id },
            data: middleOnMap(sceneOf(after), page),
          });
        }
      }),
    );
    await this.images.removeUnused(campaignId);
    this.tables.refreshBoard(campaignId);
    this.tables.refreshStory(campaignId);
  }

  /** Refuses an order that misses a map, as when another one was sent in the meantime. */
  async orderScenes(campaignId: string, sceneIds: readonly string[]): Promise<void> {
    await this.db.$transaction(async (db) => {
      await db.$queryRaw`SELECT 1 FROM "Campaign" WHERE "id" = ${campaignId}::uuid FOR UPDATE`;
      const scenes = await db.scene.findMany({ where: { campaignId }, select: { id: true } });
      const named = new Set(sceneIds);
      const isWhole = named.size === sceneIds.length && named.size === scenes.length;
      if (!isWhole || scenes.some(({ id }) => !named.has(id))) throw refuse('invalid-request');
      for (const [position, id] of sceneIds.entries()) {
        await db.scene.update({ where: { id }, data: { position } });
      }
    });
    this.tables.refreshBoard(campaignId);
  }

  /** Covers a scene, or takes the fog away. What was revealed is kept for the next time. */
  async setFog(campaignId: string, sceneId: string, on: boolean): Promise<void> {
    const { count } = await this.db.scene.updateMany({
      where: { id: sceneId, campaignId },
      data: { veilId: on ? randomUUID() : null },
    });
    if (count === 0) throw refuse('not-found');
    this.tables.refreshBoard(campaignId);
  }

  async addFogArea(campaignId: string, sceneId: string, area: FogArea): Promise<void> {
    await this.changeFog(campaignId, sceneId, (fog) => {
      const next = addFogArea(fog, area);
      if (!next) throw refuse('fog-too-detailed');
      return next;
    });
  }

  /** Takes back the last area revealed or covered. */
  async undoFog(campaignId: string, sceneId: string): Promise<void> {
    await this.changeFog(campaignId, sceneId, (fog) => fog.slice(0, -1));
  }

  /** Reads and writes in one step, so areas drawn right after each other all count. */
  private async changeFog(
    campaignId: string,
    sceneId: string,
    change: (fog: Fog) => Fog,
  ): Promise<void> {
    await this.db.$transaction(async (db) => {
      await db.$queryRaw`SELECT 1 FROM "Scene" WHERE "id" = ${sceneId}::uuid FOR UPDATE`;
      const scene = await db.scene.findFirst({
        where: { id: sceneId, campaignId, veilId: { not: null } },
      });
      if (!scene) throw refuse('not-found');
      await db.scene.update({
        where: { id: sceneId },
        data: { fogAreas: [...change(Fog.parse(scene.fogAreas))], veilId: randomUUID() },
      });
    });
    this.tables.refreshBoard(campaignId);
  }

  async removeScene(campaignId: string, sceneId: string): Promise<void> {
    const { count } = await this.db.scene.deleteMany({ where: { id: sceneId, campaignId } });
    if (count === 0) throw refuse('not-found');
    await this.images.removeUnused(campaignId);
    this.tables.refreshBoard(campaignId);
    // The pages that happened there have no place anymore.
    this.tables.refreshStory(campaignId);
  }

  /** Shows a scene to the players. */
  async activateScene(campaignId: string, sceneId: string): Promise<void> {
    const scene = await this.db.scene.findFirst({ where: { id: sceneId, campaignId } });
    if (!scene) throw refuse('not-found');
    await this.db.campaign.update({
      where: { id: campaignId },
      data: { activeSceneId: sceneId },
    });
    this.tables.refreshBoard(campaignId);
  }

  async addToken(
    campaignId: string,
    sceneId: string,
    { x, y, ...input }: NewTokenInput,
  ): Promise<CreatedItem> {
    // What an item is comes from the compendium.
    if (input.takeable !== null || input.holds) throw refuse('invalid-request');
    await this.requireKnown(campaignId, input);
    const { creatureId, maxHitPoints, takeable: _item, holds: _holds, ...data } = input;
    const health = maxHitPoints === null ? null : fullHealth(maxHitPoints);
    return this.createToken(
      campaignId,
      sceneId,
      {
        ...data,
        ...creatureColumns(creatureId),
        ...pictureColumns(await this.lookOf(campaignId, { ...input, item: null })),
        health: jsonOf(health),
      },
      { x, y },
    );
  }

  /**
   * One more of a creature on the map: named after it, with its picture, size and hit
   * points, and the color and symbol of the last one of its kind. While the creature has
   * no picture, it is the one of that token. A monster of the SRD gets its name in the
   * language of who puts it there.
   */
  async addCreature(
    campaignId: string,
    sceneId: string,
    { creatureId, hidden, x, y }: CreatureTokenInput,
    language: Language,
  ): Promise<CreatedItem> {
    const creature = await this.creatures.find(campaignId, creatureId, language);
    if (!creature) throw refuse('not-found');
    const kind = creatureColumns(creatureId);
    const [scene, last, look] = await Promise.all([
      this.db.scene.findFirst({
        where: { id: sceneId, campaignId },
        include: { image: true, tokens: true },
      }),
      this.db.token.findFirst({
        where: { ...kind, scene: { campaignId } },
        orderBy: { createdAt: 'desc' },
      }),
      this.pictures.ofCreature(campaignId, creatureId),
    ]);
    if (!scene) throw refuse('not-found');
    const others = scene.tokens.map(tokenOf);
    const size = squaresOf(creature.statBlock.size);
    return this.createToken(
      campaignId,
      sceneId,
      {
        ...kind,
        name: freeName(
          creature.name,
          others.map(({ name }) => name),
        ),
        size,
        color: last?.color ?? TOKEN_COLORS[0],
        symbol: last ? last.symbol : creature.statBlock.type,
        ...pictureColumns(look ?? last?.imageId ?? null),
        hidden,
        health: fullHealth(creature.statBlock.hitPoints),
      },
      freeSpot(sceneOf(scene), size, { x, y }, others.filter(isOnMap)),
    );
  }

  /**
   * Items on the map or in something that lies there, for a character to take. Like what characters have, they are a copy:
   * the campaign's item can change or go away. One of the SRD gets its name in the
   * language of who puts it there.
   */
  async addItem(
    campaignId: string,
    sceneId: string,
    { item: stack, insideId, hidden, x, y }: ItemTokenInput,
    language: Language,
  ): Promise<CreatedItem> {
    const { pictureId, basedOn, quantity } = stack;
    const item =
      typeof stack.item === 'string' ? SRD_CATALOG[language].item(stack.item) : stack.item;
    if (!item) throw refuse('not-found');
    // A copy brings along the picture of an item, and no other image of the campaign.
    const isKnown =
      (!pictureId || (await this.pictures.showsItem(campaignId, pictureId))) &&
      (!basedOn || SRD_CATALOG[DEFAULT_LANGUAGE].item(basedOn));
    if (!isKnown) throw refuse('invalid-request');
    const scene = await this.db.scene.findFirst({
      where: { id: sceneId, campaignId },
      include: { image: true, tokens: true },
    });
    if (!scene) throw refuse('not-found');
    const others = scene.tokens.map(tokenOf);
    const container = others.find(({ id, open }) => id === insideId && open !== null);
    if (insideId && !container) throw refuse('invalid-request');
    return this.createToken(
      campaignId,
      sceneId,
      {
        ...itemColumns(item, quantity, await this.pictures.ofStack(campaignId, stack)),
        ...{ hidden, insideId, item: stack },
        // One thing that holds others is never in another.
        open: !container && isChest(stack) ? false : null,
      },
      container ?? freeSpot(sceneOf(scene), 1, { x, y }, others.filter(isOnMap)),
    );
  }

  /** Puts an item of the map in another one, or takes it out to a place beside that. */
  async putInside(campaignId: string, tokenId: string, insideId: string | null): Promise<void> {
    const token = await this.findToken(campaignId, tokenId);
    if (!token.item || (insideId && token.open !== null)) throw refuse('invalid-request');
    const scene = await this.db.scene.findUniqueOrThrow({
      where: { id: token.sceneId },
      include: { image: true, tokens: true },
    });
    const others = scene.tokens.map(tokenOf);
    if (insideId) {
      if (!others.some(({ id, open }) => id === insideId && open !== null)) {
        throw refuse('invalid-request');
      }
      // From now on it shows when that one is open.
      await this.db.token.update({ where: { id: tokenId }, data: { insideId, hidden: false } });
    } else {
      const container = others.find(({ id }) => id === token.insideId);
      if (!container) return;
      const spot = freeSpot(sceneOf(scene), token.size, container, others.filter(isOnMap));
      // What the players did not know about stays a secret.
      const hidden = token.hidden || container.hidden || !container.open;
      await this.db.token.update({
        where: { id: tokenId },
        data: { ...keepOnMap(sceneOf(scene), token.size, spot), insideId: null, hidden },
      });
    }
    this.tables.refreshBoard(campaignId);
  }

  /**
   * The same token again and unhurt, right beside the first, with the next number in its name.
   * Items need none: nobody has to tell them apart. One that holds others brings them along.
   */
  async duplicateToken(campaignId: string, tokenId: string): Promise<CreatedItem> {
    const token = await this.findToken(campaignId, tokenId);
    const { sceneId, size, color, hidden, ownerId, imageId, characterId, initiativeBonus } = token;
    const { symbol, creatureId, health, item, takeable, coins, open, insideId } = token;
    const contents = await this.db.token.findMany({ where: { insideId: tokenId } });
    const siblings = await this.db.token.findMany({ where: { sceneId }, select: { name: true } });
    const name = item
      ? token.name
      : nextName(
          token.name,
          siblings.map((sibling) => sibling.name),
        );
    return this.createToken(
      campaignId,
      sceneId,
      {
        name,
        size,
        color,
        symbol,
        hidden,
        ownerId,
        characterId,
        initiativeBonus,
        ...creatureColumns(creatureId),
        ...pictureColumns(imageId),
        health: jsonOf(health && fullHealth(health.maximum)),
        ...(item && { item, takeable: takeable ?? true, open, insideId }),
        ...(coins && { coins }),
        ...(contents.length > 0 && {
          contents: { createMany: { data: contents.map(copyOf) } },
        }),
      },
      { x: token.x + size, y: token.y },
      contents.length + 1,
    );
  }

  async updateToken(campaignId: string, tokenId: string, input: TokenInput): Promise<void> {
    await this.requireKnown(campaignId, input);
    const { creatureId, maxHitPoints, takeable, holds, ...data } = input;
    // Someone may be taking damage right now.
    await this.db.$transaction(async (db) => {
      await db.$queryRaw`SELECT 1 FROM "Token" WHERE "id" = ${tokenId}::uuid FOR UPDATE`;
      const row = await db.token.findFirst({ where: { id: tokenId, scene: { campaignId } } });
      if (!row) throw refuse('not-found');
      const token = tokenOf(row);
      // A creature does not become an item, nor the other way around.
      if ((token.item === null) !== (takeable === null)) throw refuse('invalid-request');
      // Nor does it lose what it holds, or hold something while it lies in another.
      const isStuck = holds
        ? token.insideId !== null
        : token.open !== null && (await db.token.count({ where: { insideId: tokenId } })) > 0;
      if (isStuck) throw refuse('invalid-request');
      const { health } = token;
      const resized =
        maxHitPoints === null
          ? null
          : health
            ? resizeHealth(health, maxHitPoints)
            : fullHealth(maxHitPoints);
      const isSame = token.characterId === input.characterId && token.creatureId === creatureId;
      const shown = isSame
        ? token.imageId
        : followLook(
            token.imageId,
            await this.lookOf(campaignId, token),
            await this.lookOf(campaignId, { ...input, item: null }),
          );
      await db.token.update({
        where: { id: tokenId },
        data: {
          ...data,
          ...creatureColumns(creatureId),
          ...pictureColumns(shown),
          health: jsonOf(resized),
          open: holds ? (token.open ?? false) : null,
          ...(takeable !== null && { takeable }),
        },
      });
    });
    await this.images.removeUnused(campaignId);
    this.tables.refreshBoard(campaignId);
  }

  async setTokenImage(campaignId: string, tokenId: string, upload: Buffer): Promise<void> {
    await this.findToken(campaignId, tokenId);
    await this.images.store(upload, 'token', (image) =>
      this.db.token.update({
        where: { id: tokenId },
        data: { image: { create: { ...image.row, campaignId } }, artwork: null },
      }),
    );
    await this.images.removeUnused(campaignId);
    this.tables.refreshBoard(campaignId);
  }

  /**
   * A token of a character goes back to showing their face. One of a creature or an item
   * is left with its symbol, which is how the game master hides what it is.
   */
  async removeTokenImage(campaignId: string, tokenId: string): Promise<void> {
    const { characterId } = await this.findToken(campaignId, tokenId);
    await this.showPicture(campaignId, tokenId, await this.faceOf(campaignId, characterId));
  }

  /** The token shows again what its creature or item looks like. */
  async showOriginal(campaignId: string, tokenId: string): Promise<void> {
    const { creatureId, item } = await this.findToken(campaignId, tokenId);
    const look =
      (creatureId ?? item) &&
      (await this.lookOf(campaignId, { characterId: null, creatureId, item }));
    if (!look) throw refuse('invalid-request');
    await this.showPicture(campaignId, tokenId, look);
  }

  /** Changes how many there are of an item on the map, and what is noted about it. */
  async setTokenStack(
    campaignId: string,
    tokenId: string,
    { quantity, note }: TokenStackInput,
  ): Promise<void> {
    const { item, name } = await this.findToken(campaignId, tokenId);
    if (!item) throw refuse('invalid-request');
    await this.db.token.updateMany({
      where: { id: tokenId },
      data: {
        item: { ...item, quantity, note },
        // A name that says how many there are goes on telling the truth.
        name: recounted(name, item.quantity, quantity),
      },
    });
    this.tables.refreshBoard(campaignId);
  }

  /** Puts coins with an item of the map, in place of the ones it had. */
  async setTokenCoins(campaignId: string, tokenId: string, coins: Purse): Promise<void> {
    const { item } = await this.findToken(campaignId, tokenId);
    if (!item) throw refuse('invalid-request');
    await this.db.token.updateMany({
      where: { id: tokenId },
      data: { coins: hasCoins(coins) ? coins : Prisma.DbNull },
    });
    this.tables.refreshBoard(campaignId);
  }

  /** What it holds goes away with it. */
  async removeToken(campaignId: string, tokenId: string): Promise<void> {
    await this.findToken(campaignId, tokenId);
    await this.db.token.deleteMany({ where: { id: tokenId } });
    await this.images.removeUnused(campaignId);
    this.tables.refreshBoard(campaignId);
  }

  private async createToken(
    campaignId: string,
    sceneId: string,
    data: Omit<Prisma.TokenUncheckedCreateInput, 'sceneId' | 'x' | 'y'>,
    position: { readonly x: number; readonly y: number },
    /** With the ones it holds. */
    count = 1,
  ): Promise<CreatedItem> {
    const scene = await this.db.scene.findFirst({
      where: { id: sceneId, campaignId },
      include: { image: true, _count: { select: { tokens: true } } },
    });
    if (!scene) throw refuse('not-found');
    if (scene._count.tokens + count > TOKENS_MAX) throw refuse('limit-reached');
    const { id } = await this.db.token.create({
      data: {
        ...data,
        ...keepOnMap(sceneOf(scene), data.size as TokenInput['size'], position),
        sceneId,
      },
    });
    this.tables.refreshBoard(campaignId);
    return { id };
  }

  private async showPicture(campaignId: string, tokenId: string, id: string | null) {
    await this.db.token.updateMany({ where: { id: tokenId }, data: pictureColumns(id) });
    await this.images.removeUnused(campaignId);
    this.tables.refreshBoard(campaignId);
  }

  private async faceOf(campaignId: string, characterId: string | null): Promise<string | null> {
    return characterId === null
      ? null
      : faceOf(await this.characters.find(campaignId, characterId));
  }

  /** The picture of what a token is, which it shows unless it has its own. */
  private async lookOf(
    campaignId: string,
    { characterId, creatureId, item }: Pick<Token, 'characterId' | 'creatureId' | 'item'>,
  ): Promise<string | null> {
    if (item) return this.pictures.ofStack(campaignId, item);
    return creatureId === null
      ? this.faceOf(campaignId, characterId)
      : this.pictures.ofCreature(campaignId, creatureId);
  }

  private async findToken(campaignId: string, tokenId: string) {
    const row = await this.db.token.findFirst({ where: { id: tokenId, scene: { campaignId } } });
    if (!row) throw refuse('not-found');
    return { ...tokenOf(row), sceneId: row.sceneId };
  }

  /** Only people of the campaign can own a token, and only its sheets and creatures fit one. */
  private async requireKnown(
    campaignId: string,
    { ownerId, characterId, creatureId, maxHitPoints, takeable, holds }: TokenInput,
  ): Promise<void> {
    // Only an item holds others.
    if (holds && takeable === null) throw refuse('invalid-request');
    // Nobody plays an item.
    if (takeable !== null && (ownerId ?? characterId ?? creatureId ?? maxHitPoints) !== null) {
      throw refuse('invalid-request');
    }
    // The hit points of a character are on the sheet.
    if (characterId && (creatureId || maxHitPoints !== null)) throw refuse('invalid-request');
    const [owner, character, creature] = await Promise.all([
      ownerId && isInGroup(this.db, ownerId, campaignId),
      characterId && this.db.character.findFirst({ where: { id: characterId, campaignId } }),
      creatureId && this.creatures.find(campaignId, creatureId),
    ]);
    if ((ownerId && !owner) || (characterId && !character) || (creatureId && !creature)) {
      throw refuse('invalid-request');
    }
  }
}

const isOnMap = ({ insideId }: Token) => insideId === null;

/** What a chest holds, for another one just like it. */
function copyOf({ id: _id, insideId: _insideId, createdAt: _createdAt, ...row }: TokenRow) {
  const { health, item, coins, ...rest } = row;
  return { ...rest, health: json(health), item: json(item), coins: json(coins) };
}

/** As the database takes what it gave. */
const json = (value: Prisma.JsonValue) => value ?? Prisma.DbNull;

function jsonOf(health: Health | null) {
  return health ?? Prisma.DbNull;
}
