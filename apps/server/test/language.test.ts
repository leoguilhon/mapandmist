import { randomUUID } from 'node:crypto';
import { newSheet, newState } from '@app/dnd5e';
import type { CreatedItem } from '@app/shared';
import { afterAll, beforeAll, expect, it, vi } from 'vitest';
import { startApi, type Api } from './api.js';
import { table as openTable } from './scenes.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

it('lets each person at a table play in their own language', async () => {
  const { gm, id, sceneId, seats } = await openTable(api, 'Bia');
  const [master] = seats as [(typeof seats)[number]];
  const kate = await api.person('Kate', 'en');
  await api.join(kate, await api.invite(gm, id));
  const player = await sit(api, kate, id);
  await vi.waitFor(() => expect(player.told.chat).toBeDefined());

  const post = async (path: string, body: object): Promise<string> => {
    const reply = await api.call<CreatedItem>('POST', `/campaigns/${id}${path}`, {
      body,
      cookie: gm.cookie,
    });
    expect(reply.status).toBeLessThan(300);
    return reply.body?.id;
  };
  const sheet = newSheet();
  expect(newState(sheet).items).toEqual([]);
  const characterId = await post('/characters', { name: 'Kira', ownerId: kate.id, sheet });
  const sword = randomUUID();
  await post(`/characters/${characterId}/changes`, {
    ...{ kind: 'add-item', id: sword, item: 'longsword', quantity: 1, note: '' },
  });
  await post(`/characters/${characterId}/changes`, {
    ...{ kind: 'change-item', id: sword, to: { equipped: true } },
  });

  const check = { kind: 'damage', attackId: sword, critical: false, versatile: false };
  for (const { room } of [player, master]) {
    room.send('check', { characterId, check, mode: 'normal', to: 'everyone' });
    const before = player.told.said.length;
    await vi.waitFor(() => expect(player.told.said.length).toBeGreaterThan(before));
  }
  expect(player.told.said.map(({ content }) => content)).toMatchObject([
    { label: 'Longsword', note: 'slashing' },
    { label: 'Espada Longa', note: 'cortante' },
  ]);

  // A monster comes in with the name the game master knows it by.
  await post(`/scenes/${sceneId}/creatures`, { creatureId: 'skeleton', hidden: false, x: 4, y: 4 });
  await vi.waitFor(() =>
    expect(player.told.board?.tokens.map(({ name }) => name)).toContain('Esqueleto'),
  );
});
