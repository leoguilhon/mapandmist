import { isDeepStrictEqual } from 'node:util';
import { randomInt } from 'node:crypto';
import { canThrow, parseFormula, rolledDice, rollFormula, type Formula } from '@app/dice';
import {
  abilityModifier,
  castingNumbers,
  checkFormula,
  findAttack,
  findSpell,
  hasCoins,
  initiativeFormula,
  initiativeModifier,
  kitOf,
  spendSlot,
  takesMode,
  withMode,
  type Health,
  type Language,
  type RollMode,
} from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import {
  CastMessage,
  CheckMessage,
  CombatMessage,
  DropMessage,
  areBeside,
  HealthMessage,
  isInFog,
  keepOnMap,
  MoveMessage,
  OpenMessage,
  RollMessage,
  SayMessage,
  ShareMessage,
  TABLE_CLOSED,
  TABLE_REQUESTS_PER_SECOND,
  TakeMessage,
  TOKENS_MAX,
  ViewMessage,
  type Audience,
  type CampaignRole,
  type Character,
  type ChatMessage,
  type DiceThrow,
  type DropContent,
  type ErrorCode,
  type GiveContent,
  type Hero,
  type PartyMember,
  type Scene,
  type TableMessages,
  type TableRequests,
  type TakeContent,
  type Token,
} from '@app/shared';
import { Room, ServerError, type AuthContext, type Client } from '@colyseus/core';
import type { z } from 'zod';
import { AttemptLimiter } from '../auth/rate-limit.js';
import { sessionTokenFrom } from '../auth/session-tokens.js';
import type { BoardStore, StoredScene, StoredScenes } from '../boards/board-store.js';
import { freeSpot, type Spot } from '../boards/free-spot.js';
import type { Handover, LootStore } from '../boards/loot-store.js';
import { mayOpen, type CharacterStore } from '../characters/character-store.js';
import { mayRead, type ChatStore } from '../chat/chat-store.js';
import type { CreatureStore } from '../creatures/creature-store.js';
import type { ItemStore } from '../items/item-store.js';
import { picturesFor, type PictureStore } from '../pictures/picture-store.js';
import type { StoryStore } from '../story/story-store.js';
import {
  addTokens,
  changeFighter,
  nextTurn,
  previousTurn,
  removeToken,
  seenBy,
  startFight,
  type Fight,
} from '../combat/fight.js';
import { TaskQueue } from './task-queue.js';

export interface TableOptions {
  readonly campaignId: string;
  readonly viewing: string | null;
}

export interface Member {
  readonly userId: string;
  readonly name: string;
  readonly role: CampaignRole;
  /** What their spells and items are called in, also in the chat. */
  readonly language: Language;
}

/** What tables need from the rest of the server. */
export interface TableServices {
  /** The user of a session token, only when they take part in the campaign. */
  findMember(token: string | undefined, campaignId: string): Promise<Member | undefined>;
  readonly boards: BoardStore;
  readonly loot: LootStore;
  readonly characters: CharacterStore;
  readonly creatures: CreatureStore;
  readonly items: ItemStore;
  readonly pictures: PictureStore;
  readonly chat: ChatStore;
  readonly story: StoryStore;
}

/** One connection to the table. */
interface Seat extends Member {
  /** The scene a game master looks at by themself; null follows the players. */
  viewing: string | null;
  /** The token being dragged, whose position is not saved yet. */
  dragging: string | null;
  /** The tokens this connection has on screen. */
  tokens: Set<string>;
  /** The characters this connection has on screen. */
  characters: Set<string>;
}

type NewMessage = Pick<ChatMessage, 'content'> & {
  readonly speaker?: string | null;
  /** How the dice of a roll left a hand, for its readers to watch; it is not kept. */
  readonly thrown?: DiceThrow | undefined;
};

/** A token as it is right now: moved and hurt without reading everything again. */
type LiveToken = Token & { x: number; y: number; health: Health | null; open: boolean | null };
type Tokens = ReadonlyMap<string, LiveToken>;

/** An item within reach. */
interface Reach {
  readonly scene: Scene;
  readonly tokens: Tokens;
  readonly token: LiveToken;
  /** What it lies in. */
  readonly container: LiveToken | undefined;
  /** The token of theirs that is beside it. */
  readonly hand: LiveToken | undefined;
}

/** What the room keeps of a scene someone looked at. */
interface OpenScene {
  /** In drawing order. */
  readonly tokens: Map<string, LiveToken>;
  fight: Fight | null;
}

/** Enough for the liveliest table; more is a stuck key or a script. */
const CHAT_LIMIT = 20;
const CHAT_WINDOW_MS = 10_000;

/** Every open table by campaign, so the API can tell people about changes. */
const openTables = new Map<string, TableRoom>();

export function openTable(campaignId: string): TableRoom | undefined {
  return openTables.get(campaignId);
}

/**
 * The live room of one campaign, open while anyone has the campaign on screen.
 * One person may be connected more than once, from several tabs or devices.
 *
 * The room keeps the scenes being looked at in memory and decides what each
 * person receives: hidden tokens, what the fog covers and scenes not shown yet
 * never leave the server for a player. Everything that reads or changes the board
 * waits its turn in one queue, so a reload from the database never undoes a move.
 * Chat, characters, creatures, items and the story have a queue of their own: they
 * never hold up a token being dragged.
 */
export class TableRoom extends Room {
  /** Set when the server starts, because Colyseus creates the rooms itself. */
  static services: TableServices;

  override maxMessagesPerSecond = TABLE_REQUESTS_PER_SECOND;

  private campaignId = '';
  private readonly seats = new Map<string, Seat>();
  private scenes: StoredScenes = { activeId: null, scenes: [] };
  private party: readonly PartyMember[] = [];
  private heroes: readonly Hero[] = [];
  private opened = new Map<string, OpenScene>();
  private readonly boardTasks = new TaskQueue();
  private readonly chatTasks = new TaskQueue();
  private readonly chatLimit = new AttemptLimiter(CHAT_LIMIT, CHAT_WINDOW_MS);

  override async onCreate({ campaignId }: TableOptions): Promise<void> {
    this.campaignId = campaignId;
    openTables.set(campaignId, this);
    this.handle('move', MoveMessage, this.boardTasks, (seat, client, move) =>
      this.move(seat, client, move),
    );
    this.handle('view', ViewMessage, this.boardTasks, (seat, client, view) =>
      this.view(seat, client, view),
    );
    this.handle('say', SayMessage, this.chatTasks, (seat, client, { text, to }) =>
      this.say(seat, client, to, { content: { kind: 'text', text } }),
    );
    this.handle('roll', RollMessage, this.chatTasks, (seat, client, roll) =>
      this.roll(seat, client, roll),
    );
    this.handle('check', CheckMessage, this.chatTasks, (seat, client, check) =>
      this.check(seat, client, check),
    );
    this.handle('cast', CastMessage, this.chatTasks, (seat, client, cast) =>
      this.cast(seat, client, cast),
    );
    this.handle('combat', CombatMessage, this.boardTasks, (seat, client, request) =>
      this.combat(seat, client, request),
    );
    this.handle('health', HealthMessage, this.boardTasks, (seat, client, request) =>
      this.changeHealth(seat, client, request),
    );
    this.handle('open', OpenMessage, this.boardTasks, (seat, client, request) =>
      this.openContainer(seat, client, request),
    );
    this.handle('take', TakeMessage, this.boardTasks, (seat, client, request) =>
      this.take(seat, client, request),
    );
    this.handle('drop', DropMessage, this.boardTasks, (seat, client, request) =>
      this.drop(seat, client, request),
    );
    this.handle('share', ShareMessage, this.chatTasks, (seat, client, request) =>
      this.share(seat, client, request),
    );
    const { boards, characters } = TableRoom.services;
    await Promise.all([
      this.boardTasks.add(async () => {
        this.scenes = await boards.scenes(campaignId);
      }),
      this.chatTasks.add(async () => {
        this.party = await characters.party(campaignId);
        this.heroes = await characters.heroes(campaignId);
      }),
    ]);
  }

  /** Checked again when connecting: a reserved seat alone proves nothing. */
  override async onAuth(_client: Client, _options: unknown, context: AuthContext): Promise<Member> {
    const token = sessionTokenFrom(context.headers.get('cookie'));
    const member = await TableRoom.services.findMember(token, this.campaignId);
    if (!member) throw new ServerError(TABLE_CLOSED, 'No place at this table.');
    return member;
  }

  override onJoin(client: Client, { viewing }: TableOptions, member: Member): void {
    this.seats.set(client.sessionId, {
      ...member,
      viewing,
      dragging: null,
      tokens: new Set(),
      characters: new Set(),
    });
    this.tell('online', this.online());
    void this.boardTasks.add(() => this.show(client));
    void this.chatTasks.add(async () => {
      await this.showCharacters(client);
      this.sendTo(client, 'party', this.party);
      this.sendTo(client, 'heroes', this.heroes);
      await this.showCreatures(client);
      await this.showItems(client);
      await this.showPictures(client);
      await this.showStory(client);
      this.sendTo(client, 'chat', await TableRoom.services.chat.latest(this.campaignId, member));
    });
  }

  override onLeave(client: Client): void {
    const seat = this.seats.get(client.sessionId);
    if (!seat) return;
    this.seats.delete(client.sessionId);
    this.tell('online', this.online());
    // Someone who left in the middle of a drag leaves the token where it was last seen.
    const { dragging } = seat;
    if (dragging) void this.boardTasks.add(() => this.savePosition(this.findToken(dragging)));
  }

  override async onDispose(): Promise<void> {
    if (openTables.get(this.campaignId) === this) openTables.delete(this.campaignId);
    await Promise.all([this.boardTasks.finished(), this.chatTasks.finished()]);
  }

  tell<Type extends keyof TableMessages>(type: Type, message: TableMessages[Type]): void {
    this.broadcast(type, message);
  }

  hasGroup(): boolean {
    const roles = new Set([...this.seats.values()].map(({ role }) => role));
    return roles.has('gm') && roles.has('player');
  }

  /** Reads the scenes and tokens again and sends everyone their view. */
  refreshBoard(): void {
    void this.boardTasks.add(async () => {
      const inTheAir = [...this.seats.values()]
        .map(({ dragging }) => (dragging ? this.findToken(dragging) : undefined))
        .filter((token) => token !== undefined);
      this.scenes = await TableRoom.services.boards.scenes(this.campaignId);
      this.opened = new Map();
      // A copy, here and wherever sending waits: someone may leave in the meantime, and then
      // the one after them would be left out.
      for (const client of [...this.clients]) await this.show(client);
      // Tokens being dragged stay in the hand that holds them.
      for (const { id, x, y } of inTheAir) {
        const token = this.findToken(id);
        if (!token) continue;
        Object.assign(token, { x, y });
        this.tellMoved(token);
      }
    });
  }

  /**
   * Sends a character to those who may open it, and takes it away from those who no
   * longer may. Others are not told: a player must not notice the game master at work.
   */
  refreshCharacter(id: string): void {
    void this.chatTasks.add(async () => {
      const character = await TableRoom.services.characters.find(this.campaignId, id);
      this.updateParty(id, character);
      await this.updateHeroes();
      for (const client of this.clients) {
        const seat = this.seats.get(client.sessionId);
        if (!seat) continue;
        if (character && mayOpen(seat, character)) {
          seat.characters.add(id);
          this.sendTo(client, 'character', { id, character });
        } else if (seat.characters.delete(id)) {
          this.sendTo(client, 'character', { id, character: null });
        }
      }
    });
  }

  /** Everyone knows the characters of the players, but hears nothing of what else changes. */
  private updateParty(id: string, character: Character | undefined): void {
    const name = character?.ownerId ? character.name : undefined;
    if (this.party.find((member) => member.id === id)?.name === name) return;
    const others = this.party.filter((member) => member.id !== id);
    this.party = name === undefined ? others : [...others, { id, name }];
    this.tell('party', this.party);
  }

  /** Nobody is told when what they know of the offered characters stays the same. */
  private async updateHeroes(): Promise<void> {
    const heroes = await TableRoom.services.characters.heroes(this.campaignId);
    if (isDeepStrictEqual(heroes, this.heroes)) return;
    this.heroes = heroes;
    this.tell('heroes', heroes);
  }

  /** Sends a creature to the game master, or tells them it is gone. */
  refreshCreature(id: string): void {
    void this.chatTasks.add(async () => {
      const creature = await TableRoom.services.creatures.find(this.campaignId, id);
      this.tellGameMaster('creature', { id, creature: creature ?? null });
    });
  }

  /** Sends an item to the game master, or tells them it is gone. */
  refreshItem(id: string): void {
    void this.chatTasks.add(async () => {
      const item = await TableRoom.services.items.find(this.campaignId, id);
      this.tellGameMaster('item', { id, item: item ?? null });
    });
  }

  /** Players are not told about what they do not see. */
  refreshPictures(areOpenToPlayers: boolean): void {
    void this.chatTasks.add(async () => {
      for (const client of [...this.clients]) {
        if (areOpenToPlayers || this.seats.get(client.sessionId)?.role === 'gm') {
          await this.showPictures(client);
        }
      }
    });
  }

  refreshStory(): void {
    void this.chatTasks.add(async () => {
      this.tellGameMaster('story', await TableRoom.services.story.list(this.campaignId));
    });
  }

  refreshPage(id: string): void {
    void this.chatTasks.add(async () => {
      const page = await TableRoom.services.story.find(this.campaignId, id);
      if (page) this.tellGameMaster('page', page);
    });
  }

  refreshCharacters(): void {
    void this.chatTasks.add(async () => {
      this.party = await TableRoom.services.characters.party(this.campaignId);
      this.tell('party', this.party);
      await this.updateHeroes();
      for (const client of [...this.clients]) await this.showCharacters(client);
    });
  }

  /** Closes every connection of one person, or of everyone. */
  dismiss(userId?: string, code = TABLE_CLOSED): void {
    for (const client of [...this.clients]) {
      if (userId === undefined || this.seats.get(client.sessionId)?.userId === userId) {
        client.leave(code);
      }
    }
  }

  private async move(seat: Seat, client: Client, { id, x, y, done }: MoveMessage): Promise<void> {
    const scene = this.sceneFor(seat)?.scene;
    if (!scene) return;
    const { tokens } = await this.open(scene);
    const token = tokens.get(id);
    if (!token || token.insideId || !sees(seat, scene, token, tokens)) return;
    if (seat.role !== 'gm' && token.ownerId !== seat.userId) {
      // Puts the token back on the screen of whoever tried.
      this.sendTo(client, 'moved', positionOf(token));
      return;
    }
    Object.assign(token, keepOnMap(scene, token.size, { x, y }));
    seat.dragging = done ? null : id;
    // The final position may differ from what was asked, so then the sender hears it too.
    this.tellMoved(token, done ? undefined : client);
    if (done) await this.savePosition(token);
  }

  private async view(seat: Seat, client: Client, { sceneId }: ViewMessage): Promise<void> {
    if (seat.role !== 'gm') return;
    seat.viewing = sceneId;
    await this.show(client);
  }

  private async roll(
    seat: Seat,
    client: Client,
    { formula, label, tokenId, mode, to, thrown }: RollMessage,
  ): Promise<void> {
    const parsed = parseFormula(formula);
    if (!parsed) return;
    if (tokenId && seat.role !== 'gm') return this.sendTo(client, 'refused', 'game-master-only');
    const token = tokenId ? await this.rollingToken(seat, tokenId) : undefined;
    if (tokenId && !token) return this.sendTo(client, 'refused', 'not-found');
    const applied: RollMode = takesMode(parsed) ? mode : 'normal';
    const result = roll(withMode(parsed, applied));
    // What the players do not see must not give itself away by rolling.
    await this.say(seat, client, to === 'everyone' && token?.isSecret ? 'gm' : to, {
      speaker: token?.name ?? null,
      content: { kind: 'roll', label, check: null, note: '', mode: applied, result },
      thrown,
    });
  }

  /** The token the game master rolls for, and whether it is unknown to the players. */
  private async rollingToken(seat: Seat, id: string) {
    const found: { readonly name: string; readonly isSecret: boolean }[] = [];
    await this.boardTasks.add(async () => {
      const scene = this.sceneFor(seat)?.scene;
      if (!scene) return;
      const { tokens } = await this.open(scene);
      const token = tokens.get(id);
      if (!token) return;
      found.push({ name: token.name, isSecret: this.isSecret(scene, token, tokens) });
    });
    return found[0];
  }

  private isSecret(scene: Scene, token: Token, tokens: Tokens): boolean {
    if (scene.id !== this.scenes.activeId || token.hidden) return true;
    if (token.insideId === null) return isInFog(scene, token);
    const container = tokens.get(token.insideId);
    return !container?.open || this.isSecret(scene, container, tokens);
  }

  /**
   * An item someone reaches for, or why they cannot: players see it and have a token of
   * theirs beside it, or beside what it lies in; the game master reaches everything.
   */
  private async reach(
    seat: Seat,
    tokenId: string,
    /** Whose token it must be, unless any will do. */
    characterId?: string,
  ): Promise<Reach | ErrorCode> {
    const scene = this.sceneFor(seat)?.scene;
    if (!scene) return 'not-found';
    const { tokens } = await this.open(scene);
    const token = tokens.get(tokenId);
    if (!token || token.takeable === null || !sees(seat, scene, token, tokens)) return 'not-found';
    const container = token.insideId === null ? undefined : tokens.get(token.insideId);
    const hand = [...tokens.values()].find(
      (other) =>
        other.ownerId === seat.userId &&
        (!characterId || (other.characterId ?? characterId) === characterId) &&
        areBeside(other, container ?? token),
    );
    if (seat.role !== 'gm' && !hand) return 'too-far';
    return { scene, tokens, token, container, hand };
  }

  /** Players open what the game master lets them; from then on everyone sees what is inside. */
  private async openContainer(
    seat: Seat,
    client: Client,
    { tokenId, open }: OpenMessage,
  ): Promise<void> {
    const reach = await this.reach(seat, tokenId);
    if (typeof reach === 'string') return this.sendTo(client, 'refused', reach);
    const { scene, tokens, token, hand } = reach;
    if (token.open === null) return this.sendTo(client, 'refused', 'not-found');
    if (token.open === open) return;
    const isGameMaster = seat.role === 'gm';
    if (!isGameMaster && !(open && token.takeable)) {
      return this.sendTo(client, 'refused', 'game-master-only');
    }
    token.open = open;
    await TableRoom.services.boards.setOpen(tokenId, open);
    this.refreshBoard();
    if (!open) return;
    const to = this.isSecret(scene, token, tokens) ? 'gm' : 'everyone';
    const speaker = isGameMaster ? null : (hand?.name ?? null);
    const content = { kind: 'open', name: token.name } as const;
    void this.chatTasks.add(() => this.publish(seat, to, { speaker, content }));
  }

  /**
   * Something goes from the map to a sheet, and its coins to all who share them. Players take
   * what they may, with a character of theirs beside it; the game master gives anything to
   * anyone.
   */
  private async take(
    seat: Seat,
    client: Client,
    { tokenId, characterId, part, among }: TakeMessage,
  ): Promise<void> {
    const refuse = (code: ErrorCode) => this.sendTo(client, 'refused', code);
    const reach = await this.reach(seat, tokenId, characterId);
    if (typeof reach === 'string') return refuse(reach);
    const { scene, tokens, token, container } = reach;
    const isGameMaster = seat.role === 'gm';
    if (part === 'item') {
      if (!isGameMaster && (!token.takeable || token.open !== null)) {
        return refuse('game-master-only');
      }
    } else if (token.open === null || !(token.open || isGameMaster)) return refuse('not-found');
    // What is still to be found stays there.
    const inside = [...tokens.values()].filter(
      (other) =>
        other.insideId === tokenId && !other.hidden && (isGameMaster || other.takeable === true),
    );
    const taken = part === 'item' ? [token] : part === 'contents' ? inside : [];
    const isSecret =
      this.isSecret(scene, token, tokens) || (part !== 'item' && token.open !== true);
    const receipt = await TableRoom.services.loot.take(
      ...([this.campaignId, seat] as const),
      { tokenIds: taken.map(({ id }) => id), ...(part !== 'item' && { purseId: tokenId }) },
      ...([characterId, among] as const),
    );
    if (typeof receipt === 'string') return refuse(receipt);
    const { character, sharers, share, coins } = receipt;
    for (const { id } of [character, ...sharers]) this.refreshCharacter(id);
    this.refreshBoard();
    const from = part === 'item' ? container : token;
    const content: TakeContent = {
      ...{ kind: 'take', names: taken.map(({ name }) => name) },
      ...(from && { from: from.name }),
      ...(hasCoins(coins) && { coins, ...(share && { share }) }),
    };
    void this.chatTasks.add(() =>
      this.publish(seat, isSecret ? 'gm' : 'everyone', { speaker: character.name, content }),
    );
  }

  /**
   * Something leaves a sheet: for the place on the map that was chosen, or a free one beside
   * the token of its character; for a chest or the like; or for another character. Players
   * reach what is beside their token, the game master everything.
   */
  private async drop(seat: Seat, client: Client, request: DropMessage): Promise<void> {
    const refuse = (code: ErrorCode) => this.sendTo(client, 'refused', code);
    const isGameMaster = seat.role === 'gm';
    const scene = this.sceneFor(seat)?.scene;
    if (!scene) return refuse('no-token');
    const { tokens } = await this.open(scene);
    const { characterId, to } = request;
    const theirs = [...tokens.values()].filter(
      (token) =>
        sees(seat, scene, token, tokens) &&
        // A player may have a token that stands for no sheet.
        (isGameMaster
          ? token.characterId === characterId
          : token.ownerId === seat.userId && (token.characterId ?? characterId) === characterId),
    );
    const at = to && 'x' in to ? to : null;
    const target = to && 'tokenId' in to ? tokens.get(to.tokenId) : undefined;
    if (to && !at && !(target && sees(seat, scene, target, tokens) && takesFrom(seat, target))) {
      return refuse('not-found');
    }
    const goal = target ?? (at && { ...at, size: 1 as const });
    const near = goal && theirs.find((token) => areBeside(token, goal));
    const hand = near ?? theirs.find((token) => token.characterId === characterId) ?? theirs[0];
    if (!hand) return refuse('no-token');
    if (goal && !near && !isGameMaster) return refuse('too-far');
    if (!target?.characterId && tokens.size >= TOKENS_MAX) return refuse('limit-reached');
    if (!this.chatLimit.attempt(seat.userId)) return refuse('too-many-messages');

    const { loot } = TableRoom.services;
    // What goes out of sight of the players is not told to them either.
    let isSecret = this.isSecret(scene, hand, tokens);
    let content: DropContent | GiveContent;
    let result: Handover | ErrorCode;
    if (target?.characterId) {
      isSecret ||= this.isSecret(scene, target, tokens);
      const receiverId = target.characterId;
      result = await loot.give(this.campaignId, seat, request, receiverId, seat.language);
      if (typeof result === 'string') return refuse(result);
      content = { kind: 'give', name: result.name, to: target.name };
      this.refreshCharacter(receiverId);
    } else {
      const spot = target ?? this.landingOf(seat, scene, tokens, hand, at);
      isSecret ||= target
        ? !target.open || this.isSecret(scene, target, tokens)
        : isGameMaster && isInFog(scene, { ...spot, size: 1 });
      result = await loot.drop(
        ...([this.campaignId, seat, request] as const),
        {
          ...{ sceneId: scene.id, insideId: target?.id ?? null, hidden: hand.hidden },
          ...keepOnMap(scene, 1, spot),
        },
        seat.language,
      );
      if (typeof result === 'string') return refuse(result);
      content = { kind: 'drop', name: result.name, ...(target && { into: target.name }) };
      this.refreshBoard();
    }
    this.refreshCharacter(characterId);
    const { speaker } = result;
    void this.chatTasks.add(() =>
      this.publish(seat, isSecret ? 'gm' : 'everyone', { speaker, content }),
    );
  }

  /** Where something lands that someone lets go of: where they chose, or beside their token. */
  private landingOf(
    { role }: Seat,
    scene: Scene,
    tokens: Tokens,
    hand: Token,
    chosen: Spot | null,
  ): Spot {
    const isCovered = (place: Spot) => isInFog(scene, { ...place, size: 1 });
    // A player who can see around them does not lose it in the fog.
    const isLost = chosen && role !== 'gm' && isCovered(chosen) && !isInFog(scene, hand);
    if (chosen && !isLost) return chosen;
    const onMap = [...tokens.values()].filter(({ insideId }) => insideId === null);
    return freeSpot(scene, 1, hand, onMap, (place) => !isCovered(place));
  }

  /** A character shares coins with others, which everyone hears. */
  private async share(
    seat: Seat,
    client: Client,
    { characterId, coins, among }: ShareMessage,
  ): Promise<void> {
    if (!(await this.maySay(seat, client, 'everyone'))) return;
    const { characters } = TableRoom.services;
    const receipt = await characters.shareCoins(this.campaignId, seat, characterId, coins, among);
    if (typeof receipt === 'string') return this.sendTo(client, 'refused', receipt);
    const { character, sharers, share } = receipt;
    // With nobody but themself.
    if (!share) return;
    for (const { id } of [character, ...sharers]) this.refreshCharacter(id);
    const content = { kind: 'share', coins, share } as const;
    await this.publish(seat, 'everyone', { speaker: character.name, content });
  }

  /** Changes the hit points of a creature; without any left it is out of the fight. */
  private async changeHealth(
    seat: Seat,
    client: Client,
    { tokenId, change }: HealthMessage,
  ): Promise<void> {
    if (seat.role !== 'gm') return this.sendTo(client, 'refused', 'game-master-only');
    const scene = this.sceneFor(seat)?.scene;
    const open = scene && (await this.open(scene));
    const token = open?.tokens.get(tokenId);
    const wasDown = token?.health?.hitPoints === 0;
    const health = token && (await TableRoom.services.boards.changeHealth(tokenId, change));
    if (!open || !token || !health) return this.sendTo(client, 'refused', 'not-found');
    token.health = health;
    for (const other of this.clients) {
      const reader = this.seats.get(other.sessionId);
      if (reader?.role === 'gm' && this.sceneFor(reader)?.scene.id === scene.id) {
        this.sendTo(other, 'token', { id: tokenId, token });
      }
    }
    const isDown = health.hitPoints === 0;
    const { fight } = open;
    if (fight && isDown !== wasDown && fight.combatants.some((one) => one.tokenId === tokenId)) {
      await this.setFight(scene, changeFighter(fight, tokenId, { defeated: isDown }));
    }
  }

  /** Changes the fight in the scene this person looks at. */
  private async combat(seat: Seat, client: Client, request: CombatMessage): Promise<void> {
    const scene = this.sceneFor(seat)?.scene;
    if (!scene) return;
    const { fight, tokens } = await this.open(scene);
    const mine = (tokenId: string | null) =>
      tokenId !== null && tokens.get(tokenId)?.ownerId === seat.userId;
    if (seat.role !== 'gm') {
      const waiting = fight?.combatants.some(
        ({ tokenId, initiative }) =>
          request.kind === 'roll' && tokenId === request.tokenId && initiative === null,
      );
      const allowed =
        (request.kind === 'roll' && waiting && mine(request.tokenId)) ||
        (request.kind === 'next' && mine(request.turn));
      if (!allowed) return this.sendTo(client, 'refused', 'game-master-only');
    }
    if (request.kind === 'add') {
      // Items do not fight.
      const known = request.tokenIds.filter((id) => tokens.get(id)?.takeable === null);
      if (known.length > 0) await this.setFight(scene, addTokens(fight, known));
      return;
    }
    if (!fight) return;
    switch (request.kind) {
      case 'remove':
        return this.setFight(scene, removeToken(fight, request.tokenId));
      case 'roll':
        return this.rollInitiative(seat, client, scene, request.tokenId);
      case 'set': {
        const { tokenId, initiative } = request;
        const rounded = initiative === null ? null : Math.round(initiative * 100) / 100;
        return this.setFight(scene, changeFighter(fight, tokenId, { initiative: rounded }));
      }
      case 'defeat': {
        const { tokenId, defeated } = request;
        return this.setFight(scene, changeFighter(fight, tokenId, { defeated }));
      }
      case 'start':
        return this.setFight(scene, startFight(fight));
      case 'next':
      case 'previous':
        if (fight.turn !== request.turn) return;
        return this.setFight(
          scene,
          request.kind === 'next' ? nextTurn(fight) : previousTurn(fight),
        );
      case 'end':
        return this.setFight(scene, null);
    }
  }

  /** Rolls for one token, or for all of the game master's that did not roll yet. */
  private async rollInitiative(
    seat: Seat,
    client: Client,
    scene: Scene,
    tokenId: string | null,
  ): Promise<void> {
    const open = await this.open(scene);
    let { fight } = open;
    const rolling = (fight?.combatants ?? [])
      .filter(({ initiative, ...fighter }) =>
        tokenId === null
          ? initiative === null && !open.tokens.get(fighter.tokenId)?.ownerId
          : fighter.tokenId === tokenId,
      )
      .map((fighter) => open.tokens.get(fighter.tokenId))
      .filter((token) => token !== undefined);
    if (!fight || rolling.length === 0) return;
    if (!this.chatLimit.attempt(seat.userId)) {
      return this.sendTo(client, 'refused', 'too-many-messages');
    }
    for (const token of rolling) {
      const modifier = await this.initiativeOf(token);
      const result = roll(initiativeFormula(modifier));
      fight = changeFighter(fight, token.id, { initiative: result.total, modifier });
      // What the game master rolls for their own creatures stays with them.
      const isPublic = token.ownerId !== null && !token.hidden;
      const message: NewMessage = {
        speaker: token.name,
        content: {
          kind: 'roll',
          label: '',
          check: { kind: 'initiative' },
          note: '',
          mode: 'normal',
          result,
        },
      };
      void this.chatTasks.add(() => this.publish(seat, isPublic ? 'everyone' : 'gm', message));
    }
    await this.setFight(scene, fight);
  }

  private async initiativeOf(token: Token): Promise<number> {
    const { characters, creatures } = TableRoom.services;
    const character =
      token.characterId && (await characters.find(this.campaignId, token.characterId));
    if (character) return initiativeModifier(character.sheet);
    const creature = token.creatureId && (await creatures.find(this.campaignId, token.creatureId));
    return creature ? abilityModifier(creature.statBlock, 'dexterity') : token.initiativeBonus;
  }

  /** An initiative rolled from a sheet counts for its tokens that wait for one. */
  private async takeInitiative(
    seat: Seat,
    characterId: string,
    rolled: { readonly initiative: number; readonly modifier: number },
  ): Promise<void> {
    const scene = this.sceneFor(seat)?.scene;
    if (!scene) return;
    const { fight, tokens } = await this.open(scene);
    const waiting = (fight?.combatants ?? []).filter(({ tokenId, initiative }) => {
      const token = tokens.get(tokenId);
      return (
        initiative === null &&
        token?.characterId === characterId &&
        (seat.role === 'gm' || token.ownerId === seat.userId)
      );
    });
    if (!fight || waiting.length === 0) return;
    await this.setFight(
      scene,
      waiting.reduce((next, { tokenId }) => changeFighter(next, tokenId, rolled), fight),
    );
  }

  /** Keeps the fight of a scene and shows it to everyone who looks at the scene. */
  private async setFight(scene: Scene, fight: Fight | null): Promise<void> {
    const open = await this.open(scene);
    if (fight === open.fight) return;
    open.fight = fight;
    await TableRoom.services.boards.saveFight(scene.id, fight);
    for (const client of this.clients) {
      const seat = this.seats.get(client.sessionId);
      if (seat && this.sceneFor(seat)?.scene.id === scene.id) {
        this.sendTo(client, 'combat', combatFor(seat, open));
      }
    }
  }

  /** Rolls something of a sheet, with the numbers it has here. */
  private async check(
    seat: Seat,
    client: Client,
    { characterId, check, mode, to, thrown }: CheckMessage,
  ): Promise<void> {
    const character = await TableRoom.services.characters.find(this.campaignId, characterId);
    const allowed = character && mayOpen(seat, character) ? character : undefined;
    const kit = allowed && kitOf(allowed.state, SRD_CATALOG[seat.language]);
    const formula = kit && checkFormula(allowed.sheet, kit, check, mode);
    if (!allowed || !formula) return this.sendTo(client, 'refused', 'not-found');
    const attack = 'attackId' in check ? findAttack(allowed.sheet, kit, check.attackId) : undefined;
    const spell = 'spellId' in check ? findSpell(kit, check.spellId)?.spell : undefined;
    const damageType = check.kind === 'damage' ? attack?.damageType : undefined;
    const spellRoll = check.kind === 'spell-roll' ? spell?.rolls[check.index] : undefined;
    const result = roll(formula);
    const said = await this.say(seat, client, to, {
      speaker: allowed.name,
      content: {
        kind: 'roll',
        label: attack?.name ?? spell?.name ?? '',
        check,
        note: damageType ?? spellRoll?.type ?? '',
        mode: takesMode(check) ? mode : 'normal',
        result,
      },
      thrown,
    });
    if (said && check.kind === 'initiative') {
      const modifier = initiativeModifier(allowed.sheet);
      void this.boardTasks.add(() =>
        this.takeInitiative(seat, characterId, { initiative: result.total, modifier }),
      );
    }
  }

  /** Tells the table about a spell and spends its slot, unless it needs none. */
  private async cast(
    seat: Seat,
    client: Client,
    { characterId, spellId, slot, to }: CastMessage,
  ): Promise<void> {
    const { characters } = TableRoom.services;
    const character = await characters.find(this.campaignId, characterId);
    const allowed = character && mayOpen(seat, character) ? character : undefined;
    const known = allowed?.state.spells.find(({ id }) => id === spellId);
    const kit = allowed && kitOf(allowed.state, SRD_CATALOG[seat.language]);
    const spell = kit && findSpell(kit, spellId)?.spell;
    if (!allowed || !known || !spell) return this.sendTo(client, 'refused', 'not-found');
    // A cantrip takes no slot, and nothing fits in a slot that is too small.
    if (slot !== null && (spell.level === 0 || slot < spell.level)) {
      return this.sendTo(client, 'refused', 'invalid-request');
    }
    if (!(await this.maySay(seat, client, to))) return;
    if (slot !== null) {
      const changed = await characters.change(
        this.campaignId,
        seat,
        characterId,
        ({ sheet, state }) => {
          const next = spendSlot(sheet, state, slot);
          return next ? { state: next } : 'no-spell-slot';
        },
      );
      if (typeof changed === 'string') return this.sendTo(client, 'refused', changed);
      this.refreshCharacter(characterId);
    }
    const numbers = castingNumbers(allowed.sheet);
    await this.publish(seat, to, {
      speaker: allowed.name,
      content: {
        kind: 'cast',
        name: spell.name,
        spell: known.spell,
        level: slot ?? spell.level,
        save: spell.save && numbers ? { ability: spell.save, dc: numbers.saveDc } : null,
      },
    });
  }

  /** Publishes a message when its author may send it; false when not. */
  private async say(
    seat: Seat,
    client: Client,
    to: Audience,
    message: NewMessage,
  ): Promise<boolean> {
    if (!(await this.maySay(seat, client, to))) return false;
    await this.publish(seat, to, message);
    return true;
  }

  /** Tells who tries when they may not. */
  private async maySay(seat: Seat, client: Client, to: Audience): Promise<boolean> {
    const refuse = (code: ErrorCode) => {
      this.sendTo(client, 'refused', code);
      return false;
    };
    if (!this.chatLimit.attempt(seat.userId)) return refuse('too-many-messages');
    const toPlayer = to !== 'everyone' && to !== 'gm';
    if (toPlayer && seat.role !== 'gm') return refuse('game-master-only');
    if (toPlayer && !(await TableRoom.services.chat.isMember(this.campaignId, to))) {
      return refuse('not-found');
    }
    return true;
  }

  /**
   * Keeps a message and sends it to those who may read it. The throw of a roll goes with it and
   * never by itself: whoever may not read the roll must not learn that there was one.
   */
  private async publish(
    seat: Seat,
    to: Audience,
    { content, speaker = null, thrown }: NewMessage,
  ): Promise<void> {
    const { chat } = TableRoom.services;
    const message = await chat.record(this.campaignId, seat, { to, speaker, content });
    const canBeSeen = content.kind === 'roll' && canThrow(rolledDice(content.result).map(sidesOf));
    for (const other of this.clients) {
      const reader = this.seats.get(other.sessionId);
      if (!reader || !mayRead(reader, message)) continue;
      if (thrown && canBeSeen) this.sendTo(other, 'thrown', { message, thrown });
      else this.sendTo(other, 'said', message);
    }
  }

  private async showCharacters(client: Client): Promise<void> {
    const seat = this.seats.get(client.sessionId);
    if (!seat) return;
    const characters = await TableRoom.services.characters.list(this.campaignId, seat);
    seat.characters = new Set(characters.map(({ id }) => id));
    this.sendTo(client, 'characters', characters);
  }

  private async showCreatures(client: Client): Promise<void> {
    if (this.seats.get(client.sessionId)?.role !== 'gm') return;
    const creatures = await TableRoom.services.creatures.list(this.campaignId);
    this.sendTo(client, 'creatures', creatures);
  }

  private async showItems(client: Client): Promise<void> {
    if (this.seats.get(client.sessionId)?.role !== 'gm') return;
    this.sendTo(client, 'items', await TableRoom.services.items.list(this.campaignId));
  }

  private async showPictures(client: Client): Promise<void> {
    const seat = this.seats.get(client.sessionId);
    if (!seat) return;
    const pictures = await TableRoom.services.pictures.list(this.campaignId);
    this.sendTo(client, 'pictures', picturesFor(seat.role, pictures));
  }

  private async showStory(client: Client): Promise<void> {
    if (this.seats.get(client.sessionId)?.role !== 'gm') return;
    this.sendTo(client, 'story', await TableRoom.services.story.list(this.campaignId));
  }

  /** Runs `task` in turn for every valid message of someone still seated. */
  private handle<Type extends keyof TableRequests>(
    type: Type,
    schema: z.ZodType<TableRequests[Type]>,
    queue: TaskQueue,
    task: (seat: Seat, client: Client, message: TableRequests[Type]) => Promise<unknown>,
  ): void {
    this.onMessage(type, (client, message: unknown) => {
      const parsed = schema.safeParse(message);
      if (!parsed.success) return;
      void queue.add(async () => {
        const seat = this.seats.get(client.sessionId);
        if (seat) await task(seat, client, parsed.data);
      });
    });
  }

  /** Sends one person everything they see now. */
  private async show(client: Client): Promise<void> {
    const seat = this.seats.get(client.sessionId);
    if (!seat) return;
    if (seat.role === 'gm') {
      const { activeId, scenes } = this.scenes;
      this.sendTo(client, 'scenes', {
        activeId,
        scenes: scenes.map(({ scene: { id, name, imageId } }) => ({ id, name, imageId })),
      });
    }
    const stored = this.sceneFor(seat);
    if (!stored) {
      seat.tokens = new Set();
      return this.sendTo(client, 'board', null);
    }
    const { scene, veilId } = stored;
    const open = await this.open(scene);
    const seen = [...open.tokens.values()].filter((token) => sees(seat, scene, token, open.tokens));
    seat.tokens = new Set(seen.map(({ id }) => id));
    this.sendTo(client, 'board', {
      // Players receive another picture, and nothing about where the fog is.
      scene: seat.role === 'gm' || !veilId ? scene : { ...scene, imageId: veilId, fog: null },
      tokens: seen.map((token) => tokenFor(seat, token)),
      combat: combatFor(seat, open),
    });
  }

  private sceneFor({ role, viewing }: Seat): StoredScene | undefined {
    const { activeId, scenes } = this.scenes;
    const find = (id: string | null) => scenes.find(({ scene }) => scene.id === id);
    if (role !== 'gm') return find(activeId);
    return find(viewing) ?? find(activeId) ?? scenes[0];
  }

  private async open({ id }: Scene): Promise<OpenScene> {
    const known = this.opened.get(id);
    if (known) return known;
    const { boards } = TableRoom.services;
    const [loaded, stored] = await Promise.all([boards.tokens(id), boards.fight(id)]);
    const tokens = new Map(loaded.map((token) => [token.id, { ...token }]));
    // Tokens that were deleted leave the fight.
    const fight = (stored?.combatants ?? [])
      .filter(({ tokenId }) => !tokens.has(tokenId))
      .reduce<Fight | null>((left, { tokenId }) => left && removeToken(left, tokenId), stored);
    if (fight !== stored) await boards.saveFight(id, fight);
    const open: OpenScene = { tokens, fight };
    this.opened.set(id, open);
    return open;
  }

  private findToken(id: string): LiveToken | undefined {
    for (const { tokens } of this.opened.values()) {
      const token = tokens.get(id);
      if (token) return token;
    }
    return undefined;
  }

  /**
   * Tells where a token is now; for some people that is in or out of the fog, and what it
   * holds with it.
   */
  private tellMoved(token: LiveToken, except?: Client): void {
    const { id } = token;
    for (const client of this.clients) {
      const seat = this.seats.get(client.sessionId);
      const scene = seat && this.sceneFor(seat)?.scene;
      const open = scene && this.opened.get(scene.id);
      if (!seat || !scene || !open?.tokens.has(id)) continue;
      const seen = sees(seat, scene, token, open.tokens);
      if (seen === seat.tokens.has(id)) {
        if (seen && client !== except) this.sendTo(client, 'moved', positionOf(token));
        continue;
      }
      const held = [...open.tokens.values()].filter(({ insideId }) => insideId === id);
      for (const one of [token, ...held]) {
        const isSeen = sees(seat, scene, one, open.tokens);
        if (isSeen === seat.tokens.has(one.id)) continue;
        if (isSeen) seat.tokens.add(one.id);
        else seat.tokens.delete(one.id);
        const known = isSeen ? tokenFor(seat, one) : null;
        this.sendTo(client, 'token', { id: one.id, token: known });
      }
      if (open.fight?.combatants.some(({ tokenId }) => tokenId === id)) {
        this.sendTo(client, 'combat', combatFor(seat, open));
      }
    }
  }

  private async savePosition(token: LiveToken | undefined): Promise<void> {
    if (token) await TableRoom.services.boards.savePosition(token.id, token.x, token.y);
  }

  private sendTo<Type extends keyof TableMessages>(
    client: Client,
    type: Type,
    message: TableMessages[Type],
  ): void {
    client.send(type, message);
  }

  /** The game master may be here from several tabs or devices. */
  private tellGameMaster<Type extends keyof TableMessages>(
    type: Type,
    message: TableMessages[Type],
  ): void {
    for (const client of this.clients) {
      if (this.seats.get(client.sessionId)?.role === 'gm') this.sendTo(client, type, message);
    }
  }

  private online(): string[] {
    return [...new Set([...this.seats.values()].map(({ userId }) => userId))];
  }
}

const sidesOf = ({ sides }: { readonly sides: number }) => sides;

/** Dice are rolled here, never by the people who hope for a number, however they throw them. */
function roll(formula: Formula) {
  return rollFormula(formula, (sides) => randomInt(1, sides + 1));
}

/**
 * Players see neither hidden tokens nor what is in the fog, except their own there. What lies
 * in something else they see while that is open.
 */
function sees(seat: Seat, scene: Scene, token: Token, tokens: Tokens): boolean {
  if (seat.role === 'gm') return true;
  if (token.hidden) return false;
  if (token.insideId === null) return token.ownerId === seat.userId || !isInFog(scene, token);
  const container = tokens.get(token.insideId);
  return container?.open === true && sees(seat, scene, container, tokens);
}

/**
 * Whether something can be handed to a token: one that holds others, which players must find
 * open, or one of a character, which for them is the one of a player.
 */
function takesFrom({ role }: Seat, { insideId, open, characterId, ownerId }: Token): boolean {
  if (insideId !== null) return false;
  if (role === 'gm') return open !== null || characterId !== null;
  return open === true || (characterId !== null && ownerId !== null);
}

/**
 * What the game master notes on a token stays with them, and so do coins out of sight. Of
 * the tokens that players play, everyone knows which character it is, to hand them something.
 */
function tokenFor({ role }: Seat, token: Token): Token {
  if (role === 'gm') return token;
  return {
    ...token,
    characterId: token.ownerId === null ? null : token.characterId,
    ...{ creatureId: null, health: null, initiativeBonus: 0, item: null },
    coins: token.open ? token.coins : null,
  };
}

/** The fight without those this person does not see. */
function combatFor(seat: Seat, { fight }: OpenScene): TableMessages['combat'] {
  return seenBy(fight, (tokenId) => seat.tokens.has(tokenId));
}

function positionOf({ id, x, y }: Token): TableMessages['moved'] {
  return { id, x, y };
}
