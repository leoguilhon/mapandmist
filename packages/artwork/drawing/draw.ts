import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { drawWithCodex, readSpent } from './codex.ts';
import { linesOf } from './seams.ts';
import { KINDS, requestFor, type Kind } from './sheets.ts';

/**
 * Draws the pictures that are missing or, with names, those again:
 * `pnpm --filter @app/artwork draw [names…]`. Some names are of a creature and of an item;
 * `items/elephant` is only the item. It stops before the plan is used up;
 * running it again goes on from there. With `PICTURE`, a sheet at hand is cut into the
 * names instead, in their order.
 */
const PACKAGE = path.join(import.meta.dirname, '..');
const AT_ONCE = Number(process.env.AT_ONCE ?? 3);
/** Percent of the plan after which nothing new is started. */
const HOURS_MAX = Number(process.env.HOURS_MAX ?? 85);
const WEEK_MAX = Number(process.env.WEEK_MAX ?? 60);
/** A sheet that is there already, which costs nothing. */
const { PICTURE } = process.env;
/** What is left out around a panel, in parts of it, where the neighbor may show. */
const EDGE = 0.012;
const SMALL = 160;
const QUALITY = 82;

interface Sheet {
  readonly kind: Kind;
  readonly side: number;
  readonly names: readonly string[];
}

const indexes = new Map<Kind, Record<string, string>>();
for (const kind of KINDS) {
  indexes.set(kind, JSON.parse(await readFile(indexFile(kind), 'utf8')) as Record<string, string>);
}

const wanted = process.argv.slice(2);
const unknown = wanted.filter((one) => !KINDS.some((kind) => nameIn(kind, one)));
if (unknown.length > 0) throw new Error(`Nobody described: ${unknown.join(', ')}`);

const sheets = KINDS.flatMap((kind) => {
  const names =
    wanted.length > 0
      ? wanted.flatMap((one) => nameIn(kind, one) ?? [])
      : Object.keys(kind.looks).filter((name) => !(name in indexes.get(kind)!));
  const panels = kind.side ** 2;
  return Array.from({ length: Math.ceil(names.length / panels) }, (_, page): Sheet => {
    const some = names.slice(page * panels, (page + 1) * panels);
    return { kind, side: Math.ceil(Math.sqrt(some.length)), names: some };
  });
});

let failed = 0;
let stopped = '';
let done = 0;
const total = sheets.length;
await Promise.all(Array.from({ length: Math.min(AT_ONCE, total) }, work));
console.log(`${done} of ${total} sheets, ${failed} failed. ${stopped}`);
process.exitCode = failed > 0 ? 1 : 0;

/** What was asked for, if it is of this kind. */
function nameIn({ folder, looks }: Kind, wanted: string): string | undefined {
  const name = wanted.startsWith(`${folder}/`) ? wanted.slice(folder.length + 1) : wanted;
  return name in looks ? name : undefined;
}

async function work(): Promise<void> {
  while (sheets.length > 0 && !stopped) {
    const { hours, week } = PICTURE ? { hours: 0, week: 0 } : await readSpent();
    if (hours >= HOURS_MAX || week >= WEEK_MAX) {
      stopped = `Stopped with ${hours}% of the hours and ${week}% of the week spent.`;
      return;
    }
    const sheet = sheets.shift();
    if (!sheet) return;
    const started = performance.now();
    try {
      await draw(sheet);
      done += 1;
      const seconds = Math.round((performance.now() - started) / 1000);
      console.log(`${done}/${total} ${seconds}s ${hours}%/${week}% ${sheet.names.join(' ')}`);
    } catch (error) {
      failed += 1;
      console.log(`FAILED ${sheet.names.join(' ')}: ${String(error)}`);
      // Something is wrong with more than one request.
      if (failed >= 5) stopped = 'Too many failed.';
    }
  }
}

async function draw({ kind, side, names }: Sheet): Promise<void> {
  // A sheet with room to spare gets more of the first ones, which nobody keeps.
  const all = Array.from({ length: side ** 2 }, (_, index) => names[index % names.length]!);
  const picture = PICTURE
    ? await readFile(PICTURE)
    : await drawWithCodex(requestFor(kind, side, all));
  const { columns, rows } = await linesOf(picture, side);
  for (const [index, name] of names.entries()) {
    const [column, row] = [index % side, Math.floor(index / side)];
    const [left, right] = [columns[column]!, columns[column + 1]!];
    const [top, bottom] = [rows[row]!, rows[row + 1]!];
    const edge = side === 1 ? 0 : Math.round((right - left) * EDGE);
    const region = {
      left: left + edge,
      top: top + edge,
      width: right - left - 2 * edge,
      height: bottom - top - 2 * edge,
    };
    const data = await sharp(picture)
      .extract(region)
      // The middle of a panel that is not a square.
      .resize(kind.size, kind.size)
      .webp({ quality: QUALITY })
      .toBuffer();
    const small = await sharp(data).resize(SMALL, SMALL).webp({ quality: QUALITY }).toBuffer();
    await writeFile(path.join(PACKAGE, kind.folder, `${name}.webp`), data);
    await writeFile(path.join(PACKAGE, kind.folder, `${name}-small.webp`), small);
    indexes.get(kind)![name] = idOf(data);
  }
  const sorted = Object.entries(indexes.get(kind)!).toSorted(([a], [b]) => (a < b ? -1 : 1));
  await writeFile(indexFile(kind), `${JSON.stringify(Object.fromEntries(sorted), null, 2)}\n`);
}

/** Looks like the id of any other image and changes with the picture. */
function idOf(data: Buffer): string {
  const hash = createHash('sha256').update(data).digest('hex');
  const parts = [hash.slice(0, 8), hash.slice(8, 12), `8${hash.slice(13, 16)}`];
  return [...parts, `a${hash.slice(17, 20)}`, hash.slice(20, 32)].join('-');
}

function indexFile({ folder }: Kind): string {
  return path.join(PACKAGE, 'src', `${folder}.json`);
}
