import { Inject, Injectable } from '@nestjs/common';
import type { CampaignDetail, CampaignInput, CampaignRole, CampaignSummary } from '@app/shared';
import type { Prisma } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { ImagesService } from '../images/images.service.js';
import { RecordStore } from '../profiles/record-store.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { openTo, roleIn } from './access.js';
import { cardOf, memberOf } from './views.js';

/** With the people of its table, or its author without one. */
const WITH_GROUP = {
  author: true,
  table: {
    include: {
      members: {
        include: { user: true },
        orderBy: [{ role: 'asc' }, { joinedAt: 'asc' }],
      },
    },
  },
} satisfies Prisma.CampaignInclude;
type CampaignRow = Prisma.CampaignGetPayload<{ include: typeof WITH_GROUP }>;

const membersOf = ({ author, table }: CampaignRow) =>
  (table?.members ?? [{ user: author, role: 'gm' as const }]).map(memberOf);

function summaryOf(campaign: CampaignRow, userId: string): CampaignSummary {
  const { table } = campaign;
  const members = membersOf(campaign);
  return {
    ...cardOf(campaign),
    acceptsSaved: campaign.acceptsSaved,
    role: members.find((member) => member.userId === userId)?.role ?? 'player',
    memberCount: members.length,
    table: table && { id: table.id, name: table.name, plays: table.campaignId === campaign.id },
    createdAt: campaign.createdAt.toISOString(),
    updatedAt: campaign.updatedAt.toISOString(),
  };
}

/**
 * Campaigns: what tables play. Whoever one is not open to gets "not-found", so nobody can
 * probe which campaigns exist.
 */
@Injectable()
export class CampaignsService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(TableRooms) private readonly tables: TableRooms,
    @Inject(ImagesService) private readonly images: ImagesService,
    @Inject(RecordStore) private readonly records: RecordStore,
  ) {}

  /** The ones they run, at a table or not, and the ones they play. */
  async list(userId: string): Promise<CampaignSummary[]> {
    const campaigns = await this.db.campaign.findMany({
      where: openTo(userId),
      include: WITH_GROUP,
      orderBy: { updatedAt: 'desc' },
    });
    return campaigns.map((campaign) => summaryOf(campaign, userId));
  }

  /** It is at no table until its author brings it to one. */
  async create(userId: string, input: CampaignInput): Promise<CampaignDetail> {
    const { id } = await this.db.campaign.create({
      data: { ...input, system: 'dnd5e', authorId: userId },
    });
    return this.get(userId, id);
  }

  async get(userId: string, campaignId: string): Promise<CampaignDetail> {
    const campaign = await this.db.campaign.findFirst({
      where: { id: campaignId, ...openTo(userId) },
      include: WITH_GROUP,
    });
    if (!campaign) throw refuse('not-found');
    return { ...summaryOf(campaign, userId), members: membersOf(campaign) };
  }

  async update(userId: string, campaignId: string, input: CampaignInput): Promise<CampaignDetail> {
    await this.requireGameMaster(userId, campaignId);
    await this.db.campaign.update({ where: { id: campaignId }, data: input });
    this.tables.announceChange(campaignId);
    return this.get(userId, campaignId);
  }

  /** Shows a picture in place of the generated cover. */
  async setCover(userId: string, campaignId: string, upload: Buffer): Promise<CampaignDetail> {
    await this.images.store(upload, 'cover', ({ row }) =>
      this.db.campaign.update({
        where: { id: campaignId },
        data: { coverImage: { create: { ...row, campaignId } } },
      }),
    );
    return this.changedCover(userId, campaignId);
  }

  async removeCover(userId: string, campaignId: string): Promise<CampaignDetail> {
    await this.db.campaign.update({ where: { id: campaignId }, data: { coverImageId: null } });
    return this.changedCover(userId, campaignId);
  }

  private async changedCover(userId: string, campaignId: string): Promise<CampaignDetail> {
    await this.images.removeUnused(campaignId);
    this.tables.announceChange(campaignId);
    return this.get(userId, campaignId);
  }

  async remove(userId: string, campaignId: string): Promise<void> {
    await this.requireGameMaster(userId, campaignId);
    // What the group did here still counts for what they achieved.
    const { members } = await this.get(userId, campaignId);
    for (const member of members) await this.records.award(member.userId);
    const images = await this.images.idsOf(campaignId);
    await this.db.campaign.delete({ where: { id: campaignId } });
    this.tables.close(campaignId);
    await this.images.removeFiles(images);
  }

  async requireMember(userId: string, campaignId: string): Promise<CampaignRole> {
    const role = await roleIn(this.db, userId, campaignId);
    if (!role) throw refuse('not-found');
    return role;
  }

  async requireGameMaster(userId: string, campaignId: string): Promise<void> {
    const role = await this.requireMember(userId, campaignId);
    if (role !== 'gm') throw refuse('game-master-only');
  }
}
