import { Body, Controller, Delete, HttpCode, Inject, Post, Put, UseGuards } from '@nestjs/common';
import { CharacterChange, HitPointChange } from '@app/dnd5e';
import { CharacterInput, SavedCharacterInput, type CreatedItem } from '@app/shared';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import { CampaignsService } from '../campaigns/campaigns.service.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import type { Viewer } from './character-store.js';
import { CharactersService } from './characters.service.js';

/** Changes to characters. They reach the people who may see them through the table. */
@Controller('campaigns/:id/characters')
@UseGuards(SessionGuard)
export class CharactersController {
  constructor(
    @Inject(CharactersService) private readonly characters: CharactersService,
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
  ) {}

  @Post()
  async create(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<CreatedItem> {
    const viewer = await this.viewer(user, id);
    return this.characters.create(id, viewer, parseBody(CharacterInput, body));
  }

  /** A copy of one of the person's profile. */
  @Post('saved')
  async bring(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<CreatedItem> {
    const viewer = await this.viewer(user, id);
    return this.characters.bring(id, viewer, parseBody(SavedCharacterInput, body));
  }

  @Put(':characterId')
  @HttpCode(204)
  async update(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('characterId') characterId: string,
    @Body() body: unknown,
  ): Promise<void> {
    const viewer = await this.viewer(user, id);
    await this.characters.update(id, viewer, characterId, parseBody(CharacterInput, body));
  }

  @Post(':characterId/hit-points')
  @HttpCode(204)
  async changeHitPoints(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('characterId') characterId: string,
    @Body() body: unknown,
  ): Promise<void> {
    const viewer = await this.viewer(user, id);
    const change = parseBody(HitPointChange, body);
    await this.characters.changeHitPoints(id, viewer, characterId, change);
  }

  @Post(':characterId/changes')
  @HttpCode(204)
  async change(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('characterId') characterId: string,
    @Body() body: unknown,
  ): Promise<void> {
    const viewer = await this.viewer(user, id);
    await this.characters.change(id, viewer, characterId, parseBody(CharacterChange, body));
  }

  @Delete(':characterId')
  @HttpCode(204)
  async remove(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('characterId') characterId: string,
  ): Promise<void> {
    await this.characters.remove(id, await this.viewer(user, id), characterId);
  }

  private async viewer(user: User, campaignId: string): Promise<Viewer> {
    return { userId: user.id, role: await this.campaigns.requireMember(user.id, campaignId) };
  }
}
