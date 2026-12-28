import { Body, Controller, Delete, HttpCode, Inject, Post, Put, UseGuards } from '@nestjs/common';
import { Item } from '@app/dnd5e';
import { NewItemInput, type CreatedItem } from '@app/shared';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import { CampaignsService } from '../campaigns/campaigns.service.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { ItemsService } from './items.service.js';

/** Changes to the items of a campaign; only for the game master, who receives them through the table. */
@Controller('campaigns/:id/items')
@UseGuards(SessionGuard)
export class ItemsController {
  constructor(
    @Inject(ItemsService) private readonly items: ItemsService,
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
  ) {}

  @Post()
  async create(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<CreatedItem> {
    await this.campaigns.requireGameMaster(user.id, id);
    return this.items.create(id, parseBody(NewItemInput, body));
  }

  @Put(':itemId')
  @HttpCode(204)
  async update(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('itemId') itemId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.items.update(id, itemId, parseBody(Item, body));
  }

  @Delete(':itemId')
  @HttpCode(204)
  async remove(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('itemId') itemId: string,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.items.remove(id, itemId);
  }
}
