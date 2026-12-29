import { newSheet } from '@app/dnd5e';
import {
  TABLE_CLOSED,
  TABLE_ROLE_CHANGED,
  type CampaignDetail,
  type CampaignSummary,
  type RolesInput,
  type TableDetail,
} from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api, type Person } from './api.js';
import { change, picture, TOKEN } from './scenes.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const get = async ({ cookie }: Person, id: string) =>
  (await api.call<TableDetail>('GET', `/tables/${id}`, { cookie })).body;
const pass = (
  { cookie }: Person,
  id: string,
  owner: Person,
  gameMaster: Person,
  keepCopy = false,
) => {
  const body: RolesInput = { ownerId: owner.id, gameMasterId: gameMaster.id, keepCopy };
  return api.call<TableDetail & { error?: string }>('PUT', `/tables/${id}/roles`, { body, cookie });
};
const leave = ({ id: userId, cookie }: Person, id: string, query = '') =>
  api.call('DELETE', `/tables/${id}/members/${userId}${query}`, { cookie });
const campaignsOf = async ({ cookie }: Person) =>
  (await api.call<CampaignSummary[]>('GET', '/campaigns', { cookie })).body;
const roleIn = async ({ cookie }: Person, id: string) =>
  (await api.call<CampaignDetail>('GET', `/campaigns/${id}`, { cookie })).body.role;

const NOT_FOUND = { status: 404, body: { error: 'not-found' } };
const OWNER_ONLY = { status: 403, body: { error: 'table-owner-only' } };
const GAME_MASTER_ONLY = { status: 403, body: { error: 'game-master-only' } };

/** A group of people nobody else in these tests knows, so their campaigns can be counted. */
async function group() {
  const [gm, bia, caio] = await Promise.all(['Gil', 'Bruna', 'Celso'].map((n) => api.person(n)));
  const { id } = await api.createCampaign(gm!);
  const { id: tableId } = await api.createTable(gm!, id);
  const code = await api.invite(gm!, tableId);
  for (const player of [bia!, caio!]) await api.join(player, code);
  return { gm: gm!, bia: bia!, caio: caio!, id, tableId };
}

describe('the roles of a table', () => {
  it('are passed on by the owner alone, to people at the table', async () => {
    const { gm, bia, caio, tableId } = await group();
    expect(await pass(bia, tableId, bia, bia)).toMatchObject(OWNER_ONLY);
    const eva = await api.person('Eva');
    expect(await pass(eva, tableId, eva, eva)).toMatchObject(NOT_FOUND);
    expect(await pass(gm, tableId, eva, gm)).toMatchObject(NOT_FOUND);
    expect(await pass(gm, tableId, gm, eva)).toMatchObject(NOT_FOUND);

    // The table alone: the game stays with who runs it.
    const passed = await pass(gm, tableId, bia, gm);
    expect(passed.body).toMatchObject({ isOwner: false, role: 'gm', ownerId: bia.id });
    expect(await pass(gm, tableId, gm, gm)).toMatchObject(OWNER_ONLY);
    // The owner cannot remove the game master, only take the role from them first.
    const remove = () =>
      api.call('DELETE', `/tables/${tableId}/members/${gm.id}`, { cookie: bia.cookie });
    expect(await remove()).toMatchObject(NOT_FOUND);
    expect((await pass(bia, tableId, bia, caio)).status).toBe(200);
    expect((await get(caio, tableId)).members.filter(({ role }) => role === 'gm')).toMatchObject([
      { userId: caio.id },
    ]);
    expect((await remove()).status).toBe(204);
  });

  it('take the secrets along: the old game master becomes a player in the game', async () => {
    const { gm, bia, id, tableId } = await group();
    const { id: kept } = await api.createCampaign(gm, { name: 'Guardada' });
    const play = (campaignId: string) =>
      api.call('PUT', `/tables/${tableId}/campaign`, { body: { campaignId }, cookie: gm.cookie });
    await play(kept);
    await play(id);
    await change(api, gm, id, 'POST', '/pages', { chapter: '', title: 'Segredo', text: 'x' });
    const [old, next] = [await sit(api, gm, id), await sit(api, bia, id)];
    const away = await sit(api, gm, kept);
    expect((await pass(gm, tableId, gm, bia)).status).toBe(200);

    await vi.waitFor(() => {
      expect([old.told.closed, next.told.closed]).toEqual([TABLE_ROLE_CHANGED, TABLE_ROLE_CHANGED]);
      expect(away.told.closed).toBe(TABLE_CLOSED);
    });
    const [oldAgain, nextAgain] = [await sit(api, gm, id), await sit(api, bia, id)];
    await vi.waitFor(() => {
      expect(nextAgain.told.story).toMatchObject([{ title: 'Segredo' }]);
      expect(oldAgain.told.chat).toBeTruthy();
    });
    expect(oldAgain.told.story).toBeUndefined();
    expect([await roleIn(gm, id), await roleIn(bia, id)]).toEqual(['player', 'gm']);
    expect((await campaignsOf(gm)).map((one) => one.id)).not.toContain(kept);
    // An owner who does not run the game takes a seat, and learns nothing secret.
    const seen = await get(gm, tableId);
    expect(seen).toMatchObject({
      role: 'player',
      isOwner: true,
      openSeats: 3,
      inviteCode: expect.anything(),
    });
    expect(seen).not.toHaveProperty('kept');
    expect(await play(kept)).toMatchObject(GAME_MASTER_ONLY);
    expect(await get(bia, tableId)).toMatchObject({ kept: [{ id: kept }], mayKeepCopy: false });

    // Without the table, the campaigns stay with who runs them now.
    const { cookie } = gm;
    expect((await api.call('DELETE', `/tables/${tableId}`, { cookie })).status).toBe(204);
    expect([await roleIn(gm, id), await roleIn(bia, id)]).toEqual([undefined, 'gm']);
  });

  it('go back to the owner when the game master leaves, but the owner has to stay', async () => {
    const { gm, bia, id, tableId } = await group();
    expect(await leave(gm, tableId)).toMatchObject(NOT_FOUND);
    await pass(gm, tableId, bia, gm);
    const before = (await campaignsOf(gm)).length;
    expect((await leave(gm, tableId, '?keepCopy=1')).status).toBe(204);
    expect(await get(bia, tableId)).toMatchObject({ role: 'gm', isOwner: true, memberCount: 2 });
    expect([await roleIn(gm, id), await roleIn(bia, id)]).toEqual([undefined, 'gm']);
    // The copy took the place of the original among theirs.
    expect((await campaignsOf(gm)).length).toBe(before);
    expect((await leave(bia, tableId, '?keepCopy=2')).status).toBe(400);
  });

  it('never end up with nobody or with two people', async () => {
    const { gm, bia, caio, tableId } = await group();
    await Promise.all([pass(gm, tableId, bia, caio), pass(gm, tableId, caio, bia)]);
    const table = await api.database.table.findUniqueOrThrow({
      where: { id: tableId },
      include: { members: true, campaigns: true },
    });
    const masters = table.members.filter(({ role }) => role === 'gm');
    expect(masters).toHaveLength(1);
    expect(table.members.map(({ userId }) => userId)).toContain(table.ownerId);
    expect(table.campaigns.map(({ authorId }) => authorId)).toEqual([masters[0]!.userId]);
  });
});

describe('the copy an old game master takes along', () => {
  const contentOf = (id: string) =>
    api.database.campaign.findUniqueOrThrow({
      where: { id },
      include: {
        scenes: { include: { tokens: true } },
        ...{ images: true, characters: true, creatures: true, items: true },
        ...{ pictures: true, pages: true, messages: true },
      },
    });

  it('has what they prepared, apart from the original and without the group', async () => {
    const { gm, bia, caio, tableId } = await group();
    const started = await api.call<CampaignDetail>('POST', '/ready-campaigns/windless-mill/start', {
      cookie: gm.cookie,
    });
    const { id } = started.body;
    await api.call('PUT', `/tables/${tableId}/campaign`, {
      body: { campaignId: id },
      cookie: gm.cookie,
    });
    const cover = await picture(300, 200).png().toBuffer();
    await api.upload('PUT', `/campaigns/${id}/cover`, cover, { cookie: gm.cookie });
    const before = await contentOf(id);
    const sceneId = before.scenes[0]!.id;
    const kira = await change(api, gm, id, 'POST', '/characters', {
      ...{ name: 'Kira', ownerId: bia.id, sheet: newSheet() },
    });
    await change(api, gm, id, 'POST', `/scenes/${sceneId}/tokens`, {
      ...{ ...TOKEN, name: 'Kira', ownerId: bia.id, characterId: kira },
    });
    await change(api, gm, id, 'PUT', '/active-scene', { sceneId });
    const table = await sit(api, gm, id);
    table.room.send('say', { text: 'Olá!', to: 'everyone' });
    await vi.waitFor(() => expect(table.told.said).toHaveLength(1));

    const known = new Set((await campaignsOf(gm)).map((one) => one.id));
    expect((await get(gm, tableId)).mayKeepCopy).toBe(true);
    expect((await pass(gm, tableId, gm, caio, true)).status).toBe(200);
    const copies = (await campaignsOf(gm)).filter((one) => !known.has(one.id));
    const copy = await contentOf(copies.find(({ name }) => name === before.name)!.id);
    // Two campaigns were at the table, and both were brought by them.
    expect(copies).toHaveLength(2);
    expect(copy).toMatchObject({ authorId: gm.id, tableId: null, messages: [] });

    const counts = (one: typeof copy) => [
      ...[one.scenes, one.images, one.characters, one.creatures, one.items, one.pages].map(
        (list) => list.length,
      ),
      one.scenes.flatMap(({ tokens }) => tokens).length,
    ];
    expect(counts(copy)).toEqual(counts(before));
    expect(copy.scenes.map(({ id }) => id)).toContain(copy.activeSceneId);
    expect(copy.images.map(({ id }) => id)).toContain(copy.coverImageId);
    expect(copy.characters.map(({ name }) => name)).not.toContain('Kira');
    // Nothing in it still points at the original.
    const old = await contentOf(id);
    const text = JSON.stringify(copy);
    const originals = [old, ...old.scenes, ...old.images, ...old.characters, ...old.creatures];
    for (const { id } of [...originals, ...old.items, ...old.pages]) {
      expect(text).not.toContain(id);
    }
    for (const { tokens } of old.scenes) {
      for (const token of tokens) expect(text).not.toContain(token.id);
    }

    // It opens, and outlives the original.
    const { cookie } = caio;
    expect((await api.call('DELETE', `/campaigns/${id}`, { cookie })).status).toBe(204);
    const headers = { cookie: gm.cookie! };
    for (const image of copy.images) {
      const reply = await fetch(`${api.origin}/api/images/${image.id}`, { headers });
      expect(reply.status).toBe(200);
      await reply.arrayBuffer();
    }
    const alone = await sit(api, gm, copy.id);
    await vi.waitFor(() => expect(alone.told.board?.tokens.length).toBeGreaterThan(0));
  });

  it('is up to them when they pass the games on, but not when these are taken', async () => {
    const { gm, bia, caio, tableId } = await group();
    const start = (await campaignsOf(gm)).length;
    // They stop being its game master and still play it, so the number stays.
    await pass(gm, tableId, bia, gm);
    await pass(bia, tableId, bia, caio);
    expect((await campaignsOf(gm)).length).toBe(start + 1);

    const other = await group();
    const again = (await campaignsOf(gm)).length;
    await pass(gm, other.tableId, gm, bia, false);
    expect((await campaignsOf(gm)).length).toBe(again);
    // Whoever did not bring it gets no copy.
    const hers = (await campaignsOf(bia)).length;
    await pass(gm, other.tableId, gm, caio);
    expect((await campaignsOf(bia)).length).toBe(hers);
  });
});
