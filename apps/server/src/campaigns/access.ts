import type { CampaignRole } from '@app/shared';
import type { Prisma } from '../generated/prisma/client.js';
import type { Database } from '../store/database.js';

/**
 * Who may do what with a campaign. At a table, its game master runs every campaign the
 * table has, and the players only know the one being played. Without a table, a campaign
 * is its author's alone.
 */

/** The campaigns someone is the game master of. */
export const runBy = (userId: string) =>
  ({
    OR: [
      { tableId: null, authorId: userId },
      { table: { members: { some: { userId, role: 'gm' } } } },
    ],
  }) satisfies Prisma.CampaignWhereInput;

/** The campaigns someone may open, as game master or player. */
export const openTo = (userId: string) =>
  ({
    OR: [...runBy(userId).OR, { playedAt: { members: { some: { userId } } } }],
  }) satisfies Prisma.CampaignWhereInput;

/** The people someone shares a table with, and themself. */
export const playsWith = (userId: string) =>
  ({
    memberships: { some: { table: { members: { some: { userId } } } } },
  }) satisfies Prisma.UserWhereInput;

/**
 * The people someone may look at: those they share a table with, and those who wait to
 * join one where they are the owner or the game master.
 */
export const knownTo = (userId: string) =>
  ({
    OR: [
      playsWith(userId),
      {
        requests: {
          some: {
            answer: null,
            table: { OR: [{ ownerId: userId }, { members: { some: { userId, role: 'gm' } } }] },
          },
        },
      },
    ],
  }) satisfies Prisma.UserWhereInput;

/** The people who run a table anyone can find; their picture is on its page. */
export const runsPublicTable = {
  memberships: { some: { role: 'gm', table: { access: { not: 'private' } } } },
} satisfies Prisma.UserWhereInput;

/** Someone's role in a campaign, or undefined when it is not open to them. */
export async function roleIn(
  db: Database,
  userId: string,
  campaignId: string,
): Promise<CampaignRole | undefined> {
  const campaign = await db.campaign.findFirst({
    where: { id: campaignId, ...openTo(userId) },
    select: { table: { select: { members: { where: { userId }, select: { role: true } } } } },
  });
  if (!campaign) return undefined;
  return campaign.table ? campaign.table.members[0]?.role : 'gm';
}

/** Whether someone is of the group of a campaign, so that things in it can be theirs. */
export async function isInGroup(
  db: Database,
  userId: string,
  campaignId: string,
): Promise<boolean> {
  const count = await db.campaign.count({
    where: {
      id: campaignId,
      OR: [{ tableId: null, authorId: userId }, { table: { members: { some: { userId } } } }],
    },
  });
  return count > 0;
}
