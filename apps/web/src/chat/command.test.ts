import { formatFormula } from '@app/dice';
import { describe, expect, it } from 'vitest';
import { addDie, parseCommand } from './command.js';

const read = (line: string) => {
  const command = parseCommand(line);
  if (command.kind !== 'roll') return command;
  return { ...command, formula: formatFormula(command.formula) };
};

describe('chat commands', () => {
  it('takes a line without a slash as a message', () => {
    expect(read('  Abro a porta # devagar ')).toEqual({
      kind: 'say',
      text: 'Abro a porta # devagar',
    });
    expect(read('1d20')).toEqual({ kind: 'say', text: '1d20' });
  });

  it('reads rolls with or without a reason, in the open or in secret', () => {
    const roll = { kind: 'roll', label: '', secret: false };
    expect(read('/r 2d6+3')).toEqual({ ...roll, formula: '2d6 + 3' });
    expect(read('/ROLL d20 # Queda #2')).toEqual({ ...roll, formula: '1d20', label: 'Queda #2' });
    expect(read('/r 1d8#dano')).toEqual({ ...roll, formula: '1d8', label: 'dano' });
    expect(read('/gmr d20')).toEqual({ ...roll, formula: '1d20', secret: true });
    expect(read(`/r d20 # ${'x'.repeat(99)}`)).toMatchObject({ label: 'x'.repeat(60) });
  });

  it('says what it does not understand', () => {
    expect(read('/r')).toEqual({ kind: 'invalid-formula' });
    expect(read('/r goblin')).toEqual({ kind: 'invalid-formula' });
    expect(read('/dance')).toEqual({ kind: 'unknown-command' });
    expect(read('/')).toEqual({ kind: 'unknown-command' });
  });
});

describe('dice buttons', () => {
  it('build a roll one die at a time', () => {
    const line = [20, 6, 6, 6].reduce(addDie, '');
    expect(line).toBe('/r 1d20 + 3d6');
    expect(addDie('/gmr 1d8 + 2 # Dano', 8)).toBe('/gmr 2d8 + 2 # Dano');
    expect(addDie('/r 2d20kh1', 20)).toBe('/r 2d20kh1 + 1d20');
  });

  it('keep a message as the reason, and never go over the limits', () => {
    expect(addDie('Pulo o muro', 20)).toBe('/r 1d20 # Pulo o muro');
    expect(addDie('/r ', 4)).toBe('/r 1d4');
    expect(addDie('/r 100d6', 6)).toBe('/r 100d6');
  });
});
