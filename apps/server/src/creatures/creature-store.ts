import { Inject, Injectable } from '@nestjs/common';
import { StatBlock, type Language } from '@app/dnd5e';
import { findMonster } from '@app/dnd5e/monsters';
import type { Creature } from '@app/shared';
import { z } from 'zod';
import type { Creature as CreatureRow } from '../generated/prisma/client.js';
import { DATABASE, type Database } from '../store/database.js';

export function creatureOf(row: CreatureRow): Creature {
  const { id, name, artwork } = row;
  return { id, name, artwork, statBlock: StatBlock.parse(row.statBlock) };
}

/** Reads creatures for the live tables and for the tokens made from them. */
@Injectable()
export class CreatureStore {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  /** Every creature made for the campaign, by name. */
  async list(campaignId: string): Promise<Creature[]> {
    const rows = await this.db.creature.findMany({
      where: { campaignId },
      orderBy: [{ name: 'asc' }, { id: 'asc' }],
    });
    return rows.map(creatureOf);
  }

  /** A creature of the campaign, or a monster of the SRD as written in a language. */
  async find(campaignId: string, id: string, language?: Language): Promise<Creature | undefined> {
    if (!z.uuid().safeParse(id).success) {
      const monster = findMonster(id, language);
      return monster && { ...monster, artwork: id };
    }
    const row = await this.db.creature.findFirst({ where: { id, campaignId } });
    return row ? creatureOf(row) : undefined;
  }
}
