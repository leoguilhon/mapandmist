/** Limits that keep a roll readable and cheap. */
export const FORMULA_MAX = 100;
export const DICE_MAX = 100;
export const SIDES_MAX = 1000;
export const NUMBER_MAX = 9999;
const TERMS_MAX = 20;

/** The dice people have in their hands; a d100 is a pair of d10. */
export const THROWN_SIDES: readonly number[] = [4, 6, 8, 10, 12, 20, 100];
/** How many of them, with a d100 as two, still fit in a hand and on a small screen. */
export const THROWN_MAX = 12;

export interface DiceTerm {
  readonly kind: 'dice';
  readonly sign: 1 | -1;
  readonly count: number;
  readonly sides: number;
  /** Only the best or worst of these dice count. */
  readonly keep?: { readonly which: 'highest' | 'lowest'; readonly count: number };
}

export interface NumberTerm {
  readonly kind: 'number';
  readonly sign: 1 | -1;
  readonly value: number;
}

export type Term = DiceTerm | NumberTerm;
export type Formula = readonly Term[];

export interface RolledDie {
  readonly value: number;
  readonly kept: boolean;
}

export type RolledTerm =
  | {
      readonly kind: 'dice';
      readonly sign: 1 | -1;
      readonly sides: number;
      readonly dice: readonly RolledDie[];
    }
  | NumberTerm;

export interface RollResult {
  readonly formula: string;
  readonly terms: readonly RolledTerm[];
  readonly total: number;
}

const TERM = /([+-])(?:(\d{0,4})d(\d{1,5}|%)(?:k([hl])(\d{1,4})?)?|(\d{1,5}))/y;

/**
 * Reads a formula such as "2d6+3", "d20 - 1" or "4d6kh3" (keep the highest 3).
 * Undefined when it is not one, has no dice or goes over the limits.
 */
export function parseFormula(text: string): Formula | undefined {
  if (text.length > FORMULA_MAX) return undefined;
  const compact = text.toLowerCase().replaceAll('−', '-').replace(/\s+/g, '');
  const source = /^[+-]/.test(compact) ? compact : `+${compact}`;
  const terms: Term[] = [];
  let dice = 0;
  for (TERM.lastIndex = 0; TERM.lastIndex < source.length;) {
    const match = TERM.exec(source);
    if (!match || terms.length === TERMS_MAX) return undefined;
    const sign = match[1] === '-' ? -1 : 1;
    if (match[3] === undefined) {
      const value = Number(match[6]);
      if (value > NUMBER_MAX) return undefined;
      terms.push({ kind: 'number', sign, value });
      continue;
    }
    const count = match[2] ? Number(match[2]) : 1;
    const sides = match[3] === '%' ? 100 : Number(match[3]);
    const kept = match[5] ? Number(match[5]) : 1;
    dice += count;
    if (count < 1 || sides < 2 || sides > SIDES_MAX || dice > DICE_MAX) return undefined;
    if (!match[4]) {
      terms.push({ kind: 'dice', sign, count, sides });
      continue;
    }
    if (kept < 1 || kept > count) return undefined;
    const which = match[4] === 'h' ? 'highest' : 'lowest';
    terms.push({ kind: 'dice', sign, count, sides, keep: { which, count: kept } });
  }
  return dice > 0 ? terms : undefined;
}

/** The same formula in one fixed way of writing it. */
export function formatFormula(formula: Formula): string {
  return formula
    .map((term, index) => {
      const sign = term.sign === -1 ? '- ' : index > 0 ? '+ ' : '';
      if (term.kind === 'number') return `${sign}${term.value}`;
      const { count, sides, keep } = term;
      const kept = keep ? `k${keep.which === 'highest' ? 'h' : 'l'}${keep.count}` : '';
      return `${sign}${count}d${sides}${kept}`;
    })
    .join(' ');
}

/** A bonus or penalty as a term; none for zero. */
export function modifierTerms(value: number): NumberTerm[] {
  if (value === 0) return [];
  return [{ kind: 'number', sign: value < 0 ? -1 : 1, value: Math.abs(value) }];
}

/** A formula several times over; none for zero. */
export function repeatFormula(formula: Formula, times: number): Formula {
  return Array.from({ length: times }, () => formula).flat();
}

/** Puts dice of a kind and all the numbers together: "8d6 + 1 + 2d6 + 3" becomes "10d6 + 4". */
export function simplifyFormula(formula: Formula): Formula {
  const dice: DiceTerm[] = [];
  let modifier = 0;
  for (const term of formula) {
    if (term.kind === 'number') {
      modifier += term.sign * term.value;
      continue;
    }
    const same = dice.findIndex(
      ({ sign, sides, keep }) => sign === term.sign && sides === term.sides && !keep && !term.keep,
    );
    if (same === -1) dice.push(term);
    else dice[same] = { ...term, count: dice[same]!.count + term.count };
  }
  return [...dice, ...modifierTerms(modifier)];
}

/** Rolls a formula; `die` returns a number from 1 to the sides it is given. */
export function rollFormula(formula: Formula, die: (sides: number) => number): RollResult {
  let total = 0;
  const terms = formula.map((term): RolledTerm => {
    if (term.kind === 'number') {
      total += term.sign * term.value;
      return term;
    }
    const values = Array.from({ length: term.count }, () => die(term.sides));
    const kept = keptOf(values, term.keep);
    const dice = values.map((value, index) => ({ value, kept: kept.has(index) }));
    for (const { value, kept } of dice) if (kept) total += term.sign * value;
    return { kind: 'dice', sign: term.sign, sides: term.sides, dice };
  });
  return { formula: formatFormula(formula), terms, total };
}

/** The positions of the dice that count. */
function keptOf(values: readonly number[], keep: DiceTerm['keep']): Set<number> {
  const order = values.map((_, index) => index);
  if (!keep) return new Set(order);
  const direction = keep.which === 'highest' ? -1 : 1;
  order.sort((a, b) => direction * (values[a]! - values[b]!));
  return new Set(order.slice(0, keep.count));
}

/** The sides of every die of a formula, in the order they are rolled. */
export function diceOf(formula: Formula): readonly number[] {
  return formula.flatMap((term) =>
    term.kind === 'dice' ? Array.from({ length: term.count }, () => term.sides) : [],
  );
}

/** Every die of a roll with its number, in the order they were rolled. */
export function rolledDice({
  terms,
}: Pick<RollResult, 'terms'>): readonly (RolledDie & { readonly sides: number })[] {
  return terms.flatMap((term) =>
    term.kind === 'dice' ? term.dice.map((die) => ({ ...die, sides: term.sides })) : [],
  );
}

/** Whether these dice can be thrown by hand. */
export function canThrow(sides: readonly number[]): boolean {
  const solids = sides.reduce((count, one) => count + (one === 100 ? 2 : 1), 0);
  return solids > 0 && solids <= THROWN_MAX && sides.every((one) => THROWN_SIDES.includes(one));
}

/** What the die shows when a roll has exactly one d20 that counts. */
export function naturalD20({ terms }: Pick<RollResult, 'terms'>): number | undefined {
  const twenties = terms
    .filter((term) => term.kind === 'dice' && term.sides === 20)
    .flatMap((term) => (term.kind === 'dice' ? term.dice : []))
    .filter(({ kept }) => kept);
  return twenties.length === 1 ? twenties[0]!.value : undefined;
}
