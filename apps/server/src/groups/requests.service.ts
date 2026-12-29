import { Inject, Injectable } from '@nestjs/common';
import { WAITING_REQUESTS_MAX, type JoinRequestInput, type OwnRequest } from '@app/shared';
import { DATABASE, type Database } from '../store/database.js';
import { refuse } from '../http/errors.js';
import { GroupsService } from './groups.service.js';
import { lockTable, openSeatsOf, takeSeat } from './seats.js';

/** Asking to join a closed table, and what its owner or game master answers. */
@Injectable()
export class RequestsService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(GroupsService) private readonly groups: GroupsService,
  ) {}

  /** What someone asked for: what still waits, and the answers they have not put away. */
  async list(userId: string): Promise<OwnRequest[]> {
    const requests = await this.db.tableRequest.findMany({
      where: { userId },
      include: { table: true },
      orderBy: { createdAt: 'desc' },
    });
    return requests.map(({ tableId, answer, table }) => ({
      ...{ tableId, answer, tableName: table.name },
      isReachable: answer === 'accepted' || table.access !== 'private',
    }));
  }

  async ask(userId: string, tableId: string, { message }: JoinRequestInput): Promise<void> {
    const table = await this.db.$transaction(async (db) => {
      // One request at a time for each person, so that the limit holds.
      await db.$executeRaw`SELECT 1 FROM "User" WHERE "id" = ${userId}::uuid FOR NO KEY UPDATE`;
      await lockTable(db, tableId);
      const table = await db.table.findFirst({
        where: { id: tableId, access: { not: 'private' } },
        include: { campaigns: true, members: true, refusals: { where: { userId } } },
      });
      if (!table) throw refuse('not-found');
      if (table.members.some((member) => member.userId === userId)) return undefined;
      if (table.refusals.length > 0) throw refuse('table-invite-only');
      if (table.access !== 'closed') throw refuse('table-changed');
      const players = table.members.filter(({ role }) => role === 'player');
      if (openSeatsOf(table.seats, players.length) === 0) throw refuse('table-full');
      const others = await db.tableRequest.count({
        where: { userId, answer: null, tableId: { not: tableId } },
      });
      if (others >= WAITING_REQUESTS_MAX) throw refuse('too-many-requests');
      await db.tableRequest.upsert({
        where: { tableId_userId: { tableId, userId } },
        create: { tableId, userId, message },
        // An answer from an earlier time does not count for this one.
        update: { message, answer: null, createdAt: new Date() },
      });
      return table;
    });
    if (table) this.groups.announce(table);
  }

  /** Takes the request back, or puts its answer away. */
  async withdraw(userId: string, tableId: string): Promise<void> {
    await this.db.tableRequest.deleteMany({ where: { tableId, userId } });
    const table = await this.db.table.findUnique({
      where: { id: tableId },
      include: { campaigns: true },
    });
    if (table) this.groups.announce(table);
  }

  /** The first answer counts. Without a free seat, the request keeps waiting. */
  async answer(hostId: string, tableId: string, userId: string, accept: boolean): Promise<void> {
    const table = await this.groups.requireHost(hostId, tableId);
    await this.db.$transaction(async (db) => {
      await lockTable(db, tableId);
      const { count } = await db.tableRequest.updateMany({
        where: { tableId, userId, answer: null },
        data: { answer: accept ? 'accepted' : 'refused' },
      });
      if (count === 0) throw refuse('request-gone');
      if (accept) {
        const { seats } = await db.table.findUniqueOrThrow({ where: { id: tableId } });
        await takeSeat(db, { id: tableId, seats }, userId);
      } else {
        await db.tableRefusal.createMany({ data: { tableId, userId }, skipDuplicates: true });
      }
    });
    this.groups.announce(table);
  }
}
