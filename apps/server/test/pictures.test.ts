import { randomUUID } from 'node:crypto';
import { mkdir, mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { artworkName, CREATURE_ARTWORK } from '@app/artwork';
import { newItem, newSheet, newStatBlock, type Item } from '@app/dnd5e';
import type { CreatedItem } from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api, type Person } from './api.js';
import { picture, table as openTable } from './scenes.js';

/** A picture of the platform, whichever ones there are for real. */
vi.mock('@app/artwork', () => {
  const [wolf, sword] = [
    '5f0c6a3e-91d2-8b47-a6c0-3d1e8f7b2a94',
    '0b7d2e91-4c3a-8f65-ae18-92d4c07b6e53',
  ];
  return {
    CREATURE_ARTWORK: { wolf },
    artworkName: (id: string) => (id === wolf ? 'wolf' : undefined),
    artworkFile: (id: string) =>
      id === wolf ? 'creatures/wolf' : id === sword ? 'items/longsword' : undefined,
  };
});

let api: Api;
let artwork: string;

beforeAll(async () => {
  artwork = await mkdtemp(path.join(tmpdir(), 'tabletop-artwork-'));
  for (const file of ['creatures/wolf', 'items/longsword']) {
    await mkdir(path.join(artwork, path.dirname(file)));
    for (const end of ['.webp', '-small.webp']) {
      await picture(64, 64)
        .webp()
        .toFile(path.join(artwork, file + end));
    }
  }
  api = await startApi({ tables: true, artwork });
});
afterAll(async () => {
  await api.close();
  await rm(artwork, { recursive: true, force: true });
});

const RING: Item = { ...newItem(), name: 'Anel do moleiro', category: 'ring' };

/** A master and a player looking at a map without tokens. */
async function table() {
  const opened = await openTable(api, 'Bia');
  const { gm, players, id, sceneId, seats, act } = opened;
  const [bia] = players as [Person];
  const [master, player] = seats as [(typeof seats)[number], (typeof seats)[number]];
  for (const { told } of seats) await vi.waitFor(() => expect(told.pictures).toBeDefined());
  const send = async (person: Person, subject: string, background?: string) => {
    const file = await picture(300, 100, background).png().toBuffer();
    const { status, body } = await api.upload('PUT', `/campaigns/${id}/pictures/${subject}`, file, {
      cookie: person.cookie,
    });
    return body?.error ?? status;
  };
  /** Gives something a picture and returns its id, once the game master has it. */
  const give = async (kind: 'creatures' | 'items', subject: string): Promise<string> => {
    const before = master.told.pictures![kind][subject];
    expect(await send(gm, `${kind}/${subject}`)).toBe(204);
    await vi.waitFor(() => expect(master.told.pictures![kind][subject]).not.toBe(before));
    return master.told.pictures![kind][subject]!;
  };
  const place = async (creatureId: string): Promise<string> => {
    const body = { creatureId, hidden: false, x: 4, y: 4 };
    return act('POST', `/scenes/${sceneId}/creatures`, body);
  };
  const faceOf = (tokenId: string) =>
    master.told.board?.tokens.find((token) => token.id === tokenId)?.imageId;
  const isStored = async (imageId: string) =>
    (await readdir(api.uploads)).includes(`${imageId}.webp`);
  return { ...opened, bia, master, player, send, give, place, faceOf, isStored };
}

describe('pictures', () => {
  it('of a creature are for its next tokens, and stay when those are gone', async () => {
    const { act, master, give, place, faceOf, isStored } = await table();
    const plain = await place('wolf');
    await act('DELETE', `/tokens/${plain}/image`);
    await vi.waitFor(() => expect(faceOf(plain)).toBeNull());
    const first = await give('creatures', 'wolf');
    const wolf = await place('wolf');
    await vi.waitFor(() => expect(faceOf(wolf)).toBe(first));
    // One that is on the map already may be there to fool somebody.
    expect(faceOf(plain)).toBeNull();

    // The ones that showed the old picture follow, and nothing keeps the file.
    const second = await give('creatures', 'wolf');
    await vi.waitFor(() => expect(faceOf(wolf)).toBe(second));
    expect(faceOf(plain)).toBeNull();
    expect([await isStored(first), await isStored(second)]).toEqual([false, true]);

    for (const token of [plain, wolf]) await act('DELETE', `/tokens/${token}`);
    expect(master.told.pictures!.creatures).toEqual({ wolf: second });
    const again = await place('wolf');
    await vi.waitFor(() => expect(faceOf(again)).toBe(second));

    // Without it, the creature and its tokens go back to the one they came with.
    await act('DELETE', '/pictures/creatures/wolf');
    await vi.waitFor(() => expect(faceOf(again)).toBe(CREATURE_ARTWORK.wolf));
    await vi.waitFor(() => expect(master.told.pictures!.creatures).toEqual({}));
    expect(await isStored(second)).toBe(false);
  });

  it('of the platform show by themselves, and players cannot tell from the id which one it is', async () => {
    const { bia, act, player, give, place, faceOf } = await table();
    const wolf = await place('wolf');
    const shown = CREATURE_ARTWORK.wolf!;
    await vi.waitFor(() =>
      expect(player.told.board?.tokens.map(({ imageId }) => imageId)).toEqual([shown]),
    );
    expect(JSON.stringify(player.told.board?.tokens)).not.toContain('wolf');
    for (const path of [`/images/${shown}`, `/images/${shown}/small`]) {
      const response = await fetch(`${api.origin}/api${path}`, {
        headers: { cookie: bia.cookie! },
      });
      expect([response.status, response.headers.get('content-type')]).toEqual([200, 'image/webp']);
    }
    expect((await fetch(`${api.origin}/api/images/${shown}`)).status).toBe(401);

    const second = await act('POST', `/tokens/${wolf}/duplicate`);
    await vi.waitFor(() => expect(faceOf(second)).toBe(shown));
    // Hidden behind its symbol, it stays that way until the game master says otherwise.
    await act('DELETE', `/tokens/${second}/image`);
    const own = await give('creatures', 'wolf');
    await vi.waitFor(() => expect(faceOf(wolf)).toBe(own));
    expect(faceOf(second)).toBeNull();
    await act('PUT', `/tokens/${second}/original-picture`);
    await vi.waitFor(() => expect(faceOf(second)).toBe(own));
  });

  it('go along with the copy of a creature, and part ways from then on', async () => {
    const { act, master, give, place, faceOf, isStored } = await table();
    const copy = (copyOf: string) =>
      act('POST', '/creatures', { name: 'Alfa', statBlock: newStatBlock(), copyOf });
    const alpha = await copy('wolf');
    const token = await place(alpha);
    await vi.waitFor(() => expect(faceOf(token)).toBe(CREATURE_ARTWORK.wolf));

    const mask = await give('creatures', alpha);
    const beta = await copy(alpha);
    await vi.waitFor(() => expect(master.told.pictures!.creatures[beta]).toBe(mask));
    const other = await place(beta);
    await vi.waitFor(() => expect(faceOf(other)).toBe(mask));
    const next = await give('creatures', beta);
    await vi.waitFor(() => expect(faceOf(other)).toBe(next));
    expect(faceOf(token)).toBe(mask);
    await act('DELETE', `/creatures/${alpha}`);
    // Its token keeps what it shows.
    expect(await isStored(mask)).toBe(true);
    expect(artworkName(mask)).toBeUndefined();
  });

  it('of an item go along with a copy, which can do without them', async () => {
    const { gm, bia, id, act, master, give, isStored } = await table();
    const { cookie } = bia;
    for (const end of ['', '/small']) {
      const file = `${api.origin}/api/images/0b7d2e91-4c3a-8f65-ae18-92d4c07b6e53${end}`;
      expect((await fetch(file, { headers: { cookie: cookie! } })).status).toBe(200);
    }
    const copy = (copyOf: string) => act('POST', '/items', { item: RING, copyOf });
    const basedOn = (itemId: string) =>
      master.told.itemChanges.findLast((change) => change.id === itemId)?.item?.basedOn;
    const blade = await copy('longsword');
    await vi.waitFor(() => expect(basedOn(blade)).toBe('longsword'));

    // The copy of a copy has the same origin and, for now, the same picture.
    const image = await give('items', blade);
    const other = await copy(blade);
    await vi.waitFor(() => expect(master.told.pictures!.items[other]).toBe(image));
    await vi.waitFor(() => expect(basedOn(other)).toBe('longsword'));
    await act('DELETE', `/pictures/items/${blade}`);
    await vi.waitFor(() => expect(master.told.pictures!.items).toEqual({ [other]: image }));
    expect([basedOn(blade), await isStored(image)]).toEqual(['longsword', true]);

    // Once more, and nothing tells what it was made from.
    await act('DELETE', `/pictures/items/${blade}`);
    await vi.waitFor(() => expect(basedOn(blade)).toBeNull());
    for (const copyOf of ['machine-gun', randomUUID()]) {
      const path = `/campaigns/${id}/items`;
      const body = { item: RING, copyOf };
      const { status } = await api.call('POST', path, { body, cookie: gm.cookie });
      expect(status).toBe(400);
    }
  });

  it('go away with what they show', async () => {
    const { act, master, give, isStored } = await table();
    const creature = await act('POST', '/creatures', { name: 'Vulto', statBlock: newStatBlock() });
    const item = await act('POST', '/items', { item: RING });
    const images = [await give('creatures', creature), await give('items', item)];
    await act('DELETE', `/creatures/${creature}`);
    await act('DELETE', `/items/${item}`);
    await vi.waitFor(() => expect(master.told.pictures).toEqual({ creatures: {}, items: {} }));
    for (const image of images) expect(await isStored(image)).toBe(false);
  });

  it('tell the players nothing of what the game master prepared', async () => {
    const { act, player, give } = await table();
    const item = await act('POST', '/items', { item: RING });
    await give('items', item);
    await give('creatures', 'adult-red-dragon');
    const sword = await give('items', 'longsword');
    await vi.waitFor(() =>
      expect(player.told.pictures).toEqual({ creatures: {}, items: { longsword: sword } }),
    );
  });

  it('go along with the copy a character gets', async () => {
    const { gm, bia, id, act, player, give, isStored } = await table();
    const item = await act('POST', '/items', { item: RING });
    const image = await give('items', item);
    const character = { name: 'Kira', ownerId: bia.id, sheet: newSheet() };
    const characterId = await act('POST', '/characters', character);
    const change = async (person: Person, what: object) => {
      const path = `/campaigns/${id}/characters/${characterId}/changes`;
      const { cookie } = person;
      const { status, body } = await api.call('POST', path, { body: what, cookie });
      return body?.error ?? status;
    };
    const add = { kind: 'add-item', item: RING, quantity: 1, note: '' };
    // Only what an item looks like, not just any image.
    for (const pictureId of [randomUUID(), player.told.board!.scene.imageId]) {
      expect(await change(bia, { ...add, id: randomUUID(), pictureId })).toBe('invalid-request');
    }
    const held = randomUUID();
    expect(await change(gm, { ...add, id: held, pictureId: image })).toBe(204);
    const kira = () => player.told.sheets.at(-1)?.character;
    await vi.waitFor(() => expect(kira()?.state.items).toHaveLength(1));
    expect(kira()!.state.items[0]!.pictureId).toBe(image);

    // It stays with the character for as long as they carry it.
    await act('DELETE', `/items/${item}`);
    expect(await isStored(image)).toBe(true);
    expect(await change(bia, { kind: 'remove-item', id: held })).toBe(204);
    expect(await isStored(image)).toBe(false);
  });

  it('are given by the game master to what exists', async () => {
    const { gm, bia, id, send } = await table();
    expect(await send(bia, 'items/longsword')).toBe('game-master-only');
    const { status } = await api.call<CreatedItem>(
      'DELETE',
      `/campaigns/${id}/pictures/items/longsword`,
      { cookie: bia.cookie },
    );
    expect(status).toBe(403);
    for (const path of [
      ...['items/machine-gun', 'creatures/longsword', 'spells/fireball', 'items/Longsword'],
      ...[`items/${randomUUID()}`, `creatures/${randomUUID()}`],
    ]) {
      expect(await send(gm, path), path).toBe('not-found');
    }
    const other = await api.createCampaign(gm);
    const cookie = gm.cookie;
    const { body } = await api.call<CreatedItem>('POST', `/campaigns/${other.id}/items`, {
      ...{ body: { item: RING }, cookie },
    });
    expect(await send(gm, `items/${body.id}`)).toBe('not-found');
    const text = await api.upload(
      ...(['PUT', `/campaigns/${id}/pictures/items/longsword`] as const),
      ...([Buffer.from('nothing'), { cookie }] as const),
    );
    expect(text).toMatchObject({ status: 415, body: { error: 'image-invalid' } });
  });
});
