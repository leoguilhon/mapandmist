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
import { JoinAnswerInput, JoinRequestInput, type OwnRequest } from '@app/shared';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { RequestsService } from './requests.service.js';

@Controller()
@UseGuards(SessionGuard)
export class RequestsController {
  constructor(@Inject(RequestsService) private readonly requests: RequestsService) {}

  @Get('requests')
  list(@CurrentUser() user: User): Promise<OwnRequest[]> {
    return this.requests.list(user.id);
  }

  @Put('requests/:tableId')
  @HttpCode(204)
  ask(
    @CurrentUser() user: User,
    @IdParam('tableId') tableId: string,
    @Body() body: unknown,
  ): Promise<void> {
    return this.requests.ask(user.id, tableId, parseBody(JoinRequestInput, body));
  }

  @Delete('requests/:tableId')
  @HttpCode(204)
  withdraw(@CurrentUser() user: User, @IdParam('tableId') tableId: string): Promise<void> {
    return this.requests.withdraw(user.id, tableId);
  }

  @Post('tables/:id/requests/:userId')
  @HttpCode(204)
  answer(
    @CurrentUser() user: User,
    @IdParam('id') tableId: string,
    @IdParam('userId') userId: string,
    @Body() body: unknown,
  ): Promise<void> {
    const { accept } = parseBody(JoinAnswerInput, body);
    return this.requests.answer(user.id, tableId, userId, accept);
  }
}
