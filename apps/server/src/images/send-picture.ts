import type { Response } from 'express';

/** Answers with a stored picture. */
export async function sendPicture(
  response: Response,
  { root, name }: { readonly root: string; readonly name: string },
  cacheControl: string,
): Promise<void> {
  const headers = { 'cache-control': cacheControl, 'x-content-type-options': 'nosniff' };
  await new Promise<void>((done, fail) =>
    // A download the browser gives up on is not an error. The header is set here:
    // without cacheControl off, Express would write its own.
    response.sendFile(name, { root, headers, cacheControl: false }, (error) =>
      error && !response.headersSent ? fail(error) : done(),
    ),
  );
}
