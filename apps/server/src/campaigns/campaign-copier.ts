import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client.js';
import { ImagesService } from '../images/images.service.js';
import { DATABASE, type Database } from '../store/database.js';

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g;

/**
 * Copies of what a game master prepared: maps, creatures, items, story and the characters
 * without a player. What the group added stays behind: their characters and tokens, the
 * chat and the fights.
 */
@Injectable()
export class CampaignCopier {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(ImagesService) private readonly images: ImagesService,
  ) {}

  /** The id of the copy, which is of `userId` and at no table. */
  async copy(campaignId: string, userId: string): Promise<string> {
    const { campaign, ...content } = await this.read(campaignId);
    const used = new Set(JSON.stringify([content, campaign.coverImageId]).match(UUID));
    const imageIds = (await this.images.idsOf(campaignId)).filter((id) => used.has(id));
    const pictures = await this.images.adopt(imageIds);

    // Everything gets a new id, also where one thing mentions another, even inside JSON.
    const { scenes, tokens, characters, creatures, items, pages } = content;
    const ids = new Map(imageIds.map((id, index) => [id, pictures[index]!.id]));
    for (const { id } of [campaign, ...scenes, ...tokens, ...characters, ...creatures]) {
      ids.set(id, randomUUID());
    }
    for (const { id } of [...items, ...pages]) ids.set(id, randomUUID());
    for (const { veilId } of scenes) if (veilId) ids.set(veilId, randomUUID());
    const renewed = <Rows extends readonly object[]>(rows: Rows): Rows =>
      JSON.parse(
        JSON.stringify(rows.map(withoutNullColumns)).replace(UUID, (id) => ids.get(id) ?? id),
      ) as Rows;
    const id = ids.get(campaignId)!;
    const { activeSceneId, coverImageId } = campaign;
    // Both are of things that are only there after the campaign itself.
    const shown = {
      activeSceneId: activeSceneId && ids.get(activeSceneId)!,
      coverImageId: coverImageId && ids.get(coverImageId)!,
    };

    try {
      await this.db.$transaction([
        this.db.campaign.create({
          data: {
            ...{ id, authorId: userId, name: campaign.name, description: campaign.description },
            ...{ system: campaign.system, acceptsSaved: campaign.acceptsSaved },
            ...{ coverBiome: campaign.coverBiome, coverSeed: campaign.coverSeed },
          },
        }),
        this.db.image.createMany({ data: pictures.map((row) => ({ ...row, campaignId: id })) }),
        this.db.scene.createMany({ data: renewed(scenes) as Prisma.SceneCreateManyInput[] }),
        this.db.creature.createMany({
          data: renewed(creatures) as Prisma.CreatureCreateManyInput[],
        }),
        this.db.item.createMany({ data: renewed(items) as Prisma.ItemCreateManyInput[] }),
        this.db.picture.createMany({ data: renewed(content.pictures) }),
        this.db.character.createMany({
          data: renewed(characters) as Prisma.CharacterCreateManyInput[],
        }),
        this.db.token.createMany({ data: renewed(tokens) as Prisma.TokenCreateManyInput[] }),
        this.db.storyPage.createMany({ data: renewed(pages) }),
        this.db.campaign.update({ where: { id }, data: shown }),
      ]);
    } catch (error) {
      await this.images.removeFiles(pictures.map((picture) => picture.id));
      throw error;
    }
    return id;
  }

  /** Takes copies away again, when what they were made for did not happen. */
  async discard(campaignIds: readonly string[]): Promise<void> {
    for (const id of campaignIds) {
      const images = await this.images.idsOf(id);
      await this.db.campaign.delete({ where: { id } });
      await this.images.removeFiles(images);
    }
  }

  private async read(campaignId: string) {
    const where = { campaignId };
    const [campaign, scenes, characters, creatures, items, pictures, pages, tokens] =
      await this.db.$transaction([
        this.db.campaign.findUniqueOrThrow({ where: { id: campaignId } }),
        this.db.scene.findMany({ where }),
        this.db.character.findMany({ where: { ...where, ownerId: null } }),
        this.db.creature.findMany({ where }),
        this.db.item.findMany({ where }),
        this.db.picture.findMany({ where }),
        this.db.storyPage.findMany({ where }),
        this.db.token.findMany({
          where: {
            scene: where,
            ownerId: null,
            AND: [
              { OR: [{ characterId: null }, { character: { ownerId: null } }] },
              { OR: [{ insideId: null }, { inside: { ownerId: null } }] },
            ],
          },
          // What holds others comes before what it holds.
          orderBy: { insideId: { sort: 'asc', nulls: 'first' } },
        }),
      ]);
    return {
      campaign,
      scenes: scenes.map((scene) => ({ ...scene, fight: undefined })),
      ...{ characters, creatures, items, pictures, pages, tokens },
    };
  }
}

/** A column left out is null, while a JSON one would not take the null itself. */
const withoutNullColumns = (row: object) =>
  Object.fromEntries(Object.entries(row).filter(([, column]) => column !== null));
