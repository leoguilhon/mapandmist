import { Body, Controller, Delete, HttpCode, Inject, Post, Put, UseGuards } from '@nestjs/common';
import { CreatureInput, NewCreatureInput, type CreatedItem } from '@app/shared';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import { CampaignsService } from '../campaigns/campaigns.service.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { CreaturesService } from './creatures.service.js';

/** Changes to creatures; only for the game master, who receives them through the table. */
@Controller('campaigns/:id/creatures')
@UseGuards(SessionGuard)
export class CreaturesController {
  constructor(
    @Inject(CreaturesService) private readonly creatures: CreaturesService,
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
  ) {}

  @Post()
  async create(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<CreatedItem> {
    await this.campaigns.requireGameMaster(user.id, id);
    return this.creatures.create(id, parseBody(NewCreatureInput, body));
  }

  @Put(':creatureId')
  @HttpCode(204)
  async update(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('creatureId') creatureId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.creatures.update(id, creatureId, parseBody(CreatureInput, body));
  }

  @Delete(':creatureId')
  @HttpCode(204)
  async remove(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('creatureId') creatureId: string,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.creatures.remove(id, creatureId);
  }
}
