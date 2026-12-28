import { Inject, Injectable } from '@nestjs/common';
import { CREATURE_ARTWORK } from '@app/artwork';
import { ITEM_ARTWORK } from '@app/artwork/items';
import type { ItemStack } from '@app/dnd5e';
import { findMonster } from '@app/dnd5e/monsters';
import type { CampaignRole, PictureKind, Pictures } from '@app/shared';
import { z } from 'zod';
import { DATABASE, type Database } from '../store/database.js';

/** Reads what the creatures and items of a campaign look like. */
@Injectable()
export class PictureStore {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  /** Only the ones the game master gave them. */
  async list(campaignId: string): Promise<Pictures> {
    const rows = await this.db.picture.findMany({ where: { campaignId } });
    const of = (kind: PictureKind) =>
      Object.fromEntries(
        rows.filter((row) => row.kind === kind).map((row) => [row.subjectId, row.imageId]),
      );
    return { creatures: of('creatures'), items: of('items') };
  }

  async find(
    campaignId: string,
    kind: PictureKind,
    subjectId: string,
  ): Promise<string | undefined> {
    const row = await this.db.picture.findUnique({
      where: { campaignId_kind_subjectId: { campaignId, kind, subjectId } },
    });
    return row?.imageId;
  }

  /** The picture of a creature: its own or, while it has none, the one of the platform. */
  async ofCreature(campaignId: string, id: string): Promise<string | null> {
    return (await this.find(campaignId, 'creatures', id)) ?? this.artworkOf(campaignId, id);
  }

  async artworkOf(campaignId: string, creatureId: string): Promise<string | null> {
    if (findMonster(creatureId)) return CREATURE_ARTWORK[creatureId] ?? null;
    const row = await this.db.creature.findFirst({ where: { id: creatureId, campaignId } });
    return (row?.artwork && CREATURE_ARTWORK[row.artwork]) ?? null;
  }

  /**
   * The picture of items that change hands: a copy keeps the one it came with, and one of
   * the SRD has the one of this campaign. Those without one have the one of the platform.
   */
  async ofStack(campaignId: string, stack: ItemStack): Promise<string | null> {
    const { item, pictureId } = stack;
    const own = typeof item === 'string' ? await this.find(campaignId, 'items', item) : pictureId;
    return own ?? artworkOfStack(stack);
  }

  /** Whether an image is what an item looks like right now. */
  async showsItem(campaignId: string, imageId: string): Promise<boolean> {
    return (await this.db.picture.count({ where: { campaignId, kind: 'items', imageId } })) > 0;
  }
}

/** The picture of items that comes with the platform. */
export function artworkOfStack({ item, basedOn }: ItemStack): string | null {
  const id = typeof item === 'string' ? item : basedOn;
  return (id && ITEM_ARTWORK[id]) || null;
}

/**
 * Players know the items of the SRD, and nothing of what the game master made or of
 * which creatures there are.
 */
export const isOpenToPlayers = (kind: PictureKind, subjectId: string) =>
  kind === 'items' && !z.uuid().safeParse(subjectId).success;

export function picturesFor(role: CampaignRole, pictures: Pictures): Pictures {
  if (role === 'gm') return pictures;
  const open = Object.entries(pictures.items).filter(([id]) => isOpenToPlayers('items', id));
  return { creatures: {}, items: Object.fromEntries(open) };
}
