import { randomUUID } from 'node:crypto';
import type {
  InvitePreview,
  PublicTable,
  PublicTables,
  TableDetail,
  TableInput,
} from '@app/shared';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { CAMPAIGN, startApi, TABLE, type Api, type Person } from './api.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

/** A public table of the same game master. */
const open = async (changes: Partial<TableInput> = {}, campaignId: string | null = null) => {
  const gm = await api.person('Mestre');
  const { id } = await api.createTable(gm, campaignId, { access: 'open', ...changes });
  return { gm, id };
};
const list = async (query: string, { cookie }: Person) =>
  (await api.call<PublicTables>('GET', `/public-tables?${query}`, { cookie })).body;
const see = ({ cookie }: Person, id: string) =>
  api.call<PublicTable>('GET', `/public-tables/${id}`, { cookie });
const enter = ({ cookie }: Person, id: string) =>
  api.call('POST', `/public-tables/${id}/join`, { cookie });
const change = ({ cookie }: Person, id: string, changes: Partial<TableInput>) =>
  api.call<TableDetail>('PUT', `/tables/${id}`, { body: { ...TABLE, ...changes }, cookie });
/** A word no other test wrote; tests share one database. */
const word = () => `w${randomUUID().slice(0, 8)}`;

const NOT_FOUND = { status: 404, body: { error: 'not-found' } };
const FULL = { status: 409, body: { error: 'table-full' } };
const INVITE_ONLY = { status: 403, body: { error: 'table-invite-only' } };

describe('the public tables', () => {
  it('are only those their owner opened, and only for people with an account', async () => {
    const mark = word();
    const { gm, id } = await open({ name: mark });
    const hidden = await api.createTable(gm, null, { name: mark });
    const eva = await api.person('Eva');
    const ids = async () => (await list(`search=${mark}`, eva)).tables.map((table) => table.id);
    expect(await ids()).toEqual([id]);
    expect(await see(eva, hidden.id)).toMatchObject(NOT_FOUND);
    expect(await enter(eva, hidden.id)).toMatchObject(NOT_FOUND);
    expect((await api.call('GET', '/public-tables')).status).toBe(401);
    expect((await api.call('GET', `/public-tables/${id}`)).status).toBe(401);
    expect((await api.call('POST', `/public-tables/${id}/join`)).status).toBe(401);

    // Closing it takes it off the list and removes nobody.
    expect((await enter(eva, id)).status).toBe(200);
    expect((await change(gm, id, { name: mark })).body.memberCount).toBe(2);
    expect(await ids()).toEqual([]);
    expect(await see(eva, id)).toMatchObject(NOT_FOUND);
  });

  it('tell nothing of the players or of what the campaign holds', async () => {
    const gm = await api.person('Mestre');
    const { id: campaignId } = await api.createCampaign(gm, { description: 'O barão é o vilão.' });
    const { id } = await open({ description: 'Toda sexta.', seats: 3 }, campaignId);
    // Someone who shares no other table with them.
    const [bia, eva] = [await api.person('Bia'), await api.person('Estranha')];
    await enter(bia, id);
    // Everything there is, so anything new has to be decided here too.
    const seen = {
      ...{ id, name: TABLE.name, description: 'Toda sexta.', language: 'pt', access: 'open' },
      gameMaster: { displayName: 'Mestre', avatarId: null, accent: 'cyan' },
      campaign: {
        ...{ name: CAMPAIGN.name, system: 'dnd5e' },
        ...{ coverBiome: CAMPAIGN.coverBiome, coverSeed: CAMPAIGN.coverSeed, coverId: null },
      },
      ...{ seats: 3, openSeats: 2, isLive: false, standing: 'outside' },
    };
    expect((await see(eva, id)).body).toEqual(seen);
    expect((await see(bia, id)).body).toEqual({ ...seen, standing: 'member' });
    // Finding a table opens nothing in it.
    for (const path of [`/tables/${id}`, `/campaigns/${campaignId}`, `/profiles/${gm.id}`]) {
      expect(await api.call('GET', path, { cookie: eva.cookie })).toMatchObject(NOT_FOUND);
    }
  });

  it('are found by words, language and free seats, whatever the accents', async () => {
    const mark = word();
    const gm = await api.person('Mestre');
    const { id: campaignId } = await api.createCampaign(gm, { name: 'O Coração de Gelo' });
    const { id: first } = await open({ name: `${mark} Sessão`, seats: 1 }, campaignId);
    const { id: second } = await open({ name: mark, description: '100% a_b', language: 'en' });
    const eva = await api.person('Eva');
    const ids = async (search: string, rest = '') => {
      const query = new URLSearchParams({ search: `${mark} ${search}` });
      return (await list(`${query}${rest}`, eva)).tables.map(({ id }) => id);
    };
    expect(await ids('')).toEqual([second, first]);
    expect(await ids('SESSAO')).toEqual([first]);
    expect(await ids('gelo coracao')).toEqual([first]);
    expect(await ids('100%')).toEqual([second]);
    expect(await ids('a_b')).toEqual([second]);
    expect(await ids('a%b')).toEqual([]);
    expect(await ids("' OR 1=1 --")).toEqual([]);
    expect(await ids('', '&language=en')).toEqual([second]);
    await enter(eva, first);
    expect(await ids('', '&free=1')).toEqual([second]);
    expect(await ids('')).toEqual([second, first]);
    for (const query of [
      'language=xx',
      'free=2',
      'page=-1',
      'page=x',
      'other=1',
      'search=a&search=b',
    ]) {
      const reply = await api.call('GET', `/public-tables?${query}`, { cookie: eva.cookie });
      expect(reply).toMatchObject({ status: 400, body: { error: 'invalid-request' } });
    }
  });

  it('come in pages', async () => {
    const mark = word();
    const { id: ownerId } = await api.person('Mestre');
    await api.database.$transaction(
      Array.from({ length: 25 }, () =>
        api.database.table.create({
          data: {
            ...{ ...TABLE, name: mark, access: 'open', ownerId },
            members: { create: { userId: ownerId, role: 'gm' } },
          },
        }),
      ),
    );
    const eva = await api.person('Eva');
    const pages = [await list(`search=${mark}`, eva), await list(`search=${mark}&page=1`, eva)];
    expect(pages.map(({ tables, more }) => [tables.length, more])).toEqual([
      [24, true],
      [1, false],
    ]);
    expect(new Set(pages.flatMap(({ tables }) => tables.map(({ id }) => id))).size).toBe(25);
  });

  it('show when the group is there, which takes the game master and a player', async () => {
    const gm = await api.person('Mestre');
    const { id: campaignId } = await api.createCampaign(gm);
    const { id } = await open({}, campaignId);
    const [bia, eva] = [await api.person('Bia'), await api.person('Eva')];
    await enter(bia, id);
    const isLive = async () => (await see(eva, id)).body.isLive;
    await sit(api, gm, campaignId);
    expect(await isLive()).toBe(false);
    await sit(api, bia, campaignId);
    await vi.waitFor(async () => expect(await isLive()).toBe(true));
  });

  it('show the picture of the game master, but not the ones of the players', async () => {
    const [ana, rui] = [await api.signUp('Ana'), await api.signUp('Rui')];
    const eva = await api.person('Eva');
    const picture = await sharp({
      create: { width: 32, height: 32, channels: 3, background: '#357' },
    })
      .png()
      .toBuffer();
    const avatarOf = async ({ cookie }: Person) => {
      const reply = await api.upload<{ avatarId: string }>('PUT', '/profiles/me/avatar', picture, {
        cookie,
      });
      return reply.body.avatarId;
    };
    const [hers, his] = [await avatarOf(ana), await avatarOf(rui)];
    const opens = async (imageId: string) =>
      (
        await fetch(`${api.origin}/api/images/${imageId}/small`, {
          headers: { cookie: eva.cookie! },
        })
      ).status;
    const { id } = await api.createTable(ana);
    expect(await opens(hers)).toBe(404);
    await change(ana, id, { access: 'open' });
    expect((await enter(rui, id)).status).toBe(200);
    expect([await opens(hers), await opens(his)]).toEqual([200, 404]);
  });
});

describe('the seats of a table', () => {
  it('are for players, and go to who comes first', async () => {
    const { gm, id } = await open({ seats: 2 });
    const names = ['Bia', 'Caio', 'Eva', 'Davi'];
    const people = await Promise.all(names.map((name) => api.person(name)));
    const replies = await Promise.all(people.map((person) => enter(person, id)));
    expect(replies.map(({ status }) => status).sort()).toEqual([200, 200, 409, 409]);
    expect(replies.find(({ status }) => status === 409)).toMatchObject(FULL);
    const get = () => api.call<TableDetail>('GET', `/tables/${id}`, { cookie: gm.cookie });
    expect((await get()).body).toMatchObject({ memberCount: 3, seats: 2, openSeats: 0 });

    // Whoever is there already just goes in; leaving makes room for someone else.
    const inside = people[replies.findIndex(({ status }) => status === 200)]!;
    const outside = people[replies.findIndex(({ status }) => status === 409)]!;
    expect((await enter(inside, id)).status).toBe(200);
    expect((await enter(gm, id)).status).toBe(200);
    expect((await get()).body).toMatchObject({ role: 'gm', memberCount: 3 });
    await api.call('DELETE', `/tables/${id}/members/${inside.id}`, { cookie: inside.cookie });
    expect((await enter(outside, id)).status).toBe(200);
    expect(await enter(inside, id)).toMatchObject(FULL);
  });

  it('count for invites too, and having fewer removes nobody', async () => {
    const { gm, players, tableId, code } = await api.group('Bia', 'Caio');
    const eva = await api.person('Eva');
    const fewer = await change(gm, tableId, { seats: 1 });
    expect(fewer.body).toMatchObject({ memberCount: 3, seats: 1, openSeats: 0 });
    const preview = await api.call<InvitePreview>('GET', `/invites/${code}`);
    expect(preview.body.isFull).toBe(true);
    const join = ({ cookie }: Person) => api.call('POST', `/invites/${code}/join`, { cookie });
    expect(await join(eva)).toMatchObject(FULL);
    expect((await join(players[0]!)).status).toBe(200);
    await change(gm, tableId, { seats: 3 });
    expect((await join(eva)).status).toBe(200);
    for (const seats of [0, 21, 1.5]) {
      expect((await change(gm, tableId, { seats })).status).toBe(400);
    }
  });
});

describe('someone removed from a public table', () => {
  it('comes back only by an invite, unlike who left by themself', async () => {
    const { gm, id } = await open();
    const [bia, caio] = [await api.person('Bia'), await api.person('Caio')];
    const remove = (person: Person, by: Person) =>
      api.call('DELETE', `/tables/${id}/members/${person.id}`, { cookie: by.cookie });
    for (const person of [bia, caio]) await enter(person, id);
    await remove(bia, gm);
    await remove(caio, caio);
    expect(await enter(bia, id)).toMatchObject(INVITE_ONLY);
    expect((await enter(caio, id)).status).toBe(200);

    await api.join(bia, await api.invite(gm, id));
    await remove(bia, bia);
    expect((await enter(bia, id)).status).toBe(200);
  });
});
