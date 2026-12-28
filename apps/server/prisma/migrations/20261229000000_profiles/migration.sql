-- AlterTable
ALTER TABLE "User" ADD COLUMN     "accent" VARCHAR(12) NOT NULL DEFAULT 'cyan',
ADD COLUMN     "avatarId" UUID,
ADD COLUMN     "bio" VARCHAR(400) NOT NULL DEFAULT '',
ADD COLUMN     "playStyle" VARCHAR(8),
ADD COLUMN     "profileShared" BOOLEAN NOT NULL DEFAULT true;

-- CreateTable
CREATE TABLE "Achievement" (
    "userId" UUID NOT NULL,
    "code" VARCHAR(20) NOT NULL,
    "at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Achievement_pkey" PRIMARY KEY ("userId","code")
);

-- CreateTable
CREATE TABLE "SavedCharacter" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "characterId" UUID,
    "campaignName" VARCHAR(60) NOT NULL,
    "name" VARCHAR(60) NOT NULL,
    "sheet" JSONB NOT NULL,
    "portraitId" UUID,
    "faceId" UUID,
    "faceOriginId" UUID,
    "savedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedCharacter_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SavedCharacter_portraitId_key" ON "SavedCharacter"("portraitId");

-- CreateIndex
CREATE UNIQUE INDEX "SavedCharacter_faceId_key" ON "SavedCharacter"("faceId");

-- CreateIndex
CREATE INDEX "SavedCharacter_characterId_idx" ON "SavedCharacter"("characterId");

-- CreateIndex
CREATE UNIQUE INDEX "SavedCharacter_userId_characterId_key" ON "SavedCharacter"("userId", "characterId");

-- CreateIndex
CREATE UNIQUE INDEX "User_avatarId_key" ON "User"("avatarId");

-- AddForeignKey
ALTER TABLE "Achievement" ADD CONSTRAINT "Achievement_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedCharacter" ADD CONSTRAINT "SavedCharacter_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedCharacter" ADD CONSTRAINT "SavedCharacter_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE SET NULL ON UPDATE CASCADE;
