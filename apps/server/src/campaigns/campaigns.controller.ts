import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import {
  CampaignInput,
  SeatInput,
  type CampaignDetail,
  type CampaignSummary,
  type TableSeat,
} from '@app/shared';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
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

  @Delete(':id')
  @HttpCode(204)
  remove(@CurrentUser() user: User, @CampaignId() id: string): Promise<void> {
    return this.campaigns.remove(user.id, id);
  }

  @Post(':id/invite')
  createInvite(@CurrentUser() user: User, @CampaignId() id: string): Promise<CampaignDetail> {
    return this.campaigns.createInvite(user.id, id);
  }

  @Delete(':id/invite')
  removeInvite(@CurrentUser() user: User, @CampaignId() id: string): Promise<CampaignDetail> {
    return this.campaigns.removeInvite(user.id, id);
  }

  @Delete(':id/members/:memberId')
  @HttpCode(204)
  removeMember(
    @CurrentUser() user: User,
    @CampaignId() id: string,
    @IdParam('memberId') memberId: string,
  ): Promise<void> {
    return this.campaigns.removeMember(user.id, id, memberId);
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
