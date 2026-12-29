import { describe, expect, it } from 'vitest';
import { newState, kitOf } from './character-state.js';
import { CLASS_IDS, classOf, notesHave, withFeature } from './classes.js';
import { featuresAt } from './class-features.js';
import { SRD_CATALOG } from './compendium/index.js';
import {
  BACKGROUND_IDS,
  CLASS_STARTS,
  Creation,
  createCharacter,
  mayCreate,
  POINTS,
  pointsSpent,
  RACE_IDS,
  spellCounts,
  suggest,
} from './creation.js';
import { creationWords } from './creation-text.js';
import { armorClassOf } from './equipment.js';
import { LANGUAGES } from './language.js';
import { Sheet } from './sheet.js';

const catalog = SRD_CATALOG.en;
let next = 0;
const newId = () => `00000000-0000-4000-8000-${String(++next).padStart(12, '0')}`;
const make = (choice: Creation, language: 'en' | 'pt' = 'en') =>
  createCharacter(choice, creationWords(choice, language), newId);
const armorOf = (choice: Creation) => {
  const { sheet, belongings } = make(choice);
  return armorClassOf(sheet, kitOf({ ...newState(sheet), ...belongings }, catalog).items).total;
};

describe('a new character', () => {
  it('has a suggestion the rules allow for every race, class and background', () => {
    for (const race of RACE_IDS)
      for (const classId of CLASS_IDS)
        for (const background of BACKGROUND_IDS) {
          const choice = Creation.parse(suggest(race, classId, background));
          const about = `${race} ${classId} ${background}`;
          expect(mayCreate(choice, catalog), about).toBe(true);
          expect(pointsSpent(choice.scores)).toBe(POINTS);
          // Nothing is left open.
          expect(choice.classSkills, about).toHaveLength(CLASS_STARTS[classId].skillCount);
          expect(choice.backgroundSkills, about).toHaveLength(2);
          const counts = spellCounts(choice);
          expect(choice.cantrips, about).toHaveLength(counts.cantrips);
          expect(choice.spells, about).toHaveLength(counts.spells);
        }
  });

  it('makes sheets that hold in both languages, with kits of the SRD', () => {
    for (const language of LANGUAGES)
      for (const race of RACE_IDS)
        for (const classId of CLASS_IDS)
          CLASS_STARTS[classId].kits.forEach((_, kit) => {
            for (const feminine of [false, true]) {
              const { sheet, belongings } = make(
                { ...suggest(race, classId), kit, feminine },
                language,
              );
              Sheet.parse(sheet);
              expect(classOf(sheet.className)).toBe(classId);
              for (const { item } of belongings.items)
                expect(catalog.item(item as string), String(item)).toBeDefined();
              for (const { spell } of belongings.spells)
                expect(catalog.spell(spell as string), String(spell)).toBeDefined();
            }
          });
  });

  it('counts what the race and the class give', () => {
    const cleric = suggest('hill-dwarf', 'cleric');
    expect(make(cleric).sheet).toMatchObject({
      ...{ race: 'Hill dwarf', className: 'Cleric', speed: 25, maxHitPoints: 12 },
      ...{ saves: ['wisdom', 'charisma'], spellcasting: { ability: 'wisdom' } },
      abilities: { wisdom: 16, constitution: 16, strength: 13 },
    });
    expect(make(cleric).belongings.spells.filter(({ prepared }) => prepared)).toHaveLength(9);
    // Chain mail and a shield; with the style, one more.
    expect(armorOf(cleric)).toBe(18);
    expect(armorOf(suggest('human', 'fighter'))).toBe(19);
    expect(armorOf(suggest('half-orc', 'barbarian'))).toBe(13);
    expect(make(suggest('human', 'sorcerer')).sheet).toMatchObject({
      ...{ armorClass: 15, maxHitPoints: 9 },
    });
    const wizard = make(suggest('high-elf', 'wizard')).belongings.spells;
    expect(wizard).toHaveLength(4 + 6);
    expect(wizard.filter(({ prepared }) => prepared)).toHaveLength(4 + 4);
    expect(make({ ...suggest('tiefling', 'rogue'), feminine: true }, 'pt').sheet).toMatchObject({
      ...{ race: 'Tiefling', className: 'Ladina', skills: { stealth: 'expert' } },
    });
    expect(make(suggest('human', 'monk')).sheet.attacks).toMatchObject([{ damage: '1d4' }]);
  });

  it('writes features under the titles that later levels replace', () => {
    for (const language of LANGUAGES)
      for (const [classId, level] of [
        ...([
          ['barbarian', 3],
          ['bard', 5],
          ['fighter', 2],
          ['monk', 5],
        ] as const),
        ...([
          ['paladin', 2],
          ['rogue', 3],
          ['wizard', 3],
        ] as const),
      ]) {
        const { notes } = make(suggest('human', classId), language).sheet;
        const grown = featuresAt(classId, level, language).filter(({ title }) =>
          notesHave(notes, title),
        );
        expect(grown.length, `${classId} ${language}`).toBeGreaterThan(0);
        const after = withFeature(notes, grown[0]!);
        expect(after.split('\n')).toHaveLength(notes.split('\n').length);
      }
  });

  it('refuses what the rules do not give', () => {
    const wizard = suggest('human', 'wizard');
    const elf = suggest('half-elf', 'bard');
    const wrong: Creation[] = [
      { ...wizard, scores: { ...wizard.scores, wisdom: 15 } },
      { ...wizard, scores: { ...wizard.scores, wisdom: 7 } },
      { ...wizard, classSkills: ['stealth', 'insight'] },
      { ...wizard, classSkills: ['arcana', 'insight'] },
      { ...wizard, raceSkills: ['stealth'] },
      { ...wizard, expertise: ['arcana'] },
      { ...wizard, freeIncreases: ['strength'] },
      { ...wizard, spells: ['cure-wounds'] },
      { ...wizard, spells: ['fireball'] },
      { ...wizard, cantrips: ['fire-bolt', 'fire-bolt'] },
      { ...wizard, raceCantrip: 'light' },
      { ...wizard, kit: 5 },
      { ...elf, freeIncreases: ['charisma'] },
      { ...elf, freeIncreases: ['wisdom', 'wisdom'] },
      { ...suggest('human', 'fighter'), cantrips: ['light'] },
      { ...suggest('human', 'cleric'), spells: ['bless'] },
    ];
    for (const choice of wrong) expect(mayCreate(choice, catalog)).toBe(false);
    // Something may be left for later.
    expect(mayCreate({ ...wizard, spells: [], classSkills: [] }, catalog)).toBe(true);
  });
});
