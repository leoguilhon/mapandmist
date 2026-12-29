import {
  GRID_SIZE_MAX,
  GRID_SIZE_MIN,
  gridSizeIn,
  scaleFog,
  type Fog,
  type FogArea,
  type Scene,
} from '@app/shared';

export interface NewPicture {
  readonly fileName: string;
  /** As it was sent, and as it was stored. */
  readonly originalWidth: number;
  readonly originalHeight: number;
  readonly width: number;
  readonly height: number;
}

/** How far the shapes of two pictures may be apart to be the same map at another size. */
const SAME_SHAPE = 0.01;

/**
 * The grid and the fog of a map that gets another picture, so that every token, pin and
 * revealed room stays on the squares it was on. The same map at another size is stretched;
 * one of another shape got more room or lost some, and keeps the size of its squares.
 */
export function fitPicture(
  { width, height, grid }: Pick<Scene, 'width' | 'height' | 'grid'>,
  fog: Fog,
  picture: NewPicture,
): { gridSize: number; gridOffsetX: number; gridOffsetY: number; fogAreas: FogArea[] } {
  const stored = picture.width / picture.originalWidth;
  const written = gridSizeIn(picture.fileName, picture.originalWidth, picture.originalHeight);
  const isSame = Math.abs(picture.width / picture.height / (width / height) - 1) < SAME_SHAPE;
  const size = isSame ? (grid.size * picture.width) / width : (written ?? grid.size) * stored;
  const gridSize = Math.min(GRID_SIZE_MAX, Math.max(GRID_SIZE_MIN, size));
  const scale = gridSize / grid.size;
  return {
    gridSize,
    gridOffsetX: grid.offsetX * scale,
    gridOffsetY: grid.offsetY * scale,
    fogAreas: scaleFog(fog, scale),
  };
}
