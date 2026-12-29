import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CharacterChange, LevelUp } from '@app/dnd5e';
import {
  Crop,
  GalleryChoice,
  GalleryQuery,
  GuidedCharacterInput,
  HomeCharacterInput,
  SuggestedPortrait,
  type CreatedItem,
  type Gallery,
  type HomeCharacter,
  type LevelGain,
} from '@app/shared';
import type { Request } from 'express';
import { languageOf } from '../auth/language-of.js';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { CropInAddress } from '../images/crop-in-address.js';
import { readUpload } from '../images/read-upload.js';
import { HomeCharactersService } from './home-characters.service.js';

/** The characters of the person, by the id they have away from any campaign. */
@Controller('home-characters')
@UseGuards(SessionGuard)
export class HomeCharactersController {
  constructor(@Inject(HomeCharactersService) private readonly characters: HomeCharactersService) {}

  @Post()
  create(@CurrentUser() user: User, @Body() body: unknown): Promise<CreatedItem> {
    return this.characters.create(user.id, parseBody(HomeCharacterInput, body));
  }

  @Post('guided')
  createGuided(@CurrentUser() user: User, @Body() body: unknown): Promise<CreatedItem> {
    const input = parseBody(GuidedCharacterInput, body);
    return this.characters.createGuided(user.id, languageOf(user), input);
  }

  @Get(':id')
  get(@CurrentUser() user: User, @IdParam('id') id: string): Promise<HomeCharacter> {
    return this.characters.get(user.id, id);
  }

  @Put(':id')
  @HttpCode(204)
  async update(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.characters.update(user.id, id, parseBody(HomeCharacterInput, body));
  }

  @Post(':id/level')
  levelUp(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<LevelGain> {
    return this.characters.levelUp(user.id, id, parseBody(LevelUp, body));
  }

  @Post(':id/changes')
  @HttpCode(204)
  async change(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.characters.changeBelongings(user.id, id, parseBody(CharacterChange, body));
  }

  @Put(':id/portrait')
  @HttpCode(204)
  async setPortrait(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Query() query: unknown,
    @Req() request: Request,
  ): Promise<void> {
    await this.characters.get(user.id, id);
    const crop = parseBody(CropInAddress, query);
    await this.characters.setPortrait(user.id, id, await readUpload(request), crop);
  }

  @Put(':id/portrait/suggested')
  @HttpCode(204)
  async suggestPortrait(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.characters.suggestPortrait(user.id, id, parseBody(SuggestedPortrait, body));
  }

  @Put(':id/portrait/crop')
  @HttpCode(204)
  async cropPortrait(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.characters.cropPortrait(user.id, id, parseBody(Crop, body));
  }

  @Delete(':id/portrait')
  @HttpCode(204)
  async removePortrait(@CurrentUser() user: User, @IdParam('id') id: string): Promise<void> {
    await this.characters.removePortrait(user.id, id);
  }

  @Put(':id/gallery')
  @HttpCode(204)
  async share(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.characters.share(user.id, id, parseBody(GalleryChoice, body).inGallery);
  }
}

/** The characters of the ready campaigns, and those people let others copy. */
@Controller('gallery')
@UseGuards(SessionGuard)
export class GalleryController {
  constructor(@Inject(HomeCharactersService) private readonly characters: HomeCharactersService) {}

  @Get()
  list(@CurrentUser() user: User, @Query() query: unknown): Promise<Gallery> {
    return this.characters.gallery(user.id, languageOf(user), parseBody(GalleryQuery, query));
  }

  @Post('ready/:look/copy')
  copyReady(@CurrentUser() user: User, @Param('look') look: string): Promise<CreatedItem> {
    return this.characters.copyReady(user.id, languageOf(user), look);
  }

  @Post(':id/copy')
  copy(@CurrentUser() user: User, @IdParam('id') id: string): Promise<CreatedItem> {
    return this.characters.copy(user.id, id);
  }
}
