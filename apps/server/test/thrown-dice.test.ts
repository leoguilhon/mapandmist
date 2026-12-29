import { newSheet } from '@app/dnd5e';
import type { ChatMessage, CreatedItem, DiceThrow, RollContent } from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api } from './api.js';
import { table as openTable } from './scenes.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const THROWN: DiceThrow = {
  ...{ seed: 7, x: 0.4, y: 0.25, vx: -18.5, vy: 21, turned: 12.5, twist: -3 },
};

type Seat = Awaited<ReturnType<typeof sit>>;

/** A master and two players looking at a map without tokens. */
async function table() {
  const opened = await openTable(api, 'Bia', 'Caio');
  const [master, bia, caio] = opened.seats as [Seat, Seat, Seat];
  return { ...opened, master, bia, caio };
}

const roll = ({ room }: Seat, changes: object = {}) =>
  room.send('roll', {
    ...{ formula: '1d20 + 5', label: '', tokenId: null, mode: 'normal', to: 'everyone' },
    ...{ thrown: THROWN, ...changes },
  });
const formulaOf = ({ content }: ChatMessage) => (content as RollContent).result.formula;

/** Everything a seat heard of rolls once a last public one arrived. */
async function heardBy(seats: readonly Seat[], from: Seat): Promise<string[][]> {
  roll(from, { formula: '1d4', label: 'last' });
  const labels = ({ told }: Seat) => [
    ...told.said.map(({ content }) => (content as RollContent).label),
    ...told.thrown.map(({ message }) => (message.content as RollContent).label),
  ];
  for (const seat of seats) await vi.waitFor(() => expect(labels(seat)).toContain('last'));
  return seats.map((seat) => labels(seat).filter((label) => label !== 'last'));
}

describe('dice thrown by hand', () => {
  it('reach everyone with the roll of the server and the way they were thrown', async () => {
    const { id, players, master, bia, caio } = await table();
    roll(bia, { label: 'Queda' });
    for (const { told } of [master, bia, caio]) {
      await vi.waitFor(() => expect(told.thrown).toHaveLength(1));
      expect(told.thrown[0]).toEqual({ message: bia.told.thrown[0]!.message, thrown: THROWN });
      // Once: the roll does not come a second time without its dice.
      expect(told.said).toEqual([]);
    }
    const { message } = bia.told.thrown[0]!;
    expect(message).toMatchObject({ authorName: 'Bia', to: 'everyone' });
    expect(message.content).toMatchObject({ label: 'Queda', result: { formula: '1d20 + 5' } });

    // The history has the roll, and nothing of the hand.
    const later = await sit(api, players[1]!, id);
    await vi.waitFor(() => expect(later.told.chat?.everyone.messages).toEqual([message]));
  });

  it('take advantage and the numbers of a sheet from the server', async () => {
    const { id, gm, players, bia, caio } = await table();
    const sheet = { ...newSheet(), maxHitPoints: 9 };
    const made = await api.call<CreatedItem>('POST', `/campaigns/${id}/characters`, {
      body: { name: 'Kira', ownerId: players[0]!.id, sheet },
      cookie: gm.cookie,
    });
    const check = (what: object, mode: string) =>
      bia.room.send('check', {
        ...{ characterId: made.body.id, check: what, mode },
        ...{ to: 'everyone', thrown: THROWN },
      });
    check({ kind: 'initiative' }, 'advantage');
    check({ kind: 'ability', ability: 'strength' }, 'disadvantage');
    roll(bia, { formula: '1d20 + 1d4', mode: 'advantage' });
    await vi.waitFor(() => expect(caio.told.thrown).toHaveLength(3));
    expect(caio.told.thrown.map(({ message }) => formulaOf(message))).toEqual([
      '2d20kh1',
      '2d20kl1',
      '2d20kh1 + 1d4',
    ]);
    expect(caio.told.thrown[0]!.message.speaker).toBe('Kira');
  });

  it('never decide the number: the same throw rolls anything', async () => {
    const { bia } = await table();
    for (let count = 0; count < 15; count += 1) roll(bia, { formula: '1d100' });
    await vi.waitFor(() => expect(bia.told.thrown).toHaveLength(15));
    const totals = bia.told.thrown.map(
      ({ message }) => (message.content as RollContent).result.total,
    );
    expect(new Set(totals).size).toBeGreaterThan(3);
  });

  it('are refused when they say more than how they move, or move like nothing can', async () => {
    const { bia } = await table();
    for (const wrong of [
      { ...THROWN, value: 20 },
      { ...THROWN, vx: 46 },
      { ...THROWN, x: 1.2 },
      { ...THROWN, turned: Number.NaN },
      { ...THROWN, twist: Number.POSITIVE_INFINITY },
      { ...THROWN, seed: 0.5 },
      { seed: 1 },
    ]) {
      roll(bia, { thrown: wrong, label: 'wrong' });
    }
    expect(await heardBy([bia], bia)).toEqual([[]]);
  });

  it('are only rolled when there are too many, or no such die', async () => {
    const { bia, caio } = await table();
    roll(bia, { formula: '13d6' });
    roll(bia, { formula: '1d3' });
    roll(bia, { thrown: undefined });
    await vi.waitFor(() => expect(caio.told.said).toHaveLength(3));
    expect(caio.told.said.map(formulaOf)).toEqual(['13d6', '1d3', '1d20 + 5']);
    expect(caio.told.thrown).toEqual([]);
  });
});

describe('secret dice', () => {
  it('are seen by nobody who may not read the roll', async () => {
    const { players, master, bia, caio } = await table();
    roll(master, { label: 'only the master', to: 'gm' });
    roll(master, { label: 'for Bia', to: players[0]!.id });
    roll(bia, { label: 'from Bia to the master', to: 'gm' });
    await vi.waitFor(() => expect(master.told.thrown).toHaveLength(3));
    const [heardMaster, heardBia, heardCaio] = await heardBy([master, bia, caio], master);
    expect(heardMaster!.toSorted()).toEqual([
      'for Bia',
      'from Bia to the master',
      'only the master',
    ]);
    expect(heardBia!.toSorted()).toEqual(['for Bia', 'from Bia to the master']);
    expect(heardCaio).toEqual([]);
  });

  it('stay with the master for a token the players do not see', async () => {
    const { id, gm, sceneId, act, drawFog, master, bia, caio } = await table();
    const place = async (hidden: boolean) => {
      const made = await api.call<CreatedItem>(
        'POST',
        `/campaigns/${id}/scenes/${sceneId}/creatures`,
        { body: { creatureId: 'goblin', hidden, x: 4, y: 4 }, cookie: gm.cookie },
      );
      expect(made.status).toBe(201);
      return made.body.id;
    };
    const spy = await place(true);
    const goblin = await place(false);
    await vi.waitFor(() => expect(master.told.board?.tokens).toHaveLength(2));
    roll(master, { label: 'hidden', tokenId: spy });
    roll(master, { label: 'in sight', tokenId: goblin });
    await vi.waitFor(() => expect(bia.told.thrown).toHaveLength(1));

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
    roll(master, { label: 'in the fog', tokenId: goblin });
    await vi.waitFor(() => expect(master.told.thrown).toHaveLength(3));
    expect(master.told.thrown.map(({ message }) => message.to)).toEqual(['gm', 'everyone', 'gm']);
    expect(await heardBy([bia, caio], master)).toEqual([['in sight'], ['in sight']]);
  });
});
