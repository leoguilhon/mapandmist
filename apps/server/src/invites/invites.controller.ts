import { Controller, Get, HttpCode, Inject, Param, Post, UseGuards } from '@nestjs/common';
import type { InvitePreview, JoinedCampaign } from '@app/shared';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { InvitesService } from './invites.service.js';

/** The code is 128 random bits, so holding it is what proves the invitation. */
@Controller('invites/:code')
export class InvitesController {
  constructor(@Inject(InvitesService) private readonly invites: InvitesService) {}

  /** Open to people without an account yet, so they see what they were invited to. */
  @Get()
  preview(@Param('code') code: string): Promise<InvitePreview> {
    return this.invites.preview(code);
  }

  @Post('join')
  @HttpCode(200)
  @UseGuards(SessionGuard)
  join(@CurrentUser() user: User, @Param('code') code: string): Promise<JoinedCampaign> {
    return this.invites.join(user.id, code);
  }
}
