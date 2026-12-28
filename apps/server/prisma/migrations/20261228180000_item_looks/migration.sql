-- The item of the SRD one was made from, whose picture it shows while it has none of its own.
ALTER TABLE "Item" ADD COLUMN "basedOn" VARCHAR(60);
