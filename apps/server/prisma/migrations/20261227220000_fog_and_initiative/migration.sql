-- AlterTable
ALTER TABLE "Scene" ADD COLUMN     "fight" JSONB,
ADD COLUMN     "fogAreas" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "veilId" UUID;

-- AlterTable
ALTER TABLE "Token" ADD COLUMN     "characterId" UUID,
ADD COLUMN     "initiativeBonus" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE UNIQUE INDEX "Scene_veilId_key" ON "Scene"("veilId");

-- CreateIndex
CREATE INDEX "Token_characterId_idx" ON "Token"("characterId");

-- AddForeignKey
ALTER TABLE "Token" ADD CONSTRAINT "Token_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE SET NULL ON UPDATE CASCADE;

