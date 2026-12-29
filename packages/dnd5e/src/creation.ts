import { z } from 'zod';
import { ABILITIES, SKILLS, type Ability, type Skill } from './abilities.js';
import { emptyPurse, SrdId, type Belongings, type Catalog } from './character-state.js';
import { CLASS_IDS, CLASSES, type ClassId } from './classes.js';
import {
  abilityModifier,
  AbilityScores,
  APPEARANCE_MAX,
  newSheet,
  noSlots,
  type Attack,
  type Sheet,
} from './sheet.js';
import { classSlots } from './spells.js';

/**
 * How a first level character is made with the SRD 5.1: what each race and class gives,
 * what is left to choose, and a suggestion for all of it. The words are in creation-text.ts.
 */

interface RaceRules {
  readonly increases: Partial<Record<Ability, number>>;
  /** Other abilities that go up by one, of their choice. */
  readonly freeIncreases?: number;
  readonly speed: number;
  readonly skills?: readonly Skill[];
  readonly freeSkills?: number;
  readonly hitPoints?: number;
  /** Cantrips everyone of the race knows. */
  readonly cantrips?: readonly string[];
  /** Whether they know a cantrip of a wizard, of their choice. */
  readonly wizardCantrip?: true;
  readonly hasAncestry?: true;
}

export const RACES = {
  human: {
    increases: {
      ...{ strength: 1, dexterity: 1, constitution: 1 },
      ...{ intelligence: 1, wisdom: 1, charisma: 1 },
    },
    speed: 30,
  },
  'high-elf': {
    ...{ increases: { dexterity: 2, intelligence: 1 }, speed: 30 },
    ...{ skills: ['perception'], wizardCantrip: true },
  },
  'hill-dwarf': { increases: { constitution: 2, wisdom: 1 }, speed: 25, hitPoints: 1 },
  'lightfoot-halfling': { increases: { dexterity: 2, charisma: 1 }, speed: 25 },
  dragonborn: { increases: { strength: 2, charisma: 1 }, speed: 30, hasAncestry: true },
  'rock-gnome': { increases: { intelligence: 2, constitution: 1 }, speed: 25 },
  'half-elf': { increases: { charisma: 2 }, freeIncreases: 2, speed: 30, freeSkills: 2 },
  'half-orc': {
    increases: { strength: 2, constitution: 1 },
    ...{ speed: 30, skills: ['intimidation'] },
  },
  tiefling: { increases: { charisma: 2, intelligence: 1 }, speed: 30, cantrips: ['thaumaturgy'] },
} as const satisfies Record<string, RaceRules>;
export type RaceId = keyof typeof RACES;
export const RACE_IDS = Object.keys(RACES) as [RaceId, ...RaceId[]];
export const raceRules = (id: RaceId): RaceRules => RACES[id];

/** The dragons a dragonborn may come from. */
export const ANCESTRIES = [
  ...(['black', 'blue', 'brass', 'bronze', 'copper'] as const),
  ...(['gold', 'green', 'red', 'silver', 'white'] as const),
] as const;
export type Ancestry = (typeof ANCESTRIES)[number];

/** What someone did before, with the two skills it most often leaves. */
export const BACKGROUNDS = {
  acolyte: ['insight', 'religion'],
  caravan: ['athletics', 'perception'],
  healer: ['medicine', 'nature'],
  workshop: ['investigation', 'persuasion'],
  hunter: ['stealth', 'survival'],
  copyist: ['arcana', 'history'],
  stage: ['acrobatics', 'performance'],
  market: ['deception', 'sleightOfHand'],
  stable: ['animalHandling', 'athletics'],
  herald: ['insight', 'persuasion'],
} as const satisfies Record<string, readonly [Skill, Skill]>;
export type BackgroundId = keyof typeof BACKGROUNDS;
export const BACKGROUND_IDS = Object.keys(BACKGROUNDS) as [BackgroundId, ...BackgroundId[]];

export const STYLES = [
  ...(['archery', 'defense', 'dueling'] as const),
  ...(['great-weapon', 'protection', 'two-weapon'] as const),
] as const;
export type FightingStyle = (typeof STYLES)[number];

export interface KitPart {
  readonly item: string;
  readonly quantity?: number;
  readonly equipped?: true;
}

export interface StartingKit {
  readonly parts: readonly KitPart[];
  /** The ability it asks for, when it is not the one suggested first. */
  readonly suits?: Ability;
}

interface ClassStart {
  readonly saves: readonly [Ability, Ability];
  /** From the most to the least useful. */
  readonly abilities: readonly Ability[];
  readonly skillCount: number;
  /** What to choose from, the suggested ones first. */
  readonly skills: readonly Skill[];
  readonly background: BackgroundId;
  readonly cantripCount?: number;
  /** Suggested ones first; the rest of the list of the class can be chosen too. */
  readonly cantrips?: readonly string[];
  readonly spells?: readonly string[];
  /** Always prepared, besides those chosen. */
  readonly pathSpells?: readonly string[];
  /** Not on the list of the class, but on that of its path. */
  readonly moreSpells?: readonly string[];
  readonly kits: readonly StartingKit[];
}

const worn = (...items: string[]): KitPart[] => items.map((item) => ({ item, equipped: true }));
const packed = (...items: string[]): KitPart[] => items.map((item) => ({ item }));
const several = (item: string, quantity: number): KitPart => ({ item, quantity, equipped: true });

export const CLASS_STARTS: Readonly<Record<ClassId, ClassStart>> = {
  barbarian: {
    saves: ['strength', 'constitution'],
    abilities: ['strength', 'constitution', 'dexterity', 'wisdom', 'charisma', 'intelligence'],
    skillCount: 2,
    skills: ['perception', 'survival', 'athletics', 'intimidation', 'nature', 'animalHandling'],
    background: 'stable',
    kits: [
      { parts: [...worn('greataxe'), several('handaxe', 2), several('javelin', 4)] },
      { parts: [...worn('glaive'), several('handaxe', 2), several('javelin', 4)] },
    ].map(({ parts }) => ({ parts: [...parts, ...packed('explorers-pack')] })),
  },
  bard: {
    saves: ['dexterity', 'charisma'],
    abilities: ['charisma', 'dexterity', 'constitution', 'wisdom', 'intelligence', 'strength'],
    skillCount: 3,
    skills: [
      ...(['persuasion', 'deception', 'perception', 'insight', 'performance'] as const),
      ...SKILLS.filter(
        (skill) =>
          !['persuasion', 'deception', 'perception', 'insight', 'performance'].includes(skill),
      ),
    ],
    background: 'stage',
    cantripCount: 2,
    cantrips: ['vicious-mockery', 'minor-illusion'],
    spells: ['healing-word', 'faerie-fire', 'thunderwave', 'charm-person'],
    kits: [
      {
        parts: [...worn('leather-armor', 'rapier'), ...packed('dagger', 'lute', 'diplomats-pack')],
      },
      {
        parts: [
          ...worn('leather-armor', 'longsword'),
          ...packed('dagger', 'flute', 'entertainers-pack'),
        ],
        suits: 'strength',
      },
    ],
  },
  cleric: {
    saves: ['wisdom', 'charisma'],
    abilities: ['wisdom', 'constitution', 'strength', 'charisma', 'dexterity', 'intelligence'],
    skillCount: 2,
    skills: ['medicine', 'persuasion', 'insight', 'religion', 'history'],
    background: 'acolyte',
    cantripCount: 3,
    cantrips: ['sacred-flame', 'guidance', 'light'],
    spells: ['healing-word', 'guiding-bolt', 'shield-of-faith', 'sanctuary', 'command'],
    pathSpells: ['bless', 'cure-wounds'],
    kits: [
      {
        parts: [
          ...worn('chain-mail', 'shield', 'mace', 'holy-emblem'),
          ...worn('light-crossbow'),
          ...packed('crossbow-bolts', 'priests-pack'),
        ],
      },
      {
        parts: [
          ...worn('scale-mail', 'shield', 'mace', 'holy-emblem'),
          ...worn('light-crossbow'),
          ...packed('crossbow-bolts', 'explorers-pack'),
        ],
        suits: 'dexterity',
      },
    ],
  },
  druid: {
    saves: ['intelligence', 'wisdom'],
    abilities: ['wisdom', 'constitution', 'dexterity', 'intelligence', 'charisma', 'strength'],
    skillCount: 2,
    skills: [
      ...(['perception', 'survival', 'nature', 'animalHandling'] as const),
      ...(['insight', 'medicine', 'arcana', 'religion'] as const),
    ],
    background: 'healer',
    cantripCount: 2,
    cantrips: ['produce-flame', 'guidance'],
    spells: ['cure-wounds', 'entangle', 'faerie-fire', 'goodberry', 'thunderwave'],
    kits: [
      {
        parts: [
          ...worn('leather-armor', 'shield', 'scimitar'),
          ...packed('sprig-of-mistletoe', 'explorers-pack'),
        ],
      },
      {
        parts: [
          ...worn('leather-armor', 'quarterstaff'),
          ...packed('dagger', 'totem', 'explorers-pack'),
        ],
        suits: 'strength',
      },
    ],
  },
  fighter: {
    saves: ['strength', 'constitution'],
    abilities: ['strength', 'constitution', 'dexterity', 'wisdom', 'charisma', 'intelligence'],
    skillCount: 2,
    skills: [
      ...(['perception', 'intimidation', 'athletics', 'survival'] as const),
      ...(['insight', 'acrobatics', 'history', 'animalHandling'] as const),
    ],
    background: 'caravan',
    kits: [
      {
        parts: [
          ...worn('chain-mail', 'shield', 'longsword'),
          several('handaxe', 2),
          ...packed('dungeoneers-pack'),
        ],
      },
      {
        parts: [
          ...worn('chain-mail', 'greatsword'),
          several('handaxe', 2),
          ...packed('dungeoneers-pack'),
        ],
      },
      {
        parts: [
          ...worn('leather-armor', 'longbow'),
          several('shortsword', 2),
          ...packed('arrows', 'explorers-pack'),
        ],
        suits: 'dexterity',
      },
    ],
  },
  monk: {
    saves: ['strength', 'dexterity'],
    abilities: ['dexterity', 'wisdom', 'constitution', 'strength', 'intelligence', 'charisma'],
    skillCount: 2,
    skills: ['acrobatics', 'stealth', 'insight', 'athletics', 'religion', 'history'],
    background: 'acolyte',
    kits: [
      { parts: [...worn('shortsword'), several('dart', 10), ...packed('explorers-pack')] },
      { parts: [...worn('dagger'), several('dart', 10), ...packed('dungeoneers-pack')] },
    ],
  },
  paladin: {
    saves: ['wisdom', 'charisma'],
    abilities: ['strength', 'charisma', 'constitution', 'wisdom', 'dexterity', 'intelligence'],
    skillCount: 2,
    skills: ['athletics', 'intimidation', 'persuasion', 'insight', 'religion', 'medicine'],
    background: 'herald',
    kits: [
      {
        parts: [
          ...worn('chain-mail', 'shield', 'longsword', 'holy-emblem'),
          several('javelin', 5),
          ...packed('priests-pack'),
        ],
      },
      {
        parts: [
          ...worn('chain-mail', 'greatsword', 'holy-emblem'),
          several('javelin', 5),
          ...packed('explorers-pack'),
        ],
      },
    ],
  },
  ranger: {
    saves: ['strength', 'dexterity'],
    abilities: ['dexterity', 'wisdom', 'constitution', 'strength', 'intelligence', 'charisma'],
    skillCount: 3,
    skills: [
      ...(['perception', 'nature', 'animalHandling', 'survival'] as const),
      ...(['stealth', 'investigation', 'athletics', 'insight'] as const),
    ],
    background: 'hunter',
    kits: [
      {
        parts: [
          ...worn('leather-armor', 'longbow'),
          several('shortsword', 2),
          ...packed('arrows', 'explorers-pack'),
        ],
      },
      {
        parts: [
          ...worn('scale-mail', 'longbow'),
          several('shortsword', 2),
          ...packed('arrows', 'dungeoneers-pack'),
        ],
      },
    ],
  },
  rogue: {
    saves: ['dexterity', 'intelligence'],
    abilities: ['dexterity', 'constitution', 'wisdom', 'charisma', 'intelligence', 'strength'],
    skillCount: 4,
    skills: [
      ...(['stealth', 'perception', 'investigation', 'acrobatics', 'persuasion'] as const),
      ...(['sleightOfHand', 'deception', 'insight', 'intimidation'] as const),
      ...(['athletics', 'performance'] as const),
    ],
    background: 'market',
    kits: [
      {
        parts: [
          ...worn('leather-armor', 'rapier', 'shortbow'),
          { item: 'dagger', quantity: 2 },
          ...packed('arrows', 'thieves-tools', 'burglars-pack'),
        ],
      },
      {
        parts: [
          ...worn('leather-armor'),
          several('shortsword', 2),
          several('dagger', 2),
          ...packed('thieves-tools', 'burglars-pack'),
        ],
      },
    ],
  },
  sorcerer: {
    saves: ['constitution', 'charisma'],
    abilities: ['charisma', 'constitution', 'dexterity', 'wisdom', 'intelligence', 'strength'],
    skillCount: 2,
    skills: ['persuasion', 'arcana', 'deception', 'intimidation', 'insight', 'religion'],
    background: 'herald',
    cantripCount: 4,
    cantrips: ['fire-bolt', 'light', 'mage-hand', 'prestidigitation'],
    spells: ['magic-missile', 'shield'],
    kits: [
      {
        parts: [
          ...worn('light-crossbow'),
          several('dagger', 2),
          ...packed('crossbow-bolts', 'component-pouch', 'dungeoneers-pack'),
        ],
      },
      {
        parts: [
          ...worn('quarterstaff'),
          several('dagger', 2),
          ...packed('crystal', 'explorers-pack'),
        ],
      },
    ],
  },
  warlock: {
    saves: ['wisdom', 'charisma'],
    abilities: ['charisma', 'constitution', 'dexterity', 'wisdom', 'intelligence', 'strength'],
    skillCount: 2,
    skills: [
      ...(['deception', 'investigation', 'intimidation'] as const),
      ...(['arcana', 'history', 'nature', 'religion'] as const),
    ],
    background: 'copyist',
    cantripCount: 2,
    cantrips: ['eldritch-blast', 'minor-illusion'],
    spells: ['hellish-rebuke', 'charm-person'],
    moreSpells: ['burning-hands', 'command'],
    kits: [
      {
        parts: [
          ...worn('leather-armor', 'light-crossbow'),
          several('dagger', 2),
          ...packed('crossbow-bolts', 'component-pouch', 'scholars-pack'),
        ],
      },
      {
        parts: [
          ...worn('leather-armor', 'quarterstaff'),
          several('dagger', 2),
          ...packed('rod', 'dungeoneers-pack'),
        ],
      },
    ],
  },
  wizard: {
    saves: ['intelligence', 'wisdom'],
    abilities: ['intelligence', 'dexterity', 'constitution', 'wisdom', 'charisma', 'strength'],
    skillCount: 2,
    skills: ['investigation', 'insight', 'arcana', 'history', 'medicine', 'religion'],
    background: 'copyist',
    cantripCount: 3,
    cantrips: ['fire-bolt', 'mage-hand', 'light'],
    spells: ['magic-missile', 'mage-armor', 'shield', 'sleep', 'detect-magic', 'feather-fall'],
    kits: [
      {
        parts: [
          ...worn('quarterstaff'),
          ...packed('spellbook', 'component-pouch', 'scholars-pack'),
        ],
      },
      { parts: [...worn('dagger'), ...packed('spellbook', 'orb', 'explorers-pack')] },
    ],
  },
};

/** What the points buy, before what the race adds. */
export const SCORE_COSTS: Readonly<Record<number, number>> = {
  ...{ 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 },
};
export const BUY_MIN = 8;
export const BUY_MAX = 15;
export const POINTS = 27;
/** What the points buy that suits most characters. */
const USUAL_SCORES = [15, 14, 13, 12, 10, 8];
/** What everyone has left after buying what they start with. */
export const STARTING_GOLD = 15;
/** How many spells a wizard starts with in the book. */
const BOOK_SPELLS = 6;
export const EXPERTISE_COUNT = 2;

export const pointsSpent = (scores: Sheet['abilities']): number =>
  ABILITIES.reduce((sum, ability) => sum + (SCORE_COSTS[scores[ability]] ?? Infinity), 0);

const SpellIds = z.array(SrdId).max(12);
const SkillChoice = z.array(z.enum(SKILLS));
export const Creation = z.strictObject({
  race: z.enum(RACE_IDS),
  classId: z.enum(CLASS_IDS),
  background: z.enum(BACKGROUND_IDS),
  /** Which form of the names to write, where a language has two. */
  feminine: z.boolean(),
  /** Before what the race adds. */
  scores: AbilityScores,
  freeIncreases: z.array(z.enum(ABILITIES)).max(2),
  ancestry: z.enum(ANCESTRIES),
  backgroundSkills: SkillChoice.max(2),
  raceSkills: SkillChoice.max(2),
  classSkills: SkillChoice.max(4),
  expertise: SkillChoice.max(EXPERTISE_COUNT),
  style: z.enum(STYLES),
  /** The one of a wizard that a high elf knows. */
  raceCantrip: SrdId.nullable(),
  cantrips: SpellIds,
  spells: SpellIds,
  /** Which of the kits of the class. */
  kit: z.int().min(0).max(9),
  appearance: z.string().trim().max(APPEARANCE_MAX),
});
export type Creation = z.infer<typeof Creation>;

/** The scores with what the race adds. */
export function scoresOf({
  race,
  scores,
  freeIncreases,
}: Pick<Creation, 'race' | 'scores' | 'freeIncreases'>): Sheet['abilities'] {
  const { increases, freeIncreases: free = 0 } = raceRules(race);
  const after = { ...scores };
  for (const ability of ABILITIES) after[ability] += increases[ability] ?? 0;
  for (const ability of freeIncreases.slice(0, free)) after[ability] += 1;
  return after;
}

/** How many cantrips and spells of the first level the class lets them choose. */
export function spellCounts(
  choice: Pick<Creation, 'race' | 'classId' | 'scores' | 'freeIncreases'>,
): { readonly cantrips: number; readonly spells: number; readonly prepared: number | null } {
  const { classId } = choice;
  const { cantripCount = 0 } = CLASS_STARTS[classId];
  const { casts } = CLASSES[classId];
  if (!casts || casts.slots === 'half') return { cantrips: 0, spells: 0, prepared: null };
  const rules = CLASSES[classId];
  if ('known' in rules) return { cantrips: cantripCount, spells: rules.known[0], prepared: null };
  const prepared = Math.max(1, 1 + abilityModifier({ abilities: scoresOf(choice) }, casts.ability));
  return {
    ...{ cantrips: cantripCount, prepared },
    spells: classId === 'wizard' ? BOOK_SPELLS : prepared,
  };
}

/** Every skill they have, however they got it. */
export const skillsOf = ({
  race,
  backgroundSkills,
  raceSkills,
  classSkills,
}: Pick<Creation, 'race' | 'backgroundSkills' | 'raceSkills' | 'classSkills'>): Skill[] => [
  ...(raceRules(race).skills ?? []),
  ...backgroundSkills,
  ...raceSkills,
  ...classSkills,
];

/** The class spells of a level there are to choose from. */
export function maySpell(classId: ClassId, level: 0 | 1, id: string, catalog: Catalog): boolean {
  const { pathSpells = [], moreSpells = [] } = CLASS_STARTS[classId];
  const spell = catalog.spell(id);
  if (spell?.level !== level || pathSpells.includes(id)) return false;
  return spell.classes.some((one) => one === classId) || moreSpells.includes(id);
}

const areDistinct = (values: readonly unknown[]) => new Set(values).size === values.length;

/** Whether the rules allow all of it. Leaving something for later is fine. */
export function mayCreate(choice: Creation, catalog: Catalog): boolean {
  const { race, classId, freeIncreases, raceSkills, classSkills, expertise, kit } = choice;
  const { increases, freeIncreases: free = 0, freeSkills = 0, wizardCantrip } = raceRules(race);
  const start = CLASS_STARTS[classId];
  const counts = spellCounts(choice);
  const skills = skillsOf(choice);
  const cantrips = [...choice.cantrips, ...(choice.raceCantrip ? [choice.raceCantrip] : [])];
  return (
    ABILITIES.every((ability) => choice.scores[ability] in SCORE_COSTS) &&
    pointsSpent(choice.scores) <= POINTS &&
    freeIncreases.length <= free &&
    areDistinct(freeIncreases) &&
    freeIncreases.every((ability) => !increases[ability]) &&
    raceSkills.length <= freeSkills &&
    classSkills.length <= start.skillCount &&
    classSkills.every((skill) => start.skills.includes(skill)) &&
    areDistinct(skills) &&
    expertise.length <= (classId === 'rogue' ? EXPERTISE_COUNT : 0) &&
    areDistinct(expertise) &&
    expertise.every((skill) => skills.includes(skill)) &&
    (choice.raceCantrip === null ||
      (wizardCantrip === true && maySpell('wizard', 0, choice.raceCantrip, catalog))) &&
    choice.cantrips.length <= counts.cantrips &&
    areDistinct(cantrips) &&
    choice.cantrips.every((id) => maySpell(classId, 0, id, catalog)) &&
    choice.spells.length <= counts.spells &&
    areDistinct(choice.spells) &&
    choice.spells.every((id) => maySpell(classId, 1, id, catalog)) &&
    kit < start.kits.length
  );
}

/** The scores that suit a class best. */
export function suggestedScores(classId: ClassId): Sheet['abilities'] {
  const { abilities } = CLASS_STARTS[classId];
  return Object.fromEntries(
    ABILITIES.map((ability) => [ability, USUAL_SCORES[abilities.indexOf(ability)]!]),
  ) as Sheet['abilities'];
}

/** The first of some that are not taken, as many as asked. */
const pick = <Value>(count: number, from: readonly Value[], taken: readonly Value[]): Value[] =>
  from.filter((value) => !taken.includes(value)).slice(0, count);

/** Skills that go together with a race, a class and a background, without repeating any. */
export function suggestedSkills({
  race,
  classId,
  background,
}: Pick<Creation, 'race' | 'classId' | 'background'>): Pick<
  Creation,
  'backgroundSkills' | 'raceSkills' | 'classSkills' | 'expertise'
> {
  const { skills: own = [], freeSkills = 0 } = raceRules(race);
  const { skills, skillCount } = CLASS_STARTS[classId];
  const usual = BACKGROUNDS[background];
  // One the race already gives is changed for another.
  const backgroundSkills = pick<Skill>(2, [...usual, 'insight', 'perception', 'survival'], own);
  const classSkills = pick<Skill>(skillCount, skills, [...own, ...backgroundSkills]);
  const raceSkills = pick<Skill>(
    freeSkills,
    ['perception', 'persuasion', 'stealth', 'insight', 'athletics', 'history', ...SKILLS],
    [...own, ...backgroundSkills, ...classSkills],
  );
  const all = [...own, ...backgroundSkills, ...classSkills, ...raceSkills];
  const best: Skill[] = ['stealth', 'perception', 'sleightOfHand', ...all];
  return {
    ...{ backgroundSkills, raceSkills, classSkills },
    expertise:
      classId === 'rogue'
        ? [...new Set(best)].filter((skill) => all.includes(skill)).slice(0, EXPERTISE_COUNT)
        : [],
  };
}

type SpellChoice = Pick<Creation, 'raceCantrip' | 'cantrips' | 'spells'>;

export function suggestedSpells(
  choice: Pick<Creation, 'race' | 'classId' | 'scores' | 'freeIncreases'>,
): SpellChoice {
  const { cantrips = [], spells = [] } = CLASS_STARTS[choice.classId];
  const counts = spellCounts(choice);
  const chosen = cantrips.slice(0, counts.cantrips);
  const [raceCantrip = null] = raceRules(choice.race).wizardCantrip
    ? pick(1, ['minor-illusion', 'prestidigitation', 'mage-hand'], chosen)
    : [];
  return { raceCantrip, cantrips: chosen, spells: spells.slice(0, counts.spells) };
}

/** A whole character, to accept or to change. */
export function suggest(
  race: RaceId,
  classId: ClassId,
  background: BackgroundId = CLASS_STARTS[classId].background,
): Creation {
  const { increases, freeIncreases: free = 0 } = raceRules(race);
  const scores = suggestedScores(classId);
  const freeIncreases = CLASS_STARTS[classId].abilities
    .filter((ability) => !increases[ability])
    .slice(0, free);
  const base = { race, classId, background, scores, freeIncreases };
  return {
    ...base,
    ...suggestedSkills(base),
    ...suggestedSpells(base),
    ...{ feminine: false, ancestry: 'red', kit: 0, appearance: '' },
    style: classId === 'fighter' ? 'defense' : 'dueling',
  };
}

/** What goes on the sheet in words. */
export interface CreationWords {
  readonly race: string;
  readonly className: string;
  readonly notes: string;
  /** The attack of a monk without weapons. */
  readonly unarmed: Pick<Attack, 'name' | 'damageType'>;
}

/** The character, whole and rested. */
export function createCharacter(
  choice: Creation,
  { race, className, notes, unarmed }: CreationWords,
  newId: () => string,
): { readonly sheet: Sheet; readonly belongings: Belongings } {
  const { classId, expertise, kit, style } = choice;
  const { hitDie, casts } = CLASSES[classId];
  const classRules = CLASSES[classId];
  const { saves, kits, pathSpells = [] } = CLASS_STARTS[classId];
  const rules = raceRules(choice.race);
  const abilities = scoresOf(choice);
  const modifier = (ability: Ability) => abilityModifier({ abilities }, ability);
  const isDraconic = classId === 'sorcerer';
  const defense = 'defense' in classRules ? classRules.defense : undefined;
  const castsNow = casts !== null && casts.slots !== 'half';
  const known = spellCounts(choice);
  const learned = (ids: readonly string[], prepared: (index: number) => boolean) =>
    ids.map((spell, index) => ({ id: newId(), spell, prepared: prepared(index) }));
  const always = () => true;
  const cantrips = [
    ...new Set([
      ...choice.cantrips,
      ...(rules.cantrips ?? []),
      ...(choice.raceCantrip ? [choice.raceCantrip] : []),
    ]),
  ];
  return {
    sheet: {
      ...newSheet(),
      ...{ race, className, abilities, notes, saves: [...saves] },
      skills: Object.fromEntries(
        skillsOf(choice).map((skill) => [
          skill,
          expertise.includes(skill) ? 'expert' : 'proficient',
        ]),
      ),
      armorClass:
        10 + modifier('dexterity') + (isDraconic ? 3 : 0) + (defense ? modifier(defense) : 0),
      armorBonus: classId === 'fighter' && style === 'defense' ? 1 : 0,
      speed: rules.speed,
      maxHitPoints: Math.max(
        1,
        hitDie + modifier('constitution') + (rules.hitPoints ?? 0) + (isDraconic ? 1 : 0),
      ),
      attacks:
        classId === 'monk'
          ? [
              {
                ...{ id: newId(), ...unarmed, ability: 'dexterity', proficient: true, bonus: 0 },
                ...{ damage: '1d4', addsAbility: true },
              },
            ]
          : [],
      spellcasting: {
        ability: castsNow ? casts.ability : choice.raceCantrip ? 'intelligence' : null,
        slots: casts ? classSlots(casts.slots, 1) : noSlots(),
      },
      appearance: choice.appearance,
    },
    belongings: {
      items: [...kits[kit]!.parts, ...packed('common-clothes')].map(
        ({ item, quantity = 1, equipped = false }) => ({
          ...{ id: newId(), item, quantity, equipped },
          ...{ attuned: false, proficient: true, note: '' },
        }),
      ),
      coins: { ...emptyPurse(), gold: STARTING_GOLD },
      spells: [
        ...learned(cantrips, always),
        ...learned(pathSpells, always),
        // A wizard has more in the book than can be prepared.
        ...learned(choice.spells, (index) => index < (known.prepared ?? Infinity)),
      ],
    },
  };
}
