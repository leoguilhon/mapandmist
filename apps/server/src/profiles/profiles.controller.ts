import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  AvatarLook,
  PreferencesInput,
  ProfileInput,
  type OwnProfile,
  type Profile,
} from '@app/shared';
import type { Request } from 'express';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { readUpload } from '../images/read-upload.js';
import { ProfilesService } from './profiles.service.js';

/** Every change answers with the whole profile, which it may have changed elsewhere too. */
@Controller('profiles')
@UseGuards(SessionGuard)
export class ProfilesController {
  constructor(@Inject(ProfilesService) private readonly profiles: ProfilesService) {}

  @Get('me')
  own(@CurrentUser() { id }: User): Promise<OwnProfile> {
    return this.profiles.own(id);
  }

  @Put('me')
  async update(@CurrentUser() { id }: User, @Body() body: unknown): Promise<OwnProfile> {
    await this.profiles.update(id, parseBody(ProfileInput, body));
    return this.profiles.own(id);
  }

  @Put('me/preferences')
  async prefer(@CurrentUser() { id }: User, @Body() body: unknown): Promise<OwnProfile> {
    await this.profiles.prefer(id, parseBody(PreferencesInput, body));
    return this.profiles.own(id);
  }

  @Put('me/avatar')
  async setAvatar(@CurrentUser() { id }: User, @Req() request: Request): Promise<OwnProfile> {
    await this.profiles.setAvatar(id, await readUpload(request));
    return this.profiles.own(id);
  }

  @Put('me/avatar/suggested')
  async suggestAvatar(@CurrentUser() { id }: User, @Body() body: unknown): Promise<OwnProfile> {
    await this.profiles.suggestAvatar(id, parseBody(AvatarLook, body));
    return this.profiles.own(id);
  }

  @Delete('me/avatar')
  async removeAvatar(@CurrentUser() { id }: User): Promise<OwnProfile> {
    await this.profiles.removeAvatar(id);
    return this.profiles.own(id);
  }

  /** By the id of the character in its campaign; copies it again when it is there already. */
  @Put('me/characters/:characterId')
  async save(
    @CurrentUser() { id }: User,
    @IdParam('characterId') characterId: string,
  ): Promise<OwnProfile> {
    await this.profiles.save(id, characterId);
    return this.profiles.own(id);
  }

  /** By the id of the copy, which may be all that is left of the character. */
  @Delete('me/saved-characters/:savedId')
  @HttpCode(200)
  async removeSaved(
    @CurrentUser() { id }: User,
    @IdParam('savedId') savedId: string,
  ): Promise<OwnProfile> {
    await this.profiles.removeSaved(id, savedId);
    return this.profiles.own(id);
  }

  @Get(':userId')
  get(@CurrentUser() viewer: User, @IdParam('userId') userId: string): Promise<Profile> {
    return this.profiles.get(viewer.id, userId);
  }
}
