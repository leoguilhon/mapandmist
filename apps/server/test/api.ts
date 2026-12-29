import 'reflect-metadata';
import { randomUUID } from 'node:crypto';
import { mkdtemp, rm } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { NestFactory } from '@nestjs/core';
import type { Language } from '@app/dnd5e';
import type { Account, CampaignDetail, TableDetail, TableInput } from '@app/shared';
import { expect, inject } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureHttp } from '../src/http/configure.js';
import { openDatabase } from '../src/store/database.js';
import { TableRooms } from '../src/tables/table-rooms.js';

export const PASSWORD = 'correct horse battery';
export const CAMPAIGN = {
  name: 'A Mina Perdida',
  description: '',
  coverBiome: 'forest',
  coverSeed: 42,
  acceptsSaved: false,
};

export const TABLE: TableInput = {
  ...{ name: 'Mesa de sexta', description: '' },
  ...{ access: 'private', seats: 5, language: 'pt' },
};

export interface Person {
  readonly id: string;
  readonly email: string;
  readonly cookie: string | undefined;
}

export interface Reply<T> {
  readonly status: number;
  readonly body: T;
  readonly cookie: string | undefined;
}

export type Api = Awaited<ReturnType<typeof startApi>>;

/**
 * The whole server on a free port. Test files share one database, so people get
 * unique emails and tests only look at what they created.
 */
export async function startApi({
  tables = false,
  artwork = '../../packages/artwork',
}: { tables?: boolean; artwork?: string } = {}) {
  const database = openDatabase(inject('databaseUrl'));
  const uploads = await mkdtemp(path.join(tmpdir(), 'tabletop-'));
  const folders = {
    uploads,
    readyMaps: '../../packages/adventures/maps',
    artwork,
  };
  const module = AppModule.create(database, folders);
  const app = await NestFactory.create(module, { logger: false });
  configureHttp(app);
  if (tables) await app.get(TableRooms).open(app.getHttpServer());
  await app.listen(0, '127.0.0.1');
  const origin = `http://127.0.0.1:${(app.getHttpServer().address() as AddressInfo).port}`;

  async function call<T = { error: string }>(
    method: string,
    path: string,
    { body, cookie }: { body?: unknown; cookie?: string | undefined } = {},
  ): Promise<Reply<T>> {
    const response = await fetch(`${origin}/api${path}`, {
      method,
      headers: {
        ...(method === 'GET' ? {} : { 'content-type': 'application/json' }),
        ...(cookie ? { cookie } : {}),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const text = await response.text();
    return {
      status: response.status,
      body: (text ? JSON.parse(text) : undefined) as T,
      cookie: response.headers.get('set-cookie')?.split(';')[0],
    };
  }

  /** Sends a picture as the body, the way the client uploads files. */
  async function upload<T = { error: string }>(
    method: string,
    path: string,
    file: Buffer,
    { cookie, type = 'image/png' }: { cookie?: string | undefined; type?: string } = {},
  ): Promise<{ status: number; body: T }> {
    const response = await fetch(`${origin}/api${path}`, {
      method,
      headers: { 'content-type': type, ...(cookie ? { cookie } : {}) },
      body: new Uint8Array(file),
    });
    const text = await response.text();
    return { status: response.status, body: (text ? JSON.parse(text) : undefined) as T };
  }

  async function signUp(displayName: string, language: Language = 'pt'): Promise<Person> {
    const email = `${displayName.toLowerCase()}-${randomUUID()}@example.com`;
    const reply = await call<Account>('POST', '/auth/register', {
      body: { displayName, email, password: PASSWORD, language },
    });
    expect(reply.status).toBe(201);
    return { id: reply.body.id, email, cookie: reply.cookie };
  }

  async function createCampaign({ cookie }: Person, changes = {}): Promise<CampaignDetail> {
    const reply = await call<CampaignDetail>('POST', '/campaigns', {
      body: { ...CAMPAIGN, ...changes },
      cookie,
    });
    expect(reply.status).toBe(201);
    return reply.body;
  }

  /** A table that plays a campaign, or none yet. */
  async function createTable(
    { cookie }: Person,
    campaignId: string | null = null,
    changes: Partial<TableInput> = {},
  ): Promise<TableDetail> {
    const reply = await call<TableDetail>('POST', '/tables', {
      body: { ...TABLE, ...changes, campaignId },
      cookie,
    });
    expect(reply.status).toBe(201);
    return reply.body;
  }

  /** The code of a new invite link. */
  async function invite({ cookie }: Person, tableId: string): Promise<string> {
    const reply = await call<TableDetail>('POST', `/tables/${tableId}/invite`, { cookie });
    expect(reply.status).toBe(201);
    return reply.body.inviteCode!;
  }

  async function join({ cookie }: Person, code: string): Promise<void> {
    expect((await call('POST', `/invites/${code}/join`, { cookie })).status).toBe(200);
  }

  const known = new Map<string, Promise<Person>>();
  /** The same person every time; the server limits how many accounts are created in a row. */
  function person(name: string, language: Language = 'pt'): Promise<Person> {
    const found = known.get(name) ?? signUp(name, language);
    known.set(name, found);
    return found;
  }

  /** A new campaign of the same game master, at a table with players by name. */
  async function group(...names: string[]) {
    const people = await Promise.all(['Mestre', ...names].map((name) => person(name)));
    const [gm, ...players] = people as [Person, ...Person[]];
    const { id } = await createCampaign(gm);
    const { id: tableId } = await createTable(gm, id);
    const code = await invite(gm, tableId);
    for (const player of players) await join(player, code);
    return { gm, players, id, tableId, code };
  }

  async function close(): Promise<void> {
    await app.close();
    await database.$disconnect();
    await rm(uploads, { recursive: true, force: true });
  }

  return {
    origin,
    database,
    uploads,
    call,
    upload,
    signUp,
    person,
    createCampaign,
    createTable,
    invite,
    join,
    group,
    close,
  };
}
