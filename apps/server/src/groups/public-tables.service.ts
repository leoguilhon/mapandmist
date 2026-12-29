import { Inject, Injectable } from '@nestjs/common';
import type { JoinedTable, PublicTable, PublicTables, PublicTablesQuery } from '@app/shared';
import { languageOf } from '../auth/language-of.js';
import { teaserOf } from '../campaigns/views.js';
import { Prisma } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { looksOf } from '../profiles/looks.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { GroupsService } from './groups.service.js';
import { openSeatsOf } from './seats.js';

const PAGE_SIZE = 24;

const withPublicFacts = (userId: string) =>
  ({
    campaign: true,
    members: { where: { OR: [{ role: 'gm' }, { userId }] }, include: { user: true } },
    requests: { where: { userId, answer: null } },
    refusals: { where: { userId } },
    _count: { select: { members: { where: { role: 'player' } } } },
  }) satisfies Prisma.TableInclude;
type PublicRow = Prisma.TableGetPayload<{ include: ReturnType<typeof withPublicFacts> }>;

/** A text without accents or capitals, so "sessao" finds "Sessão"; `plain` does it here. */
const plainColumn = (column: Prisma.Sql) =>
  Prisma.sql`lower(regexp_replace(normalize(${column}, NFD), '[\\u0300-\\u036f]', '', 'g'))`;
const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Finds a word anywhere, also one with the characters LIKE has a use for. */
const patternOf = (word: string) => `%${word.replace(/[\\%_]/g, '\\$&')}%`;

/**
 * The tables anyone with an account can find and join. Everything here is for people
 * outside a table: only what `PublicTable` names ever leaves, and a private table answers
 * as one that does not exist.
 */
@Injectable()
export class PublicTablesService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(GroupsService) private readonly groups: GroupsService,
    @Inject(TableRooms) private readonly rooms: TableRooms,
  ) {}

  /** The newest first. Every word of the search has to be somewhere in what is shown. */
  async list(userId: string, query: PublicTablesQuery): Promise<PublicTables> {
    const { search, language, access, free, page } = query;
    const text = plainColumn(
      Prisma.sql`concat_ws(' ', "Table"."name", "Table"."description", "Campaign"."name")`,
    );
    const words = plain(search).split(/\s+/).filter(Boolean);
    const conditions = [
      access
        ? Prisma.sql`"Table"."access" = ${access}::"TableAccess"`
        : Prisma.sql`"Table"."access" <> 'private'`,
      ...words.map((word) => Prisma.sql`${text} LIKE ${patternOf(word)}`),
      ...(language ? [Prisma.sql`"Table"."language" = ${language}`] : []),
      ...(free
        ? [
            Prisma.sql`"Table"."seats" > (
              SELECT COUNT(*) FROM "TableMember"
              WHERE "TableMember"."tableId" = "Table"."id" AND "TableMember"."role" = 'player'
            )`,
          ]
        : []),
    ];
    // One more than a page tells whether there is another.
    const found = await this.db.$queryRaw<{ id: string }[]>`
      SELECT "Table"."id" FROM "Table"
      LEFT JOIN "Campaign" ON "Campaign"."id" = "Table"."campaignId"
      WHERE ${Prisma.join(conditions, ' AND ')}
      ORDER BY "Table"."createdAt" DESC, "Table"."id"
      LIMIT ${PAGE_SIZE + 1} OFFSET ${page * PAGE_SIZE}`;
    const ids = found.slice(0, PAGE_SIZE).map(({ id }) => id);
    const rows = await this.db.table.findMany({
      where: { id: { in: ids }, access: { not: 'private' } },
      include: withPublicFacts(userId),
    });
    const byId = new Map(rows.map((row) => [row.id, row]));
    return {
      tables: ids.flatMap((id) => {
        const row = byId.get(id);
        return row ? [this.view(row, userId)] : [];
      }),
      more: found.length > PAGE_SIZE,
    };
  }

  async get(userId: string, tableId: string): Promise<PublicTable> {
    const table = await this.db.table.findFirst({
      where: { id: tableId, access: { not: 'private' } },
      include: withPublicFacts(userId),
    });
    if (!table) throw refuse('not-found');
    return this.view(table, userId);
  }

  /** Only for an open table; the page someone has may be from before it was closed. */
  async join(userId: string, tableId: string): Promise<JoinedTable> {
    const { access, standing } = await this.get(userId, tableId);
    if (access === 'closed' && standing !== 'member') throw refuse('table-changed');
    if (standing === 'member') return { tableId };
    return this.groups.admit(userId, { id: tableId, access: 'open' }, 'not-found');
  }

  private view(table: PublicRow, userId: string): PublicTable {
    const { id, name, description, seats, access, campaign, members, _count } = table;
    const gameMaster = members.find(({ role }) => role === 'gm')?.user;
    if (!gameMaster) throw new Error(`Table ${id} has no game master.`);
    if (access === 'private') throw refuse('not-found');
    return {
      ...{ id, name, description, seats, access },
      language: languageOf(table),
      gameMaster: { displayName: gameMaster.displayName, ...looksOf(gameMaster) },
      campaign: campaign && teaserOf(campaign, true),
      openSeats: openSeatsOf(seats, _count.members),
      isLive: campaign !== null && this.rooms.isLive(campaign.id),
      standing: standingOf(table, userId),
    };
  }
}

function standingOf(
  { members, requests, refusals }: PublicRow,
  userId: string,
): PublicTable['standing'] {
  if (members.some((member) => member.userId === userId)) return 'member';
  if (refusals.length > 0) return 'refused';
  return requests.length > 0 ? 'waiting' : 'outside';
}
