import { Controller, Get, Inject, Param, Post, Res, UseGuards } from '@nestjs/common';
import type { CampaignDetail, ReadyCampaignSummary } from '@app/shared';
import type { Response } from 'express';
import { languageOf } from '../auth/language-of.js';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { sendPicture } from '../images/send-picture.js';
import { ReadyCampaignsService } from './ready-campaigns.service.js';

/** Campaigns to choose from, in the language of who asks; whoever starts one is its game master. */
@Controller('ready-campaigns')
@UseGuards(SessionGuard)
export class ReadyCampaignsController {
  constructor(@Inject(ReadyCampaignsService) private readonly ready: ReadyCampaignsService) {}

  @Get()
  list(@CurrentUser() user: User): ReadyCampaignSummary[] {
    return this.ready.list(languageOf(user));
  }

  @Get(':id/maps/:mapId')
  map(
    @Param('id') id: string,
    @Param('mapId') mapId: string,
    @Res() response: Response,
  ): Promise<void> {
    // Another version of the campaign may bring another picture.
    return sendPicture(response, this.ready.locateMap(id, mapId), 'private, no-cache');
  }

  @Post(':id/start')
  start(@CurrentUser() user: User, @Param('id') id: string): Promise<CampaignDetail> {
    return this.ready.start(user.id, id, languageOf(user));
  }
}
