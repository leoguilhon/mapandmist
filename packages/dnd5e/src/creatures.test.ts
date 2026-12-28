import { formatFormula, parseFormula } from '@app/dice';
import { describe, expect, it } from 'vitest';
import {
  CHALLENGES,
  changeHealth,
  doubleDice,
  ENTRY_SECTIONS,
  experienceOf,
  findRolls,
  fullHealth,
  LANGUAGES,
  newStatBlock,
  resizeHealth,
  squaresOf,
  StatBlock,
} from './index.js';
import { findMonster, SRD_MONSTERS } from './monsters/index.js';

const rolls = (text: string) =>
  findRolls(text)
    .filter(({ roll }) => roll)
    .map(({ text: written, roll }) => [written, roll!.kind, formatFormula(roll!.formula)]);

describe('rolls in a text', () => {
  it('finds the attack and the damage', () => {
    const text =
      'Ataque corpo a corpo com arma: +9 para acertar, alcance 3 m, um alvo. ' +
      'Acerto: 12 (2d6 + 5) de dano de concussão mais 3 (1d6) de dano de fogo.';
    expect(rolls(text)).toEqual([
      ['+9', 'attack', '1d20 + 9'],
      ['12 (2d6 + 5)', 'damage', '2d6 + 5'],
      ['3 (1d6)', 'damage', '1d6'],
    ]);
    expect(
      findRolls(text)
        .map((part) => part.text)
        .join(''),
    ).toBe(text);
  });

  it('reads what people write by themselves', () => {
    expect(rolls('−1 para acertar, 1D8+3 de dano')).toEqual([
      ['−1', 'attack', '1d20 - 1'],
      ['1D8+3', 'damage', '1d8 + 3'],
    ]);
    expect(rolls('1 (1d4 − 1) dano cortante; dura 1d4 horas')).toEqual([
      ['1 (1d4 − 1)', 'damage', '1d4 - 1'],
      ['1d4', 'other', '1d4'],
    ]);
    expect(rolls('2d6 + 1d4 + 2 de dano')).toEqual([['2d6 + 1d4 + 2', 'damage', '2d6 + 1d4 + 2']]);
  });

  it('reads English too', () => {
    const text =
      'Melee Weapon Attack: +9 to hit, reach 10 ft., one target. ' +
      'Hit: 12 (2d6 + 5) bludgeoning damage plus 3 (1d6) fire damage. It lasts 1d4 rounds.';
    expect(rolls(text)).toEqual([
      ['+9', 'attack', '1d20 + 9'],
      ['12 (2d6 + 5)', 'damage', '2d6 + 5'],
      ['3 (1d6)', 'damage', '1d6'],
      ['1d4', 'other', '1d4'],
    ]);
  });

  it('leaves everything else as it is', () => {
    for (const text of ['', 'CD 14, 9 m, +2 na CA', 'um d20', '999d6 de dano', 'x1d6', '1d6x']) {
      expect(rolls(text)).toEqual([]);
      expect(
        findRolls(text)
          .map((part) => part.text)
          .join(''),
      ).toBe(text);
    }
  });

  it('doubles only the dice of a critical hit', () => {
    expect(formatFormula(doubleDice(parseFormula('2d6 + 1d4 + 5')!))).toBe('4d6 + 2d4 + 5');
  });
});

describe('health of a creature', () => {
  it('goes down to zero and up to its maximum', () => {
    const hurt = changeHealth(fullHealth(7), { kind: 'damage', amount: 5 });
    expect(hurt).toEqual({ hitPoints: 2, temporary: 0, maximum: 7 });
    expect(changeHealth(hurt, { kind: 'damage', amount: 50 }).hitPoints).toBe(0);
    expect(changeHealth(hurt, { kind: 'heal', amount: 50 }).hitPoints).toBe(7);
  });

  it('keeps the unhurt unhurt when the maximum changes', () => {
    expect(resizeHealth(fullHealth(7), 12).hitPoints).toBe(12);
    expect(resizeHealth({ hitPoints: 5, temporary: 1, maximum: 7 }, 12)).toEqual({
      hitPoints: 5,
      temporary: 1,
      maximum: 12,
    });
    expect(resizeHealth({ hitPoints: 5, temporary: 0, maximum: 7 }, 3).hitPoints).toBe(3);
  });
});

describe('stat blocks', () => {
  it('starts with one that is valid', () => {
    expect(StatBlock.parse(newStatBlock())).toEqual(newStatBlock());
  });

  it('puts the challenges in order, each worth more than the last', () => {
    expect(CHALLENGES.slice(0, 5)).toEqual(['0', '1/8', '1/4', '1/2', '1']);
    expect(CHALLENGES).toHaveLength(34);
    const worth = CHALLENGES.map((challenge) =>
      experienceOf({ challenge, actions: [{ name: 'Mordida', text: '' }], reactions: [] }),
    );
    expect(worth).toEqual([...worth].sort((a, b) => a - b));
    expect(new Set(worth).size).toBe(worth.length);
  });
});

describe.each(LANGUAGES)('monsters of the SRD in %s', (language) => {
  const monsters = SRD_MONSTERS[language];

  it('are all complete', () => {
    expect(monsters).toHaveLength(317);
    expect(new Set(monsters.map(({ id }) => id)).size).toBe(317);
    expect(new Set(monsters.map(({ name }) => name)).size).toBe(317);
    for (const { id, name, otherName, statBlock } of monsters) {
      expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
      expect(name && otherName).toBeTruthy();
      expect(StatBlock.parse(statBlock), id).toEqual(statBlock);
    }
  });

  it('have the hit points their dice give on average', () => {
    for (const { id, statBlock } of monsters) {
      const average = parseFormula(statBlock.hitDice)!.reduce(
        (sum, term) =>
          sum +
          term.sign * (term.kind === 'number' ? term.value : (term.count * (term.sides + 1)) / 2),
        0,
      );
      expect(Math.max(1, Math.floor(average)), id).toBe(statBlock.hitPoints);
    }
  });

  it('can roll every attack they describe', () => {
    for (const { id, statBlock } of monsters) {
      for (const { name, text } of ENTRY_SECTIONS.flatMap((section) => statBlock[section])) {
        const attacks = rolls(text).filter(([, kind]) => kind === 'attack').length;
        expect(attacks, `${id}: ${name}`).toBe(
          text.split(/para acertar|to hit(?! points)/).length - 1,
        );
        // No dice are left behind in the plain text.
        const plain = findRolls(text).filter(({ roll }) => !roll);
        expect(
          plain.some((part) => /\d+d\d+/.test(part.text)),
          `${id}: ${name}`,
        ).toBe(false);
      }
    }
  });

  it('are found by id', () => {
    const goblin = findMonster('goblin', language)!;
    expect(goblin).toMatchObject({ name: 'Goblin', statBlock: { challenge: '1/4', hitPoints: 7 } });
    expect(experienceOf(goblin.statBlock)).toBe(50);
    expect(squaresOf(findMonster('adult-red-dragon')!.statBlock.size)).toBe(3);
    expect(experienceOf(findMonster('frog')!.statBlock)).toBe(0);
    expect(experienceOf(findMonster('shrieker')!.statBlock)).toBe(10);
    expect(findMonster('nobody')).toBeUndefined();
  });
});

it('has the same monsters in both languages', () => {
  expect(SRD_MONSTERS.pt.map(({ id }) => id)).toEqual(SRD_MONSTERS.en.map(({ id }) => id));
  // What is written changes, and the entries keep their order and their dice.
  const written = {
    ...{ subtype: '', alignment: '', armorNote: '', speed: '', vulnerabilities: '' },
    ...{ resistances: '', immunities: '', conditionImmunities: '', senses: '', languages: '' },
    ...{ legendaryIntro: '', traits: [], actions: [], reactions: [], legendary: [] },
  };
  for (const { id, name, otherName, statBlock } of SRD_MONSTERS.en) {
    const other = findMonster(id, 'pt')!;
    expect([other.otherName, other.name]).toEqual([name, otherName]);
    expect({ ...other.statBlock, ...written }, id).toEqual({ ...statBlock, ...written });
    for (const section of ENTRY_SECTIONS) {
      const dice = (block: StatBlock) =>
        block[section].map(({ text }) => (text.match(/\d+d\d+/g) ?? []).sort());
      expect(dice(other.statBlock), `${id}: ${section}`).toEqual(dice(statBlock));
    }
  }
});
