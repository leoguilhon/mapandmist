-- The name of the picture that comes with the platform, for what has none of its own.
ALTER TABLE "Token" ADD COLUMN "artwork" VARCHAR(60);
ALTER TABLE "Creature" ADD COLUMN "artwork" VARCHAR(60);
