import { randomUUID } from 'node:crypto';
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { Inject, Injectable } from '@nestjs/common';
import { artworkFile } from '@app/artwork';
import { cropInPixels, Fog, IMAGE_PIXELS_MAX, MAP_SIDE_MAX, type Crop } from '@app/shared';
import sharp from 'sharp';
import { knownTo, openTo, runBy, runsPublicTable } from '../campaigns/access.js';
import { refuse } from '../http/errors.js';
import { DATABASE, type Database } from '../store/database.js';
import { Veils } from './veil.js';

/** Injection token of the folder uploaded images are kept in. */
export const UPLOADS_FOLDER = Symbol('UPLOADS_FOLDER');
/** Injection token of the folder with the pictures that come with the platform. */
export const ARTWORK_FOLDER = Symbol('ARTWORK_FOLDER');

const FORMATS = new Set(['png', 'jpeg', 'webp']);
const TOKEN_SIDE = 512;
const WHOLE_SIDE_MAX = 1024;
/** Covers go across a page. */
const COVER_SIDE_MAX = 1920;
/** Longest side of the small copy shown in lists. */
const SMALL_SIDE = 320;
const QUALITY = 88;

export type ImageCopy = 'full' | 'small';
/**
 * Tokens are cut to a square: the one that was chosen, or the one around what matters
 * in the picture. The others stay whole.
 */
export type ImageShape = 'map' | 'cover' | 'whole' | 'token' | Crop;

/** A picture already in the uploads folder, still to be recorded in the database. */
export interface StoredImage {
  /** For a nested `create` of the Image row, together with what uses it. */
  readonly row: { readonly id: string; readonly width: number; readonly height: number };
  readonly originalWidth: number;
  readonly originalHeight: number;
  /** Average brightness, from 0 to 255. */
  readonly brightness: number;
}

/**
 * Uploaded pictures. Every one is decoded and written again as WebP, which leaves
 * out anything that is not the picture, such as where a photo was taken.
 */
@Injectable()
export class ImagesService {
  private readonly folder: string;
  private readonly artworkFolder: string;
  private readonly veils = new Veils();

  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(UPLOADS_FOLDER) folder: string,
    @Inject(ARTWORK_FOLDER) artworkFolder: string,
  ) {
    this.folder = resolve(folder);
    this.artworkFolder = resolve(artworkFolder);
  }

  /**
   * Stores a picture and records it with `use`, which must create its row and
   * what shows it in one step. When that fails, the file goes away again.
   */
  async store<T>(
    upload: Buffer,
    shape: ImageShape,
    use: (image: StoredImage) => Promise<T>,
  ): Promise<T> {
    return this.storeAll([{ upload, shape }], ([image]) => use(image!));
  }

  /** The same for several pictures that belong together, in their order. */
  async storeAll<T>(
    uploads: readonly { readonly upload: Buffer; readonly shape: ImageShape }[],
    use: (images: readonly StoredImage[]) => Promise<T>,
  ): Promise<T> {
    const pictures = await Promise.all(uploads.map(({ upload, shape }) => convert(upload, shape)));
    await mkdir(this.folder, { recursive: true });
    try {
      await Promise.all(
        pictures.flatMap(({ data, small, row: { id } }) => [
          writeFile(join(this.folder, fileName(id)), data),
          writeFile(join(this.folder, fileName(id, 'small')), small),
        ]),
      );
      return await use(pictures.map(({ data: _data, small: _small, ...image }) => image));
    } catch (error) {
      await this.removeFiles(pictures.map(({ row }) => row.id));
      throw error;
    }
  }

  /**
   * Where to find a picture, for people of its campaign, of a public table or of a profile. The map of a scene with
   * fog is only for the game master, even for players who saw it before the fog. What
   * comes with the platform is for everyone.
   */
  async locate(
    userId: string,
    imageId: string,
    copy: ImageCopy,
  ): Promise<{ root: string; name: string }> {
    const artwork = artworkFile(imageId);
    if (artwork) return { root: this.artworkFolder, name: fileName(artwork, copy) };
    const image = await this.db.image.findFirst({
      where: {
        id: imageId,
        campaign: openTo(userId),
        OR: [{ campaign: runBy(userId) }, { scenes: { none: { veilId: { not: null } } } }],
      },
    });
    if (
      !image &&
      !(await this.isPublicCover(imageId)) &&
      !(await this.isOnProfile(userId, imageId))
    ) {
      throw refuse('not-found');
    }
    return { root: this.folder, name: fileName(imageId, copy) };
  }

  /** Whether it covers what a public table plays, which anyone looking for one sees. */
  private async isPublicCover(imageId: string): Promise<boolean> {
    const covered = await this.db.campaign.count({
      where: { coverImageId: imageId, playedAt: { access: { not: 'private' } } },
    });
    return covered > 0;
  }

  /**
   * Whether it is the picture of someone, for the people who may look at them or anyone when they
   * run a public table or have something in the gallery, of a character of theirs in a campaign that is put away, of one they
   * may choose to play, or of one in the gallery or on a profile this person may open.
   */
  private async isOnProfile(userId: string, imageId: string): Promise<boolean> {
    const people = await this.db.user.count({
      where: {
        avatarId: imageId,
        OR: [{ id: userId }, knownTo(userId), runsPublicTable, sharesCharacter],
      },
    });
    if (people > 0) return true;
    const own = await this.db.character.count({
      where: {
        AND: [
          { OR: [{ portraitId: imageId }, { faceId: imageId }] },
          { OR: [{ ownerId: userId }, { offered: true, campaign: openTo(userId) }] },
        ],
      },
    });
    if (own > 0) return true;
    const characters = await this.db.savedCharacter.count({
      where: {
        AND: [
          { OR: [{ portraitId: imageId }, { faceId: imageId }] },
          {
            OR: [
              ...[{ userId }, { inGallery: true }],
              { user: { profileShared: true, ...knownTo(userId) } },
            ],
          },
        ],
      },
    });
    return characters > 0;
  }

  /** Copies of uploaded pictures, for something that must not lose them with the campaign. */
  async duplicate(ids: readonly string[]): Promise<string[]> {
    const copies = ids.map((id) => ({ id, copy: randomUUID() }));
    try {
      await Promise.all(
        copies.flatMap(({ id, copy }) =>
          (['full', 'small'] as const).map((size) =>
            copyFile(
              join(this.folder, fileName(id, size)),
              join(this.folder, fileName(copy, size)),
            ),
          ),
        ),
      );
    } catch (error) {
      await this.removeFiles(copies.map(({ copy }) => copy));
      throw error;
    }
    return copies.map(({ copy }) => copy);
  }

  /** The same for something of a campaign, with what is recorded of each picture there. */
  async adopt(ids: readonly string[]): Promise<StoredImage['row'][]> {
    const copies = await this.duplicate(ids);
    try {
      return await Promise.all(
        copies.map(async (id) => {
          const { width, height } = await sharp(await this.read(id)).metadata();
          return { id, width, height };
        }),
      );
    } catch (error) {
      await this.removeFiles(copies);
      throw error;
    }
  }

  /** What is stored of a picture, to make another one of it. */
  read(imageId: string): Promise<Buffer> {
    const artwork = artworkFile(imageId);
    return readFile(
      artwork ? join(this.artworkFolder, fileName(artwork)) : join(this.folder, fileName(imageId)),
    );
  }

  /** The map of a scene without what its fog covers, by the id it has right now. */
  async veiled(userId: string, veilId: string): Promise<Buffer | undefined> {
    if (artworkFile(veilId)) return undefined;
    const scene = await this.db.scene.findFirst({
      where: { veilId, campaign: openTo(userId) },
    });
    if (!scene) return undefined;
    const mapFile = join(this.folder, fileName(scene.imageId));
    return this.veils.picture(veilId, mapFile, Fog.parse(scene.fogAreas));
  }

  /** Removes the pictures of a campaign that nothing shows anymore. */
  async removeUnused(campaignId: string): Promise<void> {
    // What characters carry is written in their state, and what lies on a map in its token.
    const carried = await this.db.$queryRaw<{ id: string }[]>`
      SELECT jsonb_path_query("state", '$.items[*].pictureId') #>> '{}' AS "id"
      FROM "Character" WHERE "campaignId" = ${campaignId}::uuid
      UNION
      SELECT "Token"."item" ->> 'pictureId'
      FROM "Token" JOIN "Scene" ON "Scene"."id" = "Token"."sceneId"
      WHERE "Scene"."campaignId" = ${campaignId}::uuid AND "Token"."item" ->> 'pictureId' IS NOT NULL`;
    const unused = {
      campaignId,
      scenes: { none: {} },
      tokens: { none: {} },
      pictures: { none: {} },
      portraits: { none: {} },
      faces: { none: {} },
      coverOf: null,
      NOT: { id: { in: carried.map(({ id }) => id) } },
    };
    const removed = await this.db.image.findMany({ where: unused, select: { id: true } });
    const ids = removed.map(({ id }) => id);
    await this.db.image.deleteMany({ where: { ...unused, id: { in: ids } } });
    await this.removeFiles(ids);
  }

  async idsOf(campaignId: string): Promise<string[]> {
    const images = await this.db.image.findMany({ where: { campaignId }, select: { id: true } });
    return images.map(({ id }) => id);
  }

  async removeFiles(ids: readonly string[]): Promise<void> {
    const names = ids.flatMap((id) => [fileName(id), fileName(id, 'small')]);
    await Promise.all(names.map((name) => rm(join(this.folder, name), { force: true })));
  }
}

/** Whoever has something in the gallery shows there who they are. */
const sharesCharacter = { saved: { some: { inGallery: true } } };

const fileName = (id: string, copy: ImageCopy = 'full') =>
  copy === 'full' ? `${id}.webp` : `${id}-small.webp`;

async function convert(upload: Buffer, shape: ImageShape) {
  try {
    const source = sharp(upload, { limitInputPixels: IMAGE_PIXELS_MAX });
    const { format, autoOrient } = await source.metadata();
    if (!FORMATS.has(format)) throw refuse('image-invalid');
    const upright = source.autoOrient();
    const sideMax = { map: MAP_SIDE_MAX, cover: COVER_SIDE_MAX, whole: WHOLE_SIDE_MAX };
    if (typeof shape === 'object') {
      const { left, top, side } = cropInPixels(autoOrient, shape);
      upright.extract({ left, top, width: side, height: side });
    }
    const resized =
      typeof shape === 'string' && shape !== 'token'
        ? upright.resize({
            width: sideMax[shape],
            height: sideMax[shape],
            fit: 'inside',
            withoutEnlargement: true,
          })
        : // Without a chosen square it keeps the most interesting part, usually the face.
          upright.resize({
            width: TOKEN_SIDE,
            height: TOKEN_SIDE,
            fit: 'cover',
            position: 'attention',
          });
    const { data, info } = await resized
      .webp({ quality: QUALITY })
      .toBuffer({ resolveWithObject: true });
    const small = await sharp(data)
      .resize({ width: SMALL_SIDE, height: SMALL_SIDE, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toBuffer();
    const greys = await sharp(small).flatten().greyscale().raw().toBuffer();
    return {
      data,
      small,
      row: { id: randomUUID(), width: info.width, height: info.height },
      originalWidth: autoOrient.width,
      originalHeight: autoOrient.height,
      brightness: greys.reduce((sum, grey) => sum + grey, 0) / greys.length,
    };
  } catch (error) {
    const isTooDetailed = error instanceof Error && error.message.includes('pixel limit');
    // The rest is not a picture, or damaged.
    throw refuse(isTooDetailed ? 'image-too-detailed' : 'image-invalid');
  }
}
