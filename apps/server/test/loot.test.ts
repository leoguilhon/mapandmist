import { randomUUID } from 'node:crypto';
import { ITEM_ARTWORK, OPEN_ITEM_ARTWORK } from '@app/artwork/items';
import {
  emptyPurse,
  HELD_ITEMS_MAX,
  newItem,
  newSheet,
  type Item,
  type ItemStack,
  type Purse,
} from '@app/dnd5e';
import {
  areBeside,
  TOKENS_MAX,
  type DropMessage,
  type TakenPart,
  type Token,
  type TokenInput,
} from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api, type Person } from './api.js';
import { picture, table as openTable, TOKEN } from './scenes.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const SWORD: ItemStack = { item: 'longsword', quantity: 1, note: '' };
const RING: Item = {
  ...newItem(),
  ...{ name: 'Anel do moleiro', category: 'ring', text: 'Gira sozinho quando alguém mente.' },
};

/** Bia plays Kira, whose token stands at 2, 3; Caio plays nobody. */
async function table() {
  const { gm, players, id, sceneId, seats, act, addToken, ...rest } = await openTable(
    api,
    'Bia',
    'Caio',
  );
  const [bia, caio] = players as [Person, Person];
  const [master, player, other] = seats as [
    (typeof seats)[number],
    (typeof seats)[number],
    (typeof seats)[number],
  ];
  const kira = await act('POST', '/characters', {
    ...{ name: 'Kira', ownerId: bia.id, sheet: newSheet() },
  });
  const hero = await addToken({ name: 'Kira', ownerId: bia.id, characterId: kira });
  const place = (item: ItemStack, changes: object = {}) =>
    act('POST', `/scenes/${sceneId}/items`, {
      ...{ item, hidden: false, insideId: null, x: 3, y: 3 },
      ...changes,
    });
  /** Something in a chest. */
  const store = (item: ItemStack, insideId: string) => place(item, { insideId });
  const setCoins = (tokenId: string, coins: Purse) => act('PUT', `/tokens/${tokenId}/coins`, coins);
  const tokenOf = ({ told }: (typeof seats)[number], tokenId: string) =>
    told.board?.tokens.find((token) => token.id === tokenId);
  const seen = async (seat: (typeof seats)[number], tokenId: string): Promise<Token> => {
    await vi.waitFor(() => expect(tokenOf(seat, tokenId)).toBeDefined());
    return tokenOf(seat, tokenId)!;
  };
  const carried = () => player.told.sheets.at(-1)?.character?.state.items;
  /** The latest a seat heard of a character. */
  const purseOf = ({ told }: (typeof seats)[number], characterId: string) =>
    told.sheets.findLast((sheet) => sheet.id === characterId)?.character?.state.coins;
  const take = (
    { room }: (typeof seats)[number],
    tokenId: string,
    characterId: string,
    part: TakenPart = 'item',
    among: readonly string[] = [],
  ) => room.send('take', { tokenId, characterId, part, among });
  const refused = async (seat: (typeof seats)[number], attempt: () => void) => {
    const before = seat.told.refused.length;
    attempt();
    await vi.waitFor(() => expect(seat.told.refused).toHaveLength(before + 1));
    return seat.told.refused.at(-1);
  };
  const refusal = (method: string, path: string, body: unknown, { cookie }: Person = gm) =>
    api
      .call<{ error: string }>(method, `/campaigns/${id}${path}`, { body, cookie })
      .then((reply) => reply.body.error);
  return {
    ...{ gm, bia, caio, id, sceneId, master, player, other, act, addToken, ...rest },
    ...{ kira, hero, place, store, setCoins, tokenOf, seen, carried, purseOf },
    ...{ take, refused, refusal },
  };
}

/** A token as its form sends it. */
const inputOf = (token: Token): TokenInput => ({
  ...{ name: token.name, size: token.size, color: token.color, symbol: token.symbol },
  ...{ ownerId: token.ownerId, hidden: token.hidden, takeable: token.takeable },
  holds: token.open !== null,
  ...{ characterId: null, creatureId: null, maxHitPoints: null, initiativeBonus: 0 },
});

describe('items on the map', () => {
  it('look like what they are, and only the game master knows more', async () => {
    const { master, player, place, seen } = await table();
    const arrows = await place({ item: 'arrows', quantity: 2, note: 'Pontas de prata' });
    const ring = await place({ item: RING, quantity: 1, note: '' });
    expect(await seen(master, arrows)).toMatchObject({
      ...{ symbol: 'ammunition', size: 1, takeable: true, imageId: ITEM_ARTWORK.arrows },
      item: { item: 'arrows', quantity: 2, note: 'Pontas de prata' },
    });
    expect((await seen(master, arrows)).name).toMatch(/ × 2$/);
    const known = await seen(player, ring);
    expect(known).toMatchObject({ name: 'Anel do moleiro', symbol: 'ring', takeable: true });
    expect(known.item).toBeNull();
    expect(JSON.stringify(player.told.board)).not.toMatch(/mente|prata|"arrows"/);
  });

  it('come from the game master, and from the compendium', async () => {
    const { bia, sceneId, refusal } = await table();
    const items = `/scenes/${sceneId}/items`;
    const at = { hidden: false, insideId: null, x: 3, y: 3 };
    expect(await refusal('POST', items, { item: SWORD, ...at }, bia)).toBe('game-master-only');
    const answer = async (stack: object) =>
      refusal('POST', items, { item: { ...SWORD, ...stack }, ...at });
    expect(await answer({ item: 'machine-gun' })).toBe('not-found');
    expect(await answer({ item: RING, basedOn: 'machine-gun' })).toBe('invalid-request');
    expect(await answer({ item: RING, pictureId: randomUUID() })).toBe('invalid-request');
    expect(await answer({ quantity: 0 })).toBe('invalid-request');
    // A token does not say by itself that it is an item.
    const token = { ...TOKEN, takeable: true };
    expect(await refusal('POST', `/scenes/${sceneId}/tokens`, token)).toBe('invalid-request');
  });

  it('can be disguised, copied and kept out of reach, but nobody plays them', async () => {
    const { bia, master, player, act, place, seen, tokenOf, refusal } = await table();
    const sword = await place(SWORD);
    const input = inputOf(await seen(master, sword));
    await act('PUT', `/tokens/${sword}`, { ...input, name: 'Algo brilhante', takeable: false });
    await act('DELETE', `/tokens/${sword}/image`);
    await vi.waitFor(() =>
      expect(tokenOf(player, sword)).toMatchObject({
        ...{ name: 'Algo brilhante', takeable: false, imageId: null, symbol: 'sword' },
      }),
    );
    const copy = await act('POST', `/tokens/${sword}/duplicate`);
    expect(await seen(master, copy)).toMatchObject({
      ...{ name: 'Algo brilhante', takeable: false, imageId: null, item: SWORD },
    });
    await act('PUT', `/tokens/${sword}/original-picture`);
    await vi.waitFor(() => expect(tokenOf(player, sword)?.imageId).toBe(ITEM_ARTWORK.longsword));
    for (const wrong of [{ takeable: null }, { ownerId: bia.id }, { maxHitPoints: 5 }]) {
      const path = `/tokens/${sword}`;
      expect(await refusal('PUT', path, { ...input, ...wrong })).toBe('invalid-request');
    }
  });

  it('do not fight', async () => {
    const { master, hero, place, seen } = await table();
    const sword = await place(SWORD);
    await seen(master, sword);
    master.room.send('combat', { kind: 'add', tokenIds: [sword, hero] });
    await vi.waitFor(() =>
      expect(master.told.combat?.combatants.map(({ tokenId }) => tokenId)).toEqual([hero]),
    );
  });

  it('keep the picture of the item they are, as long as they show it', async () => {
    const { gm, id, master, act, place, seen, tokenOf } = await table();
    const [shown, disguised] = [await place(SWORD), await place(SWORD)];
    await seen(master, disguised);
    await act('DELETE', `/tokens/${disguised}/image`);
    const file = await picture(300, 300).png().toBuffer();
    const { cookie } = gm;
    await api.upload('PUT', `/campaigns/${id}/pictures/items/longsword`, file, { cookie });
    await vi.waitFor(() => {
      const own = master.told.pictures?.items.longsword;
      expect(own).toBeDefined();
      expect(tokenOf(master, shown)?.imageId).toBe(own);
    });
    expect(tokenOf(master, disguised)?.imageId).toBeNull();
    await act('DELETE', '/pictures/items/longsword');
    await vi.waitFor(() => expect(tokenOf(master, shown)?.imageId).toBe(ITEM_ARTWORK.longsword));
  });
});

describe('taking an item', () => {
  it('moves it from the map to the sheet of who stands beside it', async () => {
    const { player, other, kira, place, seen, tokenOf, carried, take } = await table();
    const arrows = await place({ item: 'arrows', quantity: 20, note: 'Pontas de prata' });
    const { name } = await seen(player, arrows);
    take(player, arrows, kira);
    await vi.waitFor(() =>
      expect(carried()).toMatchObject([{ item: 'arrows', quantity: 20, note: 'Pontas de prata' }]),
    );
    await vi.waitFor(() => expect(tokenOf(other, arrows)).toBeUndefined());
    await vi.waitFor(() =>
      expect(other.told.said).toMatchObject([
        { speaker: 'Kira', to: 'everyone', content: { kind: 'take', names: [name] } },
      ]),
    );
    // It is gone, also for who was a moment too late.
    take(player, arrows, kira);
    await vi.waitFor(() => expect(player.told.refused).toEqual(['not-found']));
    expect(carried()).toHaveLength(1);
  });

  it('may be more, fewer or noted otherwise until someone takes it', async () => {
    const { bia, master, player, kira, act, place, seen, take, carried, refusal, addToken } =
      await table();
    const torches = await place({ item: 'torch', quantity: 3, note: '' });
    const { name } = await seen(master, torches);
    expect(name).toMatch(/ × 3$/);
    const stack = { quantity: 12, note: 'úmidas' };
    expect(await refusal('PUT', `/tokens/${torches}/stack`, stack, bia)).toBe('game-master-only');
    const none = { ...stack, quantity: 0 };
    expect(await refusal('PUT', `/tokens/${torches}/stack`, none)).toBe('invalid-request');
    const goblin = await addToken();
    expect(await refusal('PUT', `/tokens/${goblin}/stack`, stack)).toBe('invalid-request');

    await act('PUT', `/tokens/${torches}/stack`, stack);
    const renamed = name.replace('3', '12');
    await vi.waitFor(async () => expect((await seen(master, torches)).name).toBe(renamed));
    await vi.waitFor(async () => expect((await seen(player, torches)).name).toBe(renamed));
    // What is noted about it is only for who takes it.
    expect(JSON.stringify(player.told.board)).not.toContain('úmidas');
    take(player, torches, kira);
    await vi.waitFor(() => expect(carried()).toMatchObject([{ item: 'torch', ...stack }]));
  });

  it('brings along the coins that lie with it', async () => {
    const { bia, master, player, other, kira, act, place, setCoins, seen, take, refusal } =
      await table();
    const [pouch, sword] = [
      await place({ item: 'pouch', quantity: 1, note: '' }),
      await place(SWORD),
    ];
    await setCoins(pouch, { ...emptyPurse(), gold: 12 });
    // Only the game master knows about them before, and may change them.
    await seen(player, sword);
    expect(JSON.stringify(player.told.board)).not.toMatch(/gold/);
    const coins = { ...emptyPurse(), gold: 5, silver: 3 };
    expect(await refusal('PUT', `/tokens/${sword}/coins`, coins, bia)).toBe('game-master-only');
    const debt = { ...coins, gold: -5 };
    expect(await refusal('PUT', `/tokens/${sword}/coins`, debt)).toBe('invalid-request');
    await act('PUT', `/tokens/${sword}/coins`, coins);
    await vi.waitFor(async () => expect((await seen(master, sword)).coins).toEqual(coins));

    for (const tokenId of [pouch, sword]) take(player, tokenId, kira);
    const purse = () => player.told.sheets.at(-1)?.character?.state.coins;
    await vi.waitFor(() => expect(purse()).toEqual({ ...emptyPurse(), gold: 17, silver: 3 }));
    await vi.waitFor(() =>
      expect(other.told.said.map(({ content }) => content)).toMatchObject([
        { kind: 'take', coins: { gold: 12 } },
        { kind: 'take', coins },
      ]),
    );
  });

  it('is up to who sees it, may take it and is near', async () => {
    const { master, player, other, kira, hero, act, place, seen, tokenOf, ...rest } = await table();
    const { carried, take, refused } = rest;
    const [far, kept, hidden] = [
      await place(SWORD, { x: 9, y: 9 }),
      await place(SWORD),
      await place(SWORD, { hidden: true }),
    ];
    const input = inputOf(await seen(master, kept));
    await act('PUT', `/tokens/${kept}`, { ...input, takeable: false });
    await vi.waitFor(() => expect(tokenOf(player, kept)?.takeable).toBe(false));
    const answer = (seat: typeof player, tokenId: string) =>
      refused(seat, () => take(seat, tokenId, kira));
    expect(await answer(player, far)).toBe('too-far');
    expect(await answer(player, kept)).toBe('game-master-only');
    expect(await answer(player, hidden)).toBe('not-found');
    expect(await answer(player, hero)).toBe('not-found');
    // Caio stands nowhere, and Kira is not his.
    expect(await answer(other, far)).toBe('too-far');
    expect(carried()).toEqual([]);

    // Once there, it works.
    player.room.send('move', { id: hero, x: 8, y: 8, done: true });
    await vi.waitFor(() => expect(master.told.moves).toMatchObject([{ id: hero, x: 8, y: 8 }]));
    take(player, far, kira);
    await vi.waitFor(() => expect(carried()).toHaveLength(1));
  });

  it('is a gift of the game master from anywhere, and a secret when nobody saw it', async () => {
    const { master, other, kira, place, seen, carried, take } = await table();
    const ring = await place({ item: RING, quantity: 1, note: '' }, { x: 15, y: 9, hidden: true });
    await seen(master, ring);
    take(master, ring, kira);
    await vi.waitFor(() => expect(carried()).toMatchObject([{ item: RING }]));
    await vi.waitFor(() => expect(master.told.said).toMatchObject([{ to: 'gm', speaker: 'Kira' }]));
    expect(other.told.said).toEqual([]);
  });

  it('gives it to only one of two who reach for it, with its picture', async () => {
    const { gm, bia, id, master, player, kira, act, place, seen, carried, take } = await table();
    const itemId = await act('POST', '/items', { item: RING });
    const file = await picture(300, 300).png().toBuffer();
    const { cookie } = gm;
    await api.upload('PUT', `/campaigns/${id}/pictures/items/${itemId}`, file, { cookie });
    await vi.waitFor(() => expect(master.told.pictures?.items[itemId]).toBeDefined());
    const pictureId = master.told.pictures!.items[itemId]!;
    const ring = await place({ item: RING, quantity: 1, note: '', pictureId });
    // What lies on the map keeps its picture without the item it was copied from.
    await act('DELETE', `/items/${itemId}`);
    expect((await seen(player, ring)).imageId).toBe(pictureId);
    await act('DELETE', `/tokens/${ring}/image`);
    const isStored = async () =>
      (await fetch(`${api.origin}/api/images/${pictureId}`, { headers: { cookie: bia.cookie! } }))
        .ok;
    expect(await isStored()).toBe(true);

    for (const seat of [player, master]) take(seat, ring, kira);
    await vi.waitFor(() =>
      expect([...player.told.refused, ...master.told.refused]).toEqual(['not-found']),
    );
    await vi.waitFor(() => expect(carried()).toMatchObject([{ item: RING, pictureId }]));
    expect(await isStored()).toBe(true);
  });
});

describe('a chest', () => {
  const CHEST: ItemStack = { item: 'chest', quantity: 1, note: '' };
  const gold = (count: number): Purse => ({ ...emptyPurse(), gold: count });

  /** With 85 gp, a sword and a ring at 3, 3, right beside Kira. */
  async function withChest() {
    const all = await table();
    const chest = await all.place(CHEST);
    const [sword, ring] = [
      await all.store(SWORD, chest),
      await all.store({ item: RING, quantity: 1, note: '' }, chest),
    ];
    await all.setCoins(chest, gold(85));
    await vi.waitFor(() =>
      expect(all.tokenOf(all.master, chest)).toMatchObject({ open: false, coins: gold(85) }),
    );
    const open = async (seat = all.player) => {
      seat.room.send('open', { tokenId: chest, open: true });
      await vi.waitFor(() => expect(all.tokenOf(all.player, chest)?.open).toBe(true));
    };
    return { ...all, chest, sword, ring, open };
  }

  it('shows at once what is inside, to everyone, when someone beside it opens it', async () => {
    const { master, player, other, hero, chest, sword, ring, ...rest } = await withChest();
    const { tokenOf, seen, refused, open } = rest;
    expect(await seen(master, sword)).toMatchObject({ insideId: chest });
    expect(await seen(player, chest)).toMatchObject({ open: false, coins: null, item: null });
    expect(tokenOf(player, sword)).toBeUndefined();
    expect(JSON.stringify(player.told.board)).not.toMatch(/Anel|gold/);

    const ask = (seat: typeof player, isOpen: boolean) => () =>
      seat.room.send('open', { tokenId: chest, open: isOpen });
    expect(await refused(other, ask(other, true))).toBe('too-far');
    player.room.send('move', { id: hero, x: 9, y: 9, done: true });
    expect(await refused(player, ask(player, true))).toBe('too-far');
    player.room.send('move', { id: hero, x: 2, y: 3, done: true });
    await open();
    for (const seat of [player, other]) {
      await vi.waitFor(() => expect(tokenOf(seat, chest)?.coins).toEqual(gold(85)));
      expect(tokenOf(seat, ring)).toMatchObject({ name: 'Anel do moleiro', item: null });
      expect(tokenOf(seat, sword)).toMatchObject({ insideId: chest });
    }
    const { name } = tokenOf(player, chest)!;
    await vi.waitFor(() =>
      expect(other.told.said).toMatchObject([
        { speaker: 'Kira', to: 'everyone', content: { kind: 'open', name } },
      ]),
    );
    // Only the game master closes it again.
    expect(await refused(player, ask(player, false))).toBe('game-master-only');
    ask(master, false)();
    await vi.waitFor(() => expect(tokenOf(player, sword)).toBeUndefined());
    expect(tokenOf(player, chest)).toMatchObject({ open: false, coins: null });
    expect(other.told.said).toHaveLength(1);
  });

  it('looks open while it is, unless it has a picture of its own', async () => {
    const { gm, id, master, player, other, act, chest, seen, tokenOf, open } = await withChest();
    const shows = (tokenId: string, imageId: string | undefined) =>
      vi.waitFor(() => {
        for (const seat of [master, player, other]) {
          expect(tokenOf(seat, tokenId)?.imageId).toBe(imageId);
        }
      });
    await shows(chest, ITEM_ARTWORK.chest);
    await open();
    await shows(chest, OPEN_ITEM_ARTWORK.chest);
    // It stays the same picture through whatever else happens to it.
    const copy = await act('POST', `/tokens/${chest}/duplicate`);
    await act('PUT', `/tokens/${chest}`, {
      ...{ ...inputOf(await seen(master, chest)), name: 'Arca' },
    });
    await act('PUT', `/tokens/${chest}/original-picture`);
    await shows(copy, OPEN_ITEM_ARTWORK.chest);
    await shows(chest, OPEN_ITEM_ARTWORK.chest);
    for (const tokenId of [chest, copy]) {
      master.room.send('open', { tokenId, open: false });
      await shows(tokenId, ITEM_ARTWORK.chest);
    }

    const file = await picture(300, 300).png().toBuffer();
    const { cookie } = gm;
    await api.upload('PUT', `/campaigns/${id}/tokens/${chest}/image`, file, { cookie });
    await vi.waitFor(() => expect(tokenOf(player, chest)?.imageId).not.toBe(ITEM_ARTWORK.chest));
    const own = tokenOf(player, chest)!.imageId!;
    await open();
    await shows(chest, own);
  });

  it('may be locked, and may keep something to be found later', async () => {
    const { master, player, act, chest, sword, ring, kira, ...rest } = await withChest();
    const { seen, tokenOf, take, refused, carried, open } = rest;
    await act('PUT', `/tokens/${chest}`, {
      ...inputOf(await seen(master, chest)),
      takeable: false,
    });
    await act('PUT', `/tokens/${ring}`, { ...inputOf(await seen(master, ring)), hidden: true });
    await vi.waitFor(() => expect(tokenOf(player, chest)?.takeable).toBe(false));
    const ask = () => player.room.send('open', { tokenId: chest, open: true });
    expect(await refused(player, ask)).toBe('game-master-only');
    expect(await refused(player, () => take(player, sword, kira))).toBe('not-found');
    expect(await refused(player, () => take(player, chest, kira, 'contents'))).toBe('not-found');

    await open(master);
    await vi.waitFor(() => expect(tokenOf(player, sword)).toBeDefined());
    expect(tokenOf(player, ring)).toBeUndefined();
    await vi.waitFor(() =>
      expect(player.told.said).toMatchObject([{ speaker: null, content: { kind: 'open' } }]),
    );
    // Taking everything leaves what nobody found, and tells nothing about it.
    take(player, chest, kira, 'contents');
    await vi.waitFor(() => expect(carried()).toMatchObject([{ item: 'longsword' }]));
    expect(tokenOf(master, ring)).toMatchObject({ insideId: chest });
    expect(JSON.stringify([player.told.board, player.told.said])).not.toMatch(/Anel/);
    // The chest itself is not for players, and not to be given away with something in it.
    expect(await refused(player, () => take(player, chest, kira))).toBe('game-master-only');
    expect(await refused(master, () => take(master, chest, kira))).toBe('invalid-request');
  });

  it('gives one thing, or all there is at once', async () => {
    const { master, player, other, chest, sword, ring, kira, ...rest } = await withChest();
    const { tokenOf, take, carried, purseOf, refused, open } = rest;
    await open();
    await vi.waitFor(() => expect(tokenOf(player, sword)).toBeDefined());
    const names = [tokenOf(player, sword)!.name, tokenOf(player, chest)!.name];
    take(player, sword, kira);
    await vi.waitFor(() => expect(carried()).toMatchObject([{ item: 'longsword' }]));
    take(player, chest, kira, 'contents');
    await vi.waitFor(() =>
      expect(carried()).toMatchObject([{ item: 'longsword' }, { item: RING }]),
    );
    expect(purseOf(player, kira)).toEqual(gold(85));
    await vi.waitFor(() => expect(tokenOf(other, ring)).toBeUndefined());
    expect(tokenOf(other, chest)).toMatchObject({ open: true, coins: null });
    await vi.waitFor(() =>
      expect(other.told.said.map(({ content }) => content)).toMatchObject([
        { kind: 'open' },
        { kind: 'take', names: [names[0]], from: names[1] },
        { kind: 'take', names: ['Anel do moleiro'], from: names[1], coins: gold(85) },
      ]),
    );
    expect(await refused(player, () => take(player, chest, kira, 'contents'))).toBe('not-found');
    // Empty, the game master can give it to someone.
    take(master, chest, kira);
    await vi.waitFor(() => expect(carried()).toHaveLength(3));
  });

  it('shares its coins with the group', async () => {
    const { master, player, other, caio, chest, kira, act, ...rest } = await withChest();
    const { take, purseOf, refused, open } = rest;
    const sheet = newSheet();
    const dax = await act('POST', '/characters', { name: 'Dax', ownerId: caio.id, sheet });
    const spy = await act('POST', '/characters', { name: 'Espiã', ownerId: null, sheet });
    // Everyone knows who the players are, and nobody hears of the others.
    await vi.waitFor(() => expect(player.told.party).toHaveLength(2));
    expect(player.told.party).toEqual(
      expect.arrayContaining([
        { id: kira, name: 'Kira' },
        { id: dax, name: 'Dax' },
      ]),
    );
    await open();
    const attempt = (among: readonly string[]) => () => take(player, chest, kira, 'coins', among);
    expect(await refused(player, attempt([spy]))).toBe('not-found');
    expect(await refused(player, attempt([randomUUID()]))).toBe('not-found');
    attempt([dax, dax, kira])();
    const each = { ...emptyPurse(), gold: 42, silver: 5 };
    await vi.waitFor(() => expect(purseOf(other, dax)).toEqual(each));
    expect(purseOf(player, kira)).toEqual(each);
    await vi.waitFor(() =>
      expect(other.told.said.at(-1)).toMatchObject({
        speaker: 'Kira',
        content: { names: [], coins: gold(85), share: { among: ['Kira', 'Dax'], each } },
      }),
    );
    // Kira is not for Caio to open, only to share with.
    expect(other.told.sheets.some(({ id }) => id === kira)).toBe(false);

    // Coins someone already has are shared in the same way.
    const share = (coins: Purse, among: readonly string[]) => () =>
      player.room.send('share', { characterId: kira, coins, among });
    expect(await refused(player, share(gold(43), [dax]))).toBe('invalid-request');
    expect(await refused(player, share(gold(1), [spy]))).toBe('not-found');
    share(gold(2), [dax])();
    await vi.waitFor(() => expect(purseOf(other, dax)).toEqual({ ...each, gold: 43 }));
    expect(purseOf(player, kira)).toEqual({ ...each, gold: 41 });
    await vi.waitFor(() =>
      expect(other.told.said.at(-1)?.content).toMatchObject({ kind: 'share', coins: gold(2) }),
    );
    // The game master shares with anyone.
    master.room.send('share', { characterId: kira, coins: gold(1), among: [spy] });
    await vi.waitFor(() => expect(purseOf(master, spy)).toEqual({ ...emptyPurse(), silver: 5 }));
    // Another name, or another player, is news for everyone.
    await act('DELETE', `/characters/${dax}`);
    await vi.waitFor(() => expect(player.told.party).toEqual([{ id: kira, name: 'Kira' }]));
  });

  it('is filled, copied, emptied and deleted by the game master', async () => {
    const { bia, master, player, act, chest, sword, ...rest } = await withChest();
    const { place, store, seen, tokenOf, refusal, ring } = rest;
    const arrows = await place({ item: 'arrows', quantity: 20, note: '' }, { hidden: true });
    const inside = (tokenId: string) => `/tokens/${tokenId}/inside`;
    const into = { insideId: chest };
    expect(await refusal('PUT', inside(arrows), into, bia)).toBe('game-master-only');
    expect(await refusal('PUT', inside(arrows), { insideId: sword })).toBe('invalid-request');
    // One chest does not go into another, nor into itself.
    const second = await place(CHEST);
    expect(await refusal('PUT', inside(second), into)).toBe('invalid-request');
    expect((await seen(master, await store(CHEST, chest))).open).toBeNull();
    await act('PUT', inside(arrows), into);
    await vi.waitFor(() =>
      expect(tokenOf(master, arrows)).toMatchObject({ insideId: chest, hidden: false }),
    );
    // It keeps being a chest while it holds something.
    const input = inputOf(await seen(master, chest));
    const plain = { ...input, holds: false };
    expect(await refusal('PUT', `/tokens/${chest}`, plain)).toBe('invalid-request');

    const copy = await act('POST', `/tokens/${chest}/duplicate`);
    const holdings = (id: string) =>
      master.told
        .board!.tokens.filter(({ insideId }) => insideId === id)
        .map(({ name }) => name)
        .sort();
    await vi.waitFor(() => expect(holdings(copy)).toHaveLength(4));
    expect(holdings(copy)).toEqual(holdings(chest));
    expect(tokenOf(master, copy)).toMatchObject({ open: false, coins: gold(85) });

    // What comes out of a closed chest lies beside it, and the players still do not know.
    await act('PUT', inside(sword), { insideId: null });
    await vi.waitFor(() =>
      expect(tokenOf(master, sword)).toMatchObject({ insideId: null, hidden: true }),
    );
    const { x, y } = tokenOf(master, sword)!;
    expect(Math.max(Math.abs(x - 3), Math.abs(y - 3))).toBeGreaterThan(0);
    expect(tokenOf(player, sword)).toBeUndefined();
    await act('DELETE', `/tokens/${chest}`);
    await vi.waitFor(() => expect(tokenOf(master, ring)).toBeUndefined());
    expect(holdings(chest)).toEqual([]);
    expect(TOKENS_MAX).toBeGreaterThan(master.told.board!.tokens.length);
  });

  it('goes into the fog with everything in it', async () => {
    const { master, player, act, sceneId, chest, sword, open, ...rest } = await withChest();
    const { tokenOf, drawFog } = rest;
    await open();
    await vi.waitFor(() => expect(tokenOf(player, sword)).toBeDefined());
    await act('PUT', `/scenes/${sceneId}/fog`, { on: true });
    const { size } = master.told.board!.scene.grid;
    const [left, right] = [0, size * 6];
    await drawFog({
      reveals: true,
      points: [
        ...([
          [left, 0],
          [right, 0],
        ] as [number, number][]),
        ...([
          [right, size * 6],
          [left, size * 6],
        ] as [number, number][]),
      ],
    });
    await vi.waitFor(() => expect(tokenOf(player, sword)).toBeDefined());
    const sight = (tokenId: string) => player.told.sights.findLast(({ id }) => id === tokenId);
    master.room.send('move', { id: chest, x: 12, y: 3, done: true });
    await vi.waitFor(() => expect(sight(sword)).toEqual({ id: sword, token: null }));
    expect(sight(chest)?.token).toBeNull();
    master.room.send('move', { id: chest, x: 3, y: 3, done: true });
    await vi.waitFor(() => expect(sight(sword)?.token).toMatchObject({ insideId: chest }));
    expect(sight(chest)?.token).toMatchObject({ open: true, coins: gold(85) });
  });
});

describe('something dropped', () => {
  type Seat = Awaited<ReturnType<typeof table>>['player'];
  const drop = (
    { room }: Seat,
    characterId: string,
    itemId: string,
    quantity = 1,
    to: DropMessage['to'] = null,
  ) => room.send('drop', { characterId, itemId, quantity, to });

  /** Kira carries twenty arrows and a ring of her own. */
  async function withPack() {
    const all = await table();
    const { gm, id, kira, player } = all;
    const pack = async (characterId: string, stack: ItemStack) => {
      const itemId = randomUUID();
      const path = `/campaigns/${id}/characters/${characterId}/changes`;
      const body = { kind: 'add-item', id: itemId, ...stack };
      const reply = await api.call('POST', path, { body, cookie: gm.cookie });
      expect(reply.status).toBe(204);
      return itemId;
    };
    const arrows = await pack(kira, { item: 'arrows', quantity: 20, note: 'Pontas de prata' });
    const ring = await pack(kira, { item: RING, quantity: 1, note: '' });
    await vi.waitFor(() => expect(all.carried()).toHaveLength(2));
    const lying = ({ told }: Seat = player) =>
      told.board!.tokens.filter(({ takeable }) => takeable !== null);
    return { ...all, arrows, ring, pack, lying };
  }

  it('lies beside whoever dropped it, for the next one to take', async () => {
    const { master, player, other, caio, kira, hero, arrows, lying, ...rest } = await withPack();
    const { addToken, act, carried, tokenOf, take } = rest;
    drop(player, kira, arrows, 8);
    await vi.waitFor(() => expect(lying(other)).toHaveLength(1));
    const [seen] = lying(other);
    expect(seen).toMatchObject({ takeable: true, item: null, imageId: ITEM_ARTWORK.arrows });
    expect(seen!.name).toMatch(/ × 8$/);
    expect(areBeside(seen!, tokenOf(player, hero)!)).toBe(true);
    expect([seen!.x, seen!.y]).not.toEqual([2, 3]);
    await vi.waitFor(() =>
      expect(lying(master)[0]?.item).toEqual({
        ...{ item: 'arrows', quantity: 8, note: 'Pontas de prata' },
      }),
    );
    expect(JSON.stringify([other.told.board, other.told.said])).not.toMatch(/prata/);
    await vi.waitFor(() => expect(carried()![0]).toMatchObject({ quantity: 12 }));
    await vi.waitFor(() =>
      expect(other.told.said).toMatchObject([
        { speaker: 'Kira', to: 'everyone', content: { kind: 'drop', name: seen!.name } },
      ]),
    );

    const dax = await act('POST', '/characters', {
      ...{ name: 'Dax', ownerId: caio.id, sheet: newSheet() },
    });
    await addToken({ name: 'Dax', ownerId: caio.id, characterId: dax, x: seen!.x, y: seen!.y });
    await vi.waitFor(() => expect(other.told.board!.tokens).toHaveLength(3));
    take(other, seen!.id, dax);
    await vi.waitFor(() =>
      expect(other.told.sheets.at(-1)?.character?.state.items).toMatchObject([
        { item: 'arrows', quantity: 8, note: 'Pontas de prata' },
      ]),
    );
  });

  it('is only what they have, and only where they are', async () => {
    const { master, player, other, kira, hero, act, arrows, ring, ...rest } = await withPack();
    const { lying, refused, carried } = rest;
    expect(await refused(player, () => drop(player, kira, arrows, 21))).toBe('not-found');
    expect(await refused(player, () => drop(player, kira, randomUUID()))).toBe('not-found');
    // Caio stands nowhere.
    expect(await refused(other, () => drop(other, kira, ring))).toBe('no-token');
    drop(player, kira, ring);
    await vi.waitFor(() => expect(lying()).toHaveLength(1));
    expect(lying()[0]).toMatchObject({ name: 'Anel do moleiro', symbol: 'ring' });
    await vi.waitFor(() => expect(carried()).toMatchObject([{ item: 'arrows', quantity: 20 }]));
    await act('DELETE', `/tokens/${hero}`);
    await vi.waitFor(() => expect(player.told.board!.tokens).toHaveLength(1));
    for (const seat of [player, master]) {
      expect(await refused(seat, () => drop(seat, kira, arrows))).toBe('no-token');
    }
    expect(lying(master)).toHaveLength(1);
  });

  it('cannot come from the sheet of someone else', async () => {
    const { player, other, caio, kira, addToken, arrows, lying, refused } = await withPack();
    await addToken({ name: 'Caio', ownerId: caio.id, x: 5 });
    await vi.waitFor(() => expect(other.told.board!.tokens).toHaveLength(2));
    expect(await refused(other, () => drop(other, kira, arrows))).toBe('not-found');
    expect(lying(player)).toEqual([]);
  });

  it('is as hidden as the one who drops it', async () => {
    const { master, player, act, addToken, pack, lying } = await withPack();
    const spy = await act('POST', '/characters', {
      ...{ name: 'Espiã', ownerId: null, sheet: newSheet() },
    });
    const dagger = await pack(spy, { item: 'dagger', quantity: 1, note: '' });
    await addToken({ name: 'Espiã', characterId: spy, hidden: true, x: 9, y: 9 });
    await vi.waitFor(() => expect(master.told.board!.tokens).toHaveLength(2));
    drop(master, spy, dagger);
    await vi.waitFor(() => expect(lying(master)).toMatchObject([{ hidden: true }]));
    await vi.waitFor(() =>
      expect(master.told.said).toMatchObject([{ speaker: 'Espiã', to: 'gm' }]),
    );
    expect(lying(player)).toEqual([]);
  });

  it('lands where they choose, as far as they reach', async () => {
    const { master, player, kira, arrows, ring, lying, refused, carried } = await withPack();
    // Kira stands at 2, 3: two squares away is too far for a player.
    const far = { x: 5, y: 3 };
    expect(await refused(player, () => drop(player, kira, arrows, 1, far))).toBe('too-far');
    expect(carried()).toMatchObject([{ quantity: 20 }, { quantity: 1 }]);
    drop(player, kira, arrows, 5, { x: 3, y: 4 });
    await vi.waitFor(() => expect(lying()).toMatchObject([{ x: 3, y: 4 }]));
    // What already lies there does not push it away.
    drop(player, kira, arrows, 5, { x: 3, y: 4 });
    await vi.waitFor(() => expect(lying()).toHaveLength(2));
    expect(lying()[1]).toMatchObject({ x: 3, y: 4 });
    drop(master, kira, ring, 1, { x: 12, y: 1 });
    await vi.waitFor(() => expect(lying()).toHaveLength(3));
    expect(lying()[2]).toMatchObject({ name: 'Anel do moleiro', x: 12, y: 1 });
    drop(master, kira, arrows, 1, { x: 900, y: 900 });
    await vi.waitFor(() => expect(lying()).toHaveLength(4));
    const { width, height, grid } = master.told.board!.scene;
    expect(lying()[3]!.x).toBeLessThan(width / grid.size);
    expect(lying()[3]!.y).toBeLessThan(height / grid.size);
  });

  it('goes into a chest that is open, or a closed one for the game master', async () => {
    const all = await withPack();
    const { master, player, other, kira, arrows, ring, lying, refused, ...rest } = all;
    const { place, addToken, seen, carried } = rest;
    const chest = await place({ item: 'chest', quantity: 1, note: '' });
    const goblin = await addToken({ x: 1 });
    await seen(player, goblin);
    await seen(player, chest);
    const into = (tokenId: string) => ({ tokenId });
    expect(await refused(player, () => drop(player, kira, arrows, 5, into(chest)))).toBe(
      'not-found',
    );
    drop(master, kira, ring, 1, into(chest));
    await vi.waitFor(() => expect(lying(master)).toHaveLength(2));
    expect(lying(master)[1]).toMatchObject({ name: 'Anel do moleiro', insideId: chest });
    await vi.waitFor(() => expect(master.told.said).toHaveLength(1));
    expect(master.told.said[0]).toMatchObject({
      ...{ to: 'gm', speaker: 'Kira' },
      content: { kind: 'drop', name: 'Anel do moleiro', into: 'Baú' },
    });
    expect(lying(player)).toHaveLength(1);

    player.room.send('open', { tokenId: chest, open: true });
    await vi.waitFor(() => expect(lying(other)).toHaveLength(2));
    drop(player, kira, arrows, 5, into(chest));
    await vi.waitFor(() => expect(lying(other)).toHaveLength(3));
    expect(lying(other)[2]).toMatchObject({ insideId: chest, takeable: true, item: null });
    await vi.waitFor(() => expect(carried()).toMatchObject([{ quantity: 15 }]));
    await vi.waitFor(() =>
      expect(other.told.said.at(-1)?.content).toMatchObject({ kind: 'drop', into: 'Baú' }),
    );
    // Nothing goes into what holds nothing, nor into what lies in something.
    const inside = lying(other)[2]!.id;
    for (const id of [goblin, inside, randomUUID()]) {
      expect(await refused(player, () => drop(player, kira, arrows, 1, into(id)))).toBe(
        'not-found',
      );
    }
  });

  it('goes into nothing that is out of reach or that they do not see', async () => {
    const { master, player, kira, arrows, place, seen, refused, carried } = await withPack();
    const chest = { item: 'chest', quantity: 1, note: '' } as const;
    const far = await place(chest, { x: 9, y: 9 });
    const secret = await place(chest, { hidden: true });
    await seen(player, far);
    const attempt = (tokenId: string) =>
      refused(player, () => drop(player, kira, arrows, 1, { tokenId }));
    // A closed one says nothing about how far it is.
    expect(await attempt(far)).toBe('not-found');
    expect(await attempt(secret)).toBe('not-found');
    master.room.send('open', { tokenId: far, open: true });
    await vi.waitFor(async () => expect((await seen(player, far)).open).toBe(true));
    expect(await attempt(far)).toBe('too-far');
    expect(carried()).toMatchObject([{ quantity: 20 }, { quantity: 1 }]);
  });

  /** Caio plays Dax, who stands at 3, 3, beside Kira. */
  async function withDax() {
    const all = await withPack();
    const { act, addToken, caio, player } = all;
    const dax = await act('POST', '/characters', {
      ...{ name: 'Dax', ownerId: caio.id, sheet: newSheet() },
    });
    const token = { name: 'O estranho', ownerId: caio.id, characterId: dax };
    const stranger = await addToken({ ...token, x: 3 });
    await all.seen(player, stranger);
    const has = () =>
      all.other.told.sheets.findLast(({ id }) => id === dax)?.character?.state.items ?? [];
    return { ...all, dax, stranger, has };
  }

  it('goes to another character beside them', async () => {
    const { player, other, kira, arrows, ring, stranger, has, carried, lying } = await withDax();
    drop(player, kira, arrows, 8, { tokenId: stranger });
    await vi.waitFor(() =>
      expect(has()).toMatchObject([
        { item: 'arrows', quantity: 8, note: 'Pontas de prata', equipped: false },
      ]),
    );
    drop(player, kira, ring, 1, { tokenId: stranger });
    await vi.waitFor(() => expect(has()).toHaveLength(2));
    await vi.waitFor(() => expect(carried()).toMatchObject([{ quantity: 12 }]));
    expect(lying()).toEqual([]);
    // Under the name everyone sees.
    await vi.waitFor(() => expect(other.told.said).toHaveLength(2));
    expect(other.told.said[1]).toMatchObject({
      ...{ speaker: 'Kira', to: 'everyone' },
      content: { kind: 'give', name: 'Anel do moleiro', to: 'O estranho' },
    });
    // The other one's sheet stays theirs.
    expect(player.told.sheets.every(({ character }) => character?.name !== 'Dax')).toBe(true);
  });

  it('stays with them when the other one cannot get it', async () => {
    const all = await withDax();
    const { master, player, kira, hero, dax, arrows, stranger, has, pack, ...rest } = all;
    const { caio, addToken, act, refused, carried, seen } = rest;
    const attempt = (tokenId: string) =>
      refused(player, () => drop(player, kira, arrows, 1, { tokenId }));
    expect(await attempt(hero)).toBe('not-found');
    // Who has a sheet of the game master looks like anyone else.
    const miller = await act('POST', '/characters', {
      ...{ name: 'Moleiro', ownerId: null, sheet: newSheet() },
    });
    const old = await addToken({ name: 'Velho', characterId: miller, x: 1 });
    expect((await seen(player, old)).characterId).toBeNull();
    expect((await seen(player, stranger)).characterId).toBe(dax);
    expect(await attempt(old)).toBe('not-found');
    drop(master, kira, arrows, 1, { tokenId: old });
    await vi.waitFor(() => expect(carried()).toMatchObject([{ quantity: 19 }, {}]));
    await vi.waitFor(() =>
      expect(player.told.said.at(-1)?.content).toMatchObject({ kind: 'give', to: 'Velho' }),
    );

    for (let count = 0; count < HELD_ITEMS_MAX; count++) {
      await pack(dax, { item: 'torch', quantity: 1, note: `${count}` });
    }
    await vi.waitFor(() => expect(has()).toHaveLength(HELD_ITEMS_MAX));
    expect(await attempt(stranger)).toBe('limit-reached');
    const away = await addToken({ ownerId: caio.id, characterId: dax, x: 9, y: 9 });
    await seen(player, away);
    expect(await attempt(away)).toBe('too-far');
    expect(carried()).toMatchObject([{ quantity: 19 }, { quantity: 1 }]);
  });

  it('falls where the fog lets them see it, if it can', async () => {
    const { master, player, other, act, kira, arrows, ring, lying, ...rest } = await withPack();
    const { sceneId, drawFog } = rest;
    await act('PUT', `/scenes/${sceneId}/fog`, { on: true });
    const { size } = master.told.board!.scene.grid;
    // Where Kira stands, and the square below.
    const [left, top, right, bottom] = [2 * size, 3 * size, 3 * size, 5 * size];
    await drawFog({
      reveals: true,
      points: [
        [left, top],
        [right, top],
        [right, bottom],
        [left, bottom],
      ],
    });
    // Not even where a player lets it go, when that is in the fog.
    drop(player, kira, ring, 1, { x: 1, y: 3 });
    await vi.waitFor(() => expect(lying(other)).toMatchObject([{ x: 2, y: 4 }]));
    drop(player, kira, arrows, 10);
    await vi.waitFor(() => expect(lying(master)).toHaveLength(2));
    expect(lying(other)).toHaveLength(1);
    // The game master may leave something there, and only they hear of it.
    await vi.waitFor(() => expect(master.told.said).toHaveLength(2));
    drop(master, kira, arrows, 10, { x: 9, y: 9 });
    await vi.waitFor(() => expect(master.told.said.at(-1)).toMatchObject({ to: 'gm' }));
    expect(lying(master)).toHaveLength(3);
    expect(lying(other)).toHaveLength(1);
    expect(other.told.said).toHaveLength(2);
  });
});
