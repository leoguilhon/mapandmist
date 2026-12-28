-- AlterTable
ALTER TABLE "Token" ADD COLUMN     "coins" JSONB,
ADD COLUMN     "insideId" UUID,
ADD COLUMN     "open" BOOLEAN;

-- CreateIndex
CREATE INDEX "Token_insideId_idx" ON "Token"("insideId");

-- AddForeignKey
ALTER TABLE "Token" ADD CONSTRAINT "Token_insideId_fkey" FOREIGN KEY ("insideId") REFERENCES "Token"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- The coins of an item were kept with it.
UPDATE "Token" SET "coins" = "item" -> 'coins', "item" = "item" - 'coins' WHERE "item" ? 'coins';
