-- People may ask to join a table, and its game master may change.

-- AlterEnum
ALTER TYPE "TableAccess" ADD VALUE 'closed';

-- CreateEnum
CREATE TYPE "RequestAnswer" AS ENUM ('accepted', 'refused');

-- AlterTable
ALTER TABLE "Campaign" ADD COLUMN "broughtById" UUID;

-- Until now only the game master of a table brought campaigns to it.
UPDATE "Campaign" SET "broughtById" = "authorId" WHERE "tableId" IS NOT NULL;

-- CreateTable
CREATE TABLE "TableRequest" (
    "tableId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "message" VARCHAR(300) NOT NULL,
    "answer" "RequestAnswer",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TableRequest_pkey" PRIMARY KEY ("tableId","userId")
);

-- CreateIndex
CREATE INDEX "TableRequest_userId_idx" ON "TableRequest"("userId");

-- CreateIndex
CREATE INDEX "Campaign_broughtById_idx" ON "Campaign"("broughtById");

-- AddForeignKey
ALTER TABLE "Campaign" ADD CONSTRAINT "Campaign_broughtById_fkey" FOREIGN KEY ("broughtById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TableRequest" ADD CONSTRAINT "TableRequest_tableId_fkey" FOREIGN KEY ("tableId") REFERENCES "Table"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TableRequest" ADD CONSTRAINT "TableRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
