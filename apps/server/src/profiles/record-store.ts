import { Inject, Injectable } from '@nestjs/common';
import { achievedWith, ACHIEVEMENT_CODES, type Achieved, type Stats } from '@app/shared';
import { playsWith, runBy } from '../campaigns/access.js';
import { DATABASE, type Database } from '../store/database.js';

/** A longer pause at the tables starts another session. */
const PAUSE_HOURS = 6;
const FACES = 20;

/** What people did at the tables: their numbers, and the achievements these give. */
@Injectable()
export class RecordStore {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  /** Everything, for the person; without what was secret, for the others. */
  async stats(userId: string, { secrets }: { readonly secrets: boolean }): Promise<Stats> {
    const [asGm, asPlayer, companions, characters, savedCharacters, maps, [said], faces] =
      await Promise.all([
        this.db.campaign.count({ where: runBy(userId) }),
        // Those the table keeps count only for who has a character there: the others may not
        // even know of them.
        this.db.campaign.count({
          where: {
            table: { members: { some: { userId, role: 'player' } } },
            OR: [{ playedAt: { isNot: null } }, { characters: { some: { ownerId: userId } } }],
          },
        }),
        this.db.user.count({
          where: { id: { not: userId }, ...playsWith(userId) },
        }),
        this.db.character.count({ where: { ownerId: userId } }),
        this.db.savedCharacter.count({ where: { userId } }),
        secrets
          ? this.db.scene.count({
              where: { campaign: runBy(userId) },
            })
          : null,
        this.db.$queryRaw<{ rolls: number; spells: number; sessions: number }[]>`
          SELECT
            count(*) FILTER (WHERE "kind" = 'roll')::int AS "rolls",
            count(*) FILTER (WHERE "kind" = 'cast')::int AS "spells",
            count(*) FILTER (
              WHERE "pause" IS NULL OR "pause" > make_interval(hours => ${PAUSE_HOURS}::int)
            )::int AS "sessions"
          FROM (
            SELECT
              "content" ->> 'kind' AS "kind",
              "createdAt" - lag("createdAt") OVER (ORDER BY "createdAt") AS "pause"
            FROM "ChatMessage"
            WHERE "authorId" = ${userId}::uuid AND (${secrets}::boolean OR NOT "private")
          ) AS "said"`,
        // The same rule as `naturalD20` in packages/dice: exactly one d20 counts.
        this.db.$queryRaw<{ face: number; times: number }[]>`
          SELECT ("faces" ->> 0)::int AS "face", count(*)::int AS "times"
          FROM (
            SELECT jsonb_path_query_array(
              "content",
              '$.result.terms[*] ? (@.kind == "dice" && @.sides == 20).dice[*] ? (@.kept == true).value'
            ) AS "faces"
            FROM "ChatMessage"
            WHERE "authorId" = ${userId}::uuid
              AND (${secrets}::boolean OR NOT "private")
              AND "content" ->> 'kind' = 'roll'
          ) AS "rolled"
          WHERE jsonb_array_length("faces") = 1
          GROUP BY 1`,
      ]);
    const timesOf = new Map(faces.map(({ face, times }) => [face, times]));
    return {
      campaignsAsGm: asGm,
      campaignsAsPlayer: asPlayer,
      companions,
      sessions: said?.sessions ?? 0,
      characters,
      savedCharacters,
      rolls: said?.rolls ?? 0,
      d20: Array.from({ length: FACES }, (_, index) => timesOf.get(index + 1) ?? 0),
      spells: said?.spells ?? 0,
      maps,
    };
  }

  /**
   * Writes down what someone has achieved so far. Called when they look at their profile
   * and before something that counts for it goes away.
   */
  async award(userId: string, stats?: Stats): Promise<void> {
    const codes = achievedWith(stats ?? (await this.stats(userId, { secrets: true })));
    await this.db.achievement.createMany({
      data: codes.map((code) => ({ userId, code })),
      skipDuplicates: true,
    });
  }

  async achievements(userId: string): Promise<Achieved[]> {
    const rows = await this.db.achievement.findMany({ where: { userId } });
    return ACHIEVEMENT_CODES.flatMap((code) => {
      const row = rows.find((one) => one.code === code);
      return row ? [{ code, at: row.at.toISOString() }] : [];
    });
  }
}
