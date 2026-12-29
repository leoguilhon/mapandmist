import { MESSAGE_MAX } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { messagesOf, passagesOf, readText } from './rich-text.js';

describe('readText', () => {
  const plain = (text: string) => ({ text, strong: false });

  it('reads what each line is', () => {
    const text = '## Pistas\nUma porta.\n- Uma\n- Duas\n\n- Outra lista\n> Está escuro.\n> E frio.';
    expect(readText(text)).toEqual([
      { kind: 'subtitle', line: [plain('Pistas')] },
      { kind: 'paragraph', line: [plain('Uma porta.')] },
      { kind: 'list', lines: [[plain('Uma')], [plain('Duas')]] },
      { kind: 'list', lines: [[plain('Outra lista')]] },
      { kind: 'aloud', lines: [[plain('Está escuro.')], [plain('E frio.')]] },
    ]);
  });

  it('finds links, bold text and rolls inside a line', () => {
    const [block] = readText('Três [[Rato gigante|ratos]] e **2d6** de dano, ou [[A porta]].');
    expect(block).toMatchObject({
      line: [
        plain('Três '),
        { text: 'ratos', link: 'Rato gigante' },
        plain(' e '),
        { text: '2d6', strong: true, roll: [{ count: 2, sides: 6 }] },
        plain(' de dano, ou '),
        { text: 'A porta', link: 'A porta' },
        plain('.'),
      ],
    });
  });

  it('reads rows that follow each other as a table', () => {
    const cells = (...texts: string[]) => texts.map((text) => [plain(text)]);
    expect(readText('Role:\nDado | Efeito\n1 | Fogo\n2 | [[Luz|brilho]]\nFim.')).toEqual([
      { kind: 'paragraph', line: [plain('Role:')] },
      {
        kind: 'table',
        head: cells('Dado', 'Efeito'),
        rows: [cells('1', 'Fogo'), [[plain('2')], [{ ...plain('brilho'), link: 'Luz' }]]],
      },
      { kind: 'paragraph', line: [plain('Fim.')] },
    ]);
  });

  it('keeps apart what gives something away', () => {
    const [block] = readText('Um baú. ||Tem **ouro** e um [[Rato]].|| Abra.');
    if (block?.kind !== 'paragraph') throw new Error('Not a paragraph.');
    const passages = passagesOf(block.line);
    expect(passages.map((passage) => passage.map(({ text }) => text).join(''))).toEqual([
      'Um baú. ',
      'Tem ouro e um Rato.',
      ' Abra.',
    ]);
    expect(passages.map(([run]) => run!.spoiler !== undefined)).toEqual([false, true, false]);
    expect(passages[1]).toContainEqual(expect.objectContaining({ text: 'ouro', strong: true }));
    expect(readText('a || b')).toEqual([{ kind: 'paragraph', line: [plain('a || b')] }]);
  });

  it('leaves alone what is not closed', () => {
    const written = (text: string) =>
      readText(text).flatMap((block) =>
        'line' in block ? block.line.map((run) => run.text).join('') : [],
      );
    expect(written('Um ** solto')).toEqual(['Um ** solto']);
    expect(written('a **b** c ** d')).toEqual(['a b c ** d']);
    expect(written('[[sem fim] e -1')).toEqual(['[[sem fim] e -1']);
    expect(readText('>\n\n-\n   ')).toEqual([{ kind: 'paragraph', line: [plain('-')] }]);
  });
});

it('sends what is read aloud in messages that fit', () => {
  const [short] = readText('> Está **escuro**.\n> E [[Frio|frio]].');
  expect(messagesOf('lines' in short! ? short.lines : [])).toEqual(['Está escuro.\nE frio.']);
  const [long] = readText(`> ${'palavra '.repeat(300)}\n> Fim.`);
  const messages = messagesOf('lines' in long! ? long.lines : []);
  expect(messages.length).toBeGreaterThan(2);
  expect(messages.at(-1)).toBe('Fim.');
  for (const message of messages) expect(message.length).toBeLessThanOrEqual(MESSAGE_MAX);
  expect(messages.slice(0, -1).join(' ')).toBe('palavra '.repeat(300).trim());
});
