import { rectangle, wholeMap, type FogArea } from '@app/shared';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api, type Person } from './api.js';
import { table as openTable } from './scenes.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

/** An area of squares of 20 pixels, the grid of the test map. */
const squares = (reveals: boolean, ...sides: [number, number, number, number]): FogArea => {
  const [left, top, right, bottom] = sides.map((side) => side * 20);
  return { reveals, points: rectangle(left!, top!, right!, bottom!) };
};

/** A map of 30 by 20 squares, all in the fog. */
async function table(...names: string[]) {
  const opened = await openTable(api, ...names);
  const { act, sceneId, seats } = opened;
  await act('PUT', `/scenes/${sceneId}/fog`, { on: true });
  await vi.waitFor(() => expect(seats[0]!.told.board?.scene.fog).toEqual([]));
  return { ...opened, draw: opened.drawFog };
}

const fetchImage = (id: string, { cookie }: Person) =>
  fetch(`${api.origin}/api/images/${id}`, { headers: { cookie: cookie! } });

/** The red of single pixels of a picture. */
async function redOf(response: Response, ...points: [number, number][]): Promise<number[]> {
  const picture = sharp(Buffer.from(await response.arrayBuffer()));
  const { data, info } = await picture.raw().toBuffer({ resolveWithObject: true });
  expect(info).toMatchObject({ width: 600, height: 400 });
  return points.map(([x, y]) => data[(y * info.width + x) * info.channels]!);
}

describe('fog of war', () => {
  it('gives players a map without what is covered, and never the whole one', async () => {
    const { gm, players, seats, draw } = await table('Bia');
    const [master, bia] = seats;
    const whole = master!.told.board!.scene.imageId;
    await draw(squares(true, 5, 5, 10, 10));
    await draw(squares(false, 8, 8, 10, 10));

    const scene = bia!.told.board!.scene;
    expect(scene.imageId).not.toBe(whole);
    expect(scene.fog).toBeNull();
    expect(master!.told.board!.scene).toMatchObject({ imageId: whole, fog: { length: 2 } });

    const veiled = await fetchImage(scene.imageId, players[0]!);
    expect(veiled.headers.get('content-type')).toBe('image/webp');
    // The map is #203040 everywhere, so its red is 32; the fog has 21.
    const [outside, revealed, covered] = await redOf(veiled, [40, 40], [130, 130], [190, 190]);
    expect(outside).toBeLessThan(26);
    expect(revealed).toBeGreaterThan(27);
    expect(covered).toBeLessThan(26);

    // The whole map answers only to the game master, even to who learned its id before.
    expect((await fetchImage(whole, players[0]!)).status).toBe(404);
    expect((await fetchImage(`${whole}/small`, players[0]!)).status).toBe(404);
    expect((await fetchImage(whole, gm)).status).toBe(200);
  });

  it('changes the picture with the fog and forgets the one before', async () => {
    const { players, sceneId, seats, act, draw } = await table('Bia');
    const { told } = seats[1]!;
    const first = told.board!.scene.imageId;
    await draw({ reveals: true, points: wholeMap({ width: 600, height: 400 }) });
    const second = told.board!.scene.imageId;
    expect(second).not.toBe(first);
    expect((await fetchImage(first, players[0]!)).status).toBe(404);
    const [corner] = await redOf(await fetchImage(second, players[0]!), [599, 399]);
    expect(corner).toBeGreaterThan(27);

    await act('DELETE', `/scenes/${sceneId}/fog/areas/last`);
    await vi.waitFor(() => expect(seats[0]!.told.board?.scene.fog).toEqual([]));

    // Without fog everyone has the same map, and turning it on again keeps what was drawn.
    await draw(squares(true, 0, 0, 2, 2));
    await act('PUT', `/scenes/${sceneId}/fog`, { on: false });
    const whole = seats[0]!.told.board!.scene.imageId;
    await vi.waitFor(() => expect(told.board?.scene.imageId).toBe(whole));
    expect((await fetchImage(whole, players[0]!)).status).toBe(200);
    await act('PUT', `/scenes/${sceneId}/fog`, { on: true });
    await vi.waitFor(() => expect(seats[0]!.told.board?.scene.fog).toHaveLength(1));
  });

  it('counts every area when several arrive at the same moment', async () => {
    const { gm, id, sceneId, seats } = await table();
    const replies = await Promise.all(
      [1, 2, 3, 4, 5].map((side) =>
        api.call('POST', `/campaigns/${id}/scenes/${sceneId}/fog/areas`, {
          body: squares(true, side, side, side + 1, side + 1),
          cookie: gm.cookie,
        }),
      ),
    );
    expect(replies.map(({ status }) => status)).toEqual([204, 204, 204, 204, 204]);
    await vi.waitFor(() => expect(seats[0]!.told.board?.scene.fog).toHaveLength(5));
  });

  it('keeps tokens in the fog from players, except their own', async () => {
    const { players, seats, addToken, draw } = await table('Bia', 'Caio');
    const [master, bia, caio] = seats;
    const names = (seat = bia) => seat!.told.board?.tokens.map(({ name }) => name);
    await addToken({ name: 'Kira', ownerId: players[0]!.id, x: 20, y: 15 });
    await addToken({ name: 'Goblin', x: 6, y: 6, initiativeBonus: 2 });
    // Half of a large creature is enough to notice it.
    await addToken({ name: 'Ogro', size: 2, x: 9, y: 9 });
    await vi.waitFor(() => expect(names(master)).toHaveLength(3));
    await vi.waitFor(() => expect(names()).toEqual(['Kira']));
    expect(names(caio)).toEqual([]);

    await draw(squares(true, 5, 5, 10, 10));
    expect(names()).toEqual(['Kira', 'Goblin', 'Ogro']);
    expect(names(caio)).toEqual(['Goblin', 'Ogro']);
    // What the game master noted on it stays with them.
    expect(caio!.told.board?.tokens[0]).toMatchObject({ initiativeBonus: 0, characterId: null });
    expect(master!.told.board?.tokens[1]).toMatchObject({ initiativeBonus: 2 });
  });

  it('shows a token leaving the fog and hides it when it goes back', async () => {
    const { seats, addToken, draw } = await table('Bia');
    const [master, bia] = seats;
    await draw(squares(true, 5, 5, 10, 10));
    const id = await addToken({ x: 2, y: 6 });
    await vi.waitFor(() => expect(master!.told.board?.tokens).toHaveLength(1));
    const move = (x: number, done: boolean) => master!.room.send('move', { id, x, y: 6, done });
    move(3, false);
    move(5, false);
    move(7, true);
    await vi.waitFor(() => expect(bia!.told.moves).toEqual([{ id, x: 7, y: 6 }]));
    // Nothing of the way through the fog.
    expect(bia!.told.sights).toMatchObject([{ id, token: { id, name: 'Goblin', x: 5, y: 6 } }]);
    move(12, true);
    await vi.waitFor(() => expect(bia!.told.sights.at(-1)).toEqual({ id, token: null }));
    move(14, true);
    await vi.waitFor(() => expect(master!.told.moves.at(-1)?.x).toBe(14));
    expect(bia!.told.moves).toHaveLength(1);
    expect(bia!.told.sights).toHaveLength(2);
  });

  it('is only for the game master, and refuses what is not an area', async () => {
    const { gm, players, id, sceneId } = await table('Bia');
    const path = `/campaigns/${id}/scenes/${sceneId}/fog`;
    const area = squares(true, 1, 1, 2, 2);
    const send = async (person: Person, method: string, to: string, body?: unknown) =>
      (await api.call(method, `${path}${to}`, { body, cookie: person.cookie })).status;
    expect(await send(players[0]!, 'PUT', '', { on: false })).toBe(403);
    expect(await send(players[0]!, 'POST', '/areas', area)).toBe(403);
    expect(await send(players[0]!, 'DELETE', '/areas/last')).toBe(403);
    for (const points of [
      [],
      [[0, 0]],
      [
        [0, 0],
        [1, 1],
        [1, '"/>'],
      ],
      [
        [0, 0],
        [1, 1],
        [1, 1e9],
      ],
    ]) {
      expect(await send(gm, 'POST', '/areas', { reveals: true, points })).toBe(400);
    }
    const other = await openTable(api);
    const elsewhere = `/campaigns/${other.id}/scenes/${sceneId}/fog/areas`;
    const reply = await api.call('POST', elsewhere, { body: area, cookie: gm.cookie });
    expect(reply.status).toBe(404);
    // A map without fog has nothing to reveal.
    expect(await send(gm, 'PUT', '', { on: false })).toBe(204);
    expect(await send(gm, 'POST', '/areas', area)).toBe(404);
  });
});
