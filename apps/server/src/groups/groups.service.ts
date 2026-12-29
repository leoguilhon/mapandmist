import { randomBytes } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import type {
  ErrorCode,
  JoinedTable,
  NewTableInput,
  RolesInput,
  TableDetail,
  TableInput,
  TableSummary,
} from '@app/shared';
import { languageOf } from '../auth/language-of.js';
import { runBy } from '../campaigns/access.js';
import { CampaignCopier } from '../campaigns/campaign-copier.js';
import { cardOf, memberOf } from '../campaigns/views.js';
import type { Prisma } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { RecordStore } from '../profiles/record-store.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { looksOf } from '../profiles/looks.js';
import { lockTable, openSeatsOf, takeSeat } from './seats.js';

const newInviteCode = () => randomBytes(16).toString('base64url');

const WITH_GROUP = {
  campaign: true,
  campaigns: { orderBy: { updatedAt: 'desc' } },
  members: { include: { user: true }, orderBy: [{ role: 'asc' }, { joinedAt: 'asc' }] },
  requests: { where: { answer: null }, include: { user: true }, orderBy: { createdAt: 'asc' } },
} satisfies Prisma.TableInclude;
type TableRow = Prisma.TableGetPayload<{ include: typeof WITH_GROUP }>;

/** What someone is at a table. */
interface Standing {
  readonly isOwner: boolean;
  readonly isGameMaster: boolean;
}

const standingOf = ({ ownerId, members }: TableRow, userId: string): Standing => ({
  isOwner: ownerId === userId,
  isGameMaster: members.some((member) => member.userId === userId && member.role === 'gm'),
});

function summaryOf(table: TableRow, userId: string): TableSummary {
  const { isOwner, isGameMaster } = standingOf(table, userId);
  const { id, name, description, access, seats, campaign, members } = table;
  const players = members.filter(({ role }) => role === 'player');
  return {
    ...{ id, name, description, isOwner, access, seats },
    language: languageOf(table),
    openSeats: openSeatsOf(seats, players.length),
    role: isGameMaster ? 'gm' : 'player',
    memberCount: members.length,
    ...((isOwner || isGameMaster) && { waiting: table.requests.length }),
    campaign: campaign && cardOf(campaign),
  };
}

/** The campaigns someone brought to the table. */
const broughtBy = ({ campaigns }: TableRow, userId: string) =>
  campaigns.filter(({ broughtById }) => broughtById === userId);

/**
 * Tables: who plays together, and which campaign. The owner takes care of the table, and
 * the game master of what is played at it. Someone who is not at a table gets "not-found",
 * so nobody can probe which tables exist.
 */
@Injectable()
export class GroupsService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(TableRooms) private readonly rooms: TableRooms,
    @Inject(RecordStore) private readonly records: RecordStore,
    @Inject(CampaignCopier) private readonly copier: CampaignCopier,
  ) {}

  async list(userId: string): Promise<TableSummary[]> {
    const tables = await this.db.table.findMany({
      where: { members: { some: { userId } } },
      include: WITH_GROUP,
      orderBy: { updatedAt: 'desc' },
    });
    return tables.map((table) => summaryOf(table, userId));
  }

  async get(userId: string, tableId: string): Promise<TableDetail> {
    const table = await this.find(userId, tableId);
    const { isOwner, isGameMaster } = standingOf(table, userId);
    return {
      ...summaryOf(table, userId),
      ownerId: table.ownerId,
      members: table.members.map(memberOf),
      mayKeepCopy: isGameMaster && broughtBy(table, userId).length > 0,
      ...((isOwner || isGameMaster) && {
        inviteCode: table.inviteCode,
        requests: table.requests.map(({ user, message }) => ({
          ...{ userId: user.id, displayName: user.displayName, ...looksOf(user) },
          ...{ message, profileShared: user.profileShared },
        })),
      }),
      ...(isGameMaster && {
        kept: table.campaigns.filter(({ id }) => id !== table.campaignId).map(cardOf),
      }),
    };
  }

  /** Whoever creates a table owns it and is its game master. */
  async create(userId: string, { campaignId, ...input }: NewTableInput): Promise<TableDetail> {
    const tableId = await this.db.$transaction(async (db) => {
      const { id } = await db.table.create({
        data: { ...input, ownerId: userId, members: { create: { userId, role: 'gm' } } },
      });
      if (campaignId) await this.bring(db, userId, id, campaignId);
      return id;
    });
    if (campaignId) this.refresh(campaignId);
    return this.get(userId, tableId);
  }

  async update(userId: string, tableId: string, input: TableInput): Promise<TableDetail> {
    const table = await this.requireOwner(userId, tableId);
    await this.db.table.update({ where: { id: tableId }, data: input });
    this.announce(table);
    return this.get(userId, tableId);
  }

  /** Its campaigns go to the game master, with everything in them. */
  async remove(userId: string, tableId: string): Promise<void> {
    const table = await this.requireOwner(userId, tableId);
    await this.awardAll(table);
    await this.db.table.delete({ where: { id: tableId } });
    for (const { id } of table.campaigns) this.rooms.close(id);
  }

  /** Plays another campaign, or none. The one before stays at the table for later. */
  async play(userId: string, tableId: string, campaignId: string | null): Promise<TableDetail> {
    const table = await this.requireGameMaster(userId, tableId);
    if (campaignId !== table.campaignId) {
      await this.awardAll(table);
      await this.db.$transaction(async (db) => {
        if (campaignId) await this.bring(db, userId, tableId, campaignId);
        else await db.table.update({ where: { id: tableId }, data: { campaignId } });
      });
      this.closeToPlayers(table, table.campaignId);
      if (campaignId) this.refresh(campaignId);
    }
    return this.get(userId, tableId);
  }

  /**
   * Passes on the table, its games or both. The campaigns stay at the table and become
   * those of the new game master, who sees everything in them, so the group loses nothing.
   */
  async changeRoles(userId: string, tableId: string, input: RolesInput): Promise<TableDetail> {
    const table = await this.requireOwner(userId, tableId);
    const { ownerId, gameMasterId, keepCopy } = input;
    await this.passOn(table, { ownerId, gameMasterId }, (before) => before !== userId || keepCopy);
    return this.get(userId, tableId);
  }

  /** Takes a campaign away from the table, for its game master alone. */
  async release(userId: string, tableId: string, campaignId: string): Promise<TableDetail> {
    const table = await this.requireGameMaster(userId, tableId);
    const campaign = table.campaigns.find(({ id }) => id === campaignId);
    if (!campaign || campaign.authorId !== userId) throw refuse('not-found');
    await this.awardAll(table);
    await this.db.$transaction([
      this.db.table.updateMany({
        where: { id: tableId, campaignId },
        data: { campaignId: null },
      }),
      this.db.campaign.updateMany({
        where: { id: campaignId, tableId },
        data: { tableId: null, broughtById: null },
      }),
    ]);
    this.closeToPlayers(table, campaignId);
    return this.get(userId, tableId);
  }

  /** Makes a new invite link; an earlier one stops working. */
  createInvite(userId: string, tableId: string): Promise<TableDetail> {
    return this.setInvite(userId, tableId, newInviteCode());
  }

  removeInvite(userId: string, tableId: string): Promise<TableDetail> {
    return this.setInvite(userId, tableId, null);
  }

  /**
   * Takes a seat as a player, for someone who came by an invite or through the public list.
   * Whoever is there already keeps their role. An invite forgives having been removed.
   */
  async admit(
    userId: string,
    way: { readonly inviteCode: string } | { readonly id: string; readonly access: 'open' },
    otherwise: ErrorCode,
  ): Promise<JoinedTable> {
    const { table, isNew } = await this.db.$transaction(async (db) => {
      const found = await db.table.findFirst({ where: way, select: { id: true } });
      if (!found) throw refuse(otherwise);
      await lockTable(db, found.id);
      const table = await db.table.findFirst({
        where: { AND: [{ id: found.id }, way] },
        include: { campaigns: true, members: true, refusals: { where: { userId } } },
      });
      if (!table) throw refuse(otherwise);
      if (table.members.some((member) => member.userId === userId)) return { table, isNew: false };
      const isInvited = 'inviteCode' in way;
      if (table.refusals.length > 0 && !isInvited) throw refuse('table-invite-only');
      await takeSeat(db, table, userId);
      await db.tableRequest.deleteMany({ where: { tableId: table.id, userId } });
      return { table, isNew: true };
    });
    if (isNew) this.announce(table);
    return { tableId: table.id };
  }

  /**
   * The owner or the game master removes a player, or someone leaves by themself. The owner
   * always stays, and gets the games back when the game master leaves. Someone who was removed only comes back by a new invite.
   */
  async removeMember(
    userId: string,
    tableId: string,
    memberId: string,
    keepCopy = false,
  ): Promise<void> {
    const table =
      memberId === userId
        ? await this.find(userId, tableId)
        : await this.requireHost(userId, tableId);
    const member = table.members.find((one) => one.userId === memberId);
    const mayGo = member?.role === 'player' || memberId === userId;
    if (!member || !mayGo || memberId === table.ownerId) throw refuse('not-found');
    if (member.role === 'gm') {
      const { ownerId } = table;
      await this.passOn(table, { ownerId, gameMasterId: ownerId }, () => keepCopy);
    }
    await this.records.award(memberId);
    await this.db.$transaction(async (db) => {
      await db.tableMember.deleteMany({ where: { tableId, userId: memberId } });
      await db.tableRequest.deleteMany({ where: { tableId, userId: memberId } });
      if (memberId !== userId) {
        await db.tableRefusal.createMany({
          data: { tableId, userId: memberId },
          skipDuplicates: true,
        });
        await db.table.updateMany({
          where: { id: tableId, inviteCode: { not: null } },
          data: { inviteCode: newInviteCode() },
        });
      }
      await this.disown(db, tableId, { tableId });
    });
    for (const { id } of table.campaigns) {
      this.rooms.dismiss(id, memberId);
      this.refresh(id);
    }
  }

  /** Tells everyone who has a campaign of the table open that the group changed. */
  announce({ campaigns }: Pick<TableRow, 'campaigns'>): void {
    for (const { id } of campaigns) this.rooms.announceChange(id);
  }

  /**
   * Changes who has the roles. Whoever stops being the game master gets, if `getsCopy`, a
   * copy of the campaigns they brought: from then on they do not see what the table's has.
   */
  private async passOn(
    table: TableRow,
    { ownerId, gameMasterId }: Pick<RolesInput, 'ownerId' | 'gameMasterId'>,
    getsCopy: (before: string) => boolean,
  ): Promise<void> {
    const { id: tableId, members } = table;
    const isMember = (userId: string) => members.some((member) => member.userId === userId);
    if (!isMember(ownerId) || !isMember(gameMasterId)) throw refuse('not-found');
    const before = members.find(({ role }) => role === 'gm')!.userId;
    const changesGames = gameMasterId !== before;
    if (!changesGames && ownerId === table.ownerId) return;

    if (changesGames) await this.awardAll(table);
    const copies: string[] = [];
    try {
      if (changesGames && getsCopy(before)) {
        for (const { id } of broughtBy(table, before)) {
          copies.push(await this.copier.copy(id, before));
        }
      }
      await this.db.$transaction(async (db) => {
        await lockTable(db, tableId);
        // The copies took a while: what this was decided on has to be still true.
        const now = await db.table.findUnique({
          where: { id: tableId },
          include: { members: true },
        });
        const roleOf = (userId: string) =>
          now?.members.find((member) => member.userId === userId)?.role;
        const isSame = now?.ownerId === table.ownerId && roleOf(before) === 'gm';
        if (!isSame || !roleOf(ownerId) || !roleOf(gameMasterId)) throw refuse('table-changed');
        await db.table.update({ where: { id: tableId }, data: { ownerId } });
        if (!changesGames) return;
        const change = (userId: string, role: 'gm' | 'player') =>
          db.tableMember.update({
            where: { tableId_userId: { tableId, userId } },
            data: { role },
          });
        await change(before, 'player');
        await change(gameMasterId, 'gm');
        await db.campaign.updateMany({ where: { tableId }, data: { authorId: gameMasterId } });
      });
    } catch (error) {
      await this.copier.discard(copies);
      throw error;
    }
    this.announce(table);
    if (!changesGames) return;
    for (const { id } of table.campaigns) {
      if (id === table.campaignId) {
        this.rooms.reseat(id, before);
        this.rooms.reseat(id, gameMasterId);
      } else {
        this.rooms.dismiss(id, before);
      }
    }
  }

  /** Puts a campaign of the game master at the table, as the one it plays. */
  private async bring(
    db: Prisma.TransactionClient,
    userId: string,
    tableId: string,
    campaignId: string,
  ): Promise<void> {
    await lockTable(db, tableId);
    const isGameMaster = await db.tableMember.count({ where: { tableId, userId, role: 'gm' } });
    if (!isGameMaster) throw refuse('game-master-only');
    const campaign = await db.campaign.findFirst({ where: { id: campaignId, ...runBy(userId) } });
    if (!campaign) throw refuse('not-found');
    // Checked by the write itself, or two tables could take it at the same moment.
    const { count } = await db.campaign.updateMany({
      where: { id: campaignId, OR: [{ tableId: null }, { tableId }] },
      // One that was here before is still of whoever brought it then.
      data: { tableId, ...(campaign.tableId === null && { broughtById: userId }) },
    });
    if (count === 0) throw refuse('campaign-elsewhere');
    await db.table.update({ where: { id: tableId }, data: { campaignId } });
    await this.disown(db, tableId, { id: campaignId });
  }

  /**
   * Characters and tokens of people who are not at the table stay in its campaigns, for the
   * game master to use or hand over.
   */
  private async disown(
    db: Prisma.TransactionClient,
    tableId: string,
    campaign: Prisma.CampaignWhereInput,
  ): Promise<void> {
    const owner = { memberships: { none: { tableId } } };
    await db.token.updateMany({ where: { owner, scene: { campaign } }, data: { ownerId: null } });
    await db.character.updateMany({ where: { owner, campaign }, data: { ownerId: null } });
  }

  /** What the group did still counts for what they achieved. */
  private async awardAll({ members }: TableRow): Promise<void> {
    for (const { userId } of members) await this.records.award(userId);
  }

  private closeToPlayers({ members }: TableRow, campaignId: string | null): void {
    if (!campaignId) return;
    for (const { userId, role } of members) {
      if (role === 'player') this.rooms.dismiss(campaignId, userId);
    }
    this.rooms.announceChange(campaignId);
  }

  private refresh(campaignId: string): void {
    this.rooms.refreshBoard(campaignId);
    this.rooms.refreshCharacters(campaignId);
    this.rooms.announceChange(campaignId);
  }

  private async setInvite(
    userId: string,
    tableId: string,
    inviteCode: string | null,
  ): Promise<TableDetail> {
    await this.requireHost(userId, tableId);
    await this.db.table.update({ where: { id: tableId }, data: { inviteCode } });
    return this.get(userId, tableId);
  }

  private async find(userId: string, tableId: string): Promise<TableRow> {
    const table = await this.db.table.findFirst({
      where: { id: tableId, members: { some: { userId } } },
      include: WITH_GROUP,
    });
    if (!table) throw refuse('not-found');
    return table;
  }

  private async requireOwner(userId: string, tableId: string): Promise<TableRow> {
    const table = await this.find(userId, tableId);
    if (!standingOf(table, userId).isOwner) throw refuse('table-owner-only');
    return table;
  }

  private async requireGameMaster(userId: string, tableId: string): Promise<TableRow> {
    const table = await this.find(userId, tableId);
    if (!standingOf(table, userId).isGameMaster) throw refuse('game-master-only');
    return table;
  }

  /** The owner or the game master: either may say who comes and who goes. */
  async requireHost(userId: string, tableId: string): Promise<TableRow> {
    const table = await this.find(userId, tableId);
    const { isOwner, isGameMaster } = standingOf(table, userId);
    if (!isOwner && !isGameMaster) throw refuse('game-master-only');
    return table;
  }
}
