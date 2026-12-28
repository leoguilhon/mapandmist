import { randomUUID } from 'node:crypto';
import {
  armorClassOf,
  kitOf,
  newItem,
  newSheet,
  newSpell,
  newSpellRoll,
  type CharacterChange,
  type Item,
} from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import type { CastContent, Character, CreatedItem, RollContent } from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api, type Person } from './api.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

/** Strength +3, Wisdom +3 and proficiency +2; two slots of the first level and one of the second. */
const SHEET = {
  ...newSheet(),
  abilities: { ...newSheet().abilities, strength: 16, wisdom: 16 },
  maxHitPoints: 12,
  spellcasting: { ability: 'wisdom' as const, slots: [2, 1, 0, 0, 0, 0, 0, 0, 0] },
};

/** A game master, Bia with a character of hers, and Caio with nothing. */
async function table() {
  const { gm, players, id } = await api.group('Bia', 'Caio');
  const [bia, caio] = players as [Person, Person];
  const seats = await Promise.all([gm, bia, caio].map((person) => sit(api, person, id)));
  const [master, player, other] = seats as [Seat, Seat, Seat];
  for (const { told } of seats) await vi.waitFor(() => expect(told.chat).toBeDefined());
  const call = (person: Person, method: string, path: string, body?: unknown) =>
    api.call<CreatedItem & { error?: string }>(method, `/campaigns/${id}${path}`, {
      body,
      cookie: person.cookie,
    });
  const created = await call(gm, 'POST', '/characters', {
    ...{ name: 'Kira', ownerId: bia.id, sheet: SHEET },
  });
  const characterId = created.body.id;
  const change = async (person: Person, what: CharacterChange | object) => {
    const { status, body } = await call(person, 'POST', `/characters/${characterId}/changes`, what);
    return body?.error ?? status;
  };
  const kira = (): Character => player.told.sheets.at(-1)!.character!;
  const add = async (what: object): Promise<string> => {
    const thing = randomUUID();
    expect(await change(bia, { id: thing, ...what })).toBe(204);
    return thing;
  };
  return { gm, bia, caio, id, master, player, other, call, characterId, change, add, kira };
}
type Seat = Awaited<ReturnType<typeof sit>>;

const RING: Item = {
  ...newItem(),
  name: 'Anel do moleiro',
  category: 'ring',
  text: 'Gira sozinho quando alguém mente.',
};

describe('what a character carries', () => {
  it('changes for its player and the game master, and for nobody else', async () => {
    const { gm, bia, caio, other, change, kira } = await table();
    const torch = { kind: 'add-item', item: 'torch', quantity: 5, note: '' };
    expect(await change(caio, { id: randomUUID(), ...torch })).toBe('not-found');
    expect(await change(bia, { id: randomUUID(), ...torch })).toBe(204);
    expect(await change(gm, { id: randomUUID(), ...torch, quantity: 3 })).toBe(204);
    const coins = { platinum: 0, gold: 12, electrum: 0, silver: 5, copper: 0 };
    expect(await change(bia, { kind: 'coins', coins })).toBe(204);
    await vi.waitFor(() => expect(kira().state.coins).toEqual(coins));
    expect(kira().state.items).toMatchObject([{ item: 'torch', quantity: 8 }]);
    expect(other.told.sheets).toEqual([]);
  });

  it('is only what exists or what is written whole', async () => {
    const { bia, change, kira } = await table();
    const add = { kind: 'add-item', id: randomUUID(), quantity: 1, note: '' };
    expect(await change(bia, { ...add, item: 'machine-gun' })).toBe('not-found');
    expect(await change(bia, { ...add, item: { name: 'Anel' } })).toBe('invalid-request');
    expect(await change(bia, { ...add, item: 'torch', quantity: 0 })).toBe('invalid-request');
    expect(await change(bia, { kind: 'change-item', id: randomUUID(), to: {} })).toBe('not-found');
    expect(await change(bia, { ...add, item: RING })).toBe(204);
    await vi.waitFor(() => expect(kira().state.items).toHaveLength(1));
    expect(kira().state.items[0]!.item).toEqual(RING);
  });

  it('counts for the armor class and the attacks', async () => {
    const { bia, player, other, characterId, add, change, kira } = await table();
    const sword = await add({ kind: 'add-item', item: 'longsword', quantity: 1, note: '' });
    const mail = await add({ kind: 'add-item', item: 'chain-mail', quantity: 1, note: '' });
    const attack = (check: object) =>
      player.room.send('check', { characterId, check, mode: 'normal', to: 'everyone' });

    // A sword in the backpack cuts nobody.
    attack({ kind: 'attack', attackId: sword });
    await vi.waitFor(() => expect(player.told.refused).toEqual(['not-found']));
    for (const id of [sword, mail]) {
      expect(await change(bia, { kind: 'change-item', id, to: { equipped: true } })).toBe(204);
    }
    attack({ kind: 'attack', attackId: sword });
    attack({ kind: 'damage', attackId: sword, critical: false, versatile: true });
    await vi.waitFor(() => expect(other.told.said).toHaveLength(2));
    expect(other.told.said.map(({ content }) => content)).toMatchObject([
      { label: 'Espada Longa', result: { formula: '1d20 + 5' } },
      { label: 'Espada Longa', note: 'cortante', result: { formula: '1d10 + 3' } },
    ]);
    const { sheet, state } = kira();
    expect(armorClassOf(sheet, kitOf(state, SRD_CATALOG.pt).items).total).toBe(16);
  });

  it('survives a change of the sheet and of hit points', async () => {
    const { bia, characterId, call, add, kira } = await table();
    await add({ kind: 'add-item', item: 'torch', quantity: 5, note: '' });
    const hurt = { kind: 'damage', amount: 5 };
    await call(bia, 'POST', `/characters/${characterId}/hit-points`, hurt);
    const input = { name: 'Kira Valen', ownerId: bia.id, sheet: { ...SHEET, maxHitPoints: 5 } };
    await call(bia, 'PUT', `/characters/${characterId}`, input);
    await vi.waitFor(() => expect(kira().name).toBe('Kira Valen'));
    expect(kira().state).toMatchObject({ hitPoints: 5, items: [{ item: 'torch', quantity: 5 }] });
  });
});

describe('spells', () => {
  const castOf = ({ told }: Seat) => told.said.at(-1)?.content as CastContent;

  it('tell the table and spend a slot', async () => {
    const { bia, player, other, characterId, add, change, kira } = await table();
    const cure = await add({ kind: 'add-spell', spell: 'cure-wounds', prepared: true });
    const flame = await add({ kind: 'add-spell', spell: 'sacred-flame', prepared: true });
    const cast = (spellId: string, slot: number | null) =>
      player.room.send('cast', { characterId, spellId, slot, to: 'everyone' });

    cast(cure, 2);
    await vi.waitFor(() => expect(other.told.said).toHaveLength(1));
    expect(other.told.said[0]).toMatchObject({ speaker: 'Kira', authorName: 'Bia' });
    expect(castOf(other)).toEqual({
      ...{ kind: 'cast', name: 'Curar Ferimentos', spell: 'cure-wounds', level: 2, save: null },
    });
    await vi.waitFor(() => expect(kira().state.slotsUsed.slice(0, 2)).toEqual([0, 1]));

    // The only slot of the second level is gone.
    cast(cure, 2);
    await vi.waitFor(() => expect(player.told.refused).toEqual(['no-spell-slot']));
    // A cantrip takes none, but tells how to resist it.
    cast(flame, null);
    await vi.waitFor(() => expect(other.told.said).toHaveLength(2));
    expect(castOf(other)).toMatchObject({ level: 0, save: { ability: 'dexterity', dc: 13 } });
    expect(kira().state.slotsUsed.slice(0, 2)).toEqual([0, 1]);

    expect(await change(bia, { kind: 'long-rest' })).toBe(204);
    await vi.waitFor(() => expect(kira().state.slotsUsed[1]).toBe(0));
  });

  it('are cast only by who has them, with a slot they fit in', async () => {
    const { gm, bia, master, player, other, characterId, add, call, kira } = await table();
    const orb = await add({ kind: 'add-spell', spell: 'fireball', prepared: true });
    const flame = await add({ kind: 'add-spell', spell: 'sacred-flame', prepared: true });
    const cast = ({ room }: Seat, changes: object) =>
      room.send('cast', { characterId, spellId: orb, slot: 3, to: 'everyone', ...changes });
    cast(other, {});
    await vi.waitFor(() => expect(other.told.refused).toEqual(['not-found']));
    cast(player, { spellId: randomUUID() });
    cast(player, { slot: 2 });
    cast(player, { spellId: flame, slot: 1 });
    cast(player, {});
    await vi.waitFor(() =>
      expect(player.told.refused).toEqual([
        ...['not-found', 'invalid-request', 'invalid-request', 'no-spell-slot'],
      ]),
    );
    expect(master.told.said).toEqual([]);
    expect(kira().state.slotsUsed.every((used) => used === 0)).toBe(true);

    // Nobody spends the last slot twice.
    const cure = await add({ kind: 'add-spell', spell: 'cure-wounds', prepared: true });
    for (const seat of [player, master, player]) cast(seat, { spellId: cure, slot: 2 });
    await vi.waitFor(() => expect(kira().state.slotsUsed[1]).toBe(1));
    await vi.waitFor(() =>
      expect([...player.told.refused, ...master.told.refused]).toHaveLength(4 + 2),
    );
    expect(master.told.said).toHaveLength(1);
    expect((await call(gm, 'DELETE', `/characters/${characterId}`)).status).toBe(204);
    expect((await call(bia, 'DELETE', `/characters/${characterId}`)).status).toBe(404);
  });

  it('roll with the numbers of the sheet, stronger from a higher slot', async () => {
    const { player, other, characterId, add } = await table();
    const bolt = await add({ kind: 'add-spell', spell: 'guiding-bolt', prepared: true });
    const own = await add({
      kind: 'add-spell',
      prepared: false,
      spell: {
        ...newSpell(),
        name: 'Sopro do moinho',
        rolls: [{ ...newSpellRoll(), dice: '2d6', type: 'cortante', addsAbility: true }],
      },
    });
    const roll = (check: object) =>
      player.room.send('check', { characterId, check, mode: 'normal', to: 'everyone' });
    roll({ kind: 'spell-attack', spellId: bolt });
    roll({ kind: 'spell-roll', spellId: bolt, index: 0, level: 3, critical: false });
    roll({ kind: 'spell-roll', spellId: bolt, index: 0, level: 1, critical: true });
    roll({ kind: 'spell-roll', spellId: own, index: 0, level: 1, critical: false });
    await vi.waitFor(() => expect(other.told.said).toHaveLength(4));
    const rolls = other.told.said.map(({ content }) => content as RollContent);
    expect(rolls.map(({ label, note, result }) => [label, note, result.formula])).toEqual([
      ['Raio Guia', '', '1d20 + 5'],
      ['Raio Guia', 'radiante', '6d6'],
      ['Raio Guia', 'radiante', '8d6'],
      ['Sopro do moinho', 'cortante', '2d6 + 3'],
    ]);
    roll({ kind: 'spell-roll', spellId: bolt, index: 5, level: 1, critical: false });
    await vi.waitFor(() => expect(player.told.refused).toEqual(['not-found']));
  });
});

describe('items of the campaign', () => {
  it('are made by the game master, and only they receive them', async () => {
    const { gm, bia, id, master, player, call } = await table();
    expect(await call(bia, 'POST', '/items', { item: RING })).toMatchObject({
      ...{ status: 403, body: { error: 'game-master-only' } },
    });
    const { status, body } = await call(gm, 'POST', '/items', { item: RING });
    expect(status).toBe(201);
    const path = `/items/${body.id}`;
    await vi.waitFor(() => expect(master.told.itemChanges).toHaveLength(1));
    expect(master.told.itemChanges[0]).toEqual({
      ...{ id: body.id, item: { id: body.id, item: RING, basedOn: null } },
    });

    const better = { ...RING, name: 'Anel do moleiro velho' };
    expect((await call(gm, 'PUT', path, { ...better, weight: -1 })).status).toBe(400);
    expect((await call(gm, 'PUT', path, better)).status).toBe(204);
    const again = await sit(api, gm, id);
    await vi.waitFor(() =>
      expect(again.told.items).toEqual([
        { id: body.id, item: better, basedOn: null },
      ] satisfies unknown),
    );

    for (const method of ['PUT', 'DELETE']) {
      expect((await call(bia, method, path, better)).status).toBe(403);
    }
    expect((await call(gm, 'DELETE', path)).status).toBe(204);
    expect((await call(gm, 'DELETE', path)).status).toBe(404);
    await vi.waitFor(() =>
      expect(master.told.itemChanges.at(-1)).toEqual({ id: body.id, item: null }),
    );
    expect(player.told.items).toBeUndefined();
    expect(player.told.itemChanges).toEqual([]);
  });
});
