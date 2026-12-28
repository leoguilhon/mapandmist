import { Controller, Get, Inject, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { CurrentUser, SessionGuard } from '../auth/session.guard.js';
import type { User } from '../generated/prisma/client.js';
import { IdParam } from '../http/params.js';
import { ImagesService, type ImageCopy } from './images.service.js';
import { sendPicture } from './send-picture.js';

@Controller('images')
@UseGuards(SessionGuard)
export class ImagesController {
  constructor(@Inject(ImagesService) private readonly images: ImagesService) {}

  @Get(':id')
  async image(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Res() response: Response,
  ): Promise<void> {
    const veiled = await this.images.veiled(user.id, id);
    if (!veiled) return this.send(user, id, 'full', response);
    // The next change of the fog makes this one useless, so it need not be kept.
    response.set({ 'cache-control': 'private, no-cache', 'x-content-type-options': 'nosniff' });
    response.type('image/webp').send(veiled);
  }

  @Get(':id/small')
  small(
    @CurrentUser() user: User,
    @IdParam('id') id: string,
    @Res() response: Response,
  ): Promise<void> {
    return this.send(user, id, 'small', response);
  }

  /** Pictures never change under the same id, so browsers may keep them. */
  private async send(user: User, id: string, copy: ImageCopy, response: Response): Promise<void> {
    const file = await this.images.locate(user.id, id, copy);
    await sendPicture(response, file, 'private, max-age=31536000, immutable');
  }
}
