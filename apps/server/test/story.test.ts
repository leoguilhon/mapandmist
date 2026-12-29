import { randomUUID } from 'node:crypto';
import { newSheet } from '@app/dnd5e';
import type { StoryPageInput, StoryPlace } from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api } from './api.js';
import { addScene, table as openTable } from './scenes.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const page = (title: string, chapter = 'A vila'): StoryPageInput => ({
  chapter,
  title,
  text: 'Os jogadores ainda não sabem disto.',
});

async function table() {
  const opened = await openTable(api, 'Bia');
  const [master, bia] = opened.seats as [(typeof opened.seats)[number], (typeof opened.seats)[0]];
  await vi.waitFor(() => expect(master.told.story).toEqual([]));
  const titles = () => master.told.story?.map(({ title }) => title);
  return { ...opened, master, bia, titles };
}

describe('the story', () => {
  it('reaches only the game master', async () => {
    const { master, bia, act, id, gm, players } = await table();
    const pageId = await act('POST', '/pages', page('1. O poço'));
    await vi.waitFor(() =>
      expect(master.told.story).toEqual([{ id: pageId, ...page('1. O poço'), place: null }]),
    );
    await act('PUT', `/pages/${pageId}`, page('1. O poço seco'));
    await vi.waitFor(() =>
      expect(master.told.pageChanges.at(-1)).toMatchObject({ id: pageId, title: '1. O poço seco' }),
    );
    // Something the player does get, sent after all of it.
    await act('POST', '/characters', { name: 'Kira', ownerId: players[0]!.id, sheet: newSheet() });
    await vi.waitFor(() => expect(bia.told.sheets).toHaveLength(1));
    expect(bia.told.story).toBeUndefined();
    expect(bia.told.pageChanges).toEqual([]);

    // Nor may a player change it, nor someone from outside.
    const outsider = await api.person('Caio');
    for (const [method, path, body] of [
      ['POST', '', page('Outra')],
      ['PUT', `/${pageId}`, page('Outra')],
      ['PUT', `/${pageId}/place`, { place: null }],
      ['PUT', '/order', { pageIds: [pageId] }],
      ['PUT', '/chapter', { chapter: 'A vila', name: 'Outra' }],
      ['DELETE', `/${pageId}`, undefined],
    ] as const) {
      const send = (cookie: string | undefined) =>
        api.call(method, `/campaigns/${id}/pages${path}`, { body, cookie });
      expect((await send(players[0]!.cookie)).body.error).toBe('game-master-only');
      expect((await send(outsider.cookie)).status).toBe(404);
    }
    expect(gm.id).not.toBe(outsider.id);
  });

  it('keeps chapters together and the order the game master gives', async () => {
    const { master, act, id, gm, titles } = await table();
    const well = await act('POST', '/pages', page('Poço'));
    const cave = await act('POST', '/pages', page('Caverna', 'O fundo'));
    const tavern = await act('POST', '/pages', page('Taverna'));
    await vi.waitFor(() => expect(titles()).toEqual(['Poço', 'Taverna', 'Caverna']));

    await act('PUT', '/pages/order', { pageIds: [cave, tavern, well] });
    await vi.waitFor(() => expect(titles()).toEqual(['Caverna', 'Taverna', 'Poço']));
    const order = (pageIds: string[]) =>
      api.call('PUT', `/campaigns/${id}/pages/order`, { body: { pageIds }, cookie: gm.cookie });
    for (const wrong of [
      [cave, tavern],
      [cave, tavern, tavern],
      [cave, tavern, randomUUID()],
    ]) {
      expect((await order(wrong)).body.error).toBe('invalid-request');
    }

    await act('DELETE', `/pages/${tavern}`);
    await vi.waitFor(() => expect(titles()).toEqual(['Caverna', 'Poço']));
    const again = await api.call('DELETE', `/campaigns/${id}/pages/${tavern}`, {
      cookie: gm.cookie,
    });
    expect(again.status).toBe(404);
    expect(master.told.closed).toBeUndefined();
  });

  it('keeps links when a page or a whole chapter gets another name', async () => {
    const { master, act, id, gm, titles } = await table();
    const text = 'De [[1. O poço]] até [[a vila|a praça]], com [[Goblin]] e [[O poço]].';
    const well = await act('POST', '/pages', { ...page('1. O poço'), text });
    await act('POST', '/pages', { ...page('Fim', 'O fundo'), text });
    await vi.waitFor(() => expect(titles()).toHaveLength(2));

    await act('PUT', `/pages/${well}`, { ...page('1. A cisterna'), text });
    const texts = () => master.told.story?.map((one) => one.text);
    const followed = text.replace('1. O poço', '1. A cisterna');
    await vi.waitFor(() => expect(texts()).toEqual([followed, followed]));

    await act('PUT', '/pages/chapter', { chapter: 'A vila', name: 'O moinho' });
    const moved = followed.replace('a vila', 'O moinho');
    await vi.waitFor(() => expect(texts()).toEqual([moved, moved]));
    expect(master.told.story?.map(({ chapter }) => chapter)).toEqual(['O moinho', 'O fundo']);

    // While another page has the name, the links stay with that one.
    const twin = await act('POST', '/pages', page('1. A cisterna', 'O fundo'));
    await vi.waitFor(() => expect(titles()).toHaveLength(3));
    await act('PUT', `/pages/${twin}`, page('2. Outra', 'O fundo'));
    await vi.waitFor(() => expect(master.told.pageChanges.at(-1)?.title).toBe('2. Outra'));
    expect(texts()?.[0]).toBe(moved);

    for (const [body, error] of [
      [{ chapter: 'O moinho', name: ' ' }, 'invalid-request'],
      [{ chapter: 'Outro', name: 'Novo' }, 'not-found'],
    ] as const) {
      const reply = await api.call('PUT', `/campaigns/${id}/pages/chapter`, {
        body,
        cookie: gm.cookie,
      });
      expect(reply.body.error).toBe(error);
    }
  });

  it('has places on the maps, which go away with them', async () => {
    const { master, act, id, gm, sceneId } = await table();
    const pageId = await act('POST', '/pages', page('1. O poço'));
    const put = (place: StoryPlace | null) => act('PUT', `/pages/${pageId}/place`, { place });
    const last = () => master.told.pageChanges.at(-1)?.place;

    await put({ sceneId, x: 4.5, y: 2.25 });
    await vi.waitFor(() => expect(last()).toEqual({ sceneId, x: 4.5, y: 2.25 }));
    // The map is 30 × 20.
    await put({ sceneId, x: -8, y: 90 });
    await vi.waitFor(() => expect(last()).toEqual({ sceneId, x: 0, y: 20 }));
    await put(null);
    await vi.waitFor(() => expect(last()).toBeNull());

    const elsewhere = await addScene(api, gm, (await api.createCampaign(gm)).id);
    const reply = await api.call('PUT', `/campaigns/${id}/pages/${pageId}/place`, {
      body: { place: { sceneId: elsewhere, x: 1, y: 1 } },
      cookie: gm.cookie,
    });
    expect(reply.body.error).toBe('invalid-request');

    await put({ sceneId, x: 3, y: 3 });
    await act('DELETE', `/scenes/${sceneId}`);
    await vi.waitFor(() => expect(master.told.story?.[0]?.place).toBeNull());
  });

  it('refuses what is not a page', async () => {
    const { id, gm } = await table();
    for (const body of [
      { ...page('  ') },
      { ...page('x'.repeat(81)) },
      { ...page('Poço'), text: 'x'.repeat(12_001) },
      { ...page('Poço'), secret: true },
    ]) {
      const reply = await api.call('POST', `/campaigns/${id}/pages`, { body, cookie: gm.cookie });
      expect(reply.body.error).toBe('invalid-request');
    }
  });
});

describe('a character that changes hands', () => {
  it('takes its tokens along, but not those of other people', async () => {
    const { code, act, addToken, master, players } = await table();
    const ana = await api.person('Ana');
    await api.join(ana, code);
    const sheet = newSheet();
    const characterId = await act('POST', '/characters', { name: 'Kira', ownerId: null, sheet });
    const own = await addToken({ name: 'Kira', characterId });
    const lent = await addToken({ name: 'Cavalo', characterId, ownerId: ana.id });
    const [bia] = players as [(typeof players)[number]];
    await act('PUT', `/characters/${characterId}`, { name: 'Kira', ownerId: bia.id, sheet });
    await vi.waitFor(() => {
      const owner = (tokenId: string) =>
        master.told.board?.tokens.find((token) => token.id === tokenId)?.ownerId;
      expect(owner(own)).toBe(bia.id);
      expect(owner(lent)).toBe(ana.id);
    });
  });
});
