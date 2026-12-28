import { z } from 'zod';

/** Smaller cuts would show only a few pixels. */
export const CROP_SIZE_MIN = 0.12;

/** The square cut out of a picture, in parts of it, so that it fits a copy of any size. */
export const Crop = z.strictObject({
  /** Its left edge, in widths of the picture. */
  x: z.number().min(0).max(1),
  /** Its top edge, in heights of the picture. */
  y: z.number().min(0).max(1),
  /** Its side, in parts of the shorter side of the picture. */
  size: z.number().min(CROP_SIZE_MIN).max(1),
});
export type Crop = z.infer<typeof Crop>;

export interface PictureSize {
  readonly width: number;
  readonly height: number;
}

/** The square in whole pixels, which never leaves the picture. */
export function cropInPixels({ width, height }: PictureSize, { x, y, size }: Crop) {
  const side = Math.max(1, Math.round(size * Math.min(width, height)));
  return {
    left: Math.min(Math.round(x * width), width - side),
    top: Math.min(Math.round(y * height), height - side),
    side,
  };
}
