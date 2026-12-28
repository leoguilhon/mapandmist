import { randomBytes } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import type {
  CampaignDetail,
  CampaignInput,
  CampaignRole,
  CampaignSummary,
  CoverBiome,
  RuleSystem,
} from '@app/shared';
import type { Campaign } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { ImagesService } from '../images/images.service.js';
import { looksOf } from '../profiles/looks.js';
import { RecordStore } from '../profiles/record-store.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';

const newInviteCode = () => randomBytes(16).toString('base64url');

function summaryOf(campaign: Campaign, role: CampaignRole, memberCount: number): CampaignSummary {
  return {
    id: campaign.id,
    name: campaign.name,
    description: campaign.description,
    system: campaign.system as RuleSystem,
    coverBiome: campaign.coverBiome as CoverBiome,
    coverSeed: campaign.coverSeed,
    acceptsSaved: campaign.acceptsSaved,
    role,
    memberCount,
    createdAt: campaign.createdAt.toISOString(),
    updatedAt: campaign.updatedAt.toISOString(),
  };
}

/**
 * Campaigns and who takes part in them. Someone who is not a member gets
 * "not-found", so nobody can probe which campaigns exist.
 */
@Injectable()
export class CampaignsService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(TableRooms) private readonly tables: TableRooms,
    @Inject(ImagesService) private readonly images: ImagesService,
    @Inject(RecordStore) private readonly records: RecordStore,
  ) {}

  async list(userId: string): Promise<CampaignSummary[]> {
    const memberships = await this.db.campaignMember.findMany({
      where: { userId },
      include: { campaign: { include: { _count: { select: { members: true } } } } },
      orderBy: { campaign: { updatedAt: 'desc' } },
    });
    return memberships.map(({ campaign, role }) =>
      summaryOf(campaign, role, campaign._count.members),
    );
  }

  /** Whoever creates a campaign is its game master. */
  async create(userId: string, input: CampaignInput): Promise<CampaignDetail> {
    const { id } = await this.db.campaign.create({
      data: { ...input, system: 'dnd5e', members: { create: { userId, role: 'gm' } } },
    });
    return this.get(userId, id);
  }

  async get(userId: string, campaignId: string): Promise<CampaignDetail> {
    const campaign = await this.db.campaign.findFirst({
      where: { id: campaignId, members: { some: { userId } } },
      include: {
        members: {
          include: { user: { select: { displayName: true, avatarId: true, accent: true } } },
          orderBy: [{ role: 'asc' }, { joinedAt: 'asc' }],
        },
      },
    });
    const own = campaign?.members.find((member) => member.userId === userId);
    if (!campaign || !own) throw refuse('not-found');
    return {
      ...summaryOf(campaign, own.role, campaign.members.length),
      members: campaign.members.map((member) => ({
        userId: member.userId,
        displayName: member.user.displayName,
        role: member.role,
        ...looksOf(member.user),
      })),
      ...(own.role === 'gm' ? { inviteCode: campaign.inviteCode } : {}),
    };
  }

  async update(userId: string, campaignId: string, input: CampaignInput): Promise<CampaignDetail> {
    await this.requireGameMaster(userId, campaignId);
    await this.db.campaign.update({ where: { id: campaignId }, data: input });
    this.tables.announceChange(campaignId);
    return this.get(userId, campaignId);
  }

  async remove(userId: string, campaignId: string): Promise<void> {
    await this.requireGameMaster(userId, campaignId);
    // What the group did here still counts for what they achieved.
    const members = await this.db.campaignMember.findMany({ where: { campaignId } });
    for (const member of members) await this.records.award(member.userId);
    const images = await this.images.idsOf(campaignId);
    await this.db.campaign.delete({ where: { id: campaignId } });
    this.tables.close(campaignId);
    await this.images.removeFiles(images);
  }

  /** Makes a new invite link; an earlier one stops working. */
  async createInvite(userId: string, campaignId: string): Promise<CampaignDetail> {
    return this.setInvite(userId, campaignId, newInviteCode());
  }

  async removeInvite(userId: string, campaignId: string): Promise<CampaignDetail> {
    return this.setInvite(userId, campaignId, null);
  }

  /**
   * The game master removes a player, or a player leaves. The game master always
   * stays. Removing someone replaces the invite link, or they could come back by it.
   */
  async removeMember(userId: string, campaignId: string, memberId: string): Promise<void> {
    if (memberId === userId) await this.requireMember(userId, campaignId);
    else await this.requireGameMaster(userId, campaignId);
    await this.records.award(memberId);
    const { count } = await this.db.campaignMember.deleteMany({
      where: { campaignId, userId: memberId, role: 'player' },
    });
    if (count === 0) throw refuse('not-found');
    if (memberId !== userId) {
      await this.db.campaign.updateMany({
        where: { id: campaignId, inviteCode: { not: null } },
        data: { inviteCode: newInviteCode() },
      });
    }
    // Their tokens and characters stay, for the game master to use or hand over.
    await this.db.token.updateMany({
      where: { ownerId: memberId, scene: { campaignId } },
      data: { ownerId: null },
    });
    await this.db.character.updateMany({
      where: { ownerId: memberId, campaignId },
      data: { ownerId: null },
    });
    this.tables.dismiss(campaignId, memberId);
    this.tables.refreshBoard(campaignId);
    this.tables.refreshCharacters(campaignId);
    this.tables.announceChange(campaignId);
  }

  async requireMember(userId: string, campaignId: string): Promise<CampaignRole> {
    const membership = await this.db.campaignMember.findUnique({
      where: { campaignId_userId: { campaignId, userId } },
    });
    if (!membership) throw refuse('not-found');
    return membership.role;
  }

  private async setInvite(
    userId: string,
    campaignId: string,
    inviteCode: string | null,
  ): Promise<CampaignDetail> {
    await this.requireGameMaster(userId, campaignId);
    await this.db.campaign.update({ where: { id: campaignId }, data: { inviteCode } });
    return this.get(userId, campaignId);
  }

  async requireGameMaster(userId: string, campaignId: string): Promise<void> {
    const role = await this.requireMember(userId, campaignId);
    if (role !== 'gm') throw refuse('game-master-only');
  }
}
