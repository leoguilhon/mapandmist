-- Sheets that exist already say nothing about it yet.
UPDATE "Character" SET "sheet" = "sheet" || '{"appearance": ""}'::jsonb;

-- AlterTable
ALTER TABLE "Character" ADD COLUMN     "faceCrop" JSONB,
ADD COLUMN     "faceId" UUID,
ADD COLUMN     "portraitId" UUID;

-- CreateIndex
CREATE INDEX "Character_portraitId_idx" ON "Character"("portraitId");

-- CreateIndex
CREATE INDEX "Character_faceId_idx" ON "Character"("faceId");

-- AddForeignKey
ALTER TABLE "Character" ADD CONSTRAINT "Character_portraitId_fkey" FOREIGN KEY ("portraitId") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Character" ADD CONSTRAINT "Character_faceId_fkey" FOREIGN KEY ("faceId") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

