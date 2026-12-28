import { Inject, Injectable } from '@nestjs/common';
import { CHAT_PAGE, type ChatMessage, type ChatPage } from '@app/shared';
import type { Viewer } from '../characters/character-store.js';
import type { ChatMessage as MessageRow, Prisma } from '../generated/prisma/client.js';
import { DATABASE, type Database } from '../store/database.js';

/** The game master reads everything; the others what is for everyone, theirs or for them. */
export function mayRead({ userId, role }: Viewer, { to, authorId }: ChatMessage): boolean {
  return role === 'gm' || to === 'everyone' || to === userId || authorId === userId;
}

/** The same rule as `mayRead`, for the database. */
function readableBy({ userId, role }: Viewer): Prisma.ChatMessageWhereInput {
  if (role === 'gm') return {};
  return { OR: [{ private: false }, { recipientId: userId }, { authorId: userId }] };
}

function messageOf(row: MessageRow): ChatMessage {
  return {
    id: row.id,
    at: row.createdAt.toISOString(),
    authorId: row.authorId,
    authorName: row.authorName,
    speaker: row.speaker,
    to: row.private ? (row.recipientId ?? 'gm') : 'everyone',
    content: row.content as unknown as ChatMessage['content'],
  };
}

/** The chat log of the campaigns. */
@Injectable()
export class ChatStore {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  /** The latest messages this person may read, or the ones before a message. */
  async page(campaignId: string, viewer: Viewer, before?: string): Promise<ChatPage> {
    const rows = await this.db.chatMessage.findMany({
      where: { campaignId, ...(before ? { id: { lt: before } } : {}), ...readableBy(viewer) },
      orderBy: { id: 'desc' },
      take: CHAT_PAGE + 1,
    });
    return {
      messages: rows.slice(0, CHAT_PAGE).reverse().map(messageOf),
      more: rows.length > CHAT_PAGE,
    };
  }

  async record(
    campaignId: string,
    author: { readonly userId: string; readonly name: string },
    { to, speaker, content }: Pick<ChatMessage, 'to' | 'speaker' | 'content'>,
  ): Promise<ChatMessage> {
    const row = await this.db.chatMessage.create({
      data: {
        campaignId,
        authorId: author.userId,
        authorName: author.name,
        speaker,
        private: to !== 'everyone',
        recipientId: to === 'everyone' || to === 'gm' ? null : to,
        content: content as unknown as Prisma.InputJsonObject,
      },
    });
    return messageOf(row);
  }

  async isMember(campaignId: string, userId: string): Promise<boolean> {
    const count = await this.db.campaignMember.count({ where: { campaignId, userId } });
    return count > 0;
  }
}
