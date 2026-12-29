import type { Server } from 'node:http';
import { matchMaker } from '@colyseus/core';
import { WebSocketTransport } from '@colyseus/ws-transport';
import { Inject, Injectable, type OnModuleDestroy } from '@nestjs/common';
import { TABLE_ROLE_CHANGED, TABLE_ROOM, type TableSeat } from '@app/shared';
import { AuthService } from '../auth/auth.service.js';
import { languageOf } from '../auth/language-of.js';
import { BoardStore } from '../boards/board-store.js';
import { LootStore } from '../boards/loot-store.js';
import { roleIn } from '../campaigns/access.js';
import { CharacterStore } from '../characters/character-store.js';
import { ChatStore } from '../chat/chat-store.js';
import { CreatureStore } from '../creatures/creature-store.js';
import { ItemStore } from '../items/item-store.js';
import { PictureStore } from '../pictures/picture-store.js';
import { DATABASE, type Database } from '../store/database.js';
import { StoryStore } from '../story/story-store.js';
import { openTable, TableRoom, type TableOptions } from './table-room.js';

/**
 * Live tables over WebSockets. Colyseus shares the API's HTTP server for its
 * connections, but its own matchmaking routes are not mounted: the API reserves
 * seats, for people of the campaign only.
 */
@Injectable()
export class TableRooms implements OnModuleDestroy {
  private transport: WebSocketTransport | undefined;

  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(AuthService) private readonly auth: AuthService,
    @Inject(BoardStore) private readonly boards: BoardStore,
    @Inject(LootStore) private readonly loot: LootStore,
    @Inject(CharacterStore) private readonly characters: CharacterStore,
    @Inject(CreatureStore) private readonly creatures: CreatureStore,
    @Inject(ItemStore) private readonly items: ItemStore,
    @Inject(PictureStore) private readonly pictures: PictureStore,
    @Inject(ChatStore) private readonly chat: ChatStore,
    @Inject(StoryStore) private readonly story: StoryStore,
  ) {}

  async open(server: Server): Promise<void> {
    TableRoom.services = {
      findMember: async (token, campaignId) => {
        const user = await this.auth.userForToken(token);
        if (!user) return undefined;
        const role = await roleIn(this.db, user.id, campaignId);
        if (!role) return undefined;
        return {
          userId: user.id,
          name: user.displayName,
          role,
          language: languageOf(user),
        };
      },
      boards: this.boards,
      loot: this.loot,
      characters: this.characters,
      creatures: this.creatures,
      items: this.items,
      pictures: this.pictures,
      chat: this.chat,
      story: this.story,
    };
    this.transport = new WebSocketTransport({ server });
    await matchMaker.setup();
    matchMaker.defineRoomType(TABLE_ROOM, TableRoom).filterBy(['campaignId']);
    await matchMaker.accept();
  }

  async onModuleDestroy(): Promise<void> {
    if (!this.transport) return;
    await matchMaker.gracefullyShutdown().catch(() => undefined);
    this.transport.shutdown();
  }

  /** `viewing` is the scene a game master looks at by themself. */
  async reserveSeat(campaignId: string, viewing: string | null): Promise<TableSeat> {
    const options: TableOptions = { campaignId, viewing };
    const seat = await matchMaker.joinOrCreate(TABLE_ROOM, options);
    if (!seat.processId) throw new Error('The seat has no server process.');
    const { name, roomId, sessionId, processId } = seat;
    return { name, roomId, sessionId, processId };
  }

  /** Whether the group of a campaign is there: its game master and a player. */
  isLive(campaignId: string): boolean {
    return openTable(campaignId)?.hasGroup() ?? false;
  }

  /** Everyone at the table asks for the campaign again. */
  announceChange(campaignId: string): void {
    openTable(campaignId)?.tell('changed', null);
  }

  /** Scenes or tokens changed: everyone at the table gets their view again. */
  refreshBoard(campaignId: string): void {
    openTable(campaignId)?.refreshBoard();
  }

  /** A character was created, changed or deleted. */
  refreshCharacter(campaignId: string, characterId: string): void {
    openTable(campaignId)?.refreshCharacter(characterId);
  }

  /** Several characters may have changed hands. */
  refreshCharacters(campaignId: string): void {
    openTable(campaignId)?.refreshCharacters();
  }

  /** A creature was created, changed or deleted. */
  refreshCreature(campaignId: string, creatureId: string): void {
    openTable(campaignId)?.refreshCreature(creatureId);
  }

  /** An item of the campaign was created, changed or deleted. */
  refreshItem(campaignId: string, itemId: string): void {
    openTable(campaignId)?.refreshItem(itemId);
  }

  /** A creature or an item got or lost its picture; some are only for the game master. */
  refreshPictures(campaignId: string, areOpenToPlayers: boolean): void {
    openTable(campaignId)?.refreshPictures(areOpenToPlayers);
  }

  /** Pages were added, removed or put in another order. */
  refreshStory(campaignId: string): void {
    openTable(campaignId)?.refreshStory();
  }

  /** One page of the story changed. */
  refreshPage(campaignId: string, pageId: string): void {
    openTable(campaignId)?.refreshPage(pageId);
  }

  /** Disconnects someone the campaign is not open to anymore. */
  dismiss(campaignId: string, userId: string): void {
    openTable(campaignId)?.dismiss(userId);
  }

  /** Someone became or stopped being the game master: they connect again as what they are. */
  reseat(campaignId: string, userId: string): void {
    openTable(campaignId)?.dismiss(userId, TABLE_ROLE_CHANGED);
  }

  /** Disconnects everyone: the campaign no longer exists. */
  close(campaignId: string): void {
    openTable(campaignId)?.dismiss();
  }
}
