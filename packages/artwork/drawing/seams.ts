import sharp from 'sharp';

/** How far from its place a line between two panels may be, in parts of a panel. */
const REACH = 0.2;
/** The share of a line where the color jumps, from which it is one between two panels. */
const SURE = 0.5;
/** How much the three colors of a pixel change together, at least, where it jumps. */
const JUMP = 5;

interface Pixels {
  readonly data: Buffer;
  readonly width: number;
  readonly height: number;
}

/**
 * Where the panels of a sheet begin and end: rows and columns are not always of the same
 * size, and a cut in equal parts would show a strip of the neighbor. The edges of the
 * sheet included; a line nobody can tell is where it should be.
 */
export async function linesOf(
  picture: Buffer,
  side: number,
): Promise<{ readonly columns: readonly number[]; readonly rows: readonly number[] }> {
  const { data, info } = await sharp(picture)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const pixels = { data, width: info.width, height: info.height };
  return { columns: linesAlong(pixels, side, false), rows: linesAlong(pixels, side, true) };
}

function linesAlong(pixels: Pixels, side: number, isRow: boolean): number[] {
  const length = isRow ? pixels.height : pixels.width;
  const panel = length / side;
  const inner = Array.from({ length: side - 1 }, (_, index) => {
    const expected = Math.round((index + 1) * panel);
    const reach = Math.round(panel * REACH);
    let [line, most] = [expected, SURE];
    for (let at = expected - reach; at <= expected + reach; at += 1) {
      const share = jumpsAt(pixels, at, isRow);
      if (share > most) [line, most] = [at, share];
    }
    return line;
  });
  return [0, ...inner, length];
}

/** The share of a line where the color changes at once, and not little by little. */
function jumpsAt({ data, width, height }: Pixels, at: number, isRow: boolean): number {
  const length = isRow ? width : height;
  let jumps = 0;
  for (let along = 0; along < length; along += 1) {
    const colorAt = (offset: number, channel: number) => {
      const across = at + offset;
      return data[(isRow ? across * width + along : along * width + across) * 3 + channel]!;
    };
    let [jump, calm] = [0, 0];
    for (const channel of [0, 1, 2]) {
      const before = (colorAt(-3, channel) + colorAt(-2, channel)) / 2;
      const after = (colorAt(1, channel) + colorAt(2, channel)) / 2;
      jump += Math.abs(before - after);
      calm += Math.abs(colorAt(-6, channel) - colorAt(-3, channel));
      calm += Math.abs(colorAt(2, channel) - colorAt(5, channel));
    }
    if (jump > JUMP && jump > 1.2 * calm) jumps += 1;
  }
  return jumps / length;
}
