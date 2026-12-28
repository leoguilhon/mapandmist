import { readFile } from 'node:fs/promises';
import type { Fog } from '@app/shared';
import sharp from 'sharp';

/** What players see where the fog is, a little lighter than the table around the map. */
const FOG_COLOR = [21, 30, 27] as const;
/** Shows through maps with see-through parts, as on the table. */
const TABLE_COLOR = '#0a100e';
/** How many pictures are kept; more than that many tables with fog at once draw again. */
const KEPT = 8;

/**
 * The maps players get while there is fog: a picture that has nothing of what is
 * covered, so not even the browser of a player knows it. It is drawn when first
 * asked for and kept until the fog changes, because a table asks for it at once.
 */
export class Veils {
  private readonly drawn = new Map<string, Promise<Buffer>>();

  picture(veilId: string, mapFile: string, fog: Fog): Promise<Buffer> {
    const known = this.drawn.get(veilId);
    if (known) return known;
    const picture = drawVeil(mapFile, fog);
    this.drawn.set(veilId, picture);
    picture.catch(() => this.drawn.delete(veilId));
    const [oldest] = this.drawn.keys();
    if (this.drawn.size > KEPT && oldest) this.drawn.delete(oldest);
    return picture;
  }
}

async function drawVeil(mapFile: string, fog: Fog): Promise<Buffer> {
  // Given the path, sharp would keep the file open, and Windows would not delete it.
  const { data, info } = await sharp(await readFile(mapFile))
    .flatten({ background: TABLE_COLOR })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const revealed = await sharp(Buffer.from(stencilOf(fog, width, height)))
    .extractChannel(0)
    .raw()
    .toBuffer();
  const [red, green, blue] = FOG_COLOR;
  for (let pixel = 0, at = 0; pixel < revealed.length; pixel += 1, at += channels) {
    if (revealed[pixel]! > 127) continue;
    data[at] = red;
    data[at + 1] = green;
    data[at + 2] = blue;
  }
  // Quick rather than small: people wait for it at the table.
  return sharp(data, { raw: { width, height, channels } })
    .webp({ quality: 85, effort: 0 })
    .toBuffer();
}

/** White where the map shows and black where the fog is. */
function stencilOf(fog: Fog, width: number, height: number): string {
  const areas = fog.map(
    ({ reveals, points }) =>
      `<polygon fill="${reveals ? '#fff' : '#000'}" points="${points.join(' ')}"/>`,
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" shape-rendering="crispEdges"><rect width="100%" height="100%"/>${areas.join('')}</svg>`;
}
