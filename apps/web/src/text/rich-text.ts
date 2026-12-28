import type { Formula } from '@app/dice';
import { findRolls } from '@app/dnd5e';
import { MESSAGE_MAX } from '@app/shared';

/** A piece of a line: plain text, a link to something with a name, or something to roll. */
export interface Run {
  readonly text: string;
  readonly strong: boolean;
  /** The name of what it opens. */
  readonly link?: string;
  readonly roll?: Formula;
}
export type Line = readonly Run[];

export type Block =
  | { readonly kind: 'subtitle' | 'paragraph'; readonly line: Line }
  /** For the players, as it is written. */
  | { readonly kind: 'list' | 'aloud'; readonly lines: readonly Line[] }
  | { readonly kind: 'table'; readonly head: readonly Line[]; readonly rows: readonly Line[][] };

const LINK = /\[\[([^[\]|]+)(?:\|([^[\]]+))?\]\]/g;

const CELL_EDGE = ' | ';

/**
 * Reads the markup of pages, spells and items. Every line is a paragraph, "## " a
 * subtitle, "- " an item, "> " something to read aloud and "a | b" a row of a
 * table, the first of which has its titles; lines of the last three that follow
 * each other belong together. **Bold** and [[links]] go inside them.
 */
export function readText(text: string): Block[] {
  const blocks: Block[] = [];
  let group: { kind: 'list' | 'aloud'; lines: Line[] } | undefined;
  let rows: Line[][] | undefined;
  for (const written of text.split('\n')) {
    const line = written.trim();
    const kind = /^[-•]\s/.test(line) ? 'list' : line.startsWith('>') ? 'aloud' : undefined;
    if (kind) {
      if (group?.kind !== kind) {
        group = { kind, lines: [] };
        blocks.push(group);
      }
      const content = line.slice(1).trim();
      if (content) group.lines.push(readLine(content));
      rows = undefined;
      continue;
    }
    group = undefined;
    if (line.includes(CELL_EDGE)) {
      const cells = line.split(CELL_EDGE).map((cell) => readLine(cell.trim()));
      if (rows) rows.push(cells);
      else blocks.push({ kind: 'table', head: cells, rows: (rows = []) });
      continue;
    }
    rows = undefined;
    const subtitle = /^#+\s+(.*)$/.exec(line)?.[1];
    if (subtitle) blocks.push({ kind: 'subtitle', line: readLine(subtitle) });
    else if (line) blocks.push({ kind: 'paragraph', line: readLine(line) });
  }
  return blocks.filter((block) => !('lines' in block) || block.lines.length > 0);
}

function readLine(line: string): Run[] {
  const parts = line.split('**');
  // One that is never closed is only text.
  if (parts.length % 2 === 0) parts.push(`${parts.splice(-2, 1)[0]!}**${parts.pop()!}`);
  return parts.flatMap((part, index) => readRuns(part, index % 2 === 1));
}

function readRuns(text: string, strong: boolean): Run[] {
  const runs: Run[] = [];
  let end = 0;
  const addText = (piece: string) => {
    for (const { text: written, roll } of findRolls(piece)) {
      runs.push({ text: written, strong, ...(roll && { roll: roll.formula }) });
    }
  };
  for (const match of text.matchAll(LINK)) {
    const link = match[1]!.trim();
    addText(text.slice(end, match.index));
    runs.push({ text: match[2]?.trim() || link, strong, link });
    end = match.index + match[0].length;
  }
  addText(text.slice(end));
  return runs;
}

/** Something to read aloud as chat messages: a single one unless it is too long. */
export function messagesOf(lines: readonly Line[]): string[] {
  const written = lines.map((line) => line.map(({ text }) => text).join(''));
  const whole = written.join('\n');
  if (whole.length <= MESSAGE_MAX) return [whole];
  return written.flatMap((line) => {
    const parts: string[] = [];
    let rest = line;
    while (rest.length > MESSAGE_MAX) {
      const space = rest.lastIndexOf(' ', MESSAGE_MAX);
      const cut = space > 0 ? space : MESSAGE_MAX;
      parts.push(rest.slice(0, cut));
      rest = rest.slice(cut).trim();
    }
    return [...parts, rest].filter(Boolean);
  });
}
