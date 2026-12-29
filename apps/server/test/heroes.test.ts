import type { LevelUp } from '@app/dnd5e';
import type { CampaignDetail, LevelGain, OwnProfile } from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api, type Person } from './api.js';
import { change } from './scenes.js';
import { sit } from './seat.js';

let api: Api;
beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const CHOICE: LevelUp = {
  ...{ from: 1, classId: 'cleric', hitDie: 8, rolls: false, bonus: 1, rests: true },
  ...{ increases: [], expertise: [], spells: [], notes: 'CANALIZAR DIVINDADE: uma vez.' },
};

async function start({ cookie }: Person): Promise<string> {
  const reply = await api.call<CampaignDetail>('POST', '/ready-campaigns/dark-beacon/start', {
    cookie,
  });
  expect(reply.status).toBe(201);
  return reply.body.id;
}

const post = (person: Person, id: string, characterId: string, path: string, body: unknown) =>
  api.call('POST', `/campaigns/${id}/characters/${characterId}/${path}`, {
    body,
    cookie: person.cookie,
  });

describe('choosing who to play', () => {
  it('lets each player take one, swap it, and not take that of another', async () => {
    const [gm, bia, caio] = await Promise.all(['Mestre', 'Bia', 'Caio'].map((n) => api.person(n)));
    const id = await start(gm!);
    const code = await api.invite(gm!, (await api.createTable(gm!, id)).id);
    await api.join(bia!, code);
    await api.join(caio!, code);
    const [master, player, other] = await Promise.all(
      [gm!, bia!, caio!].map((p) => sit(api, p, id)),
    );
    await vi.waitFor(() => expect(player!.told.heroes).toHaveLength(4));
    // They know who there is, but not the sheets.
    expect(player!.told.characters).toEqual([]);
    const heroes = player!.told.heroes!;
    expect(heroes.every((hero) => !('sheet' in hero) && !('state' in hero))).toBe(true);
    const [first, second] = heroes;
    const face = await fetch(`${api.origin}/api/images/${first!.portrait!.imageId}`, {
      headers: { cookie: bia!.cookie! },
    });
    expect(face.status).toBe(200);

    expect((await post(bia!, id, first!.id, 'play', { alone: false })).status).toBe(204);
    await vi.waitFor(() =>
      expect(player!.told.characters?.map(({ name }) => name)).toEqual([first!.name]),
    );
    await vi.waitFor(() =>
      expect(other!.told.heroes!.find((hero) => hero.id === first!.id)?.ownerId).toBe(bia!.id),
    );
    const taken = await post(caio!, id, first!.id, 'play', { alone: false });
    expect([taken.status, taken.body]).toEqual([409, { error: 'character-taken' }]);
    expect((await post(caio!, id, second!.id, 'play', { alone: true })).status).toBe(403);

    // Another one instead: the first is free again.
    expect((await post(bia!, id, second!.id, 'play', { alone: false })).status).toBe(204);
    await vi.waitFor(() =>
      expect(player!.told.characters?.map(({ name }) => name)).toEqual([second!.name]),
    );
    const tokens = await api.database.token.findMany({
      where: { characterId: { in: [first!.id, second!.id] } },
    });
    for (const token of tokens) {
      expect(token.ownerId).toBe(token.characterId === second!.id ? bia!.id : null);
      expect(token.hidden).toBe(false);
    }

    // What the game master keeps to themself cannot be chosen, nor offered by a player.
    const { sheet } = master!.told.characters![0]!;
    const secret = await change(api, gm!, id, 'POST', '/characters', {
      ...{ name: 'Traidor', ownerId: null, sheet },
    });
    expect((await post(caio!, id, secret, 'play', { alone: false })).status).toBe(404);
    expect(other!.told.heroes!.map(({ name }) => name)).not.toContain('Traidor');
    const offering = await api.call('POST', `/campaigns/${id}/characters`, {
      ...{ cookie: caio!.cookie, body: { name: 'Eu', ownerId: caio!.id, sheet, offered: true } },
    });
    expect(offering.status).toBe(403);
  });

  it('leaves only the chosen one on the map of who plays alone', async () => {
    const solo = await api.person('Sozinha');
    const id = await start(solo);
    const seen = async () => {
      const tokens = await api.database.token.findMany({
        where: { scene: { campaignId: id }, characterId: { not: null } },
      });
      return tokens.filter(({ hidden }) => !hidden).map(({ name }) => name);
    };
    const characters = await api.database.character.findMany({ where: { campaignId: id } });
    const [first, second] = characters;
    expect(await seen()).toHaveLength(4);
    expect((await post(solo, id, first!.id, 'play', { alone: true })).status).toBe(204);
    expect(await seen()).toEqual([first!.name]);
    expect((await post(solo, id, second!.id, 'play', { alone: true })).status).toBe(204);
    expect(await seen()).toEqual([second!.name]);

    // One of their own comes in where the others were.
    const own = await change(api, solo, id, 'POST', '/characters', {
      ...{ name: 'Kira', ownerId: null, sheet: first!.sheet },
    });
    expect((await post(solo, id, own, 'play', { alone: true })).status).toBe(204);
    expect(await seen()).toEqual(['Kira']);
    const free = await api.database.character.count({ where: { campaignId: id, ownerId: null } });
    expect(free).toBe(4);
  });
});

describe('growing', () => {
  it('goes up a level once, and keeps the character on the profile', async () => {
    const solo = await api.person('Heroina');
    const id = await start(solo);
    const { told } = await sit(api, solo, id);
    await vi.waitFor(() => expect(told.characters).toHaveLength(4));
    const anselmo = told.characters!.find(({ name }) => name.startsWith('Anselmo'))!;

    // Nobody plays them yet, and still the game master may keep a copy.
    const save = () =>
      api.call<OwnProfile>('PUT', `/profiles/me/characters/${anselmo.id}`, {
        cookie: solo.cookie,
      });
    const saved = await save();
    expect(saved.status).toBe(200);
    expect(saved.body.characters[0]).toMatchObject({
      ...{ name: anselmo.name, level: 1 },
      origin: { characterId: anselmo.id, changed: false },
    });
    expect((await post(solo, id, anselmo.id, 'play', { alone: true })).status).toBe(204);

    const level = (body: LevelUp) => post(solo, id, anselmo.id, 'level', body);
    const spells = ['spiritual-weapon'];
    const up = await level({ ...CHOICE, spells });
    expect(up.status).toBe(201);
    expect(up.body as unknown as LevelGain).toEqual({ die: 5, hitPoints: 8 });
    const now = () => told.sheets.findLast((sheet) => sheet.id === anselmo.id)!.character!;
    await vi.waitFor(() => expect(now().sheet.level).toBe(2));
    expect(now().sheet).toMatchObject({ maxHitPoints: 19, notes: CHOICE.notes });
    expect(now().sheet.spellcasting.slots[0]).toBe(3);
    expect(now().state.hitPoints).toBe(19);
    expect(now().state.spells.map(({ spell }) => spell)).toContain('spiritual-weapon');

    // The same request again changes nothing.
    expect((await level(CHOICE)).status).toBe(400);
    expect((await level({ ...CHOICE, from: 2, increases: ['wisdom'] })).status).toBe(400);
    expect((await level({ ...CHOICE, from: 2, spells: ['no-such-spell'] })).status).toBe(404);
    expect(now().sheet.level).toBe(2);

    const rolled = await level({ ...CHOICE, from: 2, rolls: true });
    const { die, hitPoints } = rolled.body as unknown as LevelGain;
    expect(die).toBeGreaterThanOrEqual(1);
    expect(die).toBeLessThanOrEqual(8);
    expect(hitPoints).toBe(die + 3);
    expect((await save()).body.characters).toHaveLength(1);
    expect((await save()).body.characters[0]).toMatchObject({
      level: 3,
      origin: { changed: false },
    });
  });

  it('is only for who may open the sheet', async () => {
    const [gm, bia] = [await api.person('Mestre'), await api.person('Bia')];
    const id = await start(gm);
    await api.join(bia, await api.invite(gm, (await api.createTable(gm, id)).id));
    const hero = await api.database.character.findFirstOrThrow({ where: { campaignId: id } });
    expect((await post(bia, id, hero.id, 'level', CHOICE)).status).toBe(404);
    const keep = await api.call('PUT', `/profiles/me/characters/${hero.id}`, {
      cookie: bia.cookie,
    });
    expect(keep.status).toBe(404);
  });
});
