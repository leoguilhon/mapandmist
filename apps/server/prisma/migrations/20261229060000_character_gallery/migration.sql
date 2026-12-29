-- AlterTable
ALTER TABLE "SavedCharacter" ADD COLUMN "inGallery" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "campaignName" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "SavedCharacter_inGallery_savedAt_idx" ON "SavedCharacter"("inGallery", "savedAt");
