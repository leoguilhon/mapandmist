import { execSync } from 'node:child_process';
import pg from 'pg';
import type { TestProject } from 'vitest/node';

declare module 'vitest' {
  interface ProvidedContext {
    databaseUrl: string;
  }
}

const LOCAL = 'postgresql://tabletop:tabletop-local@127.0.0.1:5433/tabletop_test';

/** The tests use a real PostgreSQL database of their own, created, migrated and emptied here. */
export default async function setup(project: TestProject): Promise<void> {
  const url = process.env.TEST_DATABASE_URL ?? LOCAL;
  // Everything in it is deleted, so it must never be a database someone uses.
  if (!new URL(url).pathname.endsWith('_test')) {
    throw new Error('TEST_DATABASE_URL must name a database ending in "_test".');
  }
  execSync('pnpm exec prisma migrate deploy', {
    env: { ...process.env, DATABASE_URL: url },
    stdio: 'pipe',
  });
  const client = new pg.Client({ connectionString: url });
  await client.connect();
  await client.query('TRUNCATE "User", "Campaign" CASCADE');
  await client.end();
  project.provide('databaseUrl', url);
}
