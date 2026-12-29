-- AlterTable
ALTER TABLE "Scene" ADD COLUMN "position" INTEGER NOT NULL DEFAULT 0;

-- The maps there are stay in the order they were listed in, the newest first.
UPDATE "Scene" SET "position" = "placed"."position"
FROM (
  SELECT "id", ROW_NUMBER() OVER (PARTITION BY "campaignId" ORDER BY "createdAt" DESC, "id") - 1 AS "position"
  FROM "Scene"
) AS "placed"
WHERE "Scene"."id" = "placed"."id";

-- AlterTable
ALTER TABLE "Scene" ALTER COLUMN "position" DROP DEFAULT;
