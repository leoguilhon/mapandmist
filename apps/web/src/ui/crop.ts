import { CROP_SIZE_MIN, type Crop, type PictureSize } from '@app/shared';

/** The sides of the square in widths and heights of the picture. */
function sidesOf({ width, height }: PictureSize, size: number) {
  const side = size * Math.min(width, height);
  return { across: side / width, down: side / height };
}

const between = (value: number, max: number) => Math.min(Math.max(value, 0), Math.max(max, 0));

/** Keeps the square inside the picture. */
function fit(picture: PictureSize, { x, y, size }: Crop): Crop {
  const { across, down } = sidesOf(picture, size);
  return { x: between(x, 1 - across), y: between(y, 1 - down), size };
}

/** All of a square picture; in an upright one, where portraits have the head. */
export function startCrop(picture: PictureSize): Crop {
  const isUpright = picture.height > picture.width * 1.15;
  const size = isUpright ? 0.6 : 1;
  const { across, down } = sidesOf(picture, size);
  return fit(picture, { x: (1 - across) / 2, y: isUpright ? 0.04 : (1 - down) / 2, size });
}

/** Moves the square by parts of its own side. */
export function moveCrop(picture: PictureSize, crop: Crop, right: number, down: number): Crop {
  const sides = sidesOf(picture, crop.size);
  return fit(picture, {
    ...crop,
    x: crop.x + right * sides.across,
    y: crop.y + down * sides.down,
  });
}

/** Another size around the same middle. */
export function resizeCrop(picture: PictureSize, crop: Crop, size: number): Crop {
  const next = Math.min(Math.max(size, CROP_SIZE_MIN), 1);
  const before = sidesOf(picture, crop.size);
  const after = sidesOf(picture, next);
  return fit(picture, {
    x: crop.x + (before.across - after.across) / 2,
    y: crop.y + (before.down - after.down) / 2,
    size: next,
  });
}

/** Where the picture goes so that the square fills a frame, in percent of the frame. */
export function pictureInFrame(picture: PictureSize, { x, y, size }: Crop) {
  const { across, down } = sidesOf(picture, size);
  return {
    left: `${(-100 * x) / across}%`,
    top: `${(-100 * y) / down}%`,
    width: `${100 / across}%`,
    height: `${100 / down}%`,
  };
}

/** From 0 for the whole picture to 1 for the smallest square, even to the eye. */
export const zoomOf = (size: number) => Math.log(size) / Math.log(CROP_SIZE_MIN);
export const sizeOfZoom = (zoom: number) => CROP_SIZE_MIN ** zoom;
