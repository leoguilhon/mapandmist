import { newSheet, type LevelUp } from '@app/dnd5e';
import type { CampaignDetail, Gallery, HomeCharacter, LevelGain, OwnProfile } from '@app/shared';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startApi, type Api, type Person } from './api.js';

let api: Api;
beforeAll(async () => {
  api = await startApi();
});
afterAll(() => api.close());

const SHEET = { ...newSheet(), race: 'Humana', className: 'Clériga', maxHitPoints: 10 };
const LEVEL: LevelUp = {
  ...{ from: 1, classId: 'cleric', hitDie: 8, rolls: false, bonus: 0, rests: false },
  ...{ increases: [], expertise: [], spells: ['bless'], notes: 'CANALIZAR DIVINDADE.' },
};

const ask = <T = { error: string }>(
  { cookie }: Person,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  path: string,
  body?: unknown,
) => api.call<T>(method, path, { cookie, ...(body !== undefined && { body }) });

async function make(person: Person, name = 'Kira'): Promise<string> {
  const reply = await ask<{ id: string }>(person, 'POST', '/home-characters', {
    name,
    sheet: SHEET,
  });
  expect(reply.status).toBe(201);
  return reply.body.id;
}
const open = async (person: Person, id: string) =>
  (await ask<HomeCharacter>(person, 'GET', `/home-characters/${id}`)).body;
const opens = async ({ cookie }: Person, imageId: string) =>
  (await fetch(`${api.origin}/api/images/${imageId}`, { headers: { cookie: cookie! } })).status;
const search = async (person: Person, words: string) =>
  (await ask<Gallery>(person, 'GET', `/gallery?${new URLSearchParams({ search: words })}`)).body;

describe('characters at home', () => {
  it('are made, changed and grown without any campaign', async () => {
    const [bia, caio] = [await api.person('Bia'), await api.person('Caio')];
    const id = await make(bia);
    const path = `/home-characters/${id}`;
    expect(await open(bia, id)).toMatchObject({
      ...{ name: 'Kira', campaignName: null, linked: false, inGallery: false, portrait: null },
      ...{ sheet: SHEET, state: { hitPoints: 10, items: [] } },
    });
    const { body: profile } = await ask<OwnProfile>(bia, 'GET', '/profiles/me');
    expect(profile.characters).toMatchObject([{ id, campaignName: null, inGallery: false }]);

    const up = await ask<LevelGain>(bia, 'POST', `${path}/level`, LEVEL);
    expect(up.body).toEqual({ die: 5, hitPoints: 5 });
    expect((await ask(bia, 'POST', `${path}/level`, LEVEL)).status).toBe(400);
    const add = { kind: 'add-item', item: 'shield', quantity: 1, note: '' };
    const itemId = '3a0a35ae-0a36-4a5c-9df8-0f6f4f8f6d01';
    expect((await ask(bia, 'POST', `${path}/changes`, { ...add, id: itemId })).status).toBe(204);
    // A picture of someone else does not come along with an item.
    const pictureId = '3a0a35ae-0a36-4a5c-9df8-0f6f4f8f6d02';
    const stolen = { ...add, id: pictureId, item: 'shield', pictureId };
    expect((await ask(bia, 'POST', `${path}/changes`, stolen)).status).toBe(400);
    const grown = await open(bia, id);
    expect(grown).toMatchObject({ sheet: { level: 2 }, state: { hitPoints: 15 } });
    expect(grown.state.items).toHaveLength(1);
    expect(grown.state.spells.map(({ spell }) => spell)).toEqual(['bless']);
    const next = { name: 'Kira Sol', sheet: grown.sheet };
    expect((await ask(bia, 'PUT', path, next)).status).toBe(204);
    expect(await open(bia, id)).toMatchObject({ name: 'Kira Sol', state: grown.state });

    // Nobody else reaches it, not even to learn that it exists.
    const tries = [
      ask(caio, 'GET', path),
      ask(caio, 'PUT', path, next),
      ask(caio, 'POST', `${path}/level`, { ...LEVEL, from: 2 }),
      ask(caio, 'POST', `${path}/changes`, { ...add, id: itemId }),
      ask(caio, 'PUT', `${path}/gallery`, { inGallery: true }),
      ask(caio, 'DELETE', `${path}/portrait`),
      ask(caio, 'POST', `/gallery/${id}/copy`),
    ];
    for (const reply of await Promise.all(tries)) expect(reply.status).toBe(404);
  });

  it('keep what was done here when the campaign goes on', async () => {
    const gm = await api.person('Mestre');
    const started = await ask<CampaignDetail>(gm, 'POST', '/ready-campaigns/dark-beacon/start');
    const hero = await api.database.character.findFirstOrThrow({
      where: { campaignId: started.body.id, name: { startsWith: 'Anselm' } },
    });
    const save = () => ask<OwnProfile>(gm, 'PUT', `/profiles/me/characters/${hero.id}`);
    const { id } = (await save()).body.characters[0]!;
    const path = `/home-characters/${id}`;
    const kept = await open(gm, id);
    expect(kept).toMatchObject({ linked: true, campaignName: started.body.name });

    const portrait = { look: 'nothing', crop: kept.portrait!.crop };
    expect((await ask(gm, 'PUT', `${path}/portrait/suggested`, portrait)).status).toBe(404);
    expect((await ask(gm, 'PUT', `${path}/portrait/crop`, { x: 0, y: 0, size: 0.5 })).status).toBe(
      204,
    );
    const cut = await open(gm, id);
    expect(cut.linked).toBe(false);
    expect(cut.portrait!.imageId).toBe(kept.portrait!.imageId);
    expect(cut.portrait!.faceId).not.toBe(kept.portrait!.faceId);
    expect(await opens(gm, kept.portrait!.faceId)).toBe(404);
    await ask(gm, 'POST', `${path}/level`, LEVEL);
    // Saving again makes another copy instead of undoing the level.
    expect((await save()).body.characters.map(({ level }) => level).sort()).toEqual([1, 2]);
    expect((await ask(gm, 'DELETE', `${path}/portrait`)).status).toBe(204);
    expect((await open(gm, id)).portrait).toBeNull();
  });
});

describe('the gallery', () => {
  it('has the characters of the ready campaigns, to copy in the language of the person', async () => {
    const bia = await api.person('Bia');
    const { ready } = await search(bia, '');
    expect(ready.map(({ id }) => id)).toContain('dwarf-cleric');
    const [anselm, ...others] = (await search(bia, 'anselm')).ready;
    expect(others).toEqual([]);
    expect(anselm).toMatchObject({ id: 'dwarf-cleric', level: 1, by: null, isOwn: false });
    expect(await opens(bia, anselm!.portrait!.imageId)).toBe(200);
    const next = await ask<Gallery>(bia, 'GET', '/gallery?page=1');
    expect(next.body.ready).toEqual([]);

    const copied = await ask<{ id: string }>(bia, 'POST', '/gallery/ready/dwarf-cleric/copy');
    expect(copied.status).toBe(201);
    const own = await open(bia, copied.body.id);
    expect(own).toMatchObject({ name: anselm!.name, inGallery: false, campaignName: null });
    expect(own.sheet.className).toBe('Clérigo');
    expect(own.state.items.length).toBeGreaterThan(0);
    expect(own.state.spells.length).toBeGreaterThan(0);
    expect(own.state.coins.gold).toBe(10);
    expect(await opens(bia, own.portrait!.faceId)).toBe(200);
    const path = `/home-characters/${own.id}`;
    expect((await ask(bia, 'POST', `${path}/level`, LEVEL)).status).toBe(201);
    expect((await ask(bia, 'POST', '/gallery/ready/nobody/copy')).status).toBe(404);
  });

  it('shows and copies only what its owner put there', async () => {
    const [bia, caio] = [await api.person('Bia'), await api.person('Caio')];
    const name = `Kira ${Date.now()}`;
    const id = await make(bia, name);
    const picture = await sharp({
      create: { width: 60, height: 80, channels: 3, background: '#a33' },
    })
      .png()
      .toBuffer();
    const sent = await fetch(`${api.origin}/api/home-characters/${id}/portrait?x=0&y=0&size=1`, {
      method: 'PUT',
      headers: { cookie: bia.cookie!, 'content-type': 'image/png' },
      body: new Uint8Array(picture),
    });
    expect(sent.status).toBe(204);
    const { portrait } = await open(bia, id);
    expect((await search(caio, name)).characters).toEqual([]);
    expect(await opens(caio, portrait!.imageId)).toBe(404);

    const choose = (inGallery: boolean) =>
      ask(bia, 'PUT', `/home-characters/${id}/gallery`, { inGallery });
    expect((await choose(true)).status).toBe(204);
    const [seen] = (await search(caio, name.toUpperCase())).characters;
    expect(seen).toMatchObject({ id, name, isOwn: false, by: { displayName: 'Bia' } });
    expect(seen).not.toHaveProperty('sheet');
    expect((await search(bia, name)).characters).toMatchObject([{ isOwn: true }]);
    const byClass = (await search(caio, 'clériga')).characters;
    expect(byClass.map((one) => one.id)).toContain(id);
    expect(await opens(caio, portrait!.imageId)).toBe(200);

    const copied = await ask<{ id: string }>(caio, 'POST', `/gallery/${id}/copy`);
    expect(copied.status).toBe(201);
    const own = await open(caio, copied.body.id);
    expect(own).toMatchObject({ name, sheet: SHEET, inGallery: false, campaignName: null });
    expect(own.portrait!.imageId).not.toBe(portrait!.imageId);

    // Each goes its own way.
    const path = `/home-characters/${copied.body.id}`;
    await ask(caio, 'PUT', path, { name: 'Outra', sheet: { ...SHEET, level: 9 } });
    expect(await open(bia, id)).toMatchObject({ name, sheet: { level: 1 } });
    await choose(false);
    expect((await search(caio, name)).characters).toEqual([]);
    expect(await opens(caio, portrait!.imageId)).toBe(404);
    expect((await ask(caio, 'POST', `/gallery/${id}/copy`)).status).toBe(404);
    await ask(bia, 'DELETE', `/profiles/me/saved-characters/${id}`);
    expect(await opens(caio, own.portrait!.imageId)).toBe(200);
  });
});
