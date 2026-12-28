import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { CREATURE_ARTWORK } from '@app/artwork';
import { HERO_ARTWORK, HERO_FACE } from '@app/artwork/heroes';
import { newSheet } from '@app/dnd5e';
import type { Crop } from '@app/shared';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api, type Person } from './api.js';
import { picture, table as openTable, TOKEN } from './scenes.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const WHOLE: Crop = { x: 0, y: 0, size: 1 };

/** Red on the left, blue on the right. */
const halves = () =>
  picture(400, 200, '#ff0000')
    .composite([
      {
        input: { create: { width: 200, height: 200, channels: 3, background: '#0000ff' } },
        left: 200,
        top: 0,
      },
    ])
    .png()
    .toBuffer();

/** A master, the player Bia with her character Kira, and the player Caio. */
async function table() {
  const opened = await openTable(api, 'Bia', 'Caio');
  const { gm, players, id, seats, act } = opened;
  const [bia, caio] = players as [Person, Person];
  const [master, player, other] = seats as [
    (typeof seats)[number],
    (typeof seats)[number],
    (typeof seats)[number],
  ];
  const sheet = newSheet();
  const kira = await act('POST', '/characters', { name: 'Kira', ownerId: bia.id, sheet });
  const place = `/campaigns/${id}/characters/${kira}/portrait`;
  await vi.waitFor(() => expect(player.told.sheets).toHaveLength(1));
  const set = async (person: Person, crop: object, file?: Buffer, to = place) => {
    const query = new URLSearchParams(crop as Record<string, string>);
    const { status, body } = await api.upload('PUT', `${to}?${query}`, file ?? (await halves()), {
      cookie: person.cookie,
    });
    return body?.error ?? status;
  };
  const cut = async (person: Person, crop: object) => {
    const { cookie } = person;
    const { status, body } = await api.call('PUT', `${place}/crop`, { body: crop, cookie });
    return body?.error ?? status;
  };
  const suggest = async (person: Person, look: string, crop: object = HERO_FACE) => {
    const { cookie } = person;
    const { status, body } = await api.call('PUT', `${place}/suggested`, {
      body: { look, crop },
      cookie,
    });
    return body?.error ?? status;
  };
  const remove = async (person: Person) => {
    const { status, body } = await api.call('DELETE', place, { cookie: person.cookie });
    return body?.error ?? status;
  };
  const portrait = () => player.told.sheets.at(-1)?.character?.portrait;
  /** Does something and returns the portrait Bia has after it. */
  const after = async (work: Promise<unknown>) => {
    const told = player.told.sheets.length;
    expect(await work).toBe(204);
    await vi.waitFor(() => expect(player.told.sheets.length).toBeGreaterThan(told));
    return portrait();
  };
  const faceOf = (tokenId: string, seat = master) =>
    seat.told.board?.tokens.find((token) => token.id === tokenId)?.imageId;
  const files = () => readdir(api.uploads);
  const colorOf = async (imageId: string) => {
    const { data, info } = await sharp(await readFile(path.join(api.uploads, `${imageId}.webp`)))
      .raw()
      .toBuffer({ resolveWithObject: true });
    const middle =
      (Math.floor(info.height / 2) * info.width + Math.floor(info.width / 2)) * info.channels;
    const [red = 0, , blue = 0] = data.subarray(middle, middle + 3);
    return { ...{ width: info.width, height: info.height }, color: red > blue ? 'red' : 'blue' };
  };
  return {
    ...{ ...opened, gm, bia, caio, master, player, other, kira, place },
    ...{ set, cut, suggest, remove, after, faceOf, files, colorOf },
  };
}

describe('the portrait of a character', () => {
  it('is kept whole, with the chosen square of it as the face', async () => {
    const { bia, set, cut, after, files, colorOf } = await table();
    const left = await after(set(bia, WHOLE));
    expect(left).toMatchObject({ crop: WHOLE });
    expect(await colorOf(left!.imageId)).toMatchObject({ width: 400, height: 200 });
    expect(await colorOf(left!.faceId)).toEqual({ width: 512, height: 512, color: 'red' });

    const right = await after(cut(bia, { x: 0.6, y: 0.1, size: 0.5 }));
    expect(right).toEqual({
      ...{ imageId: left!.imageId, faceId: right!.faceId },
      crop: { x: 0.6, y: 0.1, size: 0.5 },
    });
    expect(await colorOf(right!.faceId)).toMatchObject({ color: 'blue' });
    expect(await files()).toContain(`${right!.faceId}.webp`);
    expect(await files()).not.toContain(`${left!.faceId}.webp`);
  });

  it('may be a copy of one that comes with the platform', async () => {
    const { bia, caio, set, cut, suggest, after, files } = await table();
    const own = await after(set(bia, WHOLE));
    const suggested = await after(suggest(bia, 'elf-wizard'));
    expect(suggested!.crop).toEqual(HERO_FACE);
    // Of the character, unlike what creatures look like: it can be cut and removed.
    expect(Object.values(HERO_ARTWORK)).not.toContain(suggested!.imageId);
    expect(await files()).toContain(`${suggested!.imageId}.webp`);
    expect(await files()).not.toContain(`${own!.imageId}.webp`);
    const closer = await after(cut(bia, { x: 0.3, y: 0.1, size: 0.4 }));
    expect(closer!.imageId).toBe(suggested!.imageId);

    expect(await suggest(caio, 'elf-wizard')).toBe('not-found');
    const [creature] = Object.keys(CREATURE_ARTWORK);
    for (const look of [creature!, '../creatures/goblin', 'constructor']) {
      expect(await suggest(bia, look)).toBe('not-found');
    }
    expect(await suggest(bia, 'elf-wizard', { x: 2, y: 0, size: 1 })).toBe('invalid-request');
  });

  it('is what the tokens of the character show', async () => {
    const { gm, bia, id, act, addToken, set, cut, remove, after, faceOf, other, kira } =
      await table();
    const early = await addToken({ characterId: kira });
    const disguised = await addToken({ characterId: kira });
    const mask = await picture(100, 100).png().toBuffer();
    const { status } = await api.upload('PUT', `/campaigns/${id}/tokens/${disguised}/image`, mask, {
      cookie: gm.cookie,
    });
    expect(status).toBe(204);
    await vi.waitFor(() => expect(faceOf(disguised)).toBeTruthy());
    const maskId = faceOf(disguised);

    const first = await after(set(gm, WHOLE));
    await vi.waitFor(() => expect(faceOf(early)).toBe(first!.faceId));
    // Other players see the token, and nothing else of the character.
    await vi.waitFor(() => expect(faceOf(early, other)).toBe(first!.faceId));
    expect(other.told.sheets.every(({ character }) => character === null)).toBe(true);
    const late = await addToken({ characterId: kira });
    await vi.waitFor(() => expect(faceOf(late)).toBe(first!.faceId));

    const second = await after(cut(bia, { ...WHOLE, x: 0.5 }));
    await vi.waitFor(() => {
      expect([faceOf(early), faceOf(late)]).toEqual([second!.faceId, second!.faceId]);
    });

    // A token that becomes somebody else no longer looks like the character.
    const { x: _x, y: _y, ...input } = TOKEN;
    await act('PUT', `/tokens/${late}`, input);
    await vi.waitFor(() => expect(faceOf(late)).toBeNull());
    await act('PUT', `/tokens/${late}`, { ...input, characterId: kira });
    await vi.waitFor(() => expect(faceOf(late)).toBe(second!.faceId));

    expect(await after(remove(bia))).toBeNull();
    await vi.waitFor(() => expect([faceOf(early), faceOf(late)]).toEqual([null, null]));
    expect(faceOf(disguised)).toBe(maskId);

    const third = await after(set(bia, WHOLE));
    expect(faceOf(disguised)).toBe(maskId);
    await act('DELETE', `/tokens/${disguised}/image`);
    await vi.waitFor(() => expect(faceOf(disguised)).toBe(third!.faceId));
  });

  it('leaves no files behind', async () => {
    const { act, bia, set, remove, after, files, kira } = await table();
    const before = (await files()).length;
    await after(set(bia, WHOLE));
    await after(set(bia, WHOLE));
    // The picture and the face, each in full and small.
    expect(await files()).toHaveLength(before + 4);
    await after(remove(bia));
    expect(await files()).toHaveLength(before);
    await after(set(bia, WHOLE));
    await act('DELETE', `/characters/${kira}`);
    expect(await files()).toHaveLength(before);
  });

  it('is changed only by the player and the game master', async () => {
    const { bia, caio, place, set, cut, remove, after } = await table();
    expect(await cut(bia, WHOLE)).toBe('not-found');
    await after(set(bia, WHOLE));
    expect(await set(caio, WHOLE)).toBe('not-found');
    expect(await cut(caio, WHOLE)).toBe('not-found');
    expect(await remove(caio)).toBe('not-found');
    const stranger = await api.person('Dora');
    expect(await set(stranger, WHOLE)).toBe('not-found');
    const unknown = place.replace(/characters\/[^/]+/, `characters/${bia.id}`);
    expect(await set(bia, WHOLE, undefined, unknown)).toBe('not-found');
  });

  it('needs a picture and a square inside it', async () => {
    const { bia, set, cut, after } = await table();
    for (const crop of [{}, { ...WHOLE, size: 0 }, { ...WHOLE, x: 2 }, { ...WHOLE, y: 'top' }]) {
      expect(await set(bia, crop), JSON.stringify(crop)).toBe('invalid-request');
    }
    expect(await set(bia, WHOLE, Buffer.from('nothing'))).toBe('image-invalid');
    await after(set(bia, WHOLE));
    expect(await cut(bia, { ...WHOLE, size: 3 })).toBe('invalid-request');
    // One that starts too far to the right is pushed back into the picture.
    expect(await after(cut(bia, { x: 1, y: 1, size: 1 }))).toBeTruthy();
  });
});
