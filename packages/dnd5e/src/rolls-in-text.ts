import { modifierTerms, parseFormula, type Formula } from '@app/dice';

/** A piece of a text, with what it says to roll, if anything. */
export interface TextPart {
  readonly text: string;
  readonly roll?: {
    /** "other" is any other number, such as for how many hours something lasts. */
    readonly kind: 'attack' | 'damage' | 'other';
    readonly formula: Formula;
  };
}

const DICE = String.raw`\d+d\d+(?:\s*[+−-]\s*\d+(?:d\d+)?)*`;
/** "+4 to hit" or "+4 para acertar", "7 (1d8 + 3)" or "2d6". */
const ROLL = new RegExp(
  String.raw`(?<hit>[+−-]\s?\d+)(?= to hit| para acertar)|(?<![\p{L}\d])(?:\d+ \((?<average>${DICE})\)|(?<dice>${DICE}))(?![\p{L}\d])`,
  'giu',
);
/** "fire damage", "damage" or "de dano de fogo". */
const IS_DAMAGE = /^\s*(?:(?:de\s+)?dano|(?:[a-z]+\s+){0,2}damage)\b/i;

/**
 * Finds what can be rolled in the text of a creature, as the rules write it in
 * English and in Portuguese: a campaign may have texts in both. The parts together are
 * the whole text.
 */
export function findRolls(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let end = 0;
  for (const match of text.matchAll(ROLL)) {
    const { hit, average, dice } = match.groups!;
    const after = match.index + match[0].length;
    const formula = hit ? attackFormula(hit) : parseFormula(average ?? dice ?? '');
    if (!formula) continue;
    const kind = hit ? 'attack' : IS_DAMAGE.test(text.slice(after)) ? 'damage' : 'other';
    if (match.index > end) parts.push({ text: text.slice(end, match.index) });
    parts.push({ text: match[0], roll: { kind, formula } });
    end = after;
  }
  if (end < text.length) parts.push({ text: text.slice(end) });
  return parts;
}

function attackFormula(hit: string): Formula {
  const size = Number(hit.slice(1));
  return attackRoll(hit.startsWith('+') ? size : -size);
}

/** A d20 with a bonus as it is written in a stat block. */
export function attackRoll(modifier: number): Formula {
  return [{ kind: 'dice', sign: 1, count: 1, sides: 20 }, ...modifierTerms(modifier)];
}
