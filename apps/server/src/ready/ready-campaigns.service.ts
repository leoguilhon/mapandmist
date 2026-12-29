import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { Inject, Injectable } from '@nestjs/common';
import {
  READY_CAMPAIGNS,
  type Area,
  type ReadyCampaign,
  type ReadyLoot,
  type ReadyScene,
  type ReadyToken,
  type ReadyTreasure,
} from '@app/adventures';
import { HERO_ARTWORK, HERO_FACE } from '@app/artwork/heroes';
import { ITEM_ARTWORK } from '@app/artwork/items';
import { STORY_ITEM_ARTWORK } from '@app/artwork/story-items';
import {
  DEFAULT_LANGUAGE,
  emptyPurse,
  fullHealth,
  squaresOf,
  type ItemStack,
  type Language,
} from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import { findMonster } from '@app/dnd5e/monsters';
import {
  rectangle,
  TOKEN_COLORS,
  TOKEN_NAME_MAX,
  type CampaignDetail,
  type FogArea,
  type ReadyCampaignSummary,
} from '@app/shared';
import { itemColumns, pictureColumns } from '../boards/token-columns.js';
import { freeName } from '../boards/token-names.js';
import { CampaignsService } from '../campaigns/campaigns.service.js';
import type { Prisma } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { ImagesService, type StoredImage } from '../images/images.service.js';
import { artworkOfStack } from '../pictures/picture-store.js';
import { DATABASE, type Database } from '../store/database.js';
import { sheetAndState } from './ready-character.js';

/** Injection token of the folder with the maps of the ready campaigns. */
export const READY_MAPS_FOLDER = Symbol('READY_MAPS_FOLDER');

/** The campaigns that come ready to play, and how one becomes a campaign of someone. */
@Injectable()
export class ReadyCampaignsService {
  private readonly folder: string;

  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(READY_MAPS_FOLDER) folder: string,
    @Inject(ImagesService) private readonly images: ImagesService,
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
  ) {
    this.folder = resolve(folder);
  }

  list(language: Language): ReadyCampaignSummary[] {
    return READY_CAMPAIGNS[language].map(summaryOf);
  }

  /** Where to find the small picture of a map, to look at before choosing. */
  locateMap(readyId: string, sceneId: string): { root: string; name: string } {
    const { id, scenes } = this.find(readyId);
    if (!scenes.some((scene) => scene.id === sceneId)) throw refuse('not-found');
    return { root: join(this.folder, id), name: `${sceneId}-small.webp` };
  }

  /**
   * Makes a new campaign with a copy of everything, in the language it was started in. From then on the two have
   * nothing to do with each other: a new version of the ready one changes no game.
   */
  async start(userId: string, readyId: string, language: Language): Promise<CampaignDetail> {
    const ready = this.find(readyId, language);
    const maps = await Promise.all(
      ready.scenes.map(({ id }) => readFile(join(this.folder, ready.id, `${id}.webp`))),
    );
    // What a player may change is theirs from the start, unlike what creatures look like.
    const portraits = await Promise.all(
      ready.characters.map(
        ({ look }) => HERO_ARTWORK[look] && this.images.read(HERO_ARTWORK[look]),
      ),
    );
    // Like a picture the game master gives to an item, which goes along with it.
    const drawn = await Promise.all(
      drawnItems(ready).map(({ id }) => this.images.read(STORY_ITEM_ARTWORK[id]!)),
    );
    const campaignId = await this.images.storeAll(
      [
        ...maps.map((upload) => ({ upload, shape: 'map' as const })),
        ...drawn.map((upload) => ({ upload, shape: 'whole' as const })),
        ...portraits.flatMap((upload) =>
          upload
            ? [
                { upload, shape: 'whole' as const },
                { upload, shape: HERO_FACE },
              ]
            : [],
        ),
      ],
      (images) => this.create(userId, ready, images, language),
    );
    return this.campaigns.get(userId, campaignId);
  }

  private find(id: string, language = DEFAULT_LANGUAGE): ReadyCampaign {
    const ready = READY_CAMPAIGNS[language].find((campaign) => campaign.id === id);
    if (!ready) throw refuse('not-found');
    return ready;
  }

  private async create(
    userId: string,
    ready: ReadyCampaign,
    images: readonly StoredImage[],
    language: Language,
  ): Promise<string> {
    const campaignId = randomUUID();
    const creatures = ready.creatures.map((creature) => ({ ...creature, rowId: randomUUID() }));
    const scenes = ready.scenes.map((scene, index) => ({
      scene,
      rowId: randomUUID(),
      image: images[index]!.row,
    }));
    /** After the maps, one for each item that was drawn for the campaign. */
    const drawn = new Map(
      drawnItems(ready).map(({ id }, index) => [id, images[scenes.length + index]!.row.id]),
    );
    const items = ready.items.map((own) => ({
      ...{ ...own, rowId: randomUUID(), pictureId: drawn.get(own.id) },
    }));
    /** At last the whole picture and the face of whoever has one. */
    const faces = images.slice(scenes.length + drawn.size).map(({ row }) => row.id);
    const characters = ready.characters.map((character) => {
      const [portraitId, faceId] = HERO_ARTWORK[character.look] ? faces.splice(0, 2) : [];
      return { ...character, id: randomUUID(), portraitId, faceId };
    });
    /** Lists are read by time of creation, which is one and the same for all of this. */
    const start = Date.now();
    const at = (step: number) => new Date(start + step);

    const tokens = scenes.flatMap(({ scene, rowId }) => {
      const party = characters.flatMap(({ id, name, color, faceId }, index) => {
        const square = scene.party[index];
        if (!square) return [];
        const [x, y] = square;
        return {
          ...{ name: name.slice(0, TOKEN_NAME_MAX), size: 1, color, x, y, characterId: id },
          imageId: faceId,
        };
      });
      return [
        ...creatureTokens(scene, creatures, language),
        ...treasureTokens(scene, items, language),
        ...party,
      ].map((token, index) => ({ ...token, sceneId: rowId, createdAt: at(index) }));
    });

    await this.db.$transaction([
      this.db.campaign.create({
        data: {
          id: campaignId,
          name: ready.name,
          description: ready.description,
          system: 'dnd5e',
          coverBiome: ready.coverBiome,
          coverSeed: ready.coverSeed,
          authorId: userId,
        },
      }),
      this.db.image.createMany({ data: images.map(({ row }) => ({ ...row, campaignId })) }),
      this.db.scene.createMany({
        data: scenes.map(({ scene, rowId, image }, index) => ({
          id: rowId,
          campaignId,
          name: scene.name,
          imageId: image.id,
          gridSize: image.width / scene.columns,
          gridTone: scene.gridTone,
          ...(scene.revealed && {
            veilId: randomUUID(),
            fogAreas: fogOf(scene, image.width / scene.columns),
          }),
          position: index,
        })),
      }),
      this.db.creature.createMany({
        data: creatures.map(({ rowId, id, name, statBlock }) => ({
          id: rowId,
          campaignId,
          name,
          statBlock,
          artwork: id,
        })),
      }),
      this.db.item.createMany({
        data: items.map(({ rowId, item, basedOn }) => ({
          ...{ id: rowId, campaignId, name: item.name, item, basedOn },
        })),
      }),
      this.db.picture.createMany({
        data: items.flatMap(({ rowId, pictureId: imageId }) =>
          imageId ? [{ campaignId, kind: 'items' as const, subjectId: rowId, imageId }] : [],
        ),
      }),
      this.db.character.createMany({
        data: characters.map((character) => {
          const { id, name, portraitId, faceId } = character;
          return {
            ...{ id, campaignId, name, offered: true, ...sheetAndState(character) },
            ...(portraitId && { portraitId, faceId, faceCrop: HERO_FACE }),
          };
        }),
      }),
      this.db.token.createMany({ data: tokens }),
      this.db.storyPage.createMany({
        data: ready.pages.map(({ chapter, title, text, place }, position) => {
          const scene = place && scenes.find((one) => one.scene.id === place.scene);
          return {
            ...{ campaignId, chapter, title, text, position },
            ...(place && scene && { sceneId: scene.rowId, x: place.at[0], y: place.at[1] }),
          };
        }),
      }),
    ]);
    return campaignId;
  }
}

/** Its own items that nothing in the SRD looks like. */
const drawnItems = ({ items }: ReadyCampaign) => items.filter(({ id }) => STORY_ITEM_ARTWORK[id]);

function summaryOf(ready: ReadyCampaign): ReadyCampaignSummary {
  const { id, name, summary, coverBiome, coverSeed, levels, players, sessions } = ready;
  return {
    ...{ id, name, summary, coverBiome, coverSeed, levels, players, sessions },
    chapters: [...new Set(ready.pages.map(({ chapter }) => chapter))],
    maps: ready.scenes.map((scene) => ({ id: scene.id, name: scene.name })),
    pageCount: ready.pages.length,
    characters: ready.characters.map((character) => character.name),
  };
}

type TokenRow = Omit<Prisma.TokenCreateManyInput, 'sceneId'>;

/** Named and sized after what they are, with all of their hit points. */
function creatureTokens(
  { tokens }: ReadyScene,
  creatures: readonly (ReadyCampaign['creatures'][number] & { readonly rowId: string })[],
  language: Language,
): TokenRow[] {
  const names: string[] = [];
  return tokens.map((token: ReadyToken) => {
    const { creature: id, name: ownName, hidden, disguise, look = id } = token;
    const [x, y] = token.at;
    const own = creatures.find((creature) => creature.id === id);
    const creature = own ?? findMonster(id, language);
    if (!creature) throw new Error(`Unknown creature in a ready campaign: ${id}`);
    const name = freeName(ownName ?? creature.name, names);
    names.push(name);
    return {
      name,
      size: squaresOf(creature.statBlock.size),
      color: own?.color ?? TOKEN_COLORS[0],
      symbol: disguise ? null : creature.statBlock.type,
      ...(disguise ? pictureColumns(ITEM_ARTWORK[disguise] ?? null) : { artwork: look }),
      ...{ x, y, hidden: hidden ?? false },
      ...(own ? { creatureId: own.rowId } : { monsterId: id }),
      health: fullHealth(creature.statBlock.hitPoints),
    };
  });
}

/** Each with the looks of what it is, and right after it what it holds. */
function treasureTokens(
  { treasure }: ReadyScene,
  items: readonly (ReadyCampaign['items'][number] & { readonly pictureId: string | undefined })[],
  language: Language,
): TokenRow[] {
  const tokenOf = (thing: ReadyLoot) => {
    const { item: id, name, quantity = 1, note = '', gold, hidden = false } = thing;
    const own = items.find((item) => item.id === id);
    const item = own?.item ?? SRD_CATALOG[language].item(id);
    if (!item) throw new Error(`Unknown item in a ready campaign: ${id}`);
    const stack: ItemStack = {
      ...{ item: own?.item ?? id, quantity, note },
      ...(own?.pictureId && { pictureId: own.pictureId }),
      ...(own?.basedOn && { basedOn: own.basedOn }),
    };
    return {
      ...itemColumns(item, quantity, stack.pictureId ?? artworkOfStack(stack)),
      ...(name && { name }),
      ...{ id: randomUUID(), hidden, item: stack },
      ...(gold && { coins: { ...emptyPurse(), gold } }),
    };
  };
  return treasure.flatMap((found: ReadyTreasure) => {
    const { at, size = 1, inside, open = false, locked = false } = found;
    const [x, y] = at;
    const token = tokenOf(found);
    return [
      { ...token, x, y, size, takeable: !locked, open: inside ? open : null },
      ...(inside ?? []).map((thing) => ({ ...tokenOf(thing), x, y, insideId: token.id })),
    ];
  });
}

/** Covered but for what is revealed, which in turn is covered in parts. */
function fogOf({ revealed = [], covered = [] }: ReadyScene, square: number): FogArea[] {
  return [
    ...revealed.map((area) => ({ reveals: true, points: outline(area, square) })),
    ...covered.map((area) => ({ reveals: false, points: outline(area, square) })),
  ];
}

const CIRCLE_CORNERS = 48;

/** In pixels of the picture. */
function outline(area: Area, square: number): FogArea['points'] {
  const pixel = (squares: number) => Math.round(squares * square);
  if (area.length === 4) {
    const [column, row, columns, rows] = area;
    return rectangle(pixel(column), pixel(row), pixel(column + columns), pixel(row + rows));
  }
  const [column, row, radius] = area;
  return Array.from({ length: CIRCLE_CORNERS }, (_, corner) => {
    const angle = (corner / CIRCLE_CORNERS) * 2 * Math.PI;
    return [pixel(column + radius * Math.cos(angle)), pixel(row + radius * Math.sin(angle))] as [
      number,
      number,
    ];
  });
}
