import { TOKEN_COLORS, type CreatedItem, type FogArea, type NewTokenInput } from '@app/shared';
import sharp from 'sharp';
import { expect, vi } from 'vitest';
import type { Api, Person } from './api.js';
import { sit } from './seat.js';

/** What a helper takes besides the API. */
export type Tail<Helper extends (api: Api, ...rest: never[]) => unknown> =
  Parameters<Helper> extends [Api, ...infer Rest] ? Rest : never;

export const picture = (width: number, height: number, background = '#203040') =>
  sharp({ create: { width, height, channels: 3, background } });

export const TOKEN: NewTokenInput = {
  name: 'Goblin',
  size: 1,
  color: TOKEN_COLORS[0],
  symbol: null,
  ownerId: null,
  hidden: false,
  characterId: null,
  creatureId: null,
  maxHitPoints: null,
  initiativeBonus: 0,
  takeable: null,
  holds: false,
  x: 2,
  y: 3,
};

export async function addScene(
  api: Api,
  { cookie }: Person,
  campaignId: string,
  { file, fileName = 'Taverna 30x20.png' }: { file?: Buffer; fileName?: string } = {},
): Promise<string> {
  const query = new URLSearchParams({ name: 'Taverna', fileName });
  const reply = await api.upload<CreatedItem>(
    'POST',
    `/campaigns/${campaignId}/scenes?${query}`,
    file ?? (await picture(600, 400).png().toBuffer()),
    { cookie },
  );
  expect(reply.status).toBe(201);
  return reply.body.id;
}

export async function change(
  api: Api,
  { cookie }: Person,
  campaignId: string,
  method: string,
  path: string,
  body?: unknown,
): Promise<string> {
  const reply = await api.call<CreatedItem>(method, `/campaigns/${campaignId}${path}`, {
    body,
    cookie,
  });
  expect(reply.status).toBe(method === 'POST' ? 201 : 204);
  return reply.body?.id;
}

/** A campaign whose players see a scene, with everyone at the table. */
export async function table(api: Api, ...names: string[]) {
  const { gm, players, id, tableId, code } = await api.group(...names);
  const sceneId = await addScene(api, gm, id);
  await change(api, gm, id, 'PUT', '/active-scene', { sceneId });
  const seats = await Promise.all([gm, ...players].map((person) => sit(api, person, id)));
  for (const { told } of seats) await vi.waitFor(() => expect(told.board).toBeTruthy());
  const act = (method: string, path: string, body?: unknown) =>
    change(api, gm, id, method, path, body);
  const addToken = (changes: Partial<NewTokenInput> = {}) =>
    act('POST', `/scenes/${sceneId}/tokens`, { ...TOKEN, ...changes });
  /** Reveals or covers an area and waits until everyone has it. */
  async function drawFog(area: FogArea): Promise<void> {
    const before = seats.map(({ told }) => told.boards);
    const reply = await api.call('POST', `/campaigns/${id}/scenes/${sceneId}/fog/areas`, {
      body: area,
      cookie: gm.cookie,
    });
    expect(reply.status).toBe(204);
    for (const [index, { told }] of seats.entries()) {
      await vi.waitFor(() => expect(told.boards).toBeGreaterThan(before[index]!));
    }
  }
  return { gm, players, id, tableId, code, sceneId, seats, act, addToken, drawFog };
}
