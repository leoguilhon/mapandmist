import {
  WAITING_REQUESTS_MAX,
  type JoinRequest,
  type OwnRequest,
  type PublicTable,
  type PublicTables,
  type TableDetail,
  type TableInput,
  type TableSummary,
} from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, TABLE, type Api, type Person } from './api.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const closed = async (changes: Partial<TableInput> = {}, campaignId: string | null = null) => {
  const gm = await api.person('Mestre');
  const { id } = await api.createTable(gm, campaignId, { access: 'closed', ...changes });
  return { gm, id };
};
const ask = ({ cookie }: Person, id: string, message = '') =>
  api.call('PUT', `/requests/${id}`, { body: { message }, cookie });
const withdraw = ({ cookie }: Person, id: string) =>
  api.call('DELETE', `/requests/${id}`, { cookie });
const own = async ({ cookie }: Person, id: string) =>
  (await api.call<OwnRequest[]>('GET', '/requests', { cookie })).body.find(
    ({ tableId }) => tableId === id,
  );
const answer = ({ cookie }: Person, id: string, { id: userId }: Person, accept: boolean) =>
  api.call('POST', `/tables/${id}/requests/${userId}`, { body: { accept }, cookie });
const get = ({ cookie }: Person, id: string) =>
  api.call<TableDetail>('GET', `/tables/${id}`, { cookie });
const see = async ({ cookie }: Person, id: string) =>
  (await api.call<PublicTable>('GET', `/public-tables/${id}`, { cookie })).body;
const change = ({ cookie }: Person, id: string, changes: Partial<TableInput>) =>
  api.call('PUT', `/tables/${id}`, { body: { ...TABLE, access: 'closed', ...changes }, cookie });

const refused = (status: number, error: string) => ({ status, body: { error } });
const NOT_FOUND = refused(404, 'not-found');
const GONE = refused(409, 'request-gone');

describe('a request to join a table', () => {
  it('waits for the owner or the game master, who lets the person in', async () => {
    const { gm, id } = await closed();
    const [bia, eva] = [await api.person('Bia'), await api.person('Eva')];
    const enter = await api.call('POST', `/public-tables/${id}/join`, { cookie: bia.cookie });
    expect(enter).toMatchObject(refused(409, 'table-changed'));
    expect((await ask(bia, id, '  Posso levar dados.  ')).status).toBe(204);
    expect(await see(bia, id)).toMatchObject({ access: 'closed', standing: 'waiting' });
    expect((await get(bia, id)).status).toBe(404);
    expect(await own(bia, id)).toEqual({
      ...{ tableId: id, tableName: TABLE.name, answer: null, isReachable: true },
    });

    const request: JoinRequest = {
      ...{ userId: bia.id, displayName: 'Bia', avatarId: null, accent: 'cyan' },
      ...{ message: 'Posso levar dados.', profileShared: true },
    };
    // Everything the hosts learn; the email is not there.
    expect((await get(gm, id)).body).toMatchObject({ waiting: 1 });
    expect((await get(gm, id)).body.requests).toEqual([request]);

    expect(await answer(eva, id, bia, true)).toMatchObject(NOT_FOUND);
    expect(await answer(bia, id, bia, true)).toMatchObject(NOT_FOUND);
    expect((await answer(gm, id, bia, true)).status).toBe(204);
    expect(await answer(gm, id, bia, false)).toMatchObject(GONE);
    expect((await get(bia, id)).body).toMatchObject({ role: 'player', memberCount: 2 });
    expect(await own(bia, id)).toMatchObject({ answer: 'accepted', isReachable: true });

    // Players do not learn who else asks.
    await ask(eva, id);
    const seen = (await get(bia, id)).body;
    expect(seen).not.toHaveProperty('requests');
    expect(seen).not.toHaveProperty('waiting');
    const list = await api.call<TableSummary[]>('GET', '/tables', { cookie: gm.cookie });
    expect(list.body.find((table) => table.id === id)?.waiting).toBe(1);
    expect(await answer(bia, id, eva, true)).toMatchObject(refused(403, 'game-master-only'));
    await withdraw(bia, id);
    expect(await own(bia, id)).toBeUndefined();
    expect((await get(bia, id)).status).toBe(200);
  });

  it('that was refused can only be followed by an invite', async () => {
    const { gm, id } = await closed();
    const bia = await api.person('Bia');
    await ask(bia, id);
    expect((await answer(gm, id, bia, false)).status).toBe(204);
    expect(await own(bia, id)).toMatchObject({ answer: 'refused' });
    expect((await see(bia, id)).standing).toBe('refused');
    expect(await ask(bia, id)).toMatchObject(refused(403, 'table-invite-only'));
    // Putting the answer away does not undo it.
    await withdraw(bia, id);
    expect(await ask(bia, id)).toMatchObject(refused(403, 'table-invite-only'));
    await api.join(bia, await api.invite(gm, id));
    expect((await see(bia, id)).standing).toBe('member');
  });

  it('can be taken back, and an invite makes it needless', async () => {
    const { gm, id } = await closed();
    const [bia, eva] = [await api.person('Bia'), await api.person('Eva')];
    for (const person of [bia, eva]) await ask(person, id);
    expect((await withdraw(bia, id)).status).toBe(204);
    expect(await answer(gm, id, bia, true)).toMatchObject(GONE);
    expect((await see(bia, id)).standing).toBe('outside');
    await api.join(eva, await api.invite(gm, id));
    expect((await get(gm, id)).body).toMatchObject({ waiting: 0, memberCount: 2 });
    expect(await own(eva, id)).toBeUndefined();
  });

  it('needs a free seat, and one made before keeps waiting for it', async () => {
    const { gm, id } = await closed({ seats: 1 });
    const [bia, caio, eva] = await Promise.all(['Bia', 'Caio', 'Eva'].map((n) => api.person(n)));
    for (const person of [bia!, caio!]) await ask(person, id);
    const replies = await Promise.all([bia!, caio!].map((one) => answer(gm, id, one, true)));
    expect(replies.map(({ status }) => status).sort()).toEqual([204, 409]);
    expect(replies.find(({ status }) => status === 409)).toMatchObject(refused(409, 'table-full'));
    expect((await get(gm, id)).body).toMatchObject({ waiting: 1, openSeats: 0 });
    expect(await ask(eva!, id)).toMatchObject(refused(409, 'table-full'));
    await change(gm, id, { seats: 2 });
    const left = (await get(gm, id)).body.requests![0]!;
    expect((await answer(gm, id, { ...bia!, id: left.userId }, true)).status).toBe(204);
  });

  it('is for closed tables, and still answered when one becomes private', async () => {
    const { gm, id } = await closed();
    const [bia, eva] = [await api.person('Bia'), await api.person('Eva')];
    await ask(bia, id);
    await change(gm, id, { access: 'private' });
    expect(await ask(eva, id)).toMatchObject(NOT_FOUND);
    expect(await own(bia, id)).toMatchObject({ answer: null, isReachable: false });
    expect((await answer(gm, id, bia, true)).status).toBe(204);
    await change(gm, id, { access: 'open' });
    expect(await ask(eva, id)).toMatchObject(refused(409, 'table-changed'));
    expect((await api.call('PUT', `/requests/${id}`, { body: { message: 'a' } })).status).toBe(401);
    expect((await ask(eva, id, 'a'.repeat(301))).status).toBe(400);
  });

  it('is limited, so nobody asks at every table', async () => {
    const [ana, gm] = [await api.signUp('Ana'), await api.person('Mestre')];
    const tables = await Promise.all(
      Array.from({ length: WAITING_REQUESTS_MAX + 1 }, () =>
        api.createTable(gm, null, { access: 'closed' }),
      ),
    );
    const replies = await Promise.all(tables.map(({ id }) => ask(ana, id)));
    const statuses = replies.map(({ status }) => status);
    expect(statuses.filter((status) => status === 204)).toHaveLength(WAITING_REQUESTS_MAX);
    expect(replies.find(({ status }) => status !== 204)).toMatchObject(
      refused(409, 'too-many-requests'),
    );
  });

  it('opens the profile to who decides, only while it waits', async () => {
    const { gm, id } = await closed();
    const ana = await api.signUp('Aline');
    const opens = async ({ cookie }: Person) =>
      (await api.call('GET', `/profiles/${ana.id}`, { cookie })).status;
    const bia = await api.person('Bia');
    await api.join(bia, await api.invite(gm, id));
    expect(await opens(gm)).toBe(404);
    await ask(ana, id);
    expect([await opens(gm), await opens(bia)]).toEqual([200, 404]);
    await api.call('PUT', '/profiles/me/preferences', {
      body: { accent: 'cyan', profileShared: false },
      cookie: ana.cookie,
    });
    expect(await opens(gm)).toBe(404);
    expect((await get(gm, id)).body.requests).toMatchObject([{ profileShared: false }]);
    await api.call('PUT', '/profiles/me/preferences', {
      body: { accent: 'cyan', profileShared: true },
      cookie: ana.cookie,
    });
    await answer(gm, id, ana, false);
    expect(await opens(gm)).toBe(404);
  });

  it('shows up at once for a game master who has the table open', async () => {
    const gm = await api.person('Mestre');
    const { id: campaignId } = await api.createCampaign(gm);
    const { id } = await closed({}, campaignId);
    const { told } = await sit(api, gm, campaignId);
    const before = told.changes;
    await ask(await api.person('Bia'), id);
    await vi.waitFor(() => expect(told.changes).toBeGreaterThan(before));
  });

  it('is what the list of tables can be narrowed to', async () => {
    const { id } = await closed();
    const { cookie } = await api.person('Eva');
    const ids = async (query: string) =>
      (await api.call<PublicTables>('GET', `/public-tables?${query}`, { cookie })).body.tables.map(
        (table) => table.id,
      );
    expect(await ids('')).toContain(id);
    expect(await ids('access=closed')).toContain(id);
    expect(await ids('access=open')).not.toContain(id);
    expect((await api.call('GET', '/public-tables?access=private', { cookie })).status).toBe(400);
  });
});
