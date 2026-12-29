-- A campaign was also the group that played it. Each one becomes a table of its own,
-- with the same people and the same invite link, that plays that campaign.

-- CreateTable
CREATE TABLE "Table" (
    "id" UUID NOT NULL,
    "name" VARCHAR(60) NOT NULL,
    "description" VARCHAR(600) NOT NULL,
    "ownerId" UUID NOT NULL,
    "inviteCode" VARCHAR(32),
    "campaignId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Table_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TableMember" (
    "tableId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "role" "CampaignRole" NOT NULL,
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TableMember_pkey" PRIMARY KEY ("tableId","userId")
);

-- AlterTable
ALTER TABLE "Campaign" ADD COLUMN "authorId" UUID, ADD COLUMN "tableId" UUID;

-- The game master made the campaign, because until now nobody else could have.
UPDATE "Campaign" SET "authorId" = "CampaignMember"."userId"
FROM "CampaignMember"
WHERE "CampaignMember"."campaignId" = "Campaign"."id" AND "CampaignMember"."role" = 'gm';

-- One without a game master is out of everyone's reach.
DELETE FROM "Campaign" WHERE "authorId" IS NULL;

-- The table takes the id of its first campaign; from now on they have nothing in common.
INSERT INTO "Table" ("id", "name", "description", "ownerId", "inviteCode", "campaignId", "createdAt", "updatedAt")
SELECT "id", "name", "description", "authorId", "inviteCode", "id", "createdAt", "updatedAt" FROM "Campaign";

INSERT INTO "TableMember" ("tableId", "userId", "role", "joinedAt")
SELECT "campaignId", "userId", "role", "joinedAt" FROM "CampaignMember";

UPDATE "Campaign" SET "tableId" = "id";

-- DropTable
DROP TABLE "CampaignMember";

-- AlterTable
ALTER TABLE "Campaign" ALTER COLUMN "authorId" SET NOT NULL, DROP COLUMN "inviteCode";

-- CreateIndex
CREATE UNIQUE INDEX "Table_inviteCode_key" ON "Table"("inviteCode");

-- CreateIndex
CREATE UNIQUE INDEX "Table_campaignId_key" ON "Table"("campaignId");

-- CreateIndex
CREATE INDEX "Table_ownerId_idx" ON "Table"("ownerId");

-- CreateIndex
CREATE INDEX "TableMember_userId_idx" ON "TableMember"("userId");

-- CreateIndex
CREATE INDEX "Campaign_authorId_idx" ON "Campaign"("authorId");

-- CreateIndex
CREATE INDEX "Campaign_tableId_idx" ON "Campaign"("tableId");

-- AddForeignKey
ALTER TABLE "Table" ADD CONSTRAINT "Table_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Table" ADD CONSTRAINT "Table_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TableMember" ADD CONSTRAINT "TableMember_tableId_fkey" FOREIGN KEY ("tableId") REFERENCES "Table"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TableMember" ADD CONSTRAINT "TableMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Campaign" ADD CONSTRAINT "Campaign_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Campaign" ADD CONSTRAINT "Campaign_tableId_fkey" FOREIGN KEY ("tableId") REFERENCES "Table"("id") ON DELETE SET NULL ON UPDATE CASCADE;
