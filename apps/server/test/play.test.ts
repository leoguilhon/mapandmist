import { randomUUID } from 'node:crypto';
import { newSheet, newState, type Attack } from '@app/dnd5e';
import {
  CHAT_PAGE,
  type Character,
  type CharacterInput,
  type ChatMessage,
  type ChatPage,
  type CreatedItem,
  type RollContent,
} from '@app/shared';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api, type Person } from './api.js';
import { sit } from './seat.js';

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

const SWORD: Attack = {
  id: randomUUID(),
  name: 'Espada longa',
  ability: 'strength',
  proficient: true,
  bonus: 0,
  damage: '1d8',
  addsAbility: true,
  damageType: 'cortante',
};
/** Strength +3 and proficiency +2. */
const SHEET = {
  ...newSheet(),
  abilities: { ...newSheet().abilities, strength: 16 },
  maxHitPoints: 12,
  attacks: [SWORD],
};

/** A campaign with everyone at the table and nothing said yet. */
async function table(...names: string[]) {
  const { gm, players, id, tableId } = await api.group(...names);
  const seats = await Promise.all([gm, ...players].map((person) => sit(api, person, id)));
  for (const { told } of seats) await vi.waitFor(() => expect(told.chat).toBeDefined());
  const send = (
    { cookie }: Person,
    method: string,
    path: string,
    body?: unknown,
  ): Promise<{ status: number; body: { error?: string } }> =>
    api.call(method, `/campaigns/${id}/characters${path}`, { body, cookie });
  /** A character of the given owner, created by the game master. */
  async function addCharacter(changes: Partial<CharacterInput> = {}): Promise<string> {
    const body = { name: 'Kira', ownerId: null, sheet: SHEET, ...changes };
    const reply = await api.call<CreatedItem>('POST', `/campaigns/${id}/characters`, {
      body,
      cookie: gm.cookie,
    });
    expect(reply.status).toBe(201);
    return reply.body.id;
  }
  return { gm, players, tableId, id, seats, send, addCharacter };
}

type Seat = Awaited<ReturnType<typeof sit>>;

const say = ({ room }: Seat, text: string, to = 'everyone') => room.send('say', { text, to });
const textOf = ({ content }: ChatMessage) => (content.kind === 'text' ? content.text : '');
const rollOf = (message: ChatMessage | undefined) => message?.content as RollContent;
const heard = ({ told }: Seat) => told.said.map(textOf);
const last = ({ told }: Seat) => told.said.at(-1);

describe('chat', () => {
  it('reaches everyone at the table, in order, with who said it', async () => {
    const { players, seats } = await table('Bia', 'Caio');
    say(seats[1]!, '  Abro a porta.  ');
    say(seats[1]!, 'Devagar.');
    for (const seat of seats) {
      await vi.waitFor(() => expect(heard(seat)).toEqual(['Abro a porta.', 'Devagar.']));
    }
    expect(last(seats[0]!)).toMatchObject({
      authorId: players[0]!.id,
      authorName: 'Bia',
      speaker: null,
      to: 'everyone',
    });
  });

  it('keeps private messages from everyone they are not for', async () => {
    const { gm, players, id, seats } = await table('Bia', 'Caio');
    const [master, bia, caio] = seats as [Seat, Seat, Seat];
    say(bia, 'Escondo o anel.', 'gm');
    say(master, 'Há um dragão adiante.', 'gm');
    say(master, 'Você ouve passos.', players[1]!.id);
    say(master, 'Fim.');

    await vi.waitFor(() => expect(heard(master)).toHaveLength(4));
    await vi.waitFor(() => expect(heard(bia)).toEqual(['Escondo o anel.', 'Fim.']));
    await vi.waitFor(() => expect(heard(caio)).toEqual(['Você ouve passos.', 'Fim.']));

    // The history follows the same rule, both at the table and from the API.
    const histories = [
      [gm, ['Escondo o anel.', 'Há um dragão adiante.', 'Você ouve passos.']],
      [players[0]!, ['Escondo o anel.']],
      [players[1]!, ['Você ouve passos.']],
    ] as const;
    for (const [person, expected] of histories) {
      const { told } = await sit(api, person, id);
      await vi.waitFor(() => expect(told.chat).toBeDefined());
      for (const [side, texts] of [
        ['everyone', ['Fim.']],
        ['private', expected],
      ] as const) {
        expect(told.chat![side].messages.map(textOf)).toEqual(texts);
        const path = `/campaigns/${id}/messages?side=${side}&before=ffffffff-ffff-7fff-bfff-ffffffffffff`;
        const page = await api.call<ChatPage>('GET', path, { cookie: person.cookie });
        expect(page.body.messages.map(textOf)).toEqual(texts);
      }
    }
  });

  it('lets only the game master write to one player, who must be in the campaign', async () => {
    const { players, seats } = await table('Bia', 'Caio');
    const [master, bia] = seats as [Seat, Seat];
    say(bia, 'Psiu.', players[1]!.id);
    await vi.waitFor(() => expect(bia.told.refused).toEqual(['game-master-only']));
    say(master, 'Psiu.', randomUUID());
    await vi.waitFor(() => expect(master.told.refused).toEqual(['not-found']));
    say(master, 'Fim.');
    for (const seat of seats) await vi.waitFor(() => expect(heard(seat)).toEqual(['Fim.']));
  });

  it('drops what is not a message and slows down who writes too much', async () => {
    const { seats } = await table('Bia');
    const [master, bia] = seats as [Seat, Seat];
    say(bia, '   ');
    say(bia, 'x'.repeat(1001));
    bia.room.send('say', { text: 'oi', to: 'everyone', authorName: 'Mestre' });
    bia.room.send('roll', {
      formula: '999d999',
      label: '',
      tokenId: null,
      mode: 'normal',
      to: 'everyone',
    });
    for (let count = 1; count <= 22; count += 1) say(bia, `${count}`);
    await vi.waitFor(() =>
      expect(bia.told.refused).toEqual(['too-many-messages', 'too-many-messages']),
    );
    expect(heard(master)).toHaveLength(20);
    say(master, 'Calma.');
    await vi.waitFor(() => expect(heard(bia).at(-1)).toBe('Calma.'));
  });

  it('serves earlier messages page by page, only to the campaign', async () => {
    const { gm, players, id } = await api.group('Bia');
    await api.database.chatMessage.createMany({
      data: Array.from({ length: CHAT_PAGE + 5 }, (_, index) => ({
        // Version 7 ids grow with time; these stand for messages a second apart.
        id: `0190${index.toString(16).padStart(4, '0')}-0000-7000-8000-000000000000`,
        campaignId: id,
        authorId: gm.id,
        authorName: 'Mestre',
        private: false,
        content: { kind: 'text', text: `${index}` },
      })),
    });
    await api.database.chatMessage.create({
      data: {
        id: '01900000-0000-7000-8000-000000000001',
        ...{ campaignId: id, authorId: gm.id, authorName: 'Mestre' },
        ...{ private: true, recipientId: players[0]!.id },
        content: { kind: 'text', text: 'Só para você' },
      },
    });
    const { told } = await sit(api, players[0]!, id);
    await vi.waitFor(() => expect(told.chat).toBeDefined());
    const { everyone } = told.chat!;
    expect(everyone.more).toBe(true);
    expect(everyone.messages.map(textOf)).toEqual(
      Array.from({ length: CHAT_PAGE }, (_, index) => `${index + 5}`),
    );
    // Older than all of them, and still there without asking for more.
    expect(told.chat!.private).toMatchObject({ more: false, messages: [{ to: players[0]!.id }] });
    const path = `/campaigns/${id}/messages?side=everyone&before=${everyone.messages[0]!.id}`;
    const earlier = await api.call<ChatPage>('GET', path, { cookie: players[0]!.cookie });
    expect(earlier.body.more).toBe(false);
    expect(earlier.body.messages.map(textOf)).toEqual(['0', '1', '2', '3', '4']);

    const stranger = await api.signUp('Estranho');
    expect((await api.call('GET', path, { cookie: stranger.cookie })).status).toBe(404);
    expect((await api.call('GET', path)).status).toBe(401);
    for (const query of ['side=everyone&before=1', path.replace(/.*side=everyone&/, '')]) {
      const wrong = `/campaigns/${id}/messages?${query}`;
      expect((await api.call('GET', wrong, { cookie: gm.cookie })).status).toBe(400);
    }
  });
});

describe('rolls', () => {
  const roll = ({ room }: Seat, changes = {}) =>
    room.send('roll', {
      formula: '2d6+3',
      label: '',
      tokenId: null,
      mode: 'normal',
      to: 'everyone',
      ...changes,
    });

  it('are made on the server and shown the same to everyone', async () => {
    const { seats } = await table('Bia');
    const [master, bia] = seats as [Seat, Seat];
    roll(bia, { label: 'Queda' });
    await vi.waitFor(() => expect(master.told.said).toHaveLength(1));
    await vi.waitFor(() => expect(bia.told.said).toEqual(master.told.said));
    const { label, check, result } = rollOf(last(master));
    expect({ label, check, formula: result.formula }).toEqual({
      label: 'Queda',
      check: null,
      formula: '2d6 + 3',
    });
    const [dice] = result.terms;
    const values = dice?.kind === 'dice' ? dice.dice.map(({ value }) => value) : [];
    expect(values).toHaveLength(2);
    for (const value of values) expect(value >= 1 && value <= 6).toBe(true);
    expect(result.total).toBe(values[0]! + values[1]! + 3);
  });

  it('can be secret, and use advantage', async () => {
    const { seats } = await table('Bia');
    const [master, bia] = seats as [Seat, Seat];
    roll(master, { formula: '1d20', mode: 'advantage', to: 'gm' });
    await vi.waitFor(() => expect(master.told.said).toHaveLength(1));
    expect(rollOf(last(master)).result.formula).toBe('2d20kh1');
    roll(bia, { formula: 'd20', to: 'gm' });
    await vi.waitFor(() => expect(master.told.said).toHaveLength(2));
    await vi.waitFor(() => expect(bia.told.said).toHaveLength(1));
    expect(last(bia)).toEqual(last(master));
  });

  it('take the numbers of a sheet from the server', async () => {
    const { players, seats, addCharacter } = await table('Bia', 'Caio');
    const [master, bia, caio] = seats as [Seat, Seat, Seat];
    const characterId = await addCharacter({ ownerId: players[0]!.id });
    const check = (seat: Seat, what: object, mode = 'normal') =>
      seat.room.send('check', { characterId, check: what, mode, to: 'everyone' });

    check(bia, { kind: 'attack', attackId: SWORD.id }, 'advantage');
    check(bia, { kind: 'damage', attackId: SWORD.id, critical: true, versatile: false });
    check(master, { kind: 'save', ability: 'strength' });
    await vi.waitFor(() => expect(caio.told.said).toHaveLength(3));
    expect(caio.told.said.map((message) => rollOf(message).result.formula)).toEqual([
      '2d20kh1 + 5',
      '2d8 + 3',
      '1d20 + 3',
    ]);
    expect(caio.told.said[1]).toMatchObject({
      speaker: 'Kira',
      authorName: 'Bia',
      content: { label: 'Espada longa', note: 'cortante' },
    });

    // Someone else's sheet, or an attack it does not have.
    check(caio, { kind: 'initiative' });
    await vi.waitFor(() => expect(caio.told.refused).toEqual(['not-found']));
    check(bia, { kind: 'attack', attackId: randomUUID() });
    await vi.waitFor(() => expect(bia.told.refused).toEqual(['not-found']));
    expect(master.told.said).toHaveLength(3);
  });
});

describe('characters', () => {
  const names = (list: readonly Character[] | undefined) => list?.map(({ name }) => name);

  it('are seen only by their owner and the game master', async () => {
    const { players, id, gm, seats, addCharacter } = await table('Bia', 'Caio');
    const [master, bia, caio] = seats as [Seat, Seat, Seat];
    const kira = await addCharacter({ ownerId: players[0]!.id });
    const ogre = await addCharacter({ name: 'Ogro' });
    await vi.waitFor(() => expect(master.told.sheets.map(({ id }) => id)).toEqual([kira, ogre]));
    await vi.waitFor(() => expect(bia.told.sheets.map(({ id }) => id)).toEqual([kira]));
    expect(bia.told.sheets[0]!.character).toEqual({
      id: kira,
      name: 'Kira',
      ownerId: players[0]!.id,
      offered: false,
      sheet: SHEET,
      state: newState(SHEET),
      portrait: null,
    });
    // What the others get says nothing about these characters, not even that they exist.
    say(master, 'Fim.');
    await vi.waitFor(() => expect(heard(caio)).toEqual(['Fim.']));
    expect(caio.told.sheets).toEqual([]);

    const lists = [
      [gm, ['Kira', 'Ogro']],
      [players[0]!, ['Kira']],
      [players[1]!, []],
    ] as const;
    for (const [person, expected] of lists) {
      const { told } = await sit(api, person, id);
      await vi.waitFor(() => expect(names(told.characters)).toEqual(expected));
    }
  });

  it('are changed by their owner and the game master, and by nobody else', async () => {
    const { gm, players, seats, send, addCharacter } = await table('Bia', 'Caio');
    const [bia, caio] = players as [Person, Person];
    const id = await addCharacter({ ownerId: bia.id });
    const input = { name: 'Kira', ownerId: bia.id, sheet: SHEET };
    const hurt = { kind: 'damage', amount: 5 };

    for (const [method, path, body] of [
      ['PUT', `/${id}`, { ...input, ownerId: caio.id }],
      ['POST', `/${id}/hit-points`, hurt],
      ['DELETE', `/${id}`, undefined],
    ] as const) {
      expect((await send(caio, method, path, body)).status).toBe(404);
    }

    expect((await send(bia, 'POST', `/${id}/hit-points`, hurt)).status).toBe(204);
    expect((await send(gm, 'POST', `/${id}/hit-points`, hurt)).status).toBe(204);
    const { told } = seats[1]!;
    const state = () => told.sheets.at(-1)?.character?.state;
    await vi.waitFor(() => expect(state()).toEqual({ ...newState(SHEET), hitPoints: 2 }));
    // Editing the sheet does not heal.
    const renamed = { ...input, name: 'Kira Valen' };
    expect((await send(bia, 'PUT', `/${id}`, renamed)).status).toBe(204);
    await vi.waitFor(() => expect(told.sheets.at(-1)?.character?.name).toBe('Kira Valen'));
    expect(state()).toEqual({ ...newState(SHEET), hitPoints: 2 });

    expect((await send(bia, 'DELETE', `/${id}`)).status).toBe(204);
    await vi.waitFor(() => expect(told.sheets.at(-1)).toEqual({ id, character: null }));
    expect((await send(bia, 'DELETE', `/${id}`)).status).toBe(404);
  });

  it('count every change of hit points made at the same moment', async () => {
    const { gm, players, seats, send, addCharacter } = await table('Bia');
    const id = await addCharacter({ ownerId: players[0]!.id });
    const hurt = { kind: 'damage', amount: 1 };
    await Promise.all(
      [gm, players[0]!, gm, players[0]!, gm].map((person) =>
        send(person, 'POST', `/${id}/hit-points`, hurt),
      ),
    );
    await vi.waitFor(() =>
      expect(seats[0]!.told.sheets.at(-1)?.character?.state.hitPoints).toBe(7),
    );
  });

  it('belong to their player, and only the game master hands them over', async () => {
    const { gm, players, seats, send } = await table('Bia', 'Caio');
    const [bia, caio] = players as [Person, Person];
    const input = { name: 'Kira', ownerId: bia.id, sheet: SHEET };
    expect((await send(bia, 'POST', '', input)).status).toBe(201);
    for (const ownerId of [caio.id, null]) {
      const reply = await send(bia, 'POST', '', { ...input, ownerId });
      expect(reply).toMatchObject({ status: 403, body: { error: 'game-master-only' } });
    }
    const invalid = [
      { ...input, ownerId: randomUUID() },
      { ...input, sheet: { ...SHEET, level: 0 } },
      { ...input, state: { ...newState(SHEET), hitPoints: 999 } },
    ];
    for (const body of invalid) expect((await send(gm, 'POST', '', body)).status).toBe(400);

    await vi.waitFor(() => expect(seats[1]!.told.sheets).toHaveLength(1));
    const { id } = seats[1]!.told.sheets[0]!;
    expect((await send(gm, 'PUT', `/${id}`, { ...input, ownerId: caio.id })).status).toBe(204);
    await vi.waitFor(() => expect(seats[1]!.told.sheets.at(-1)?.character).toBeNull());
    await vi.waitFor(() => expect(seats[2]!.told.sheets.at(-1)?.character?.name).toBe('Kira'));
  });

  it('stay with the game master when their player is removed', async () => {
    const { gm, players, id, tableId } = await api.group('Bia');
    const [bia] = players;
    const body = { name: 'Kira', ownerId: bia!.id, sheet: SHEET };
    await api.call('POST', `/campaigns/${id}/characters`, { body, cookie: gm.cookie });
    // The player came first: whoever is after them must not be forgotten when they go.
    await sit(api, bia!, id);
    const { told } = await sit(api, gm, id);
    await vi.waitFor(() => expect(told.characters).toMatchObject([{ ownerId: bia!.id }]));
    await api.call('DELETE', `/tables/${tableId}/members/${bia!.id}`, { cookie: gm.cookie });
    await vi.waitFor(() =>
      expect(told.characters).toMatchObject([{ name: 'Kira', ownerId: null }]),
    );
  });
});
