import { Controller, Get, Inject, Query, UseGuards } from '@nestjs/common';
import { CHAT_SIDES, type ChatPage } from '@app/shared';
import { z } from 'zod';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import { CampaignsService } from '../campaigns/campaigns.service.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { ChatStore } from './chat-store.js';

const Earlier = z.object({ side: z.enum(CHAT_SIDES), before: z.uuid() });

/** Earlier messages; the latest ones and new ones come through the table. */
@Controller('campaigns/:id/messages')
@UseGuards(SessionGuard)
export class ChatController {
  constructor(
    @Inject(ChatStore) private readonly chat: ChatStore,
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
  ) {}

  @Get()
  async earlier(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Query() query: unknown,
  ): Promise<ChatPage> {
    const role = await this.campaigns.requireMember(user.id, id);
    const { side, before } = parseBody(Earlier, query);
    return this.chat.page(id, { userId: user.id, role }, side, before);
  }
}
