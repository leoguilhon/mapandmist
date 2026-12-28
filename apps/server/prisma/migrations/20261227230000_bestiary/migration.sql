-- AlterTable
ALTER TABLE "Token" ADD COLUMN     "creatureId" UUID,
ADD COLUMN     "health" JSONB,
ADD COLUMN     "monsterId" VARCHAR(60);

-- CreateTable
CREATE TABLE "Creature" (
    "id" UUID NOT NULL,
    "campaignId" UUID NOT NULL,
    "name" VARCHAR(60) NOT NULL,
    "statBlock" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Creature_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Creature_campaignId_idx" ON "Creature"("campaignId");

-- CreateIndex
CREATE INDEX "Token_creatureId_idx" ON "Token"("creatureId");

-- AddForeignKey
ALTER TABLE "Token" ADD CONSTRAINT "Token_creatureId_fkey" FOREIGN KEY ("creatureId") REFERENCES "Creature"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Creature" ADD CONSTRAINT "Creature_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

