import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  LeaveQuery,
  NewTableInput,
  RolesInput,
  TableCampaignInput,
  TableInput,
  type TableDetail,
  type TableSummary,
} from '@app/shared';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { GroupsService } from './groups.service.js';

const TableId = () => IdParam('id');

@Controller('tables')
@UseGuards(SessionGuard)
export class GroupsController {
  constructor(@Inject(GroupsService) private readonly groups: GroupsService) {}

  @Get()
  list(@CurrentUser() user: User): Promise<TableSummary[]> {
    return this.groups.list(user.id);
  }

  @Post()
  create(@CurrentUser() user: User, @Body() body: unknown): Promise<TableDetail> {
    return this.groups.create(user.id, parseBody(NewTableInput, body));
  }

  @Get(':id')
  get(@CurrentUser() user: User, @TableId() id: string): Promise<TableDetail> {
    return this.groups.get(user.id, id);
  }

  @Put(':id')
  update(
    @CurrentUser() user: User,
    @TableId() id: string,
    @Body() body: unknown,
  ): Promise<TableDetail> {
    return this.groups.update(user.id, id, parseBody(TableInput, body));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@CurrentUser() user: User, @TableId() id: string): Promise<void> {
    return this.groups.remove(user.id, id);
  }

  @Put(':id/roles')
  changeRoles(
    @CurrentUser() user: User,
    @TableId() id: string,
    @Body() body: unknown,
  ): Promise<TableDetail> {
    return this.groups.changeRoles(user.id, id, parseBody(RolesInput, body));
  }

  @Put(':id/campaign')
  play(
    @CurrentUser() user: User,
    @TableId() id: string,
    @Body() body: unknown,
  ): Promise<TableDetail> {
    return this.groups.play(user.id, id, parseBody(TableCampaignInput, body).campaignId);
  }

  @Delete(':id/campaigns/:campaignId')
  release(
    @CurrentUser() user: User,
    @TableId() id: string,
    @IdParam('campaignId') campaignId: string,
  ): Promise<TableDetail> {
    return this.groups.release(user.id, id, campaignId);
  }

  @Post(':id/invite')
  createInvite(@CurrentUser() user: User, @TableId() id: string): Promise<TableDetail> {
    return this.groups.createInvite(user.id, id);
  }

  @Delete(':id/invite')
  removeInvite(@CurrentUser() user: User, @TableId() id: string): Promise<TableDetail> {
    return this.groups.removeInvite(user.id, id);
  }

  @Delete(':id/members/:memberId')
  @HttpCode(204)
  removeMember(
    @CurrentUser() user: User,
    @TableId() id: string,
    @IdParam('memberId') memberId: string,
    @Query() query: unknown,
  ): Promise<void> {
    const { keepCopy } = parseBody(LeaveQuery, query);
    return this.groups.removeMember(user.id, id, memberId, keepCopy === '1');
  }
}
