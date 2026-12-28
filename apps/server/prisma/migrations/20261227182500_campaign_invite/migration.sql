-- AlterTable
ALTER TABLE "Campaign" ADD COLUMN     "inviteCode" VARCHAR(32);

-- CreateIndex
CREATE UNIQUE INDEX "Campaign_inviteCode_key" ON "Campaign"("inviteCode");
