import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import {
  CREATURES_MAX,
  type CreatedItem,
  type CreatureInput,
  type NewCreatureInput,
} from '@app/shared';
import { refuse } from '../http/errors.js';
import { PictureStore } from '../pictures/picture-store.js';
import { PicturesService } from '../pictures/pictures.service.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { CreatureStore } from './creature-store.js';

/**
 * The creatures a game master makes for a campaign. Callers check that the person
 * is the game master. The monsters of the SRD are the same for everyone: to change
 * one, the client creates a copy of it here.
 */
@Injectable()
export class CreaturesService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(PicturesService) private readonly pictures: PicturesService,
    @Inject(PictureStore) private readonly looks: PictureStore,
    @Inject(CreatureStore) private readonly creatures: CreatureStore,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  /** A copy looks like the original until it gets a picture of its own. */
  async create(
    campaignId: string,
    { name, statBlock, copyOf }: NewCreatureInput,
  ): Promise<CreatedItem> {
    if ((await this.db.creature.count({ where: { campaignId } })) >= CREATURES_MAX) {
      throw refuse('limit-reached');
    }
    const original = copyOf && (await this.creatures.find(campaignId, copyOf));
    if (copyOf && !original) throw refuse('invalid-request');
    const imageId = copyOf && (await this.looks.find(campaignId, 'creatures', copyOf));
    const id = randomUUID();
    await this.db.$transaction([
      this.db.creature.create({
        data: { id, campaignId, name, statBlock, artwork: (original && original.artwork) || null },
      }),
      ...(imageId
        ? [
            this.db.picture.create({
              data: { campaignId, kind: 'creatures', subjectId: id, imageId },
            }),
          ]
        : []),
    ]);
    this.tables.refreshCreature(campaignId, id);
    if (imageId) this.tables.refreshPictures(campaignId, false);
    return { id };
  }

  /** Tokens on the map keep the hit points they have. */
  async update(campaignId: string, id: string, { name, statBlock }: CreatureInput): Promise<void> {
    const { count } = await this.db.creature.updateMany({
      where: { id, campaignId },
      data: { name, statBlock },
    });
    if (count === 0) throw refuse('not-found');
    this.tables.refreshCreature(campaignId, id);
  }

  async remove(campaignId: string, id: string): Promise<void> {
    const { count } = await this.db.creature.deleteMany({ where: { id, campaignId } });
    if (count === 0) throw refuse('not-found');
    await this.pictures.remove(campaignId, 'creatures', id);
    this.tables.refreshCreature(campaignId, id);
    // Its tokens stay on the map without a creature.
    this.tables.refreshBoard(campaignId);
  }
}
