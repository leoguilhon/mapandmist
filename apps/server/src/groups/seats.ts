import type { Prisma } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';

/** Seats without a player; none when the table has more people than seats. */
export const openSeatsOf = (seats: number, players: number) => Math.max(0, seats - players);

/**
 * One change at a time to who is at a table, or two people could take the last seat. What
 * the table allows is read after this, because it may have changed during the wait.
 */
export async function lockTable(db: Prisma.TransactionClient, tableId: string): Promise<void> {
  await db.$executeRaw`SELECT "id" FROM "Table" WHERE "id" = ${tableId}::uuid FOR UPDATE`;
}

/** Someone becomes a player of a locked table, if there is a seat. */
export async function takeSeat(
  db: Prisma.TransactionClient,
  { id: tableId, seats }: { readonly id: string; readonly seats: number },
  userId: string,
): Promise<void> {
  const players = await db.tableMember.count({ where: { tableId, role: 'player' } });
  if (openSeatsOf(seats, players) === 0) throw refuse('table-full');
  await db.tableRefusal.deleteMany({ where: { tableId, userId } });
  await db.tableMember.create({ data: { tableId, userId, role: 'player' } });
}
