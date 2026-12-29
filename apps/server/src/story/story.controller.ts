import { Body, Controller, Delete, HttpCode, Inject, Post, Put, UseGuards } from '@nestjs/common';
import {
  ChapterNameInput,
  StoryOrderInput,
  StoryPageInput,
  StoryPlaceInput,
  type CreatedItem,
} from '@app/shared';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import { CampaignsService } from '../campaigns/campaigns.service.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { StoryService } from './story.service.js';

/** Changes to the story; only for the game master, who receives it through the table. */
@Controller('campaigns/:id/pages')
@UseGuards(SessionGuard)
export class StoryController {
  constructor(
    @Inject(StoryService) private readonly story: StoryService,
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
  ) {}

  @Post()
  async create(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<CreatedItem> {
    await this.campaigns.requireGameMaster(user.id, id);
    return this.story.create(id, parseBody(StoryPageInput, body));
  }

  @Put('order')
  @HttpCode(204)
  async reorder(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.story.reorder(id, parseBody(StoryOrderInput, body).pageIds);
  }

  @Put('chapter')
  @HttpCode(204)
  async renameChapter(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.story.renameChapter(id, parseBody(ChapterNameInput, body));
  }

  @Put(':pageId')
  @HttpCode(204)
  async update(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('pageId') pageId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.story.update(id, pageId, parseBody(StoryPageInput, body));
  }

  @Put(':pageId/place')
  @HttpCode(204)
  async setPlace(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('pageId') pageId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.story.setPlace(id, pageId, parseBody(StoryPlaceInput, body).place);
  }

  @Delete(':pageId')
  @HttpCode(204)
  async remove(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('pageId') pageId: string,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.story.remove(id, pageId);
  }
}
