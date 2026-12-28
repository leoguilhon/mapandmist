import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { SITE, type SiteSheet } from '../src/site-descriptions.ts';
import { drawWithCodex, readSpent } from './codex.ts';
import { linesOf } from './seams.ts';

/**
 * Draws the art of the site, all of it or the sheets with these names:
 * `pnpm --filter @app/artwork draw:site [names…]`. With `PICTURE`, a sheet at hand is cut
 * instead, which costs nothing. With `FIX`, which says what is wrong in English, a scene
 * keeps its composition and only that changes; put it in the description as well.
 */
const FOLDER = path.join(import.meta.dirname, '..', 'site');
const WEEK_MAX = Number(process.env.WEEK_MAX ?? 60);
const { PICTURE, FIX } = process.env;
const EDGE = 0.014;
const QUALITY = 84;

const wanted = process.argv.slice(2);
const names = wanted.length > 0 ? wanted : Object.keys(SITE);
const unknown = names.filter((name) => !(name in SITE));
if (unknown.length > 0) throw new Error(`Nobody described: ${unknown.join(', ')}`);

if (FIX && (names.length !== 1 || SITE[names[0]!]!.side !== 1)) {
  throw new Error('FIX changes one scene at a time: give its name.');
}

await mkdir(FOLDER, { recursive: true });
if (!PICTURE) {
  const { week } = await readSpent();
  if (week >= WEEK_MAX) throw new Error(`Stopped with ${week}% of the week spent.`);
}
const results = await Promise.allSettled(names.map((name) => draw(SITE[name]!)));
for (const [index, result] of results.entries()) {
  console.log(names[index], result.status === 'fulfilled' ? 'done' : String(result.reason));
  if (result.status === 'rejected') process.exitCode = 1;
}

async function draw(sheet: SiteSheet): Promise<void> {
  const { side, width } = sheet;
  const looks = Object.keys(sheet.looks);
  const picture = PICTURE
    ? await readFile(PICTURE)
    : FIX
      ? await drawWithCodex(
          fixOf(FIX),
          await sharp(await readFile(fileOf(looks[0]!)))
            .png()
            .toBuffer(),
        )
      : await drawWithCodex(requestFor(sheet));
  if (side === 1) {
    const image = sharp(picture).resize({ width, withoutEnlargement: true });
    await writeFile(fileOf(looks[0]!), await image.webp({ quality: QUALITY }).toBuffer());
    return;
  }
  const { columns, rows } = await linesOf(picture, side);
  for (const [index, name] of looks.entries()) {
    const [column, row] = [index % side, Math.floor(index / side)];
    const [left, top] = [columns[column]!, rows[row]!];
    const edge = Math.round((columns[column + 1]! - left) * EDGE);
    const data = await sharp(picture)
      .extract({
        left: left + edge,
        top: top + edge,
        width: columns[column + 1]! - left - 2 * edge,
        height: rows[row + 1]! - top - 2 * edge,
      })
      .resize(width, width)
      .webp({ quality: QUALITY })
      .toBuffer();
    await writeFile(fileOf(name), data);
  }
}

function fixOf(change: string): string {
  return `Change only this: ${change}. Keep all that this does not mention exactly as it is: the same composition, framing, 3:2 size, subjects, poses, places, colors, light and style.`;
}

function requestFor({ side, style, looks }: SiteSheet): string {
  const [first, ...others] = Object.values(looks);
  if (others.length === 0) {
    return `Create one wide landscape image, 3:2, high resolution, for the website of an original fantasy tabletop game. ${first}. Style: ${style}.`;
  }
  const panels = [first, ...others].map(
    (look, index) => `Row ${Math.floor(index / side) + 1}, column ${(index % side) + 1}: ${look}.`,
  );
  return `Create one square image, high resolution: a ${side}x${side} sheet with ${side * side} separate illustrations for the website of an original fantasy tabletop game, each one in its own equal square panel, exactly aligned to a ${side}x${side} grid with no borders and no gaps. Style: ${style}. ${panels.join(' ')}`;
}

function fileOf(name: string): string {
  return path.join(FOLDER, `${name}.webp`);
}
