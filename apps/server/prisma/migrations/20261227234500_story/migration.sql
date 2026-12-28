-- CreateTable
CREATE TABLE "StoryPage" (
    "id" UUID NOT NULL,
    "campaignId" UUID NOT NULL,
    "chapter" VARCHAR(60) NOT NULL,
    "title" VARCHAR(80) NOT NULL,
    "text" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "sceneId" UUID,
    "x" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "y" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StoryPage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "StoryPage_campaignId_idx" ON "StoryPage"("campaignId");

-- CreateIndex
CREATE INDEX "StoryPage_sceneId_idx" ON "StoryPage"("sceneId");

-- AddForeignKey
ALTER TABLE "StoryPage" ADD CONSTRAINT "StoryPage_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StoryPage" ADD CONSTRAINT "StoryPage_sceneId_fkey" FOREIGN KEY ("sceneId") REFERENCES "Scene"("id") ON DELETE SET NULL ON UPDATE CASCADE;
