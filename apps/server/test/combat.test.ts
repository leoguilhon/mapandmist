import { randomUUID } from 'node:crypto';
import { newSheet } from '@app/dnd5e';
import { rectangle, type CombatMessage, type CreatedItem, type RollContent } from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import {
  addTokens,
  changeFighter,
  nextTurn,
  previousTurn,
  removeToken,
  startFight,
  type Fight,
} from '../src/combat/fight.js';
import { startApi, type Api } from './api.js';
import { table as openTable, TOKEN } from './scenes.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

describe('the order of a fight', () => {
  const orderOf = (fight: Fight | null) => fight?.combatants.map(({ tokenId }) => tokenId);
  const rolled = (...initiatives: [string, number | null, number?][]) =>
    initiatives.reduce(
      (fight, [id, initiative, modifier = 0]) => changeFighter(fight, id, { initiative, modifier }),
      addTokens(
        null,
        initiatives.map(([id]) => id),
      ),
    );

  it('goes from the highest to the lowest, and settles ties by the modifier', () => {
    const fight = rolled(['a', 12, 1], ['b', null], ['c', 17], ['d', 12, 3], ['e', 12, 1]);
    expect(orderOf(fight)).toEqual(['c', 'd', 'a', 'e', 'b']);
    expect(orderOf(changeFighter(fight, 'e', { initiative: 12.5 }))).toEqual([
      'c',
      'e',
      'd',
      'a',
      'b',
    ]);
    expect(orderOf(addTokens(fight, ['a', 'f', 'f']))).toEqual(['c', 'd', 'a', 'e', 'b', 'f']);
  });

  it('counts rounds and skips who is down', () => {
    let fight = startFight(
      changeFighter(rolled(['a', 9], ['b', 5], ['c', 2]), 'b', { defeated: true }),
    );
    expect(fight).toMatchObject({ round: 1, turn: 'a' });
    // There is nothing before the first turn.
    expect(previousTurn(fight)).toEqual(fight);
    fight = nextTurn(fight);
    expect(fight).toMatchObject({ round: 1, turn: 'c' });
    fight = nextTurn(fight);
    expect(fight).toMatchObject({ round: 2, turn: 'a' });
    expect(previousTurn(fight)).toMatchObject({ round: 1, turn: 'c' });
    // The last one standing still goes through rounds.
    fight = changeFighter(fight, 'c', { defeated: true });
    expect(nextTurn(fight)).toMatchObject({ round: 3, turn: 'a' });
    expect(nextTurn(changeFighter(fight, 'a', { defeated: true }))).toMatchObject({ turn: 'a' });
  });

  it('passes the turn of who leaves', () => {
    const fight = startFight(rolled(['a', 9], ['b', 5], ['c', 2]));
    expect(removeToken(fight, 'a')).toMatchObject({ round: 1, turn: 'b' });
    expect(removeToken(fight, 'c')).toMatchObject({ round: 1, turn: 'a' });
    const last = nextTurn(nextTurn(fight));
    expect(removeToken(last, 'c')).toMatchObject({ round: 2, turn: 'a' });
    const down = ['a', 'b'].reduce((next, id) => changeFighter(next, id, { defeated: true }), last);
    expect(removeToken(down, 'c')).toMatchObject({ turn: 'a' });
    expect(removeToken(rolled(['a', 9]), 'a')).toBeNull();
    expect(removeToken(fight, 'x')).toBe(fight);
  });
});

/** Kira belongs to Bia; the goblin and a hidden spy, to the game master. */
async function table() {
  const opened = await openTable(api, 'Bia', 'Caio');
  const { gm, players, id, seats, addToken } = opened;
  const [master, bia, caio] = seats;
  const sheet = newSheet();
  const reply = await api.call<CreatedItem>('POST', `/campaigns/${id}/characters`, {
    body: {
      name: 'Kira Valen',
      ownerId: players[0]!.id,
      sheet: { ...sheet, abilities: { ...sheet.abilities, dexterity: 18 } },
    },
    cookie: gm.cookie,
  });
  const characterId = reply.body.id;
  const kira = await addToken({ name: 'Kira', ownerId: players[0]!.id, characterId });
  const goblin = await addToken({ name: 'Goblin', initiativeBonus: 2, x: 5 });
  const spy = await addToken({ name: 'Espião', hidden: true, x: 8 });
  await vi.waitFor(() => expect(master!.told.board?.tokens).toHaveLength(3));
  await vi.waitFor(() => expect(bia!.told.board?.tokens).toHaveLength(2));
  type Seat = (typeof seats)[number];
  const ask = ({ room }: Seat, request: CombatMessage) => room.send('combat', request);
  const orderOf = ({ told }: Seat) => told.combat?.combatants.map(({ tokenId }) => tokenId);
  return {
    ...opened,
    ...{ characterId, kira, goblin, spy, ask, orderOf },
    ...{ master: master!, bia: bia!, caio: caio! },
  };
}

describe('a fight on the table', () => {
  it('rolls on the server, with the sheet or the bonus of the token', async () => {
    const { master, bia, caio, kira, goblin, spy, ask, orderOf } = await table();
    ask(master, { kind: 'add', tokenIds: [kira, goblin, spy, randomUUID()] });
    await vi.waitFor(() => expect(orderOf(bia)).toEqual([kira, goblin]));
    expect(orderOf(master)).toEqual([kira, goblin, spy]);

    ask(bia, { kind: 'roll', tokenId: kira });
    await vi.waitFor(() => expect(caio.told.said).toHaveLength(1));
    const [message] = caio.told.said;
    expect(message).toMatchObject({ speaker: 'Kira', authorName: 'Bia', to: 'everyone' });
    const { check, result } = message!.content as RollContent;
    expect(check).toEqual({ kind: 'initiative' });
    expect(result.formula).toBe('1d20 + 4');
    const initiative = () => bia.told.combat?.combatants.find(({ tokenId }) => tokenId === kira);
    await vi.waitFor(() => expect(initiative()?.initiative).toBe(result.total));

    // The creatures of the game master roll together, out of sight.
    ask(master, { kind: 'roll', tokenId: null });
    await vi.waitFor(() => expect(master.told.said).toHaveLength(3));
    expect(master.told.said.slice(1)).toMatchObject([
      { speaker: 'Goblin', to: 'gm', content: { result: { formula: '1d20 + 2' } } },
      { speaker: 'Espião', to: 'gm', content: { result: { formula: '1d20' } } },
    ]);
    await vi.waitFor(() =>
      expect(bia.told.combat?.combatants.every((fighter) => fighter.initiative !== null)).toBe(
        true,
      ),
    );
    expect(bia.told.said).toHaveLength(1);
    // Players learn the order, but not the bonus of a creature.
    expect(Object.keys(bia.told.combat!.combatants[0]!).sort()).toEqual([
      'defeated',
      'initiative',
      'tokenId',
    ]);
  });

  it('takes the initiative a player rolls from the sheet, once', async () => {
    const { master, bia, characterId, kira, goblin, ask } = await table();
    ask(master, { kind: 'add', tokenIds: [kira, goblin] });
    await vi.waitFor(() => expect(bia.told.combat).toBeTruthy());
    const roll = () =>
      bia.room.send('check', {
        characterId,
        check: { kind: 'initiative' },
        mode: 'advantage',
        to: 'everyone',
      });
    const kept = () =>
      bia.told.combat?.combatants.find(({ tokenId }) => tokenId === kira)?.initiative;
    roll();
    await vi.waitFor(() => expect(kept()).not.toBeNull());
    const first = (bia.told.said[0]!.content as RollContent).result.total;
    expect(kept()).toBe(first);
    roll();
    ask(bia, { kind: 'roll', tokenId: kira });
    await vi.waitFor(() => expect(bia.told.refused).toEqual(['game-master-only']));
    await vi.waitFor(() => expect(bia.told.said).toHaveLength(2));
    expect(kept()).toBe(first);
  });

  it('passes turns, and players end only their own', async () => {
    const { gm, id, master, bia, caio, kira, goblin, ask, orderOf } = await table();
    ask(master, { kind: 'add', tokenIds: [goblin, kira] });
    ask(master, { kind: 'set', tokenId: kira, initiative: 15.256 });
    ask(master, { kind: 'set', tokenId: goblin, initiative: 8 });
    ask(master, { kind: 'start' });
    await vi.waitFor(() => expect(bia.told.combat).toMatchObject({ round: 1, turn: kira }));
    expect(bia.told.combat?.combatants[0]).toEqual({
      tokenId: kira,
      initiative: 15.26,
      defeated: false,
    });

    ask(caio, { kind: 'next', turn: kira });
    await vi.waitFor(() => expect(caio.told.refused).toEqual(['game-master-only']));
    // The player and the game master end the same turn: only one turn passes.
    ask(bia, { kind: 'next', turn: kira });
    ask(master, { kind: 'next', turn: kira });
    await vi.waitFor(() => expect(bia.told.combat).toMatchObject({ round: 1, turn: goblin }));
    ask(bia, { kind: 'next', turn: goblin });
    for (const request of [
      { kind: 'add', tokenIds: [kira] },
      { kind: 'set', tokenId: kira, initiative: 99 },
      { kind: 'defeat', tokenId: goblin, defeated: true },
      { kind: 'roll', tokenId: goblin },
      { kind: 'end' },
    ] as CombatMessage[]) {
      ask(bia, request);
    }
    await vi.waitFor(() => expect(bia.told.refused).toHaveLength(6));
    ask(master, { kind: 'next', turn: goblin });
    await vi.waitFor(() => expect(bia.told.combat).toMatchObject({ round: 2, turn: kira }));

    // It is still there for who comes later, and after the server lost sight of the table.
    for (const { room } of [master, bia, caio]) await room.leave();
    const again = await sit(api, gm, id);
    await vi.waitFor(() => expect(again.told.combat).toMatchObject({ round: 2, turn: kira }));
    expect(orderOf(again)).toEqual([kira, goblin]);
    ask(again, { kind: 'end' });
    await vi.waitFor(() => expect(again.told.combat).toBeNull());
  });

  it('tells players nothing about who they do not see', async () => {
    const { act, sceneId, drawFog, master, bia, kira, goblin, spy, ask, orderOf } = await table();
    ask(master, { kind: 'add', tokenIds: [spy, goblin, kira] });
    for (const [index, tokenId] of [spy, goblin, kira].entries()) {
      ask(master, { kind: 'set', tokenId, initiative: 20 - index });
    }
    ask(master, { kind: 'start' });
    await vi.waitFor(() => expect(master.told.combat).toMatchObject({ round: 1, turn: spy }));
    await vi.waitFor(() => expect(bia.told.combat).toMatchObject({ round: 1, turn: null }));
    expect(JSON.stringify(bia.told.combat)).not.toContain(spy);

    // In the fog the goblin leaves the order too, and comes back when it walks out.
    await act('PUT', `/scenes/${sceneId}/fog`, { on: true });
    await vi.waitFor(() => expect(orderOf(bia)).toEqual([kira]));
    await drawFog({ reveals: true, points: rectangle(0, 0, 40, 400) });
    master.room.send('move', { id: goblin, x: 0, y: 5, done: true });
    await vi.waitFor(() => expect(orderOf(bia)).toEqual([goblin, kira]));
  });

  it('uses only sheets of the campaign, and the bonus when the sheet is gone', async () => {
    const { gm, id, players, characterId, master, bia, kira, ask, addToken } = await table();
    const other = await openTable(api);
    const reply = await api.call('POST', `/campaigns/${other.id}/scenes/${other.sceneId}/tokens`, {
      body: { ...TOKEN, characterId },
      cookie: gm.cookie,
    });
    expect(reply.status).toBe(400);
    await addToken({ characterId, ownerId: players[0]!.id, initiativeBonus: -1 });
    await api.call('DELETE', `/campaigns/${id}/characters/${characterId}`, { cookie: gm.cookie });
    await vi.waitFor(() =>
      expect(master.told.board?.tokens.map((token) => token.characterId)).toEqual(
        Array.from({ length: 4 }, () => null),
      ),
    );
    ask(master, { kind: 'add', tokenIds: [kira] });
    ask(master, { kind: 'roll', tokenId: kira });
    await vi.waitFor(() => expect(bia.told.said).toHaveLength(1));
    expect(bia.told.said[0]).toMatchObject({ content: { result: { formula: '1d20' } } });
  });

  it('forgets a deleted token and passes its turn', async () => {
    const { act, master, bia, kira, goblin, ask, orderOf } = await table();
    ask(master, { kind: 'add', tokenIds: [kira, goblin] });
    ask(master, { kind: 'set', tokenId: kira, initiative: 3 });
    ask(master, { kind: 'set', tokenId: goblin, initiative: 8 });
    ask(master, { kind: 'start' });
    await vi.waitFor(() => expect(bia.told.combat?.turn).toBe(goblin));
    await act('DELETE', `/tokens/${goblin}`);
    await vi.waitFor(() => expect(bia.told.combat).toMatchObject({ round: 1, turn: kira }));
    expect(orderOf(master)).toEqual([kira]);
    await act('DELETE', `/tokens/${kira}`);
    await vi.waitFor(() => expect(master.told.combat).toBeNull());
  });
});
