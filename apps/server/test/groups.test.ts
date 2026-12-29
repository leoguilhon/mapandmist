import { newSheet } from '@app/dnd5e';
import {
  TABLE_CLOSED,
  type CampaignDetail,
  type CampaignSummary,
  type CreatedItem,
  type InvitePreview,
  type OwnProfile,
  type TableDetail,
  type TableSummary,
} from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { CAMPAIGN, startApi, TABLE, type Api, type Person } from './api.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const get = ({ cookie }: Person, tableId: string) =>
  api.call<TableDetail>('GET', `/tables/${tableId}`, { cookie });
const play = ({ cookie }: Person, tableId: string, campaignId: string | null) =>
  api.call<TableDetail & { error?: string }>('PUT', `/tables/${tableId}/campaign`, {
    body: { campaignId },
    cookie,
  });
const release = ({ cookie }: Person, tableId: string, campaignId: string) =>
  api.call<TableDetail>('DELETE', `/tables/${tableId}/campaigns/${campaignId}`, { cookie });
const statusOf = async ({ cookie }: Person, campaignId: string) =>
  (await api.call('GET', `/campaigns/${campaignId}`, { cookie })).status;

const NOT_FOUND = { status: 404, body: { error: 'not-found' } };
const GAME_MASTER_ONLY = { status: 403, body: { error: 'game-master-only' } };
const OWNER_ONLY = { status: 403, body: { error: 'table-owner-only' } };

describe('tables', () => {
  it('belong to who creates them, who is also the game master, with or without a campaign', async () => {
    const gm = await api.person('Mestre');
    const empty = await api.createTable(gm);
    expect(empty).toMatchObject({
      ...{ role: 'gm', isOwner: true, memberCount: 1, campaign: null, kept: [], inviteCode: null },
      members: [{ userId: gm.id, role: 'gm' }],
    });
    const { id } = await api.createCampaign(gm);
    const { campaign } = await api.createTable(gm, id);
    expect(campaign).toEqual({
      ...{ id, name: CAMPAIGN.name, description: '', system: 'dnd5e' },
      ...{ coverBiome: CAMPAIGN.coverBiome, coverSeed: CAMPAIGN.coverSeed, coverId: null },
    });
    const list = await api.call<TableSummary[]>('GET', '/tables', { cookie: gm.cookie });
    expect(list.body.slice(0, 2).map((table) => table.campaign?.id ?? null)).toEqual([id, null]);
  });

  it('refuse a campaign of someone else, and leave no table behind', async () => {
    const [gm, eva] = [await api.person('Mestre'), await api.signUp('Eva')];
    const { id } = await api.createCampaign(gm);
    const body = { ...TABLE, campaignId: id };
    expect(await api.call('POST', '/tables', { body, cookie: eva.cookie })).toMatchObject(
      NOT_FOUND,
    );
    expect((await api.call('GET', '/tables', { cookie: eva.cookie })).body).toEqual([]);
  });

  it('are hidden from people outside them, and changed only by their owner', async () => {
    const { gm, players, tableId } = await api.group('Bia');
    const [bia] = players as [Person];
    const stranger = await api.person('Estranha');
    const body = { ...TABLE, name: 'Outro nome', description: 'Toda sexta.', seats: 3 };
    const change = ({ cookie }: Person) => api.call('PUT', `/tables/${tableId}`, { body, cookie });
    const remove = ({ cookie }: Person) => api.call('DELETE', `/tables/${tableId}`, { cookie });
    for (const attempt of [get(stranger, tableId), change(stranger), remove(stranger)]) {
      expect(await attempt).toMatchObject(NOT_FOUND);
    }
    expect(await change(bia)).toMatchObject(OWNER_ONLY);
    expect(await remove(bia)).toMatchObject(OWNER_ONLY);
    expect(await change(gm)).toMatchObject({ status: 200, body });
    expect((await api.call('GET', '/tables')).status).toBe(401);
  });

  it('give their campaigns back when deleted', async () => {
    const { gm, players, id, tableId } = await api.group('Bia');
    const [bia] = players as [Person];
    const seats = [await sit(api, gm, id), await sit(api, bia, id)];
    const { cookie } = gm;
    expect((await api.call('DELETE', `/tables/${tableId}`, { cookie })).status).toBe(204);
    for (const { told } of seats) {
      await vi.waitFor(() => expect(told.closed).toBe(TABLE_CLOSED));
    }
    expect(await statusOf(bia, id)).toBe(404);
    const kept = await api.call<CampaignDetail>('GET', `/campaigns/${id}`, { cookie });
    expect(kept.body).toMatchObject({ role: 'gm', memberCount: 1, table: null });
  });
});

describe('what a table plays', () => {
  it('changes, and the campaign before stays for later with everything in it', async () => {
    const { gm, players, id: first, tableId } = await api.group('Bia');
    const [bia] = players as [Person];
    const { id: second } = await api.createCampaign(gm, { name: 'A segunda' });
    const page = { chapter: '', title: 'Segredo', text: 'O barão é o vilão.' };
    const made = await api.call('POST', `/campaigns/${first}/pages`, {
      body: page,
      cookie: gm.cookie,
    });
    expect(made.status).toBe(201);
    const [master, player] = [await sit(api, gm, first), await sit(api, bia, first)];

    const changed = await play(gm, tableId, second);
    expect(changed.body).toMatchObject({ campaign: { id: second }, kept: [{ id: first }] });
    await vi.waitFor(() => expect(player.told.closed).toBe(TABLE_CLOSED));
    await vi.waitFor(() => expect(master.told.changes).toBeGreaterThan(0));
    expect(master.told.closed).toBeUndefined();
    expect([await statusOf(bia, first), await statusOf(bia, second)]).toEqual([404, 200]);
    const refused = await api.call('POST', `/campaigns/${first}/seat`, {
      body: { sceneId: null },
      cookie: bia.cookie,
    });
    expect(refused.status).toBe(404);

    // The players do not learn what waits for them.
    const seen = await get(bia, tableId);
    expect(seen.body).toMatchObject({ campaign: { id: second }, memberCount: 2 });
    expect(seen.body).not.toHaveProperty('kept');
    const list = await api.call<CampaignSummary[]>('GET', '/campaigns', { cookie: bia.cookie });
    const ids = list.body.map(({ id }) => id);
    expect([ids.includes(first), ids.includes(second)]).toEqual([false, true]);

    expect((await play(gm, tableId, first)).body.kept).toMatchObject([{ id: second }]);
    const again = await sit(api, gm, first);
    await vi.waitFor(() => expect(again.told.story).toMatchObject([{ title: 'Segredo' }]));
    expect((await play(gm, tableId, null)).body.campaign).toBeNull();
    expect(await statusOf(bia, first)).toBe(404);
  });

  it('is up to the game master, with campaigns of their own that no other table has', async () => {
    const { gm, players, id, tableId } = await api.group('Bia');
    const [bia] = players as [Person];
    const { id: hers } = await api.createCampaign(bia);
    expect(await play(bia, tableId, hers)).toMatchObject(GAME_MASTER_ONLY);
    expect(await release(bia, tableId, id)).toMatchObject(GAME_MASTER_ONLY);
    expect(await play(gm, tableId, hers)).toMatchObject(NOT_FOUND);
    const other = await api.createTable(gm);
    expect(await play(gm, other.id, id)).toMatchObject({
      status: 409,
      body: { error: 'campaign-elsewhere' },
    });
    expect((await get(gm, other.id)).body.campaign).toBeNull();

    // Taken from the first table, it can go to the other one.
    expect((await release(gm, tableId, id)).body).toMatchObject({ campaign: null, kept: [] });
    expect(await release(gm, tableId, id)).toMatchObject(NOT_FOUND);
    expect((await play(gm, other.id, id)).body.campaign?.id).toBe(id);
    expect(await statusOf(bia, id)).toBe(404);
  });

  it('goes to one table only, even when two ask at the same moment', async () => {
    const gm = await api.person('Mestre');
    const { id } = await api.createCampaign(gm);
    const tables = [await api.createTable(gm), await api.createTable(gm)];
    const replies = await Promise.all(tables.map((table) => play(gm, table.id, id)));
    expect(replies.map(({ status }) => status).sort()).toEqual([200, 409]);
  });

  it('keeps characters with their players, but not with people of another table', async () => {
    const { gm, players, id, tableId } = await api.group('Bia');
    const [bia] = players as [Person];
    const made = await api.call<CreatedItem>('POST', `/campaigns/${id}/characters`, {
      body: { name: 'Kira', ownerId: bia.id, sheet: newSheet() },
      cookie: gm.cookie,
    });
    expect(made.status).toBe(201);
    const ownerOf = async () =>
      (await api.database.character.findUniqueOrThrow({ where: { id: made.body.id } })).ownerId;
    await play(gm, tableId, null);
    expect(await ownerOf()).toBe(bia.id);
    // They can still save the character to their profile.
    const profile = await api.call<OwnProfile>('GET', '/profiles/me', { cookie: bia.cookie });
    expect(profile.body.unsaved.map(({ characterId }) => characterId)).toContain(made.body.id);

    await release(gm, tableId, id);
    await play(gm, (await api.createTable(gm)).id, id);
    expect(await ownerOf()).toBeNull();
  });

  it('counts for a player only while they know of it', async () => {
    const [gm, rui] = [await api.person('Mestre'), await api.signUp('Rui')];
    const { id: table } = await api.createTable(gm, (await api.createCampaign(gm)).id);
    await api.join(rui, await api.invite(gm, table));
    const countOf = async () =>
      (await api.call<OwnProfile>('GET', '/profiles/me', { cookie: rui.cookie })).body.stats
        .campaignsAsPlayer;
    expect(await countOf()).toBe(1);
    await play(gm, table, (await api.createCampaign(gm)).id);
    expect(await countOf()).toBe(1);
  });
});

describe('invites', () => {
  it('show the invitation without an account and let its holder join as a player', async () => {
    const { gm, id, tableId, code } = await api.group();
    const bia = await api.person('Bia');
    const preview = await api.call<InvitePreview>('GET', `/invites/${code}`);
    expect(preview.body).toEqual({
      ...{ tableName: 'Mesa de sexta', gameMaster: 'Mestre' },
      campaign: {
        ...{ name: CAMPAIGN.name, system: 'dnd5e' },
        ...{ coverBiome: CAMPAIGN.coverBiome, coverSeed: CAMPAIGN.coverSeed, coverId: null },
      },
      isFull: false,
    });
    expect((await api.call('POST', `/invites/${code}/join`)).status).toBe(401);

    const joined = await api.call('POST', `/invites/${code}/join`, { cookie: bia.cookie });
    expect(joined).toMatchObject({ status: 200, body: { tableId } });
    expect((await get(bia, tableId)).body).toMatchObject({ role: 'player', isOwner: false });
    expect(await statusOf(bia, id)).toBe(200);
    // Whoever is there already keeps their role.
    await api.join(gm, code);
    expect((await get(gm, tableId)).body).toMatchObject({ role: 'gm', memberCount: 2 });
  });

  it('work for a table that has not chosen a campaign', async () => {
    const gm = await api.person('Mestre');
    const { id } = await api.createTable(gm);
    const preview = await api.call('GET', `/invites/${await api.invite(gm, id)}`);
    expect(preview.body).toMatchObject({ campaign: null });
  });

  it('stop working when replaced or switched off', async () => {
    const { gm, tableId, code: first } = await api.group();
    const second = await api.invite(gm, tableId);
    const gone = { status: 404, body: { error: 'invite-not-found' } };
    expect(await api.call('GET', `/invites/${first}`)).toMatchObject(gone);
    expect((await api.call('GET', `/invites/${second}`)).status).toBe(200);
    const { cookie } = gm;
    const off = await api.call<TableDetail>('DELETE', `/tables/${tableId}/invite`, { cookie });
    expect(off.body.inviteCode).toBeNull();
    expect(await api.call('POST', `/invites/${second}/join`, { cookie })).toMatchObject(gone);
  });

  it('are out of sight and reach of the players', async () => {
    const { players, tableId } = await api.group('Bia');
    const { cookie } = players[0]!;
    expect((await get(players[0]!, tableId)).body).not.toHaveProperty('inviteCode');
    for (const method of ['POST', 'DELETE']) {
      const reply = await api.call(method, `/tables/${tableId}/invite`, { cookie });
      expect(reply).toMatchObject(GAME_MASTER_ONLY);
    }
  });
});

describe('leaving a table', () => {
  const remove = (tableId: string, { id }: Person, { cookie }: Person) =>
    api.call('DELETE', `/tables/${tableId}/members/${id}`, { cookie });

  it('makes no invite link when someone is removed without one active', async () => {
    const { gm, players, tableId } = await api.group('Bia');
    await api.call('DELETE', `/tables/${tableId}/invite`, { cookie: gm.cookie });
    expect((await remove(tableId, players[0]!, gm)).status).toBe(204);
    expect((await get(gm, tableId)).body).toMatchObject({ inviteCode: null, memberCount: 1 });
  });

  it('is not for the owner, and only the game master removes others', async () => {
    const { gm, players, id, tableId, code } = await api.group('Bia', 'Caio');
    const [bia, caio] = players as [Person, Person];
    expect(await remove(tableId, caio, bia)).toMatchObject(GAME_MASTER_ONLY);
    expect(await remove(tableId, gm, gm)).toMatchObject(NOT_FOUND);
    expect((await remove(tableId, bia, bia)).status).toBe(204);
    expect((await api.call('GET', `/invites/${code}`)).status).toBe(200);
    expect((await remove(tableId, caio, gm)).status).toBe(204);
    expect(await remove(tableId, caio, caio)).toMatchObject(NOT_FOUND);
    expect(await statusOf(caio, id)).toBe(404);

    const left = (await get(gm, tableId)).body;
    expect(left.members.map(({ displayName }) => displayName)).toEqual(['Mestre']);
    // Someone who was removed cannot come back by the link they had.
    const back = await api.call('POST', `/invites/${code}/join`, { cookie: caio.cookie });
    expect(back.status).toBe(404);
    expect((await api.call('GET', `/invites/${left.inviteCode}`)).status).toBe(200);
  });
});
