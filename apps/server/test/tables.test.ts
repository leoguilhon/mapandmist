import { TABLE_CLOSED } from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { CAMPAIGN, startApi, type Api } from './api.js';
import { connect, reserve, sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const sorted = (ids: readonly string[]) => [...ids].sort();

describe('live tables', () => {
  it('tells everyone who is there as people come and go', async () => {
    const { gm, players, id } = await api.group('Bia');
    const bia = players[0]!;
    const first = await sit(api, gm, id);
    await vi.waitFor(() => expect(first.told.online).toEqual([gm.id]));

    const second = await sit(api, bia, id);
    for (const { told } of [first, second]) {
      await vi.waitFor(() => expect(sorted(told.online)).toEqual(sorted([gm.id, bia.id])));
    }
    await second.room.leave();
    await vi.waitFor(() => expect(first.told.online).toEqual([gm.id]));
  });

  it('keeps someone there until their last tab closes', async () => {
    const { gm, players, id } = await api.group('Bia');
    const bia = players[0]!;
    const { told } = await sit(api, gm, id);
    const tabs = [await sit(api, bia, id), await sit(api, bia, id)];
    await vi.waitFor(() => expect(sorted(told.online)).toEqual(sorted([gm.id, bia.id])));

    await tabs[0]!.room.leave();
    // The other tab is told about the closed one, so by then the news has reached everyone.
    await sit(api, gm, id);
    expect(sorted(told.online)).toEqual(sorted([gm.id, bia.id]));
    await tabs[1]!.room.leave();
    await vi.waitFor(() => expect(told.online).toEqual([gm.id]));
  });

  it('seats people who arrive at the same moment at one table', async () => {
    const { gm, players, id } = await api.group('Bia', 'Caio', 'Davi');
    const everyone = [gm, ...players];
    const seats = await Promise.all(everyone.map((person) => sit(api, person, id)));
    expect(new Set(seats.map(({ room }) => room.roomId)).size).toBe(1);
    for (const { told } of seats) {
      await vi.waitFor(() =>
        expect(sorted(told.online)).toEqual(sorted(everyone.map((p) => p.id))),
      );
    }
  });

  it('announces changes to the campaign and its group, only at its own table', async () => {
    const { gm, id, code } = await api.group();
    const other = await api.group();
    const here = await sit(api, gm, id);
    const elsewhere = await sit(api, other.gm, other.id);
    await api.join(await api.signUp('Bia'), code);
    await vi.waitFor(() => expect(here.told.changes).toBe(1));
    await api.call('PUT', `/campaigns/${id}`, { body: CAMPAIGN, cookie: gm.cookie });
    await vi.waitFor(() => expect(here.told.changes).toBe(2));
    expect(elsewhere.told).toMatchObject({ changes: 0, online: [other.gm.id] });
  });

  it('disconnects a removed player and refuses to seat them again', async () => {
    const { gm, players, id, tableId } = await api.group('Bia');
    const bia = players[0]!;
    const { told: gmTold } = await sit(api, gm, id);
    const { told } = await sit(api, bia, id);
    const spare = await reserve(api, bia, id);
    await api.call('DELETE', `/tables/${tableId}/members/${bia.id}`, { cookie: gm.cookie });
    await vi.waitFor(() => expect(told.closed).toBe(TABLE_CLOSED));
    await vi.waitFor(() => expect(gmTold.online).toEqual([gm.id]));

    // Neither a new seat nor one reserved before the removal works.
    const again = await api.call('POST', `/campaigns/${id}/seat`, { cookie: bia.cookie });
    expect(again.status).toBe(404);
    await expect(connect(api, spare, bia.cookie)).rejects.toThrow();
  });

  it('disconnects everyone when the campaign is deleted', async () => {
    const { gm, players, id } = await api.group('Bia');
    const seats = [await sit(api, gm, id), await sit(api, players[0]!, id)];
    await api.call('DELETE', `/campaigns/${id}`, { cookie: gm.cookie });
    for (const { told } of seats) {
      await vi.waitFor(() => expect(told.closed).toBe(TABLE_CLOSED));
    }
  });

  it('refuses a seat used without the session of someone in the campaign', async () => {
    const { gm, id } = await api.group();
    const stranger = await api.signUp('Estranho');
    await expect(connect(api, await reserve(api, gm, id), undefined)).rejects.toThrow();
    await expect(connect(api, await reserve(api, gm, id), stranger.cookie)).rejects.toThrow();
  });
});
