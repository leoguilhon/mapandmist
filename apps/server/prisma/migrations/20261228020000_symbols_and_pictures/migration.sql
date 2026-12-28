-- Tokens that are on a map already go on with the initial of their name.
ALTER TABLE "Token" ADD COLUMN "symbol" VARCHAR(20);

-- CreateEnum
CREATE TYPE "PictureKind" AS ENUM ('creatures', 'items');

-- CreateTable
CREATE TABLE "Picture" (
    "campaignId" UUID NOT NULL,
    "kind" "PictureKind" NOT NULL,
    "subjectId" VARCHAR(60) NOT NULL,
    "imageId" UUID NOT NULL,

    CONSTRAINT "Picture_pkey" PRIMARY KEY ("campaignId","kind","subjectId")
);

-- CreateIndex
CREATE INDEX "Picture_imageId_idx" ON "Picture"("imageId");

-- AddForeignKey
ALTER TABLE "Picture" ADD CONSTRAINT "Picture_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Picture" ADD CONSTRAINT "Picture_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "Image"("id") ON DELETE CASCADE ON UPDATE CASCADE;
