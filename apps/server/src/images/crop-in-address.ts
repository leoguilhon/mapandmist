import { Crop } from '@app/shared';
import { z } from 'zod';

/** The body is the picture, so the square of it comes in the address. */
export const CropInAddress = z
  .strictObject({ x: z.coerce.number(), y: z.coerce.number(), size: z.coerce.number() })
  .pipe(Crop);
