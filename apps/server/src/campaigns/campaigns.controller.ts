import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  CampaignInput,
  SeatInput,
  type CampaignDetail,
  type CampaignSummary,
  type TableSeat,
} from '@app/shared';
import type { Request } from 'express';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { readUpload } from '../images/read-upload.js';
import { TableRooms } from '../tables/table-rooms.js';
import { CampaignsService } from './campaigns.service.js';

const CampaignId = () => IdParam('id');

@Controller('campaigns')
@UseGuards(SessionGuard)
export class CampaignsController {
  constructor(
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  @Get()
  list(@CurrentUser() user: User): Promise<CampaignSummary[]> {
    return this.campaigns.list(user.id);
  }

  @Post()
  create(@CurrentUser() user: User, @Body() body: unknown): Promise<CampaignDetail> {
    return this.campaigns.create(user.id, parseBody(CampaignInput, body));
  }

  @Get(':id')
  get(@CurrentUser() user: User, @CampaignId() id: string): Promise<CampaignDetail> {
    return this.campaigns.get(user.id, id);
  }

  @Put(':id')
  update(
    @CurrentUser() user: User,
    @CampaignId() id: string,
    @Body() body: unknown,
  ): Promise<CampaignDetail> {
    return this.campaigns.update(user.id, id, parseBody(CampaignInput, body));
  }

  @Put(':id/cover')
  async setCover(
    @CurrentUser() user: User,
    @CampaignId() id: string,
    @Req() request: Request,
  ): Promise<CampaignDetail> {
    await this.campaigns.requireGameMaster(user.id, id);
    return this.campaigns.setCover(user.id, id, await readUpload(request));
  }

  @Delete(':id/cover')
  async removeCover(@CurrentUser() user: User, @CampaignId() id: string): Promise<CampaignDetail> {
    await this.campaigns.requireGameMaster(user.id, id);
    return this.campaigns.removeCover(user.id, id);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@CurrentUser() user: User, @CampaignId() id: string): Promise<void> {
    return this.campaigns.remove(user.id, id);
  }

  /** A place at the campaign's live table, to connect to over WebSocket. */
  @Post(':id/seat')
  async takeSeat(
    @CurrentUser() user: User,
    @CampaignId() id: string,
    @Body() body: unknown,
  ): Promise<TableSeat> {
    await this.campaigns.requireMember(user.id, id);
    return this.tables.reserveSeat(id, parseBody(SeatInput, body).sceneId);
  }
}
