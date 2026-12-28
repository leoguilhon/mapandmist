-- AlterTable
ALTER TABLE "Token" ADD COLUMN     "item" JSONB,
ADD COLUMN     "takeable" BOOLEAN NOT NULL DEFAULT true;
