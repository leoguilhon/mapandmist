-- CreateTable
CREATE TABLE "Item" (
    "id" UUID NOT NULL,
    "campaignId" UUID NOT NULL,
    "name" VARCHAR(60) NOT NULL,
    "item" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Item_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Item_campaignId_idx" ON "Item"("campaignId");

-- AddForeignKey
ALTER TABLE "Item" ADD CONSTRAINT "Item_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Characters made before start carrying nothing and casting nothing.
UPDATE "Character" SET
    "sheet" = "sheet" || '{"armorBonus": 0, "spellcasting": {"ability": null, "slots": [0, 0, 0, 0, 0, 0, 0, 0, 0]}}'::jsonb,
    "state" = "state" || '{"items": [], "coins": {"platinum": 0, "gold": 0, "electrum": 0, "silver": 0, "copper": 0}, "spells": [], "slotsUsed": [0, 0, 0, 0, 0, 0, 0, 0, 0]}'::jsonb;
