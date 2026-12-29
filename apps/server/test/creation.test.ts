import { suggest, type Creation } from '@app/dnd5e/creation';
import type { HomeCharacter } from '@app/shared';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startApi, type Api, type Person } from './api.js';

let api: Api;
beforeAll(async () => {
  api = await startApi();
});
afterAll(() => api.close());

const post = <T = { id: string }>({ cookie }: Person, path: string, body: unknown) =>
  api.call<T>('POST', path, { cookie, body });

describe('a character made step by step', () => {
  it('gets the sheet, the things and the spells the rules give', async () => {
    const bia = await api.person('Bia');
    const make = (creation: unknown) =>
      post(bia, '/home-characters/guided', { name: 'K', creation });
    const creation = suggest('hill-dwarf', 'cleric');
    const reply = await make(creation);
    expect(reply.status).toBe(201);
    const { body } = await api.call<HomeCharacter>('GET', `/home-characters/${reply.body.id}`, {
      cookie: bia.cookie,
    });
    expect(body).toMatchObject({
      ...{ name: 'K', inGallery: false, campaignName: null },
      sheet: { level: 1, maxHitPoints: 12, abilities: { wisdom: 16 } },
      state: { hitPoints: 12, coins: { gold: 15 } },
    });
    expect(body.state.items.length).toBeGreaterThan(3);
    expect(body.state.spells).toHaveLength(9);

    const wrong: unknown[] = [
      { ...creation, scores: { ...creation.scores, strength: 15 } },
      { ...creation, spells: ['fireball'] },
      { ...creation, race: 'dragon' },
      { ...creation, sheet: {} },
    ];
    for (const one of wrong) expect((await make(one)).status).toBe(400);
  });

  it('comes to a campaign for whoever may have one there', async () => {
    const [gm, bia, stranger] = [
      await api.person('Mestre'),
      await api.person('Bia'),
      await api.person('Caio'),
    ];
    const started = await post(gm, '/ready-campaigns/dark-beacon/start', {});
    const { id } = started.body;
    await api.join(bia, await api.invite(gm, (await api.createTable(gm, id)).id));
    const creation: Creation = suggest('high-elf', 'wizard');
    const make = (person: Person, ownerId: string | null, more = {}) =>
      post(person, `/campaigns/${id}/characters/guided`, {
        ...{ name: 'Lia', ownerId, creation, ...more },
      });
    const made = await make(bia, bia.id);
    expect(made.status).toBe(201);
    const row = await api.database.character.findUniqueOrThrow({ where: { id: made.body.id } });
    expect(row).toMatchObject({ ownerId: bia.id, state: { hitPoints: 7 } });
    expect((row.state as { spells: unknown[] }).spells).toHaveLength(10);
    // The same rules as for a sheet written by hand.
    expect((await make(bia, gm.id)).status).toBeGreaterThanOrEqual(400);
    expect((await make(bia, bia.id, { offered: true })).status).toBe(403);
    expect((await make(stranger, stranger.id)).status).toBe(404);
    expect((await make(gm, null, { offered: true })).status).toBe(201);
  });
});
