import { randomUUID } from 'node:crypto';
import { newSheet, newStatBlock, type HitPointChange } from '@app/dnd5e';
import { findMonster } from '@app/dnd5e/monsters';
import {
  TOKEN_COLORS,
  type CreatedItem,
  type Creature,
  type CreatureInput,
  type CreatureTokenInput,
  type RollContent,
  type TokenInput,
} from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { freeSpot } from '../src/boards/free-spot.js';
import { freeName } from '../src/boards/token-names.js';
import { startApi, type Api } from './api.js';
import { picture, table as openTable, TOKEN } from './scenes.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

/** Dexterity 16. */
const GUARD: CreatureInput = {
  name: 'Guarda da ponte',
  statBlock: {
    ...newStatBlock(),
    size: 'large',
    hitPoints: 30,
    abilities: { ...newStatBlock().abilities, dexterity: 16 },
    actions: [{ name: 'Lança', text: '+5 para acertar. Acerto: 1d8 + 3 de dano perfurante.' }],
  },
};

/** A master and a player looking at a map without tokens. */
async function table() {
  const opened = await openTable(api, 'Bia');
  const { gm, id, sceneId, seats } = opened;
  const [master, bia] = seats as [(typeof seats)[number], (typeof seats)[number]];
  const place = async (changes: Partial<CreatureTokenInput> = {}): Promise<string> => {
    const reply = await api.call<CreatedItem>(
      'POST',
      `/campaigns/${id}/scenes/${sceneId}/creatures`,
      { body: { creatureId: 'goblin', hidden: false, x: 4, y: 4, ...changes }, cookie: gm.cookie },
    );
    expect(reply.status).toBe(201);
    return reply.body.id;
  };
  const tokenOf = ({ told }: typeof master, tokenId: string) =>
    told.sights.findLast((change) => change.id === tokenId)?.token ??
    told.board?.tokens.find((token) => token.id === tokenId);
  const hurt = (tokenId: string, change: HitPointChange) =>
    master.room.send('health', { tokenId, change });
  return { ...opened, master, bia, place, tokenOf, hurt };
}

const damage = (amount: number): HitPointChange => ({ kind: 'damage', amount });

describe('creatures on the map', () => {
  it('come from the bestiary, one beside the other', async () => {
    const { master, bia, place, tokenOf } = await table();
    const first = await place();
    const second = await place();
    const dragon = await place({ creatureId: 'adult-red-dragon', hidden: true, x: 10 });
    await vi.waitFor(() => expect(master.told.board?.tokens).toHaveLength(3));
    expect(tokenOf(master, first)).toMatchObject({
      ...{ name: 'Goblin', size: 1, x: 4, y: 4, creatureId: 'goblin' },
      health: { hitPoints: 7, temporary: 0, maximum: 7 },
    });
    expect(tokenOf(master, second)).toMatchObject({ name: 'Goblin 2' });
    const { x, y } = tokenOf(master, second)!;
    expect(Math.hypot(x - 4, y - 4)).toBe(1);
    expect(tokenOf(master, dragon)).toMatchObject({ size: 3, hidden: true, symbol: 'dragon' });

    // The players see the tokens, and nothing of what the game master knows about them.
    await vi.waitFor(() => expect(bia.told.board?.tokens).toHaveLength(2));
    expect(tokenOf(bia, first)).toMatchObject({
      ...{ name: 'Goblin', symbol: 'humanoid', creatureId: null, health: null },
    });
    expect(bia.told.creatures).toBeUndefined();
  });

  it('look like the last one of their kind, without a picture of the creature', async () => {
    const { gm, id, act, master, place, tokenOf } = await table();
    const creatureId = await act('POST', '/creatures', GUARD);
    const first = await place({ creatureId });
    const { size, ownerId, hidden, characterId, initiativeBonus } = TOKEN;
    // A letter instead of its symbol, for one.
    const look: TokenInput = {
      ...{ size, ownerId, hidden, characterId, initiativeBonus },
      ...{ name: 'Guarda', color: TOKEN_COLORS[4], creatureId, maxHitPoints: 30 },
      ...{ symbol: null, takeable: null, holds: false },
    };
    await act('PUT', `/tokens/${first}`, look);
    const face = await picture(300, 300).png().toBuffer();
    const { cookie } = gm;
    await api.upload('PUT', `/campaigns/${id}/tokens/${first}/image`, face, { cookie });
    const second = await place({ creatureId });
    await vi.waitFor(() => expect(tokenOf(master, second)).toBeDefined());
    const { imageId, color, symbol } = tokenOf(master, second)!;
    expect(color).toBe(TOKEN_COLORS[4]);
    expect(symbol).toBeNull();
    expect(imageId).toBe(tokenOf(master, first)!.imageId);
    expect(imageId).toBeTruthy();
  });

  it('keep hit points of their own', async () => {
    const { master, bia, place, act, tokenOf, hurt } = await table();
    const first = await place();
    const second = await place();
    await vi.waitFor(() => expect(tokenOf(master, second)).toBeDefined());
    hurt(first, damage(3));
    await vi.waitFor(() => expect(tokenOf(master, first)?.health?.hitPoints).toBe(4));
    expect(tokenOf(master, second)?.health?.hitPoints).toBe(7);
    // Not even that something changed reaches the players.
    expect(bia.told.sights).toEqual([]);

    // A copy starts unhurt; a larger maximum heals nobody.
    const copy = await act('POST', `/tokens/${first}/duplicate`);
    const { x: _x, y: _y, ...input } = TOKEN;
    await act('PUT', `/tokens/${first}`, { ...input, creatureId: 'goblin', maxHitPoints: 12 });
    await vi.waitFor(() =>
      expect(master.told.board?.tokens.find(({ id }) => id === first)?.health).toEqual({
        hitPoints: 4,
        temporary: 0,
        maximum: 12,
      }),
    );
    expect(master.told.board?.tokens.find(({ id }) => id === copy)).toMatchObject({
      creatureId: 'goblin',
      health: { hitPoints: 7, maximum: 7 },
    });
  });

  it('leave the fight without hit points, and come back with them', async () => {
    const { master, bia, place, tokenOf, hurt } = await table();
    const goblin = await place();
    await vi.waitFor(() => expect(tokenOf(master, goblin)).toBeDefined());
    master.room.send('combat', { kind: 'add', tokenIds: [goblin] });
    master.room.send('combat', { kind: 'roll', tokenId: goblin });
    // A goblin has Dexterity 14.
    await vi.waitFor(() => expect(master.told.said).toHaveLength(1));
    expect((master.told.said[0]!.content as RollContent).result.formula).toBe('1d20 + 2');
    hurt(goblin, damage(20));
    await vi.waitFor(() => expect(bia.told.combat?.combatants[0]?.defeated).toBe(true));
    hurt(goblin, { kind: 'heal', amount: 1 });
    await vi.waitFor(() => expect(bia.told.combat?.combatants[0]?.defeated).toBe(false));
  });

  it('are hurt only by the game master', async () => {
    const { master, bia, place, act, tokenOf, hurt } = await table();
    const goblin = await place();
    const plain = await act('POST', `/scenes/${master.told.board!.scene.id}/tokens`, TOKEN);
    await vi.waitFor(() => expect(tokenOf(master, plain)).toBeDefined());
    bia.room.send('health', { tokenId: goblin, change: damage(7) });
    await vi.waitFor(() => expect(bia.told.refused).toEqual(['game-master-only']));
    // Without hit points there is nothing to hurt.
    hurt(plain, damage(1));
    hurt(randomUUID(), damage(1));
    await vi.waitFor(() => expect(master.told.refused).toEqual(['not-found', 'not-found']));
    expect(tokenOf(master, goblin)?.health?.hitPoints).toBe(7);
  });

  it('cannot be a character and a creature at once, nor anything unknown', async () => {
    const { gm, id, sceneId, act } = await table();
    const characterId = await act('POST', '/characters', {
      name: 'Kira',
      ownerId: null,
      sheet: newSheet(),
    });
    const add = async (changes: object) =>
      (
        await api.call('POST', `/campaigns/${id}/scenes/${sceneId}/tokens`, {
          body: { ...TOKEN, ...changes },
          cookie: gm.cookie,
        })
      ).status;
    expect(await add({ characterId, creatureId: 'goblin' })).toBe(400);
    expect(await add({ characterId, maxHitPoints: 5 })).toBe(400);
    expect(await add({ creatureId: 'nobody' })).toBe(400);
    expect(await add({ creatureId: randomUUID() })).toBe(400);
    expect(await add({ creatureId: 'goblin', maxHitPoints: 5 })).toBe(201);
    const missing = await api.call('POST', `/campaigns/${id}/scenes/${sceneId}/creatures`, {
      body: { creatureId: 'nobody', hidden: false, x: 0, y: 0 },
      cookie: gm.cookie,
    });
    expect(missing.status).toBe(404);
  });
});

describe('rolls for a creature', () => {
  it('are said by its token, and stay secret while the players do not see it', async () => {
    const { master, bia, place, tokenOf, drawFog, act, sceneId } = await table();
    const goblin = await place();
    const spy = await place({ hidden: true });
    await vi.waitFor(() => expect(tokenOf(master, spy)).toBeDefined());
    const roll = (tokenId: string | null, to = 'everyone') =>
      master.room.send('roll', {
        ...{ formula: '1d20 + 4', label: 'Ataque: Cimitarra', mode: 'advantage' },
        ...{ tokenId, to },
      });
    roll(goblin);
    await vi.waitFor(() => expect(bia.told.said).toHaveLength(1));
    expect(bia.told.said[0]).toMatchObject({
      speaker: 'Goblin',
      content: { label: 'Ataque: Cimitarra', mode: 'advantage' },
    });
    roll(spy);
    await vi.waitFor(() => expect(master.told.said).toHaveLength(2));
    expect(master.told.said[1]).toMatchObject({ speaker: 'Goblin 2', to: 'gm' });

    // Covered by the fog, the first one is as unknown as the other.
    await act('PUT', `/scenes/${sceneId}/fog`, { on: true });
    await drawFog({
      reveals: false,
      points: [
        [0, 0],
        [600, 0],
        [600, 400],
        [0, 400],
      ],
    });
    roll(goblin);
    await vi.waitFor(() => expect(master.told.said).toHaveLength(3));
    expect(master.told.said[2]).toMatchObject({ speaker: 'Goblin', to: 'gm' });
    roll(null);
    await vi.waitFor(() => expect(bia.told.said).toHaveLength(2));
    expect(bia.told.said[1]).toMatchObject({ speaker: null, to: 'everyone' });
  });

  it('are only for the game master', async () => {
    const { master, bia, place, tokenOf } = await table();
    const goblin = await place();
    await vi.waitFor(() => expect(tokenOf(master, goblin)).toBeDefined());
    const message = { formula: '1d20', label: '', mode: 'normal', to: 'everyone' };
    bia.room.send('roll', { ...message, tokenId: goblin });
    await vi.waitFor(() => expect(bia.told.refused).toEqual(['game-master-only']));
    master.room.send('roll', { ...message, tokenId: randomUUID() });
    await vi.waitFor(() => expect(master.told.refused).toEqual(['not-found']));
    expect(master.told.said).toEqual([]);
  });
});

describe('creatures of the campaign', () => {
  it('reach the game master as they are made, changed and deleted', async () => {
    const { master, bia, act, place, tokenOf } = await table();
    await vi.waitFor(() => expect(master.told.creatures).toEqual([]));
    const guard = await act('POST', '/creatures', GUARD);
    await vi.waitFor(() => expect(master.told.creatureChanges).toHaveLength(1));
    expect(master.told.creatureChanges[0]!.creature).toEqual({
      id: guard,
      artwork: null,
      ...GUARD,
    });

    const token = await place({ creatureId: guard });
    await vi.waitFor(() =>
      expect(tokenOf(master, token)).toMatchObject({
        ...{ name: 'Guarda da ponte', size: 2, creatureId: guard },
        health: { maximum: 30 },
      }),
    );
    await act('PUT', `/creatures/${guard}`, { ...GUARD, name: 'Capitão' });
    await vi.waitFor(() =>
      expect(master.told.creatureChanges.at(-1)?.creature?.name).toBe('Capitão'),
    );

    // The token stays on the map with the hit points it has.
    await act('DELETE', `/creatures/${guard}`);
    await vi.waitFor(() => expect(master.told.creatureChanges.at(-1)?.creature).toBeNull());
    await vi.waitFor(() =>
      expect(master.told.board?.tokens[0]).toMatchObject({
        creatureId: null,
        health: { hitPoints: 30 },
      }),
    );
    expect(bia.told.creatureChanges).toEqual([]);
  });

  it('are only for the game master, and never of another campaign', async () => {
    const { gm, players, id, act } = await table();
    const other = await api.createCampaign(gm);
    const guard = await act('POST', '/creatures', GUARD);
    const call = async (method: string, path: string, cookie: string | undefined, body?: object) =>
      (await api.call<Creature>(method, `/campaigns${path}`, { body, cookie })).status;
    const { cookie } = players[0]!;
    expect(await call('POST', `/${id}/creatures`, cookie, GUARD)).toBe(403);
    expect(await call('PUT', `/${id}/creatures/${guard}`, cookie, GUARD)).toBe(403);
    expect(await call('DELETE', `/${id}/creatures/${guard}`, cookie)).toBe(403);
    expect(await call('PUT', `/${other.id}/creatures/${guard}`, gm.cookie, GUARD)).toBe(404);
    expect(await call('DELETE', `/${other.id}/creatures/${guard}`, gm.cookie)).toBe(404);
    expect(await call('POST', `/${id}/creatures`, gm.cookie, { ...GUARD, extra: 1 })).toBe(400);
  });

  it('can be a copy of any monster', async () => {
    const { act } = await table();
    // The one with the most to say.
    const { name, statBlock } = findMonster('ancient-gold-dragon')!;
    expect(await act('POST', '/creatures', { name, statBlock })).toBeTruthy();
  });
});

describe('where a new token goes', () => {
  const grid = { size: 10, offsetX: 0, offsetY: 0, visible: true, tone: 'light' as const };
  const map = { width: 100, height: 60, grid };

  it('is the nearest free place on the map', () => {
    expect(freeSpot(map, 1, { x: 3, y: 3 }, [])).toEqual({ x: 3, y: 3 });
    const beside = freeSpot(map, 2, { x: 3, y: 3 }, [{ x: 3, y: 3, size: 1 }]);
    expect(beside.x + 2 <= 3 || beside.x >= 4 || beside.y + 2 <= 3 || beside.y >= 4).toBe(true);
    // A large one does not hang over the edge.
    expect(freeSpot(map, 4, { x: 9, y: 5 }, [])).toEqual({ x: 6, y: 2 });
    const everything = [{ x: 0, y: 0, size: 4 as const }];
    expect(freeSpot({ ...map, width: 40, height: 40 }, 1, { x: 1, y: 1 }, everything)).toEqual({
      x: 1,
      y: 1,
    });
  });

  it('has the first name that is free', () => {
    expect(freeName('Goblin', [])).toBe('Goblin');
    expect(freeName('Goblin', ['Goblin'])).toBe('Goblin 2');
    expect(freeName('Goblin', ['Goblin 2'])).toBe('Goblin 3');
    expect(freeName('Guarda 3', [])).toBe('Guarda 3');
    expect(freeName('x'.repeat(50), ['x'.repeat(40)])).toBe(`${'x'.repeat(38)} 2`);
  });
});
