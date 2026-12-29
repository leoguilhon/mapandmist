-- AlterTable
ALTER TABLE "Campaign" ADD COLUMN "coverImageId" UUID;

-- CreateIndex
CREATE UNIQUE INDEX "Campaign_coverImageId_key" ON "Campaign"("coverImageId");

-- AddForeignKey
ALTER TABLE "Campaign" ADD CONSTRAINT "Campaign_coverImageId_fkey" FOREIGN KEY ("coverImageId") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;
