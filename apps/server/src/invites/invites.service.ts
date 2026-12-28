import { Inject, Injectable } from '@nestjs/common';
import type { CoverBiome, InvitePreview, JoinedCampaign, RuleSystem } from '@app/shared';
import type { Campaign } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { DATABASE, isUniqueViolation, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';

/** Joining a campaign with the link its game master shared. */
@Injectable()
export class InvitesService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  async preview(code: string): Promise<InvitePreview> {
    const campaign = await this.campaignOf(code);
    const gameMaster = await this.db.campaignMember.findFirstOrThrow({
      where: { campaignId: campaign.id, role: 'gm' },
      include: { user: { select: { displayName: true } } },
    });
    return {
      campaignName: campaign.name,
      gameMaster: gameMaster.user.displayName,
      system: campaign.system as RuleSystem,
      coverBiome: campaign.coverBiome as CoverBiome,
      coverSeed: campaign.coverSeed,
    };
  }

  /** Joins as a player. Someone already in the campaign keeps their role. */
  async join(userId: string, code: string): Promise<JoinedCampaign> {
    const { id: campaignId } = await this.campaignOf(code);
    try {
      await this.db.campaignMember.create({ data: { campaignId, userId, role: 'player' } });
      this.tables.announceChange(campaignId);
    } catch (error) {
      if (!isUniqueViolation(error)) throw error;
    }
    return { campaignId };
  }

  private async campaignOf(code: string): Promise<Campaign> {
    const campaign = await this.db.campaign.findUnique({ where: { inviteCode: code } });
    if (!campaign) throw refuse('invite-not-found');
    return campaign;
  }
}
