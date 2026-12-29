import { Controller, Get, HttpCode, Inject, Post, Query, UseGuards } from '@nestjs/common';
import {
  PublicTablesQuery,
  type JoinedTable,
  type PublicTable,
  type PublicTables,
} from '@app/shared';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { PublicTablesService } from './public-tables.service.js';

@Controller('public-tables')
@UseGuards(SessionGuard)
export class PublicTablesController {
  constructor(@Inject(PublicTablesService) private readonly tables: PublicTablesService) {}

  @Get()
  list(@CurrentUser() user: User, @Query() query: unknown): Promise<PublicTables> {
    return this.tables.list(user.id, parseBody(PublicTablesQuery, query));
  }

  @Get(':id')
  get(@CurrentUser() user: User, @IdParam('id') id: string): Promise<PublicTable> {
    return this.tables.get(user.id, id);
  }

  @Post(':id/join')
  @HttpCode(200)
  join(@CurrentUser() user: User, @IdParam('id') id: string): Promise<JoinedTable> {
    return this.tables.join(user.id, id);
  }
}
