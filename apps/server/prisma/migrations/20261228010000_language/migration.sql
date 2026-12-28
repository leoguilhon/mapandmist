-- What people read the platform in. Whoever is here already has not chosen yet either.
ALTER TABLE "User" ADD COLUMN "language" VARCHAR(2) NOT NULL DEFAULT 'en';
