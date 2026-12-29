-- Tables may be public now, and have a number of seats. The ones that exist stay private.

-- CreateEnum
CREATE TYPE "TableAccess" AS ENUM ('private', 'open');

-- AlterTable
ALTER TABLE "Table" ADD COLUMN "access" "TableAccess" NOT NULL DEFAULT 'private',
ADD COLUMN "language" VARCHAR(2) NOT NULL DEFAULT 'en',
ADD COLUMN "seats" INTEGER NOT NULL DEFAULT 5;

-- A table speaks what its owner reads, and has a seat for everyone who plays at it.
UPDATE "Table" SET
    "language" = "User"."language",
    "seats" = LEAST(20, GREATEST(5, (
        SELECT COUNT(*) FROM "TableMember"
        WHERE "TableMember"."tableId" = "Table"."id" AND "TableMember"."role" = 'player'
    )))
FROM "User" WHERE "User"."id" = "Table"."ownerId";

-- CreateTable
CREATE TABLE "TableRefusal" (
    "tableId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TableRefusal_pkey" PRIMARY KEY ("tableId","userId")
);

-- CreateIndex
CREATE INDEX "Table_access_createdAt_idx" ON "Table"("access", "createdAt");

-- CreateIndex
CREATE INDEX "TableRefusal_userId_idx" ON "TableRefusal"("userId");

-- AddForeignKey
ALTER TABLE "TableRefusal" ADD CONSTRAINT "TableRefusal_tableId_fkey" FOREIGN KEY ("tableId") REFERENCES "Table"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TableRefusal" ADD CONSTRAINT "TableRefusal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
