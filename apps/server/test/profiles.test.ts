import { randomUUID } from 'node:crypto';
import { readdir } from 'node:fs/promises';
import { emptyPurse, newItem, newSheet } from '@app/dnd5e';
import type { Account, CampaignDetail, CreatedItem, OwnProfile, Profile } from '@app/shared';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { CAMPAIGN, startApi, type Api, type Person } from './api.js';
import { picture } from './scenes.js';

let api: Api;

beforeAll(async () => {
  api = await startApi();
});
afterAll(() => api.close());

const own = async ({ cookie }: Person) =>
  (await api.call<OwnProfile>('GET', '/profiles/me', { cookie })).body;
const see = ({ cookie }: Person, { id }: Person) =>
  api.call<Profile>('GET', `/profiles/${id}`, { cookie });
const put = <T = OwnProfile>({ cookie }: Person, path: string, body: object = {}) =>
  api.call<T>('PUT', `/profiles/me${path}`, { body, cookie });
const opens = async ({ cookie }: Person, imageId: string) => {
  const response = await fetch(`${api.origin}/api/images/${imageId}/small`, {
    headers: { cookie: cookie! },
  });
  return response.status;
};
const square = () => picture(300, 300, '#38e8ff').png().toBuffer();

/** A roll of one d20, as the tables write it down. */
const roll = (value: number) => ({
  ...{ kind: 'roll', label: '', check: null, note: '', mode: 'normal' },
  result: {
    ...{ formula: '1d20', total: value },
    terms: [{ kind: 'dice', sign: 1, sides: 20, dice: [{ value, kept: true }] }],
  },
});

async function say(
  { id: authorId }: Person,
  campaignId: string,
  content: object,
  { isPrivate = false, at = new Date() } = {},
) {
  await api.database.chatMessage.create({
    data: {
      ...{ campaignId, authorId, authorName: 'Alguém', private: isPrivate },
      ...{ content, createdAt: at },
    },
  });
}

async function addCharacter(gm: Person, campaignId: string, ownerId: string, name: string) {
  const reply = await api.call<CreatedItem>('POST', `/campaigns/${campaignId}/characters`, {
    body: { name, ownerId, sheet: { ...newSheet(), race: 'Elfa', className: 'Maga', level: 3 } },
    cookie: gm.cookie,
  });
  expect(reply.status).toBe(201);
  return reply.body.id;
}

describe('profiles', () => {
  it('tell how someone plays, by their campaigns or by what they say', async () => {
    const nina = await api.signUp('Nina');
    expect(await own(nina)).toMatchObject({
      ...{ displayName: 'Nina', bio: '', playStyle: null, chosenStyle: null },
      ...{ avatarId: null, accent: 'cyan', profileShared: true, achievements: [] },
    });
    const { id: ownId } = await api.createCampaign(nina);
    expect((await own(nina)).playStyle).toBe('gm');
    const { code } = await api.group();
    await api.join(nina, code);
    expect(await own(nina)).toMatchObject({ playStyle: 'both', chosenStyle: null });

    const said = { displayName: '  Nina Luz ', bio: 'Prefiro ladinas.', playStyle: 'player' };
    expect((await put(nina, '', said)).body).toMatchObject({
      ...{ displayName: 'Nina Luz', bio: 'Prefiro ladinas.' },
      ...{ playStyle: 'player', chosenStyle: 'player' },
    });
    const { body } = await api.call<CampaignDetail>('GET', `/campaigns/${ownId}`, {
      cookie: nina.cookie,
    });
    expect(body.members[0]).toMatchObject({ displayName: 'Nina Luz', accent: 'cyan' });

    for (const wrong of [{ displayName: 'N' }, { bio: 'x'.repeat(401) }, { playStyle: 'dm' }]) {
      expect((await put(nina, '', { ...said, ...wrong })).status).toBe(400);
    }
  });

  it('are only for the person and, if they allow it, for who plays with them', async () => {
    const { gm, players } = await api.group('Lia', 'Caio');
    const [lia, caio] = players as [Person, Person];
    const stranger = await api.person('Estranha');
    const seen = await see(caio, lia);
    expect(seen).toMatchObject({ status: 200, body: { id: lia.id, stats: { maps: null } } });
    for (const secret of ['email', 'chosenStyle', 'profileShared', 'unsaved', 'passwordHash']) {
      expect(seen.body).not.toHaveProperty(secret);
    }
    expect((await see(stranger, lia)).status).toBe(404);
    expect((await see({ ...lia, cookie: undefined }, lia)).status).toBe(401);

    const closed = await put(lia, '/preferences', { accent: 'lime', profileShared: false });
    expect(closed.body).toMatchObject({ accent: 'lime', profileShared: false });
    expect((await see(gm, lia)).status).toBe(404);
    expect((await own(lia)).accent).toBe('lime');
    expect((await put(lia, '/preferences', { accent: 'beige', profileShared: true })).status).toBe(
      400,
    );
  });

  it('show a picture to who plays with the person, and keep only the last one', async () => {
    const { players } = await api.group('Bia', 'Caio');
    const [bia, caio] = players as [Person, Person];
    const send = async () => {
      const { cookie } = bia;
      const reply = await api.upload<OwnProfile>('PUT', '/profiles/me/avatar', await square(), {
        cookie,
      });
      expect(reply.status).toBe(200);
      return reply.body.avatarId!;
    };
    const first = await send();
    expect(await opens(caio, first)).toBe(200);
    expect(await opens(await api.person('Estranha'), first)).toBe(404);
    const second = await send();
    expect(await opens(caio, first)).toBe(404);
    const me = await api.call<Account>('GET', '/auth/me', { cookie: bia.cookie });
    expect(me.body.avatarId).toBe(second);

    const suggested = await put(bia, '/avatar/suggested', { look: 'elf-wizard' });
    expect(await opens(caio, suggested.body.avatarId!)).toBe(200);
    expect((await put(bia, '/avatar/suggested', { look: 'goblin' })).status).toBe(404);
    expect((await put(bia, '/avatar/suggested', { look: 'toString' })).status).toBe(404);

    const { cookie } = bia;
    const removed = await api.call<OwnProfile>('DELETE', '/profiles/me/avatar', { cookie });
    expect(removed.body.avatarId).toBeNull();
    const files = await readdir(api.uploads);
    for (const id of [first, second, suggested.body.avatarId!]) {
      expect(files.filter((file) => file.startsWith(id))).toEqual([]);
    }
    const text = Buffer.from('not a picture');
    expect((await api.upload('PUT', '/profiles/me/avatar', text, { cookie })).status).toBe(415);
  });
});

describe('the numbers of a profile', () => {
  it('count what someone did, and leave out for others what was secret', async () => {
    const { gm, id, code } = await api.group();
    const rita = await api.signUp('Rita');
    await api.join(rita, code);
    const long = new Date(Date.now() - 24 * 60 * 60 * 1000);
    await say(rita, id, roll(20), { at: long });
    await say(rita, id, roll(20), { isPrivate: true });
    await say(rita, id, roll(7));
    await say(rita, id, { kind: 'text', text: 'Oi' });
    await say(rita, id, { kind: 'cast', name: 'Luz', spell: 'light', level: 0, save: null });
    // With advantage one of the two counts; two that count are no natural roll.
    const [die] = roll(1).result.terms;
    const pair = (second: boolean) => ({
      ...roll(1),
      result: {
        ...{ formula: '2d20', total: 20 },
        terms: [{ ...die, dice: [...die!.dice, { value: 19, kept: second }] }],
      },
    });
    await say(rita, id, pair(false));
    await say(rita, id, pair(true));

    const { stats, achievements } = await own(rita);
    expect(stats).toMatchObject({
      ...{ campaignsAsGm: 0, campaignsAsPlayer: 1, companions: 1, sessions: 2 },
      ...{ rolls: 5, spells: 1, maps: 0 },
    });
    expect(
      stats.d20.map((times, index) => [index + 1, times]).filter(([, times]) => times),
    ).toEqual([
      [1, 1],
      [7, 1],
      [20, 2],
    ]);
    expect(achievements.map(({ code }) => code)).toEqual([
      ...['first-roll', 'adventurer', 'natural-20', 'natural-1', 'first-spell'],
    ]);
    const seen = (await see(gm, rita)).body.stats;
    expect([seen.rolls, seen.d20[19]]).toEqual([4, 1]);
  });

  it('go down with a campaign, but what was achieved stays', async () => {
    const { cookie, ...rest } = await api.signUp('Otto');
    const otto = { cookie, ...rest };
    const { id } = await api.createCampaign(otto);
    await say(otto, id, roll(20));
    expect((await api.call('DELETE', `/campaigns/${id}`, { cookie })).status).toBe(204);
    const { stats, achievements } = await own(otto);
    expect(stats).toMatchObject({ campaignsAsGm: 0, rolls: 0 });
    expect(achievements.map(({ code }) => code)).toEqual([
      ...['first-roll', 'storyteller', 'natural-20'],
    ]);
  });
});

describe('characters on a profile', () => {
  it('are copies the owner asks for, which outlive the campaign', async () => {
    const { gm, players, id } = await api.group('Bia', 'Caio');
    const [bia, caio] = players as [Person, Person];
    const kira = await addCharacter(gm, id, bia.id, 'Kira');
    const place = `/campaigns/${id}/characters/${kira}`;
    const portrait = await api.upload('PUT', `${place}/portrait?x=0&y=0&size=1`, await square(), {
      cookie: bia.cookie,
    });
    expect(portrait.status).toBe(204);

    const before = await own(bia);
    expect(before.characters).toEqual([]);
    expect(before.unsaved).toMatchObject([
      {
        characterId: kira,
        campaignId: id,
        name: 'Kira',
        race: 'Elfa',
        className: 'Maga',
        level: 3,
      },
    ]);
    expect((await see(caio, bia)).body.characters).toEqual([]);

    // Only its owner can: not another player, nor the game master.
    for (const other of [caio, gm]) {
      expect((await put(other, `/characters/${kira}`)).status).toBe(404);
    }
    const { body: saved } = await put(bia, `/characters/${kira}`);
    expect(saved.unsaved).toEqual([]);
    expect(saved.characters).toMatchObject([
      { name: 'Kira', campaignName: 'A Mina Perdida', level: 3 },
    ]);
    const [copy] = saved.characters;
    expect(copy!.origin).toEqual({ characterId: kira, campaignId: id, changed: false });
    const seen = (await see(caio, bia)).body.characters;
    expect(seen).toMatchObject([{ name: 'Kira', origin: null }]);
    expect(seen[0]).not.toHaveProperty('sheet');
    expect(await opens(caio, copy!.portrait!.faceId)).toBe(200);
    expect(await opens(await api.person('Estranha'), copy!.portrait!.faceId)).toBe(404);

    // It says when the character changed, and copies it again.
    const { cookie } = bia;
    const sheet = { ...newSheet(), race: 'Elfa', className: 'Maga', level: 4 };
    const body = { name: 'Kira', ownerId: bia.id, sheet };
    expect((await api.call('PUT', place, { body, cookie })).status).toBe(204);
    expect((await own(bia)).characters).toMatchObject([{ level: 3, origin: { changed: true } }]);
    const again = (await put(bia, `/characters/${kira}`)).body.characters;
    expect(again).toMatchObject([{ id: copy!.id, level: 4, origin: { changed: false } }]);
    expect(await opens(bia, copy!.portrait!.faceId)).toBe(404);

    expect((await api.call('DELETE', `/campaigns/${id}`, { cookie: gm.cookie })).status).toBe(204);
    const [left] = (await own(bia)).characters;
    expect(left).toMatchObject({ name: 'Kira', level: 4, origin: null });
    expect(await opens(bia, left!.portrait!.imageId)).toBe(200);

    const remove = (by: Person) =>
      api.call<OwnProfile>('DELETE', `/profiles/me/saved-characters/${left!.id}`, {
        cookie: by.cookie,
      });
    expect((await remove(caio)).status).toBe(404);
    expect((await remove(bia)).body.characters).toEqual([]);
    const files = await readdir(api.uploads);
    expect(files.filter((file) => file.startsWith(left!.portrait!.imageId))).toEqual([]);
  });

  it('do not follow a character that changed hands', async () => {
    const { gm, players, id } = await api.group('Bia', 'Caio');
    const [bia, caio] = players as [Person, Person];
    const kira = await addCharacter(gm, id, bia.id, 'Kira');
    await put(bia, `/characters/${kira}`);
    const body = { name: 'Kira', ownerId: caio.id, sheet: newSheet() };
    const { cookie } = gm;
    expect(
      (await api.call('PUT', `/campaigns/${id}/characters/${kira}`, { body, cookie })).status,
    ).toBe(204);
    const [mine] = (await own(bia)).characters;
    expect(mine).toMatchObject({ name: 'Kira', level: 3, origin: null });
    expect((await put(bia, `/characters/${kira}`)).status).toBe(404);
    expect((await put(caio, `/characters/${kira}`)).status).toBe(200);
    expect((await put(caio, `/characters/${randomUUID()}`)).status).toBe(404);
  });
});

describe('characters who go to another campaign', () => {
  /** Kira, with a sword of her own that has a picture, on the profile of her player. */
  async function savedKira() {
    const { gm, players, id } = await api.group('Bia');
    const [bia] = players as [Person];
    const kira = await addCharacter(gm, id, bia.id, 'Kira');
    const at = `/campaigns/${id}/characters/${kira}`;
    const crop = { x: 0.1, y: 0, size: 0.5 };
    const { cookie } = bia;
    await api.upload('PUT', `${at}/portrait?x=0.1&y=0&size=0.5`, await square(), { cookie });
    const item = { ...newItem(), name: 'Presa de Prata' };
    const made = await api.call<CreatedItem>('POST', `/campaigns/${id}/items`, {
      ...{ body: { item }, cookie: gm.cookie },
    });
    const look = `/campaigns/${id}/pictures/items/${made.body.id}`;
    expect((await api.upload('PUT', look, await square(), { cookie: gm.cookie })).status).toBe(204);
    const picture = await api.database.picture.findFirstOrThrow({ where: { campaignId: id } });
    const change = async (body: object) =>
      expect((await api.call('POST', `${at}/changes`, { body, cookie })).status).toBe(204);
    const add = { kind: 'add-item', quantity: 1, note: '' };
    await change({ ...add, id: randomUUID(), item, pictureId: picture.imageId });
    await change({ ...add, id: randomUUID(), item: 'longsword', quantity: 2 });
    await change({ kind: 'coins', coins: { ...emptyPurse(), gold: 15 } });
    await change({ kind: 'add-spell', id: randomUUID(), spell: 'fireball', prepared: true });
    await api.call('POST', `${at}/hit-points`, { body: { kind: 'damage', amount: 3 }, cookie });
    await put(bia, `/characters/${kira}`);
    // The same people play in several of these tests.
    const copy = async () =>
      (await own(bia)).characters.find(({ origin }) => origin?.characterId === kira)!;
    const saved = await copy();
    return { ...{ gm, bia, id, at, crop, change, copy, saved }, picture: picture.imageId };
  }
  const bring = ({ cookie }: Person, campaignId: string, savedId: string, withItems = true) =>
    api.call<CreatedItem & { error?: string }>(
      'POST',
      `/campaigns/${campaignId}/characters/saved`,
      {
        ...{ body: { savedId, withItems }, cookie },
      },
    );
  const find = (id: string) => api.database.character.findUniqueOrThrow({ where: { id } });

  it('arrive as copies, with their things, even when the first campaign is gone', async () => {
    const { gm, bia, id, crop, saved, picture } = await savedKira();
    expect(saved.owns).toEqual({ items: 2, coins: { ...emptyPurse(), gold: 15 } });
    const seen = (await see(gm, bia)).body.characters.find((one) => one.id === saved.id);
    expect(seen).toMatchObject({ name: 'Kira', owns: null, origin: null });
    expect((await api.call('DELETE', `/campaigns/${id}`, { cookie: gm.cookie })).status).toBe(204);

    const master = await api.signUp('Mara');
    const next = await api.createCampaign(master, { acceptsSaved: true });
    await api.join(bia, await api.invite(master, (await api.createTable(master, next.id)).id));
    const { status, body } = await bring(bia, next.id, saved.id);
    expect(status).toBe(201);
    const row = await find(body.id);
    expect(row).toMatchObject({
      ...{ campaignId: next.id, ownerId: bia.id, name: 'Kira', faceCrop: crop },
      sheet: { race: 'Elfa', className: 'Maga', level: 3 },
      state: {
        ...{ hitPoints: newSheet().maxHitPoints, coins: { gold: 15 } },
        items: [{ item: { name: 'Presa de Prata' } }, { item: 'longsword', quantity: 2 }],
        spells: [{ spell: 'fireball' }],
      },
    });
    // Its pictures are the campaign's own: the first campaign, the profile and this one each have theirs.
    const { items } = row.state as { items: { pictureId?: string }[] };
    const shown = [row.portraitId!, row.faceId!, items[0]!.pictureId!];
    expect(shown).not.toContain(picture);
    for (const image of shown) expect(await opens(master, image)).toBe(200);
    expect(await api.database.image.count({ where: { campaignId: next.id } })).toBe(3);

    // What happens to one does not touch the other.
    const remove = `/profiles/me/saved-characters/${saved.id}`;
    const left = await api.call<OwnProfile>('DELETE', remove, { cookie: bia.cookie });
    expect(left.body.characters.map((one) => one.id)).not.toContain(saved.id);
    for (const image of shown) expect(await opens(bia, image)).toBe(200);
    const files = await readdir(api.uploads);
    expect(files.filter((file) => file.startsWith(saved.portrait!.faceId))).toEqual([]);
  });

  it('come only where the game master accepts them, and only from their own player', async () => {
    const { gm, bia, saved } = await savedKira();
    const master = await api.signUp('Mara');
    const next = await api.createCampaign(master);
    expect(next.acceptsSaved).toBe(false);
    expect((await bring(bia, next.id, saved.id)).status).toBe(404);
    await api.join(bia, await api.invite(master, (await api.createTable(master, next.id)).id));
    expect(await bring(bia, next.id, saved.id)).toMatchObject({
      ...{ status: 403, body: { error: 'saved-not-accepted' } },
    });

    const accept = { ...CAMPAIGN, acceptsSaved: true };
    const place = `/campaigns/${next.id}`;
    expect((await api.call('PUT', place, { body: accept, cookie: bia.cookie })).status).toBe(403);
    expect((await api.call('PUT', place, { body: accept, cookie: master.cookie })).status).toBe(
      200,
    );
    const seen = await api.call<CampaignDetail>('GET', place, { cookie: bia.cookie });
    expect(seen.body.acceptsSaved).toBe(true);
    for (const other of [master, gm]) {
      expect((await bring(other, next.id, saved.id)).status).toBe(404);
    }
    expect((await bring(bia, next.id, randomUUID())).status).toBe(404);

    // The items may stay behind; the spells are a part of who they are.
    const { body } = await bring(bia, next.id, saved.id, false);
    expect(await find(body.id)).toMatchObject({
      state: { items: [], coins: emptyPurse(), spells: [{ spell: 'fireball' }] },
    });
  });

  it('come with the game master anywhere, without a player', async () => {
    const { bia, saved } = await savedKira();
    const own = await api.createCampaign(bia);
    const { status, body } = await bring(bia, own.id, saved.id);
    expect(status).toBe(201);
    expect((await find(body.id)).ownerId).toBeNull();
  });

  it('are up to date only while they still have the same things', async () => {
    const { bia, at, change, copy, saved } = await savedKira();
    const changed = async () => (await copy()).origin!.changed;
    const { cookie } = bia;
    // Health comes and goes, and is not a part of the copy.
    await api.call('POST', `${at}/hit-points`, { body: { kind: 'damage', amount: 1 }, cookie });
    expect(await changed()).toBe(false);
    await change({ kind: 'coins', coins: { ...emptyPurse(), gold: 99 } });
    expect(await changed()).toBe(true);
    const files = await readdir(api.uploads);
    await put(bia, `/characters/${saved.origin!.characterId}`);
    expect((await copy()).owns!.coins.gold).toBe(99);
    // The pictures of the copy before this one went away with it.
    expect(await readdir(api.uploads)).toHaveLength(files.length);
  });
});
