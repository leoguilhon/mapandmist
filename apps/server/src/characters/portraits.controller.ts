import {
  Body,
  Controller,
  Delete,
  HttpCode,
  Inject,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Crop, SuggestedPortrait, type Character } from '@app/shared';
import type { Request } from 'express';
import { z } from 'zod';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import { CampaignsService } from '../campaigns/campaigns.service.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { readUpload } from '../images/read-upload.js';
import { PortraitsService } from './portraits.service.js';

/** The body is the picture, so the square of it comes in the address. */
const CropInAddress = z
  .strictObject({ x: z.coerce.number(), y: z.coerce.number(), size: z.coerce.number() })
  .pipe(Crop);

/** What a character looks like; for its owner and the game master. */
@Controller('campaigns/:id/characters/:characterId/portrait')
@UseGuards(SessionGuard)
export class PortraitsController {
  constructor(
    @Inject(PortraitsService) private readonly portraits: PortraitsService,
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
  ) {}

  @Put()
  @HttpCode(204)
  async set(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('characterId') characterId: string,
    @Query() query: unknown,
    @Req() request: Request,
  ): Promise<void> {
    await this.require(user, id, characterId);
    const crop = parseBody(CropInAddress, query);
    await this.portraits.set(id, characterId, await readUpload(request), crop);
  }

  @Put('suggested')
  @HttpCode(204)
  async suggest(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('characterId') characterId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.require(user, id, characterId);
    await this.portraits.suggest(id, characterId, parseBody(SuggestedPortrait, body));
  }

  @Put('crop')
  @HttpCode(204)
  async cut(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('characterId') characterId: string,
    @Body() body: unknown,
  ): Promise<void> {
    const character = await this.require(user, id, characterId);
    await this.portraits.cut(id, character, parseBody(Crop, body));
  }

  @Delete()
  @HttpCode(204)
  async remove(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('characterId') characterId: string,
  ): Promise<void> {
    await this.require(user, id, characterId);
    await this.portraits.remove(id, characterId);
  }

  private async require(user: User, campaignId: string, id: string): Promise<Character> {
    const role = await this.campaigns.requireMember(user.id, campaignId);
    return this.portraits.require(campaignId, { userId: user.id, role }, id);
  }
}
