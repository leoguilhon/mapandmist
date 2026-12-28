import { existsSync } from 'node:fs';
import { defineConfig } from 'prisma/config';

// Variables already set win over the file, so the tests can point at their own database.
if (existsSync('.env')) process.loadEnvFile('.env');

// Generating the client needs no database; migrations read DATABASE_URL.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: {
    url: process.env.DATABASE_URL ?? 'postgresql://unset@127.0.0.1:5432/unset',
  },
});
