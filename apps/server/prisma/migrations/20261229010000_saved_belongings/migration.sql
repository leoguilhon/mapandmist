-- AlterTable
ALTER TABLE "Campaign" ADD COLUMN     "acceptsSaved" BOOLEAN NOT NULL DEFAULT false;

-- Copies made before this one kept nothing of what the character had.
ALTER TABLE "SavedCharacter" ADD COLUMN     "belongings" JSONB NOT NULL DEFAULT '{"items": [], "coins": {"platinum": 0, "gold": 0, "electrum": 0, "silver": 0, "copper": 0}, "spells": []}',
ADD COLUMN     "faceCrop" JSONB;
ALTER TABLE "SavedCharacter" ALTER COLUMN "belongings" DROP DEFAULT;
UPDATE "SavedCharacter" SET "faceCrop" = '{"x": 0, "y": 0, "size": 1}' WHERE "faceId" IS NOT NULL;
