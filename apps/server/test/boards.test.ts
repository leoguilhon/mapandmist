import { randomUUID } from 'node:crypto';
import { readdir } from 'node:fs/promises';
import { IMAGE_BYTES_MAX, type FogArea, type Grid } from '@app/shared';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { nextName } from '../src/boards/token-names.js';
import { startApi, type Api, type Person } from './api.js';
import * as scenes from './scenes.js';
import { picture, TOKEN, type Tail } from './scenes.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const addScene = (...rest: Tail<typeof scenes.addScene>) => scenes.addScene(api, ...rest);
const change = (...rest: Tail<typeof scenes.change>) => scenes.change(api, ...rest);
const table = (...names: string[]) => scenes.table(api, ...names);

describe('map images', () => {
  it('makes a private scene with a grid that matches the file name', async () => {
    const { gm, players, id } = await api.group('Bia');
    const sceneId = await addScene(gm, id);
    const master = await sit(api, gm, id);
    const player = await sit(api, players[0]!, id);
    await vi.waitFor(() => expect(master.told.scenes?.scenes).toHaveLength(1));
    expect(master.told.scenes).toMatchObject({
      activeId: null,
      scenes: [{ id: sceneId, name: 'Taverna' }],
    });
    await vi.waitFor(() => expect(master.told.board).toBeTruthy());
    expect(master.told.board?.scene).toMatchObject({
      id: sceneId,
      width: 600,
      height: 400,
      // Light lines, because the map is dark.
      grid: { size: 20, offsetX: 0, offsetY: 0, visible: true, tone: 'light' },
      fog: null,
    });
    // The player knows nothing about it until the game master shows it.
    await vi.waitFor(() => expect(player.told.board).toBeNull());
    expect(player.told.scenes).toBeUndefined();

    await change(gm, id, 'PUT', '/active-scene', { sceneId });
    await vi.waitFor(() => expect(player.told.board?.scene.id).toBe(sceneId));
    expect(player.told.scenes).toBeUndefined();
  });

  it('shrinks huge maps together with their grid and draws dark lines on light ones', async () => {
    const { gm, id } = await api.group();
    const file = await picture(12_288, 1024, '#f0e8d0').jpeg().toBuffer();
    await addScene(gm, id, { file, fileName: 'estrada 96x8.jpg' });
    const { told } = await sit(api, gm, id);
    await vi.waitFor(() => expect(told.board).toBeTruthy());
    expect(told.board?.scene).toMatchObject({
      width: 6144,
      height: 512,
      grid: { size: 64, tone: 'dark' },
    });
  });

  it('serves pictures only to the campaign, without what the file said besides the picture', async () => {
    const { gm, players, id } = await api.group('Bia');
    const file = await picture(600, 400)
      .withExif({ IFD0: { Copyright: 'secret place' } })
      .jpeg()
      .toBuffer();
    await addScene(gm, id, { file });
    const { told } = await sit(api, gm, id);
    await vi.waitFor(() => expect(told.board).toBeTruthy());
    const url = `${api.origin}/api/images/${told.board!.scene.imageId}`;
    const get = (path: string, person?: Person) =>
      fetch(path, { headers: person ? { cookie: person.cookie! } : {} });

    const full = await get(url, players[0]);
    expect(full.status).toBe(200);
    expect(full.headers.get('content-type')).toBe('image/webp');
    expect(full.headers.get('cache-control')).toContain('private');
    const metadata = await sharp(Buffer.from(await full.arrayBuffer())).metadata();
    expect(metadata).toMatchObject({ format: 'webp', width: 600, height: 400 });
    expect(metadata.exif).toBeUndefined();
    const small = Buffer.from(await (await get(`${url}/small`, gm)).arrayBuffer());
    expect(await sharp(small).metadata()).toMatchObject({ width: 320 });

    expect((await get(url)).status).toBe(401);
    expect((await get(url, await api.signUp('Estranho'))).status).toBe(404);
  });

  it('refuses what is not a picture and files that are too large', async () => {
    const { gm, id } = await api.group();
    const send = async (file: Buffer, type?: string) => {
      const path = `/campaigns/${id}/scenes?name=Mapa&fileName=mapa.png`;
      const options = { cookie: gm.cookie, ...(type ? { type } : {}) };
      const { status, body } = await api.upload('POST', path, file, options);
      return [status, body.error];
    };
    const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>');
    expect(await send(Buffer.from('hello'))).toEqual([415, 'image-invalid']);
    // Named as a PNG, but the content decides.
    expect(await send(svg)).toEqual([415, 'image-invalid']);
    expect(await send(svg, 'image/svg+xml')).toEqual([415, 'image-invalid']);
    expect(await send(Buffer.alloc(IMAGE_BYTES_MAX + 1))).toEqual([413, 'image-too-large']);
    const huge = await picture(16_000, 9_400).png().toBuffer();
    expect(await send(huge)).toEqual([413, 'image-too-detailed']);
    expect(await api.database.image.count({ where: { campaignId: id } })).toBe(0);
  });

  it('deletes the files that nothing shows anymore', async () => {
    const { gm, id, sceneId, act, addToken } = await table();
    const other = await addScene(gm, id);
    const tokenId = await addToken();
    const face = await picture(90, 60).webp().toBuffer();
    const setFace = () =>
      api.upload('PUT', `/campaigns/${id}/tokens/${tokenId}/image`, face, {
        cookie: gm.cookie,
        type: 'image/webp',
      });
    const kept = async () => {
      const rows = await api.database.image.findMany({ where: { campaignId: id } });
      const files = await readdir(api.uploads);
      // Files of other tests may be there too.
      for (const row of rows) expect(files).toContain(`${row.id}.webp`);
      return rows.map((row) => row.id);
    };
    expect((await setFace()).status).toBe(204);
    const before = await kept();
    expect(before).toHaveLength(3);

    // A new face replaces the old one, a copy of the token shares it.
    expect((await setFace()).status).toBe(204);
    await act('POST', `/tokens/${tokenId}/duplicate`);
    await act('DELETE', `/tokens/${tokenId}`);
    expect(await kept()).toHaveLength(3);
    await act('DELETE', `/scenes/${sceneId}`);
    const left = await kept();
    expect(left).toHaveLength(1);
    await act('DELETE', `/scenes/${other}`);
    expect(await kept()).toHaveLength(0);

    await addScene(gm, id);
    const [last] = await kept();
    await api.call('DELETE', `/campaigns/${id}`, { cookie: gm.cookie });
    const files = await readdir(api.uploads);
    for (const gone of [...before, ...left, last]) {
      expect(files.filter((name) => name.startsWith(gone!))).toEqual([]);
    }
  });
});

describe('who may change the board', () => {
  it('lets only the game master of that campaign', async () => {
    const { players, id, sceneId, addToken } = await table('Bia');
    const tokenId = await addToken({ ownerId: players[0]!.id });
    const stranger = await api.signUp('Estranho');
    const elsewhere = await api.createCampaign(stranger);
    const file = await picture(20, 20).png().toBuffer();
    const { x: _x, y: _y, ...details } = TOKEN;
    const attempts = async ({ cookie }: Person, campaignId: string) => {
      const base = `/campaigns/${campaignId}`;
      const replies = [
        await api.call('POST', `${base}/scenes/${sceneId}/tokens`, { body: TOKEN, cookie }),
        await api.call('PUT', `${base}/tokens/${tokenId}`, { body: details, cookie }),
        await api.call('POST', `${base}/tokens/${tokenId}/duplicate`, { cookie }),
        await api.call('DELETE', `${base}/tokens/${tokenId}`, { cookie }),
        await api.call('DELETE', `${base}/tokens/${tokenId}/image`, { cookie }),
        await api.upload('PUT', `${base}/tokens/${tokenId}/image`, file, { cookie }),
        await api.call('PUT', `${base}/active-scene`, { body: { sceneId }, cookie }),
        await api.call('DELETE', `${base}/scenes/${sceneId}`, { cookie }),
      ];
      return new Set(replies.map(({ status }) => status));
    };
    expect(await attempts(players[0]!, id)).toEqual(new Set([403]));
    expect(await attempts(stranger, id)).toEqual(new Set([404]));
    // Their own campaign does not open someone else's scenes and tokens.
    expect(await attempts(stranger, elsewhere.id)).toEqual(new Set([404]));
    const upload = await api.upload('POST', `/campaigns/${id}/scenes?name=a&fileName=a`, file, {
      cookie: players[0]!.cookie,
    });
    expect(upload.status).toBe(403);
  });

  it('gives tokens only to people of the campaign and takes them back when someone leaves', async () => {
    const { gm, players, id, tableId, sceneId, seats, addToken } = await table('Bia');
    const stranger = await api.signUp('Estranho');
    const refused = await api.call('POST', `/campaigns/${id}/scenes/${sceneId}/tokens`, {
      body: { ...TOKEN, ownerId: stranger.id },
      cookie: gm.cookie,
    });
    expect(refused.status).toBe(400);
    const [bia] = players;
    await addToken({ ownerId: bia!.id });
    const { told } = seats[0]!;
    await vi.waitFor(() => expect(told.board?.tokens[0]?.ownerId).toBe(bia!.id));
    await api.call('DELETE', `/tables/${tableId}/members/${bia!.id}`, { cookie: gm.cookie });
    await vi.waitFor(() => expect(told.board?.tokens[0]?.ownerId).toBeNull());
  });
});

describe('scenes on the table', () => {
  it('lets the game master prepare another scene while the players stay', async () => {
    const { gm, players, id, sceneId, seats, act } = await table('Bia');
    const [master, player] = seats;
    const next = await addScene(gm, id);
    master!.room.send('view', { sceneId: next });
    await vi.waitFor(() => expect(master!.told.board?.scene.id).toBe(next));
    const hidden = await act('POST', `/scenes/${next}/tokens`, TOKEN);
    await vi.waitFor(() => expect(master!.told.board?.tokens[0]?.id).toBe(hidden));
    // A player cannot look around, and learns nothing of the other scene.
    player!.room.send('view', { sceneId: next });
    master!.room.send('move', { id: hidden, x: 5, y: 5, done: true });
    await vi.waitFor(() => expect(master!.told.moves).toHaveLength(1));
    expect(player!.told.board).toMatchObject({ scene: { id: sceneId }, tokens: [] });
    expect(player!.told.moves).toEqual([]);

    // Coming back, the game master finds the same scene at once, and a player never does.
    const again = await sit(api, gm, id, next);
    await vi.waitFor(() => expect(again.told.board?.scene.id).toBe(next));
    expect(again.told.boards).toBe(1);
    const sneaky = await sit(api, players[0]!, id, next);
    await vi.waitFor(() => expect(sneaky.told.board?.scene.id).toBe(sceneId));

    await act('PUT', '/active-scene', { sceneId: next });
    await vi.waitFor(() => expect(player!.told.board?.scene.id).toBe(next));
    // Deleting it leaves the players without a map, and the game master with the other.
    await act('DELETE', `/scenes/${next}`);
    await vi.waitFor(() => expect(player!.told.board).toBeNull());
    await vi.waitFor(() => expect(master!.told.board?.scene.id).toBe(sceneId));
  });

  it('changes the grid for everyone', async () => {
    const { sceneId, seats, act } = await table('Bia');
    const grid: Grid = { size: 40, offsetX: 50, offsetY: 6, visible: false, tone: 'dark' };
    await act('PUT', `/scenes/${sceneId}`, { name: 'Porão', grid });
    for (const { told } of seats) {
      await vi.waitFor(() => expect(told.board?.scene.name).toBe('Porão'));
      // An offset of more than a square is the same as what is left over.
      expect(told.board?.scene.grid).toEqual({ ...grid, offsetX: 10 });
    }
  });
});

describe('another picture for a map', () => {
  const FOG: FogArea = {
    reveals: true,
    points: [
      [0, 0],
      [100, 0],
      [100, 100],
      [0, 100],
    ],
  };
  /** The map of the table is 600 x 400, with squares of 20 pixels. */
  async function redraw(file: Buffer, fileName = 'taverna.png') {
    const opened = await table('Bia');
    const { gm, id, sceneId, act, addToken, drawFog, seats } = opened;
    const [master] = seats;
    await act('PUT', `/scenes/${sceneId}`, {
      name: 'Taverna',
      grid: { size: 20, offsetX: 10, offsetY: 5, visible: true, tone: 'light' },
    });
    const near = await addToken({ x: 2, y: 3 });
    const far = await addToken({ name: 'Orc', x: 28, y: 2 });
    const page = { chapter: '', title: 'Adega', text: '' };
    const pageId = await act('POST', '/pages', page);
    await act('PUT', `/pages/${pageId}/place`, { place: { sceneId, x: 27.5, y: 2.5 } });
    await act('PUT', `/scenes/${sceneId}/fog`, { on: true });
    await drawFog(FOG);
    const old = await api.database.scene.findUniqueOrThrow({ where: { id: sceneId } });
    const path = `/campaigns/${id}/scenes/${sceneId}/image?${new URLSearchParams({ fileName })}`;
    const reply = await api.upload('PUT', path, file, { cookie: gm.cookie });
    expect(reply.status).toBe(204);
    const scene = await api.database.scene.findUniqueOrThrow({ where: { id: sceneId } });
    await vi.waitFor(() => expect(master!.told.board?.scene.imageId).toBe(scene.imageId));
    const placeOf = (tokenId: string) => {
      const { x, y } = master!.told.board!.tokens.find((token) => token.id === tokenId)!;
      return { x, y };
    };
    const pin = () => api.database.storyPage.findUniqueOrThrow({ where: { id: pageId } });
    return {
      ...opened,
      old,
      scene,
      path,
      near: placeOf(near),
      far: placeOf(far),
      pin: await pin(),
    };
  }

  it('keeps everything on its squares when the same map comes in another size', async () => {
    const { id, old, scene, near, far, pin, seats } = await redraw(
      await picture(1200, 800).png().toBuffer(),
    );
    expect(scene).toMatchObject({ gridSize: 40, gridOffsetX: 20, gridOffsetY: 10 });
    expect(scene.fogAreas).toEqual([
      {
        reveals: true,
        points: [
          [0, 0],
          [200, 0],
          [200, 200],
          [0, 200],
        ],
      },
    ]);
    expect([near, far]).toEqual([
      { x: 2, y: 3 },
      { x: 28, y: 2 },
    ]);
    expect(pin).toMatchObject({ x: 27.5, y: 2.5 });
    // The old picture is gone, and players get the new one under the fog by another name.
    expect(await api.database.image.count({ where: { campaignId: id } })).toBe(1);
    expect(scene.veilId).not.toBe(old.veilId);
    await vi.waitFor(() => expect(seats[1]!.told.board?.scene.imageId).toBe(scene.veilId));
  });

  it('keeps the size of the squares when the map got more room', async () => {
    const { scene, far } = await redraw(await picture(900, 400).png().toBuffer());
    expect(scene).toMatchObject({ gridSize: 20, gridOffsetX: 10, gridOffsetY: 5 });
    expect(far).toEqual({ x: 28, y: 2 });
  });

  it('leaves nothing outside a smaller map, where nobody would find it', async () => {
    const { near, far, pin } = await redraw(await picture(300, 400).png().toBuffer());
    expect(near).toEqual({ x: 2, y: 3 });
    expect(far.x).toBeLessThan(15);
    expect(pin.x).toBeLessThan(15);
  });

  it('takes the size of the squares from the name of the file', async () => {
    const file = await picture(1500, 500).png().toBuffer();
    const { scene } = await redraw(file, 'taverna 30x10.png');
    expect(scene).toMatchObject({ gridSize: 50, gridOffsetX: 25, gridOffsetY: 12.5 });
  });

  it('only comes from the game master, and only when it is one', async () => {
    const { gm, players, path, scene } = await redraw(await picture(600, 400).png().toBuffer());
    const send = async (person: Person, to: string, file: Buffer) =>
      (await api.upload('PUT', to, file, { cookie: person.cookie })).status;
    const file = await picture(600, 400).png().toBuffer();
    expect(await send(players[0]!, path, file)).toBe(403);
    expect(await send(await api.signUp('Estranho'), path, file)).toBe(404);
    expect(await send(gm, path, Buffer.from('hello'))).toBe(415);
    expect(await send(gm, path.replace(scene.id, randomUUID()), file)).toBe(404);
    const now = await api.database.scene.findUniqueOrThrow({ where: { id: scene.id } });
    expect(now.imageId).toBe(scene.imageId);
  });
});

describe('the order of the maps', () => {
  it('is the one they were sent in until the game master changes it', async () => {
    const { gm, players, id } = await api.group('Bia');
    const [first, second, third] = [
      ...[await addScene(gm, id), await addScene(gm, id), await addScene(gm, id)],
    ] as [string, string, string];
    const { told } = await sit(api, gm, id);
    const listed = () => told.scenes?.scenes.map((scene) => scene.id);
    await vi.waitFor(() => expect(listed()).toEqual([first, second, third]));
    // Without a map for the players yet, the game master starts at the first.
    await vi.waitFor(() => expect(told.board?.scene.id).toBe(first));

    const order = (sceneIds: string[], { cookie }: Person = gm) =>
      api.call('PUT', `/campaigns/${id}/scenes/order`, { body: { sceneIds }, cookie });
    expect((await order([third, first, second])).status).toBe(204);
    await vi.waitFor(() => expect(listed()).toEqual([third, first, second]));
    for (const wrong of [
      [first, second],
      [first, first, second],
      [first, second, randomUUID()],
    ]) {
      expect((await order(wrong)).status).toBe(400);
    }
    expect((await order([first, second, third], players[0])).status).toBe(403);
    const fourth = await addScene(gm, id);
    await vi.waitFor(() => expect(listed()).toEqual([third, first, second, fourth]));
  });
});

describe('tokens on the table', () => {
  const saved = async (id: string) => {
    const { x, y } = await api.database.token.findUniqueOrThrow({ where: { id } });
    return { x, y };
  };

  it('shows a drag live to the others and saves where it ends', async () => {
    const { players, seats, addToken } = await table('Bia', 'Caio');
    const [master, bia, caio] = seats;
    const id = await addToken({ ownerId: players[0]!.id });
    await vi.waitFor(() => expect(bia!.told.board?.tokens).toHaveLength(1));

    bia!.room.send('move', { id, x: 4.2, y: 3.1, done: false });
    await vi.waitFor(() => expect(caio!.told.moves).toEqual([{ id, x: 4.2, y: 3.1 }]));
    expect(await saved(id)).toEqual({ x: 2, y: 3 });
    bia!.room.send('move', { id, x: 5, y: 3, done: true });
    for (const { told } of [master!, caio!]) {
      await vi.waitFor(() => expect(told.moves.at(-1)).toEqual({ id, x: 5, y: 3 }));
    }
    await vi.waitFor(async () => expect(await saved(id)).toEqual({ x: 5, y: 3 }));
    // The one who moved it hears only the confirmation.
    expect(bia!.told.moves).toEqual([{ id, x: 5, y: 3 }]);
  });

  it('refuses to move the tokens of others and puts them back', async () => {
    const { seats, addToken } = await table('Bia');
    const [master, bia] = seats;
    const id = await addToken();
    await vi.waitFor(() => expect(bia!.told.board?.tokens).toHaveLength(1));
    bia!.room.send('move', { id, x: 9, y: 9, done: true });
    await vi.waitFor(() => expect(bia!.told.moves).toEqual([{ id, x: 2, y: 3 }]));
    expect(master!.told.moves).toEqual([]);
    expect(await saved(id)).toEqual({ x: 2, y: 3 });
  });

  it('never tells players about a hidden token', async () => {
    const { players, seats, act, addToken } = await table('Bia');
    const [master, bia] = seats;
    const seen = await addToken({ name: 'Guarda' });
    // Not even to the player it belongs to.
    const id = await addToken({ name: 'Espião', hidden: true, ownerId: players[0]!.id });
    await vi.waitFor(() => expect(master!.told.board?.tokens).toHaveLength(2));
    master!.room.send('move', { id, x: 6, y: 6, done: true });
    bia!.room.send('move', { id, x: 1, y: 1, done: true });
    master!.room.send('move', { id: seen, x: 7, y: 7, done: true });
    await vi.waitFor(() => expect(bia!.told.moves).toEqual([{ id: seen, x: 7, y: 7 }]));
    expect(bia!.told.board?.tokens.map((token) => token.name)).toEqual(['Guarda']);

    const { x: _x, y: _y, ...details } = TOKEN;
    await act('PUT', `/tokens/${id}`, { ...details, name: 'Espião' });
    await vi.waitFor(() => expect(bia!.told.board?.tokens).toHaveLength(2));
    // It shows up where the game master left it.
    expect(bia!.told.board?.tokens[1]).toMatchObject({ id, name: 'Espião', x: 6, y: 6 });
  });

  it('keeps a token in the hand that drags it when something else changes', async () => {
    const { seats, addToken } = await table('Bia');
    const [master, bia] = seats;
    const id = await addToken();
    await vi.waitFor(() => expect(bia!.told.board?.tokens).toHaveLength(1));
    master!.room.send('move', { id, x: 8, y: 8, done: false });
    await vi.waitFor(() => expect(bia!.told.moves).toHaveLength(1));
    await addToken({ name: 'Lobo' });
    await vi.waitFor(() => expect(bia!.told.board?.tokens).toHaveLength(2));
    await vi.waitFor(() => expect(bia!.told.moves.at(-1)).toEqual({ id, x: 8, y: 8 }));
    // Leaving in the middle of a drag drops it there.
    await master!.room.leave();
    await vi.waitFor(async () => expect(await saved(id)).toEqual({ x: 8, y: 8 }));
  });

  it('keeps tokens on the map and ignores nonsense', async () => {
    const { seats, addToken } = await table();
    const { room, told } = seats[0]!;
    const id = await addToken({ x: -500, y: 3 });
    await vi.waitFor(() => expect(told.board?.tokens[0]).toMatchObject({ x: -0.5, y: 3 }));
    room.send('move', { id, x: 'far', y: null, done: true });
    room.send('move', null);
    room.send('view', { sceneId: 'nowhere' });
    room.send('move', { id, x: 900, y: 900, done: true });
    await vi.waitFor(() => expect(told.moves).toEqual([{ id, x: 29.5, y: 19.5 }]));
  });

  it('numbers copies', async () => {
    const { seats, act, addToken } = await table();
    const id = await addToken({ size: 2 });
    await act('POST', `/tokens/${id}/duplicate`);
    const { told } = seats[0]!;
    await vi.waitFor(() => expect(told.board?.tokens).toHaveLength(2));
    expect(told.board?.tokens[1]).toMatchObject({ name: 'Goblin 2', x: 4, y: 3, size: 2 });
    expect(nextName('Goblin 2', ['Goblin', 'Goblin 7', 'Goblina'])).toBe('Goblin 8');
    expect(nextName('x'.repeat(40), [])).toBe(`${'x'.repeat(38)} 2`);
  });
});
