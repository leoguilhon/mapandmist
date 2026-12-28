import { formatFormula, parseFormula, type Formula } from '@app/dice';
import { ROLL_LABEL_MAX } from '@app/shared';

/** What a line typed in the chat asks for. */
export type Command =
  | { readonly kind: 'say'; readonly text: string }
  | {
      readonly kind: 'roll';
      readonly formula: Formula;
      readonly label: string;
      /** Only for the game master, whatever is chosen for the rest of the chat. */
      readonly secret: boolean;
    }
  | { readonly kind: 'invalid-formula' }
  | { readonly kind: 'unknown-command' };

const ROLL = ['r', 'roll'];
const SECRET_ROLL = ['gmr', 'gmroll', 'gr'];

/** Reads "/r 2d6+3 # reason" as a roll and anything without a slash as a message. */
export function parseCommand(line: string): Command {
  const text = line.trim();
  const command = /^\/(\S*)([^#]*)(?:#([^]*))?$/.exec(text);
  if (!command) return { kind: 'say', text };
  const [, name = '', written = '', reason = ''] = command;
  const secret = SECRET_ROLL.includes(name.toLowerCase());
  if (!secret && !ROLL.includes(name.toLowerCase())) return { kind: 'unknown-command' };
  const formula = parseFormula(written);
  if (!formula) return { kind: 'invalid-formula' };
  return { kind: 'roll', formula, label: reason.trim().slice(0, ROLL_LABEL_MAX), secret };
}

/** Adds a die to the roll being written; a message in its place becomes the reason for it. */
export function addDie(line: string, sides: number): string {
  const command = parseCommand(line);
  const written = command.kind === 'roll' ? command.formula : [];
  const same = written.find(
    (term) => term.kind === 'dice' && term.sides === sides && term.sign === 1 && !term.keep,
  );
  const formula: Formula = same
    ? written.map((term) =>
        term === same && term.kind === 'dice' ? { ...term, count: term.count + 1 } : term,
      )
    : [...written, { kind: 'dice', sign: 1, count: 1, sides }];
  const added = formatFormula(formula);
  const name = command.kind === 'roll' && command.secret ? 'gmr' : 'r';
  const reason =
    command.kind === 'roll' ? command.label : command.kind === 'say' ? command.text : '';
  // Over the limits: leave what was written.
  if (!parseFormula(added)) return line;
  return `/${name} ${added}${reason ? ` # ${reason}` : ''}`;
}
