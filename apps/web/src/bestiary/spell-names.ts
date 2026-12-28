import type { Entry } from '@app/dnd5e';

/** Whether an entry lists spells, as "Innate Spellcasting" and "Conjuração" do. */
export function castsSpells({ name }: Pick<Entry, 'name'>): boolean {
  return /^(conjuração|(innate )?spellcasting)/i.test(name);
}

interface Piece {
  readonly text: string;
  /** What may be the name of a spell. */
  readonly spell?: string;
}

/**
 * Splits a line such as "1st level (4 slots): detect magic, mage armor*"
 * around every name after the colon. Any other line stays whole.
 */
export function findSpellNames(line: string): Piece[] {
  const colon = line.indexOf(': ');
  if (colon === -1) return [{ text: line }];
  const pieces: Piece[] = [{ text: line.slice(0, colon + 2) }];
  for (const part of line.slice(colon + 2).split(/(,\s*)/)) {
    // "light (1/day)" and "mind blank*" are still "light" and "mind blank".
    const [, name = '', rest = ''] = /^([^(*.;]*[^(*.;\s])(.*)$/s.exec(part) ?? [];
    if (!name || part.startsWith(',')) pieces.push({ text: part });
    else pieces.push({ text: name, spell: name }, ...(rest ? [{ text: rest }] : []));
  }
  return pieces;
}
