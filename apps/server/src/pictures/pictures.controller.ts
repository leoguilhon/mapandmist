import { Controller, Delete, HttpCode, Inject, Param, Put, Req, UseGuards } from '@nestjs/common';
import { PictureKind } from '@app/shared';
import type { Request } from 'express';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import { CampaignsService } from '../campaigns/campaigns.service.js';
import type { User } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { readUpload } from '../images/read-upload.js';
import { PicturesService } from './pictures.service.js';

/** What creatures and items look like; only for the game master to change. */
@Controller('campaigns/:id/pictures/:kind/:subjectId')
@UseGuards(SessionGuard)
export class PicturesController {
  constructor(
    @Inject(PicturesService) private readonly pictures: PicturesService,
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
  ) {}

  @Put()
  @HttpCode(204)
  async set(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Param('kind') kind: string,
    @Param('subjectId') subjectId: string,
    @Req() request: Request,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.pictures.set(id, kindOf(kind), subjectId, await readUpload(request));
  }

  @Delete()
  @HttpCode(204)
  async remove(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Param('kind') kind: string,
    @Param('subjectId') subjectId: string,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.pictures.remove(id, kindOf(kind), subjectId);
  }
}

function kindOf(value: string): PictureKind {
  const { data } = PictureKind.safeParse(value);
  if (!data) throw refuse('not-found');
  return data;
}
