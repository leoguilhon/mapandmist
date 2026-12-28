import {
  Body,
  Controller,
  Delete,
  HttpCode,
  Inject,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Purse } from '@app/dnd5e';
import {
  ActiveSceneInput,
  CreatureTokenInput,
  FogArea,
  FogInput,
  InsideInput,
  ItemTokenInput,
  NewTokenInput,
  SceneInput,
  TokenInput,
  type CreatedItem,
} from '@app/shared';
import type { Request } from 'express';
import { z } from 'zod';
import { languageOf } from '../auth/language-of.js';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import { CampaignsService } from '../campaigns/campaigns.service.js';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { IdParam } from '../http/params.js';
import { readUpload } from '../images/read-upload.js';
import { BoardsService } from './boards.service.js';

const NewScene = z.object({
  name: SceneInput.shape.name,
  /** Where the size of the grid may be written, as in "Taverna 30x20.png". */
  fileName: z.string().max(300),
});

/** Scenes and tokens; only for the game master. What changed reaches people through the table. */
@Controller('campaigns/:id')
@UseGuards(SessionGuard)
export class BoardsController {
  constructor(
    @Inject(BoardsService) private readonly boards: BoardsService,
    @Inject(CampaignsService) private readonly campaigns: CampaignsService,
  ) {}

  @Post('scenes')
  async addScene(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Query() query: unknown,
    @Req() request: Request,
  ): Promise<CreatedItem> {
    await this.campaigns.requireGameMaster(user.id, id);
    const scene = parseBody(NewScene, query);
    return this.boards.addScene(id, scene, await readUpload(request));
  }

  @Put('scenes/:sceneId')
  @HttpCode(204)
  async updateScene(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('sceneId') sceneId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.updateScene(id, sceneId, parseBody(SceneInput, body));
  }

  @Delete('scenes/:sceneId')
  @HttpCode(204)
  async removeScene(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('sceneId') sceneId: string,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.removeScene(id, sceneId);
  }

  @Put('scenes/:sceneId/fog')
  @HttpCode(204)
  async setFog(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('sceneId') sceneId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.setFog(id, sceneId, parseBody(FogInput, body).on);
  }

  @Post('scenes/:sceneId/fog/areas')
  @HttpCode(204)
  async addFogArea(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('sceneId') sceneId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.addFogArea(id, sceneId, parseBody(FogArea, body));
  }

  @Delete('scenes/:sceneId/fog/areas/last')
  @HttpCode(204)
  async undoFog(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('sceneId') sceneId: string,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.undoFog(id, sceneId);
  }

  @Put('active-scene')
  @HttpCode(204)
  async activateScene(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.activateScene(id, parseBody(ActiveSceneInput, body).sceneId);
  }

  @Post('scenes/:sceneId/tokens')
  async addToken(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('sceneId') sceneId: string,
    @Body() body: unknown,
  ): Promise<CreatedItem> {
    await this.campaigns.requireGameMaster(user.id, id);
    return this.boards.addToken(id, sceneId, parseBody(NewTokenInput, body));
  }

  @Post('scenes/:sceneId/creatures')
  async addCreature(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('sceneId') sceneId: string,
    @Body() body: unknown,
  ): Promise<CreatedItem> {
    await this.campaigns.requireGameMaster(user.id, id);
    const input = parseBody(CreatureTokenInput, body);
    return this.boards.addCreature(id, sceneId, input, languageOf(user));
  }

  @Post('scenes/:sceneId/items')
  async addItem(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('sceneId') sceneId: string,
    @Body() body: unknown,
  ): Promise<CreatedItem> {
    await this.campaigns.requireGameMaster(user.id, id);
    return this.boards.addItem(id, sceneId, parseBody(ItemTokenInput, body), languageOf(user));
  }

  @Post('tokens/:tokenId/duplicate')
  async duplicateToken(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('tokenId') tokenId: string,
  ): Promise<CreatedItem> {
    await this.campaigns.requireGameMaster(user.id, id);
    return this.boards.duplicateToken(id, tokenId);
  }

  @Put('tokens/:tokenId')
  @HttpCode(204)
  async updateToken(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('tokenId') tokenId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.updateToken(id, tokenId, parseBody(TokenInput, body));
  }

  @Put('tokens/:tokenId/image')
  @HttpCode(204)
  async setTokenImage(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('tokenId') tokenId: string,
    @Req() request: Request,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.setTokenImage(id, tokenId, await readUpload(request));
  }

  @Delete('tokens/:tokenId/image')
  @HttpCode(204)
  async removeTokenImage(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('tokenId') tokenId: string,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.removeTokenImage(id, tokenId);
  }

  @Put('tokens/:tokenId/original-picture')
  @HttpCode(204)
  async showOriginal(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('tokenId') tokenId: string,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.showOriginal(id, tokenId);
  }

  @Put('tokens/:tokenId/coins')
  @HttpCode(204)
  async setTokenCoins(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('tokenId') tokenId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.setTokenCoins(id, tokenId, parseBody(Purse, body));
  }

  @Put('tokens/:tokenId/inside')
  @HttpCode(204)
  async putInside(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('tokenId') tokenId: string,
    @Body() body: unknown,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.putInside(id, tokenId, parseBody(InsideInput, body).insideId);
  }

  @Delete('tokens/:tokenId')
  @HttpCode(204)
  async removeToken(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @IdParam('tokenId') tokenId: string,
  ): Promise<void> {
    await this.campaigns.requireGameMaster(user.id, id);
    await this.boards.removeToken(id, tokenId);
  }
}
