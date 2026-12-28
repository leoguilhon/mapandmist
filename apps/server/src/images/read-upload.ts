import { IMAGE_BYTES_MAX, IMAGE_TYPES } from '@app/shared';
import type { Request } from 'express';
import { refuse } from '../http/errors.js';

/**
 * The image sent as the body of a request. Read only after the route checked who
 * is asking, so nobody else makes the server hold large bodies.
 */
export async function readUpload(request: Request): Promise<Buffer> {
  const type = request.headers['content-type'];
  if (!IMAGE_TYPES.some((allowed) => allowed === type)) throw refuse('image-invalid');
  if (Number(request.headers['content-length']) > IMAGE_BYTES_MAX) throw refuse('image-too-large');
  const chunks: Buffer[] = [];
  let length = 0;
  for await (const chunk of request as AsyncIterable<Buffer>) {
    length += chunk.length;
    // The length header is optional, so what arrives is counted too.
    if (length > IMAGE_BYTES_MAX) throw refuse('image-too-large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
