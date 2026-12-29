import type { ClassId } from './classes.js';
import type { Language } from './language.js';
import { LEVEL_MAX } from './sheet.js';

/**
 * What the classes of the SRD 5.1 give at each level, in a line for the notes of a sheet.
 * What a level only makes better has the title of before, and takes its place. The path is
 * the only one the SRD has for each class. Ability scores, slots, speed, saves and spells
 * change on the sheet itself (see classes.ts); level 1 is here only for what grows later.
 */

export interface ClassFeature {
  readonly title: string;
  readonly text: string;
  /** Whether it comes from the path and not from the class. */
  readonly ofPath: boolean;
}

interface Entry {
  readonly level: number;
  readonly en: readonly [title: string, text: string];
  readonly pt: readonly [title: string, text: string];
  readonly ofPath?: true;
}

const at = (
  level: number,
  en: readonly [string, string],
  pt: readonly [string, string],
): Entry => ({ level, en, pt });
const path = (
  level: number,
  en: readonly [string, string],
  pt: readonly [string, string],
): Entry => ({ ...at(level, en, pt), ofPath: true });
/** The same feature at several levels, with numbers that grow. */
const grows = <Value>(
  steps: readonly (readonly [level: number, value: Value])[],
  entry: (level: number, value: Value) => Entry,
): Entry[] => steps.map(([level, value]) => entry(level, value));
/** Pairs of a level and a number, every other level from the third. */
const everyOther = (first: number): [level: number, value: number][] =>
  Array.from({ length: 9 }, (_, index) => [index * 2 + 3, index + first]);
/** One that grows with every level. */
const each = (first: number, entry: (level: number) => Entry): Entry[] =>
  Array.from({ length: LEVEL_MAX - first + 1 }, (_, index) => entry(first + index));

export const PATH_NAMES: Record<ClassId, Readonly<Record<Language, string>>> = {
  barbarian: { en: 'Path of the Berserker', pt: 'Caminho do Furioso' },
  bard: { en: 'College of Lore', pt: 'Colégio do Conhecimento' },
  cleric: { en: 'Life Domain', pt: 'Domínio da Vida' },
  druid: { en: 'Circle of the Land', pt: 'Círculo da Terra' },
  fighter: { en: 'Champion', pt: 'Campeão' },
  monk: { en: 'Way of the Open Hand', pt: 'Caminho da Mão Aberta' },
  paladin: { en: 'Oath of Devotion', pt: 'Juramento de Devoção' },
  ranger: { en: 'Hunter', pt: 'Caçador' },
  rogue: { en: 'Thief', pt: 'Ladrão' },
  sorcerer: { en: 'Draconic Bloodline', pt: 'Linhagem Dracônica' },
  warlock: { en: 'The Fiend', pt: 'O Ínfero' },
  wizard: { en: 'School of Evocation', pt: 'Escola de Evocação' },
};

const EXTRA_ATTACK = (level: number, attacks: number) =>
  at(
    level,
    ['Extra Attack', `when you take the Attack action, you attack ${attacks} times.`],
    ['Ataque Extra', `ao usar a ação de Ataque, você ataca ${attacks} vezes.`],
  );
const EVASION = at(
  7,
  [
    'Evasion',
    'when a Dexterity save would halve damage, you take none if you succeed and half if you fail.',
  ],
  [
    'Evasão',
    'quando uma salvaguarda de Destreza reduziria o dano à metade, você não sofre nada se passar e metade se falhar.',
  ],
);
const LANDS_STRIDE = (level: number) =>
  [
    level,
    [
      'Land’s Stride',
      'nonmagical difficult terrain and plants do not slow or hurt you, and you have advantage on saves against magical plants.',
    ],
    [
      'Passo da Terra',
      'terreno difícil e plantas comuns não atrasam nem ferem você, e você tem vantagem nas salvaguardas contra plantas mágicas.',
    ],
  ] as const;
const FIGHTING_STYLE = at(
  2,
  [
    'Fighting Style',
    'choose one and write it here: Archery (+2 to hit with ranged weapons), Defense (+1 AC in armor), Dueling (+2 damage with a single one-handed weapon), or another of your class.',
  ],
  [
    'Estilo de Luta',
    'escolha um e anote aqui: Arquearia (+2 para acertar com armas à distância), Defesa (+1 na CA com armadura), Duelo (+2 no dano com uma só arma de uma mão) ou outro da sua classe.',
  ],
);

const ENTRIES: Record<ClassId, readonly Entry[]> = {
  barbarian: [
    ...grows(
      [
        [3, ['3', '3', 2]],
        [6, ['4', '4', 2]],
        [9, ['4', '4', 3]],
        [12, ['5', '5', 3]],
        [16, ['5', '5', 4]],
        [17, ['6', '6', 4]],
      ] as const,
      (level, [times, vezes, damage]) =>
        at(
          level,
          [
            'Rage',
            `as a bonus action, ${times} times per long rest, for 1 minute: +${damage} damage with Strength melee weapons, advantage on Strength checks and saves, and resistance to bludgeoning, piercing, and slashing damage. Not in heavy armor.`,
          ],
          [
            'Fúria',
            `com uma ação bônus, ${vezes} vezes por descanso longo, por 1 minuto: +${damage} no dano corpo a corpo com Força, vantagem em testes e salvaguardas de Força e resistência a dano contundente, perfurante e cortante. Não vale com armadura pesada.`,
          ],
        ),
    ),
    at(
      2,
      [
        'Reckless Attack',
        'on your first attack of the turn, you may have advantage on Strength melee attacks this turn; attacks against you have advantage until your next turn.',
      ],
      [
        'Ataque Descuidado',
        'no primeiro ataque do turno, você pode ter vantagem nos ataques corpo a corpo com Força neste turno; até o seu próximo turno, os ataques contra você também têm vantagem.',
      ],
    ),
    at(
      2,
      ['Danger Sense', 'advantage on Dexterity saves against effects you can see.'],
      ['Sentido de Perigo', 'vantagem nas salvaguardas de Destreza contra efeitos que você vê.'],
    ),
    path(
      3,
      [
        'Frenzy',
        'while raging, you may make one melee attack as a bonus action each turn; when the rage ends, you gain one level of exhaustion.',
      ],
      [
        'Frenesi',
        'durante a fúria, você pode fazer um ataque corpo a corpo com uma ação bônus em cada turno; quando ela acaba, você ganha um nível de exaustão.',
      ],
    ),
    EXTRA_ATTACK(5, 2),
    path(
      6,
      ['Mindless Rage', 'you can’t be charmed or frightened while raging.'],
      ['Fúria Irracional', 'você não pode ser enfeitiçado nem amedrontado durante a fúria.'],
    ),
    at(
      7,
      [
        'Feral Instinct',
        'advantage on initiative; if surprised, you can act normally if you rage first.',
      ],
      [
        'Instinto Feral',
        'vantagem na iniciativa; se for surpreendido, você age normalmente se entrar em fúria antes.',
      ],
    ),
    ...grows(
      [
        [9, 1],
        [13, 2],
        [17, 3],
      ],
      (level, dice) =>
        at(
          level,
          [
            'Brutal Critical',
            `on a melee critical hit, roll the weapon’s die ${dice} more time(s).`,
          ],
          [
            'Crítico Brutal',
            `em um crítico corpo a corpo, role o dado da arma mais ${dice} vez(es).`,
          ],
        ),
    ),
    path(
      10,
      [
        'Intimidating Presence',
        'as an action, a creature within 30 ft. makes a Wisdom save (DC 8 + proficiency + Charisma) or is frightened of you until the end of your next turn.',
      ],
      [
        'Presença Intimidante',
        'com uma ação, uma criatura a até 9 m faz uma salvaguarda de Sabedoria (CD 8 + proficiência + Carisma) ou fica amedrontada até o fim do seu próximo turno.',
      ],
    ),
    at(
      11,
      [
        'Relentless Rage',
        'if you drop to 0 hit points while raging, a DC 10 Constitution save leaves you at 1; the DC rises by 5 each time until you rest.',
      ],
      [
        'Fúria Implacável',
        'se cair a 0 pontos de vida em fúria, uma salvaguarda de Constituição CD 10 deixa você com 1; a CD sobe 5 a cada vez, até descansar.',
      ],
    ),
    path(
      14,
      [
        'Retaliation',
        'when a creature within 5 ft. damages you, you may use your reaction to make a melee attack against it.',
      ],
      [
        'Retaliação',
        'quando uma criatura a até 1,5 m causa dano a você, você pode usar a reação para um ataque corpo a corpo contra ela.',
      ],
    ),
    at(
      15,
      ['Persistent Rage', 'your rage ends early only if you fall unconscious or choose to end it.'],
      ['Fúria Persistente', 'a fúria só acaba antes da hora se você cair inconsciente ou quiser.'],
    ),
    at(
      18,
      [
        'Indomitable Might',
        'if a Strength check is lower than your Strength score, use the score instead.',
      ],
      [
        'Força Indomável',
        'se o total de um teste de Força for menor que o seu valor de Força, use o valor.',
      ],
    ),
    at(
      20,
      [
        'Rage',
        'as a bonus action, as often as you like, for 1 minute: +4 damage with Strength melee weapons, advantage on Strength checks and saves, and resistance to bludgeoning, piercing, and slashing damage. Not in heavy armor.',
      ],
      [
        'Fúria',
        'com uma ação bônus, quantas vezes quiser, por 1 minuto: +4 no dano corpo a corpo com Força, vantagem em testes e salvaguardas de Força e resistência a dano contundente, perfurante e cortante. Não vale com armadura pesada.',
      ],
    ),
  ],
  bard: [
    at(
      2,
      [
        'Jack of All Trades',
        'add half your proficiency bonus, rounded down, to ability checks without proficiency.',
      ],
      [
        'Pau pra Toda Obra',
        'some metade da proficiência, arredondada para baixo, aos testes de atributo sem proficiência.',
      ],
    ),
    ...grows(
      [
        [2, 6],
        [9, 8],
        [13, 10],
        [17, 12],
      ],
      (level, die) =>
        at(
          level,
          [
            'Song of Rest',
            `whoever hears you during a short rest and spends Hit Dice regains 1d${die} more hit points.`,
          ],
          [
            'Canção de Descanso',
            `quem ouvir você em um descanso curto e gastar Dados de Vida recupera mais 1d${die} pontos de vida.`,
          ],
        ),
    ),
    path(
      3,
      [
        'Cutting Words',
        'as a reaction, spend a Bardic Inspiration to subtract its die from an attack, check, or damage roll of a creature within 60 ft.',
      ],
      [
        'Palavras Cortantes',
        'com a reação, gaste uma Inspiração de Bardo e tire o dado dela do ataque, teste ou dano de uma criatura a até 18 m.',
      ],
    ),
    path(
      3,
      ['Bonus Proficiencies', 'proficiency in three skills; mark them in “Edit sheet”.'],
      ['Proficiências Bônus', 'proficiência em três perícias; marque-as em “Editar ficha”.'],
    ),
    ...grows(
      [
        [5, 8],
        [10, 10],
        [15, 12],
      ],
      (level, die) =>
        at(
          level,
          [
            'Bardic Inspiration',
            `as a bonus action, a creature within 60 ft. gets a 1d${die} to add to a check, attack, or save in the next 10 minutes. Charisma modifier times per short or long rest.`,
          ],
          [
            'Inspiração de Bardo',
            `com uma ação bônus, uma criatura a até 18 m ganha 1d${die} para somar a um teste, ataque ou salvaguarda nos próximos 10 minutos. Vezes iguais ao modificador de Carisma por descanso curto ou longo.`,
          ],
        ),
    ),
    at(
      6,
      [
        'Countercharm',
        'as an action, until the end of your next turn you and friends within 30 ft. have advantage on saves against being frightened or charmed.',
      ],
      [
        'Contra-Encanto',
        'com uma ação, até o fim do seu próximo turno você e os amigos a até 9 m têm vantagem contra ficar amedrontados ou enfeitiçados.',
      ],
    ),
    path(
      6,
      ['Additional Magical Secrets', 'learn two spells from any class.'],
      ['Segredos Mágicos Adicionais', 'aprenda duas magias de qualquer classe.'],
    ),
    ...grows(
      [
        [10, ['two', 'duas']],
        [14, ['four', 'quatro']],
        [18, ['six', 'seis']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          ['Magical Secrets', `${en} of the spells you know may come from any class.`],
          ['Segredos Mágicos', `${pt} das magias que você conhece podem ser de qualquer classe.`],
        ),
    ),
    path(
      14,
      ['Peerless Skill', 'you may spend a Bardic Inspiration to add its die to your own check.'],
      [
        'Perícia Inigualável',
        'você pode gastar uma Inspiração de Bardo e somar o dado ao seu próprio teste.',
      ],
    ),
    at(
      20,
      [
        'Superior Inspiration',
        'when you roll initiative with no Bardic Inspiration left, you regain one.',
      ],
      [
        'Inspiração Superior',
        'ao rolar a iniciativa sem nenhuma Inspiração de Bardo, você recupera uma.',
      ],
    ),
  ],
  cleric: [
    path(
      1,
      [
        'Disciple of Life',
        'healing spells of 1st level or higher restore another 2 + the slot’s level in hit points.',
      ],
      [
        'Discípulo da Vida',
        'magias de cura de 1º nível ou maior recuperam mais 2 + o nível do espaço em pontos de vida.',
      ],
    ),
    ...grows(
      [
        [2, ['once', 'uma vez']],
        [6, ['twice', 'duas vezes']],
        [18, ['three times', 'três vezes']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          [
            'Channel Divinity',
            `${en} per short or long rest, as an action, use one of its effects.`,
          ],
          [
            'Canalizar Divindade',
            `${pt} por descanso curto ou longo, com uma ação, use um dos efeitos.`,
          ],
        ),
    ),
    at(
      2,
      [
        'Turn Undead',
        '(Channel Divinity) undead within 30 ft. that see or hear you make a Wisdom save against your spell DC or flee from you for 1 minute or until they take damage.',
      ],
      [
        'Expulsar Mortos-Vivos',
        '(Canalizar Divindade) mortos-vivos a até 9 m que vejam ou ouçam você fazem uma salvaguarda de Sabedoria contra a CD das suas magias ou fogem por 1 minuto ou até sofrerem dano.',
      ],
    ),
    ...each(2, (level) =>
      path(
        level,
        [
          'Preserve Life',
          `(Channel Divinity) share up to ${5 * level} hit points among creatures within 30 ft., none above half of its maximum.`,
        ],
        [
          'Preservar a Vida',
          `(Canalizar Divindade) divida até ${5 * level} pontos de vida entre criaturas a até 9 m, sem passar da metade do máximo de cada uma.`,
        ],
      ),
    ),
    ...grows(
      [
        [5, '1/2'],
        [8, '1'],
        [11, '2'],
        [14, '3'],
        [17, '4'],
      ],
      (level, challenge) =>
        at(
          level,
          [
            'Destroy Undead',
            `undead of challenge ${challenge} or lower that fail against Turn Undead are destroyed.`,
          ],
          [
            'Destruir Mortos-Vivos',
            `mortos-vivos de desafio ${challenge} ou menor que falharem contra Expulsar Mortos-Vivos são destruídos.`,
          ],
        ),
    ),
    path(
      6,
      [
        'Blessed Healer',
        'when you heal others with a spell of 1st level or higher, you regain 2 + the slot’s level in hit points.',
      ],
      [
        'Curandeiro Abençoado',
        'ao curar outra criatura com uma magia de 1º nível ou maior, você recupera 2 + o nível do espaço em pontos de vida.',
      ],
    ),
    ...grows(
      [
        [8, 1],
        [14, 2],
      ],
      (level, dice) =>
        path(
          level,
          ['Divine Strike', `once per turn, a weapon hit deals another ${dice}d8 radiant damage.`],
          [
            'Golpe Divino',
            `uma vez por turno, um acerto com arma causa mais ${dice}d8 de dano radiante.`,
          ],
        ),
    ),
    at(
      10,
      [
        'Divine Intervention',
        'as an action, ask your deity for help and roll d100: it comes if you roll your cleric level or lower. If it does, not again for 7 days; otherwise, after a long rest.',
      ],
      [
        'Intervenção Divina',
        'com uma ação, peça ajuda à sua divindade e role d100: ela vem se sair o seu nível de clérigo ou menos. Se vier, só de novo depois de 7 dias; se não, depois de um descanso longo.',
      ],
    ),
    path(
      17,
      ['Supreme Healing', 'when a spell heals, use the highest number of each die.'],
      ['Cura Suprema', 'quando uma magia cura, use o maior número de cada dado.'],
    ),
    at(
      20,
      [
        'Divine Intervention',
        'as an action, ask your deity for help, and it comes. Once every 7 days.',
      ],
      [
        'Intervenção Divina',
        'com uma ação, peça ajuda à sua divindade, e ela vem. Uma vez a cada 7 dias.',
      ],
    ),
  ],
  druid: [
    ...grows(
      [
        [2, ['1/4, that neither flies nor swims', '1/4, sem voo nem natação']],
        [4, ['1/2, that does not fly', '1/2, sem voo']],
        [8, ['1', '1']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          [
            'Wild Shape',
            `as an action, twice per short or long rest, become a beast you have seen of challenge up to ${en}, for half your druid level in hours.`,
          ],
          [
            'Forma Selvagem',
            `com uma ação, duas vezes por descanso curto ou longo, vire uma fera que já viu, de desafio até ${pt}, por horas iguais à metade do seu nível de druida.`,
          ],
        ),
    ),
    ...grows([[2, 1], ...everyOther(2)], (level, slots) =>
      path(
        level,
        [
          'Natural Recovery',
          `once per day, during a short rest, recover slots whose levels add up to ${slots}, none of 6th level or higher.`,
        ],
        [
          'Recuperação Natural',
          `uma vez por dia, em um descanso curto, recupere espaços cujos níveis somem até ${slots}, nenhum de 6º nível ou maior.`,
        ],
      ),
    ),
    path(
      2,
      ['Bonus Cantrip', 'learn another druid cantrip.'],
      ['Truque Bônus', 'aprenda mais um truque de druida.'],
    ),
    path(
      3,
      [
        'Circle Spells',
        'at levels 3, 5, 7, and 9, the land you chose gives you two spells that are always prepared.',
      ],
      [
        'Magias do Círculo',
        'nos níveis 3, 5, 7 e 9, o terreno que você escolheu dá duas magias que ficam sempre preparadas.',
      ],
    ),
    path(...LANDS_STRIDE(6)),
    path(
      10,
      [
        'Nature’s Ward',
        'immune to poison and disease; elementals and fey can’t charm or frighten you.',
      ],
      [
        'Proteção da Natureza',
        'imune a veneno e doenças; elementais e fadas não podem enfeitiçar nem amedrontar você.',
      ],
    ),
    path(
      14,
      [
        'Nature’s Sanctuary',
        'a beast or plant that attacks you makes a Wisdom save against your spell DC or must choose another target.',
      ],
      [
        'Santuário da Natureza',
        'uma fera ou planta que ataque você faz uma salvaguarda de Sabedoria contra a CD das suas magias ou precisa escolher outro alvo.',
      ],
    ),
    at(
      18,
      ['Timeless Body', 'you age only 1 year for every 10 that pass.'],
      ['Corpo Atemporal', 'você envelhece só 1 ano a cada 10 que passam.'],
    ),
    at(
      18,
      ['Beast Spells', 'you can cast druid spells in Wild Shape, without material components.'],
      [
        'Magias de Fera',
        'você conjura magias de druida em Forma Selvagem, sem componentes materiais.',
      ],
    ),
    at(
      20,
      [
        'Archdruid',
        'Wild Shape as often as you like, and your druid spells need no words, gestures, or cheap materials.',
      ],
      [
        'Arquidruida',
        'Forma Selvagem quantas vezes quiser, e as suas magias de druida dispensam palavras, gestos e materiais baratos.',
      ],
    ),
  ],
  fighter: [
    ...each(2, (level) =>
      at(
        level,
        [
          'Second Wind',
          `as a bonus action, regain 1d10 + ${level} hit points. Once per short or long rest.`,
        ],
        [
          'Retomar Fôlego',
          `com uma ação bônus, recupera 1d10 + ${level} pontos de vida. Uma vez por descanso curto ou longo.`,
        ],
      ),
    ),
    ...grows(
      [
        [2, ['once', 'uma vez']],
        [17, ['twice, on different turns,', 'duas vezes, em turnos diferentes,']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          ['Action Surge', `${en} per short or long rest, take one more action on your turn.`],
          ['Surto de Ação', `${pt} por descanso curto ou longo, faça mais uma ação no seu turno.`],
        ),
    ),
    ...grows(
      [
        [3, '19–20'],
        [15, '18–20'],
      ],
      (level, range) =>
        path(
          level,
          ['Improved Critical', `your weapon attacks are critical hits on ${range}.`],
          ['Crítico Aprimorado', `os seus ataques com armas são críticos com ${range} no dado.`],
        ),
    ),
    EXTRA_ATTACK(5, 2),
    path(
      7,
      [
        'Remarkable Athlete',
        'add half your proficiency bonus, rounded up, to Strength, Dexterity, and Constitution checks without proficiency; running long jumps go farther.',
      ],
      [
        'Atleta Notável',
        'some metade da proficiência, arredondada para cima, aos testes de Força, Destreza e Constituição sem proficiência; os saltos com corrida vão mais longe.',
      ],
    ),
    ...grows(
      [
        [9, ['once', 'uma vez']],
        [13, ['twice', 'duas vezes']],
        [17, ['three times', 'três vezes']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          ['Indomitable', `${en} per long rest, reroll a failed save and use the new roll.`],
          [
            'Indomável',
            `${pt} por descanso longo, role de novo uma salvaguarda que falhou e use o novo resultado.`,
          ],
        ),
    ),
    path(
      10,
      ['Additional Fighting Style', 'choose a second fighting style and write it here.'],
      ['Estilo de Luta Adicional', 'escolha um segundo estilo de luta e anote aqui.'],
    ),
    EXTRA_ATTACK(11, 3),
    path(
      18,
      [
        'Survivor',
        'at the start of your turn, with at least 1 and at most half of your hit points, regain 5 + your Constitution modifier.',
      ],
      [
        'Sobrevivente',
        'no começo do seu turno, com pelo menos 1 e no máximo metade dos pontos de vida, recupere 5 + o modificador de Constituição.',
      ],
    ),
    EXTRA_ATTACK(20, 4),
  ],
  monk: [
    ...each(2, (level) =>
      at(
        level,
        [
          'Ki',
          `${level} points per short or long rest. For 1 point, as a bonus action: Flurry of Blows (two unarmed strikes after attacking), Patient Defense (Dodge), or Step of the Wind (Disengage or Dash, and double jump). Save DC 8 + proficiency + Wisdom.`,
        ],
        [
          'Ki',
          `${level} pontos por descanso curto ou longo. Por 1 ponto, com uma ação bônus: Rajada de Golpes (dois ataques desarmados depois de atacar), Defesa Paciente (Esquivar) ou Passo do Vento (Desengajar ou Correr, e o dobro do salto). CD 8 + proficiência + Sabedoria.`,
        ],
      ),
    ),
    at(
      3,
      [
        'Deflect Missiles',
        'as a reaction, reduce the damage of a ranged weapon attack by 1d10 + Dexterity + your monk level; at 0, you catch it and may throw it back for 1 ki.',
      ],
      [
        'Defletir Projéteis',
        'com a reação, reduza o dano de um ataque de arma à distância em 1d10 + Destreza + o seu nível de monge; se chegar a 0, você pega o projétil e pode lançá-lo de volta por 1 ki.',
      ],
    ),
    path(
      3,
      [
        'Open Hand Technique',
        'whoever Flurry of Blows hits also falls prone (Dexterity save), is pushed 15 ft. (Strength save), or can’t take reactions until the end of your next turn.',
      ],
      [
        'Técnica da Mão Aberta',
        'quem for atingido pela Rajada de Golpes também cai (salvaguarda de Destreza), é empurrado 4,5 m (salvaguarda de Força) ou fica sem reações até o fim do seu próximo turno.',
      ],
    ),
    at(
      4,
      ['Slow Fall', 'as a reaction, reduce falling damage by five times your monk level.'],
      ['Queda Lenta', 'com a reação, reduza o dano de queda em cinco vezes o seu nível de monge.'],
    ),
    EXTRA_ATTACK(5, 2),
    at(
      5,
      [
        'Stunning Strike',
        'when you hit in melee, spend 1 ki: the target makes a Constitution save or is stunned until the end of your next turn.',
      ],
      [
        'Golpe Atordoante',
        'ao acertar corpo a corpo, gaste 1 ki: o alvo faz uma salvaguarda de Constituição ou fica atordoado até o fim do seu próximo turno.',
      ],
    ),
    ...grows(
      [
        [5, 6],
        [11, 8],
        [17, 10],
      ],
      (level, die) =>
        at(
          level,
          [
            'Martial Arts',
            `your unarmed strikes and monk weapons may use Dexterity and 1d${die} damage; after attacking, one unarmed strike as a bonus action.`,
          ],
          [
            'Artes Marciais',
            `seus ataques desarmados e armas de monge podem usar Destreza e 1d${die} de dano; depois de atacar, um ataque desarmado com a ação bônus.`,
          ],
        ),
    ),
    at(
      6,
      ['Ki-Empowered Strikes', 'your unarmed strikes count as magical.'],
      ['Golpes de Ki', 'seus ataques desarmados contam como mágicos.'],
    ),
    path(
      6,
      [
        'Wholeness of Body',
        'as an action, once per long rest, regain three times your monk level in hit points.',
      ],
      [
        'Integridade Corporal',
        'com uma ação, uma vez por descanso longo, recupere três vezes o seu nível de monge em pontos de vida.',
      ],
    ),
    EVASION,
    at(
      7,
      ['Stillness of Mind', 'as an action, end one effect that charms or frightens you.'],
      ['Mente Tranquila', 'com uma ação, encerre um efeito que enfeitice ou amedronte você.'],
    ),
    at(
      9,
      [
        'Unarmored Movement',
        'without armor or a shield, you can move along walls and across water during your turn.',
      ],
      [
        'Movimento sem Armadura',
        'sem armadura nem escudo, você anda por paredes e sobre a água durante o seu turno.',
      ],
    ),
    at(
      10,
      ['Purity of Body', 'immune to disease and poison.'],
      ['Pureza Corporal', 'imune a doenças e veneno.'],
    ),
    path(
      11,
      [
        'Tranquility',
        'after a long rest, you are under a sanctuary spell until the next one or until you attack.',
      ],
      [
        'Tranquilidade',
        'depois de um descanso longo, você fica sob a magia santuário até o próximo ou até atacar.',
      ],
    ),
    at(
      13,
      ['Tongue of the Sun and Moon', 'you and any creature with a language understand each other.'],
      ['Língua do Sol e da Lua', 'você e qualquer criatura que fale um idioma se entendem.'],
    ),
    at(
      14,
      ['Diamond Soul', 'proficiency in every save; for 1 ki, reroll one you failed.'],
      [
        'Alma de Diamante',
        'proficiência em todas as salvaguardas; por 1 ki, role de novo uma que falhou.',
      ],
    ),
    at(
      15,
      ['Timeless Body', 'old age does not weaken you, and you need no food or water.'],
      ['Corpo Atemporal', 'a velhice não enfraquece você, e você não precisa de comida nem água.'],
    ),
    path(
      17,
      [
        'Quivering Palm',
        'when an unarmed strike hits, spend 3 ki: within as many days as your level, an action makes the target save (Constitution) or drop to 0 hit points; if it succeeds, it takes 10d10 necrotic damage.',
      ],
      [
        'Palma Vibrante',
        'ao acertar um ataque desarmado, gaste 3 ki: em até tantos dias quanto o seu nível, uma ação obriga o alvo a uma salvaguarda de Constituição ou ele cai a 0 pontos de vida; se passar, sofre 10d10 de dano necrótico.',
      ],
    ),
    at(
      18,
      [
        'Empty Body',
        'as an action, for 4 ki, be invisible for 1 minute, with resistance to all damage but force; for 8 ki, cast astral projection on yourself.',
      ],
      [
        'Corpo Vazio',
        'com uma ação, por 4 ki, fique invisível por 1 minuto, com resistência a todo dano menos o de energia; por 8 ki, conjure projeção astral em si.',
      ],
    ),
    at(
      20,
      ['Perfect Self', 'when you roll initiative with no ki left, you regain 4 points.'],
      ['Eu Perfeito', 'ao rolar a iniciativa sem nenhum ki, você recupera 4 pontos.'],
    ),
  ],
  paladin: [
    ...each(2, (level) =>
      at(
        level,
        [
          'Lay on Hands',
          `as an action, heal by touch from a pool of ${5 * level} hit points per long rest; 5 of them cure a disease or a poison.`,
        ],
        [
          'Cura pelas Mãos',
          `com uma ação, cure pelo toque, de uma reserva de ${5 * level} pontos de vida por descanso longo; 5 deles curam uma doença ou um veneno.`,
        ],
      ),
    ),
    FIGHTING_STYLE,
    at(
      2,
      [
        'Divine Smite',
        'when you hit in melee, spend a slot for 2d8 more radiant damage, and 1d8 for each level above 1st, up to 5d8; another 1d8 against undead and fiends.',
      ],
      [
        'Destruição Divina',
        'ao acertar corpo a corpo, gaste um espaço para causar mais 2d8 de dano radiante, e 1d8 por nível acima do 1º, até 5d8; mais 1d8 contra mortos-vivos e ínferos.',
      ],
    ),
    at(3, ['Divine Health', 'immune to disease.'], ['Saúde Divina', 'imune a doenças.']),
    path(
      3,
      [
        'Channel Divinity',
        'once per short or long rest: Sacred Weapon (for 1 minute, add your Charisma modifier to hit with a weapon, which sheds light) or Turn the Unholy (fiends and undead within 30 ft. make a Wisdom save or flee for 1 minute).',
      ],
      [
        'Canalizar Divindade',
        'uma vez por descanso curto ou longo: Arma Sagrada (por 1 minuto, some o modificador de Carisma para acertar com uma arma, que emite luz) ou Expulsar o Profano (ínferos e mortos-vivos a até 9 m fazem uma salvaguarda de Sabedoria ou fogem por 1 minuto).',
      ],
    ),
    EXTRA_ATTACK(5, 2),
    ...grows(
      [
        [6, ['10 ft.', '3 m']],
        [18, ['30 ft.', '9 m']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          [
            'Aura of Protection',
            `while you are conscious, you and friends within ${en} add your Charisma modifier (at least 1) to saves.`,
          ],
          [
            'Aura de Proteção',
            `enquanto estiver consciente, você e os amigos a até ${pt} somam o seu modificador de Carisma (no mínimo 1) às salvaguardas.`,
          ],
        ),
    ),
    ...grows(
      [
        [7, ['10 ft.', '3 m']],
        [18, ['30 ft.', '9 m']],
      ] as const,
      (level, [en, pt]) =>
        path(
          level,
          [
            'Aura of Devotion',
            `while you are conscious, you and friends within ${en} can’t be charmed.`,
          ],
          [
            'Aura de Devoção',
            `enquanto estiver consciente, você e os amigos a até ${pt} não podem ser enfeitiçados.`,
          ],
        ),
    ),
    ...grows(
      [
        [10, ['10 ft.', '3 m']],
        [18, ['30 ft.', '9 m']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          [
            'Aura of Courage',
            `while you are conscious, you and friends within ${en} can’t be frightened.`,
          ],
          [
            'Aura de Coragem',
            `enquanto estiver consciente, você e os amigos a até ${pt} não podem ser amedrontados.`,
          ],
        ),
    ),
    at(
      11,
      ['Improved Divine Smite', 'every melee weapon hit deals another 1d8 radiant damage.'],
      [
        'Destruição Divina Aprimorada',
        'todo acerto corpo a corpo com arma causa mais 1d8 de dano radiante.',
      ],
    ),
    at(
      14,
      [
        'Cleansing Touch',
        'as an action, end a spell on yourself or on a willing creature you touch. Charisma modifier times (at least 1) per long rest.',
      ],
      [
        'Toque Purificador',
        'com uma ação, encerre uma magia em você ou em uma criatura voluntária que tocar. Vezes iguais ao modificador de Carisma (no mínimo 1) por descanso longo.',
      ],
    ),
    path(
      15,
      ['Purity of Spirit', 'you are always under protection from evil and good.'],
      ['Pureza de Espírito', 'você está sempre sob a proteção contra o bem e o mal.'],
    ),
    path(
      20,
      [
        'Holy Nimbus',
        'as an action, once per long rest, shine for 1 minute: enemies that start their turn within 30 ft. take 10 radiant damage, and you have advantage on saves against spells of fiends and undead.',
      ],
      [
        'Halo Sagrado',
        'com uma ação, uma vez por descanso longo, brilhe por 1 minuto: inimigos que comecem o turno a até 9 m sofrem 10 de dano radiante, e você tem vantagem nas salvaguardas contra magias de ínferos e mortos-vivos.',
      ],
    ),
  ],
  ranger: [
    FIGHTING_STYLE,
    at(
      3,
      [
        'Primeval Awareness',
        'as an action, spend a slot to know, for 1 minute per level of it, whether aberrations, celestials, dragons, elementals, fey, fiends, or undead are within 1 mile (6 in your favored terrain).',
      ],
      [
        'Consciência Primitiva',
        'com uma ação, gaste um espaço para saber, por 1 minuto por nível dele, se há aberrações, celestiais, dragões, elementais, fadas, ínferos ou mortos-vivos a até 1,5 km (9 km no seu terreno favorito).',
      ],
    ),
    path(
      3,
      [
        'Hunter’s Prey',
        'choose one and write it here: Colossus Slayer (once per turn, 1d8 more damage to a wounded creature), Giant Killer (react with an attack to a Large or larger creature beside you that attacks you), or Horde Breaker (once per turn, attack another creature beside the target).',
      ],
      [
        'Presa do Caçador',
        'escolha um e anote aqui: Matador de Colossos (uma vez por turno, mais 1d8 de dano em uma criatura ferida), Matador de Gigantes (reaja com um ataque a uma criatura Grande ou maior ao seu lado que atacar você) ou Quebra-Horda (uma vez por turno, ataque outra criatura ao lado do alvo).',
      ],
    ),
    EXTRA_ATTACK(5, 2),
    ...grows(
      [
        [6, ['two', 'dois']],
        [14, ['three', 'três']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          [
            'Favored Enemy',
            `now ${en} kinds, and a language for each: advantage to track them and to recall what you know of them. Write them here.`,
          ],
          [
            'Inimigo Favorito',
            `agora ${pt} tipos, e um idioma para cada: vantagem para rastreá-los e para lembrar o que sabe deles. Anote-os aqui.`,
          ],
        ),
    ),
    ...grows(
      [
        [6, ['two', 'dois']],
        [10, ['three', 'três']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          [
            'Natural Explorer',
            `now ${en} favored terrains: proficiency counts double there for Intelligence and Wisdom, and the group travels without getting lost or slowed. Write them here.`,
          ],
          [
            'Explorador Natural',
            `agora ${pt} terrenos favoritos: neles, a proficiência conta em dobro com Inteligência e Sabedoria, e o grupo viaja sem se perder nem se atrasar. Anote-os aqui.`,
          ],
        ),
    ),
    path(
      7,
      [
        'Defensive Tactics',
        'choose one and write it here: Escape the Horde (opportunity attacks against you have disadvantage), Multiattack Defense (+4 AC against further attacks of a creature that hit you this turn), or Steel Will (advantage against being frightened).',
      ],
      [
        'Táticas Defensivas',
        'escolha um e anote aqui: Escapar da Horda (ataques de oportunidade contra você têm desvantagem), Defesa contra Ataques Múltiplos (+4 na CA contra os outros ataques de quem acertou você neste turno) ou Vontade de Aço (vantagem contra ficar amedrontado).',
      ],
    ),
    at(...LANDS_STRIDE(8)),
    at(
      10,
      [
        'Hide in Plain Sight',
        'after 1 minute of camouflage against something solid, +10 to Stealth while you stay still.',
      ],
      [
        'Camuflagem Natural',
        'depois de 1 minuto se camuflando contra algo sólido, +10 em Furtividade enquanto ficar parado.',
      ],
    ),
    path(
      11,
      [
        'Multiattack',
        'choose one and write it here: Volley (an action to shoot every creature within 10 ft. of a point) or Whirlwind Attack (an action to strike every creature within 5 ft. of you).',
      ],
      [
        'Ataque Múltiplo',
        'escolha um e anote aqui: Saraivada (uma ação para atirar em cada criatura a até 3 m de um ponto) ou Ataque Giratório (uma ação para golpear cada criatura a até 1,5 m de você).',
      ],
    ),
    at(
      14,
      ['Vanish', 'you can Hide as a bonus action, and nobody can track you without magic.'],
      ['Desaparecer', 'você pode se Esconder com a ação bônus, e ninguém o rastreia sem magia.'],
    ),
    path(
      15,
      [
        'Superior Hunter’s Defense',
        'choose one and write it here: Evasion, Stand Against the Tide (turn a missed melee attack against another creature), or Uncanny Dodge (halve the damage of an attack as a reaction).',
      ],
      [
        'Defesa Superior do Caçador',
        'escolha um e anote aqui: Evasão, Resistir à Maré (desvie para outra criatura um ataque corpo a corpo que errou você) ou Esquiva Sobrenatural (reduza à metade o dano de um ataque, com a reação).',
      ],
    ),
    at(
      18,
      [
        'Feral Senses',
        'no disadvantage to hit what you can’t see, and you know where invisible creatures within 30 ft. are.',
      ],
      [
        'Sentidos Ferais',
        'sem desvantagem para acertar o que não vê, e você sabe onde estão as criaturas invisíveis a até 9 m.',
      ],
    ),
    at(
      20,
      [
        'Foe Slayer',
        'once per turn, add your Wisdom modifier to an attack or damage roll against a favored enemy.',
      ],
      [
        'Matador de Inimigos',
        'uma vez por turno, some o modificador de Sabedoria ao ataque ou ao dano contra um inimigo favorito.',
      ],
    ),
  ],
  rogue: [
    ...grows(everyOther(2), (level, dice) =>
      at(
        level,
        [
          'Sneak Attack',
          `once per turn, add ${dice}d6 to the damage with a finesse or ranged weapon if you have advantage or if an ally is within 5 feet of the target.`,
        ],
        [
          'Ataque Furtivo',
          `uma vez por turno, some ${dice}d6 ao dano com uma arma de acuidade ou à distância se tiver vantagem ou se um aliado estiver a até 1,5 m do alvo.`,
        ],
      ),
    ),
    at(
      2,
      ['Cunning Action', 'on each of your turns, Dash, Disengage, or Hide as a bonus action.'],
      ['Ação Ardilosa', 'em cada turno seu, Correr, Desengajar ou Esconder-se com a ação bônus.'],
    ),
    path(
      3,
      [
        'Fast Hands',
        'the bonus action of Cunning Action can also pick a pocket or a lock, disarm a trap, or use an object.',
      ],
      [
        'Mãos Rápidas',
        'a ação bônus da Ação Ardilosa também serve para bater carteiras, abrir fechaduras, desarmar armadilhas ou usar um objeto.',
      ],
    ),
    path(
      3,
      [
        'Second-Story Work',
        'climbing costs no extra movement, and running jumps go farther by your Dexterity modifier in feet.',
      ],
      [
        'Andarilho dos Telhados',
        'escalar não custa movimento a mais, e o salto com corrida aumenta 30 cm por ponto do modificador de Destreza.',
      ],
    ),
    at(
      5,
      [
        'Uncanny Dodge',
        'as a reaction, halve the damage of an attack that hits you, if you see who attacks.',
      ],
      [
        'Esquiva Sobrenatural',
        'com a reação, reduza à metade o dano de um ataque que acertou você, se vir quem ataca.',
      ],
    ),
    EVASION,
    path(
      9,
      [
        'Supreme Sneak',
        'advantage on Stealth if you move no more than half your speed on that turn.',
      ],
      [
        'Furtividade Suprema',
        'vantagem em Furtividade se você se mover no máximo metade do deslocamento no turno.',
      ],
    ),
    at(
      11,
      ['Reliable Talent', 'in checks with proficiency, a 9 or lower on the d20 counts as 10.'],
      ['Talento Confiável', 'em testes com proficiência, um 9 ou menos no d20 conta como 10.'],
    ),
    path(
      13,
      ['Use Magic Device', 'ignore the class, race, and level that a magic item asks for.'],
      ['Usar Objeto Mágico', 'ignore a classe, a raça e o nível que um item mágico exige.'],
    ),
    at(
      14,
      [
        'Blindsense',
        'if you can hear, you know where hidden or invisible creatures within 10 ft. are.',
      ],
      [
        'Sentido Cego',
        'se puder ouvir, você sabe onde estão as criaturas escondidas ou invisíveis a até 3 m.',
      ],
    ),
    path(
      17,
      [
        'Thief’s Reflexes',
        'take two turns in the first round of a fight: at your initiative and at 10 less.',
      ],
      [
        'Reflexos de Ladrão',
        'aja duas vezes na primeira rodada de uma luta: na sua iniciativa e em 10 a menos.',
      ],
    ),
    at(
      18,
      ['Elusive', 'no attack has advantage against you unless you are incapacitated.'],
      ['Elusivo', 'nenhum ataque tem vantagem contra você, a não ser que esteja incapacitado.'],
    ),
    at(
      20,
      [
        'Stroke of Luck',
        'once per short or long rest, turn a miss into a hit or a failed check’s d20 into a 20.',
      ],
      [
        'Golpe de Sorte',
        'uma vez por descanso curto ou longo, transforme um erro em acerto ou o d20 de um teste que falhou em 20.',
      ],
    ),
  ],
  sorcerer: [
    path(
      1,
      ['Draconic Resilience', '1 more hit point per level, and AC 13 + Dexterity without armor.'],
      ['Resiliência Dracônica', 'mais 1 ponto de vida por nível, e CA 13 + Destreza sem armadura.'],
    ),
    ...each(2, (level) =>
      at(
        level,
        [
          'Font of Magic',
          `${level} sorcery points per long rest. As a bonus action, turn a slot into as many points as its level, or points into a slot: 2 for 1st level, 3 for 2nd, 5 for 3rd, 6 for 4th, 7 for 5th.`,
        ],
        [
          'Fonte de Magia',
          `${level} pontos de feitiçaria por descanso longo. Com uma ação bônus, troque um espaço por pontos iguais ao nível dele, ou pontos por um espaço: 2 para o 1º nível, 3 para o 2º, 5 para o 3º, 6 para o 4º, 7 para o 5º.`,
        ],
      ),
    ),
    ...grows(
      [
        [3, ['two', 'duas']],
        [10, ['three', 'três']],
        [17, ['four', 'quatro']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          [
            'Metamagic',
            `choose ${en} and write them here: Careful, Distant, Empowered, Extended, Heightened, Quickened, Subtle, or Twinned Spell.`,
          ],
          [
            'Metamagia',
            `escolha ${pt} e anote aqui: Magia Cuidadosa, Distante, Potencializada, Estendida, Elevada, Acelerada, Sutil ou Duplicada.`,
          ],
        ),
    ),
    path(
      6,
      [
        'Elemental Affinity',
        'add your Charisma modifier to one damage roll of spells of your dragon’s type; for 1 sorcery point, resistance to it for 1 hour.',
      ],
      [
        'Afinidade Elemental',
        'some o modificador de Carisma a uma rolagem de dano das magias do tipo do seu dragão; por 1 ponto de feitiçaria, resistência a ele por 1 hora.',
      ],
    ),
    path(
      14,
      ['Dragon Wings', 'as a bonus action, grow wings and fly at your speed.'],
      ['Asas de Dragão', 'com uma ação bônus, crie asas e voe com o seu deslocamento.'],
    ),
    path(
      18,
      [
        'Draconic Presence',
        'as an action, for 5 sorcery points, an aura of 60 ft. for 1 minute: enemies make a Wisdom save or are charmed or frightened, as you choose.',
      ],
      [
        'Presença Dracônica',
        'com uma ação, por 5 pontos de feitiçaria, uma aura de 18 m por 1 minuto: os inimigos fazem uma salvaguarda de Sabedoria ou ficam enfeitiçados ou amedrontados, à sua escolha.',
      ],
    ),
    at(
      20,
      ['Sorcerous Restoration', 'regain 4 sorcery points on a short rest.'],
      ['Restauração Mística', 'recupere 4 pontos de feitiçaria em um descanso curto.'],
    ),
  ],
  warlock: [
    path(
      1,
      [
        'Dark One’s Blessing',
        'when you bring an enemy to 0 hit points, gain temporary hit points equal to Charisma + your level.',
      ],
      [
        'Bênção do Obscuro',
        'ao levar um inimigo a 0 pontos de vida, ganhe pontos de vida temporários iguais a Carisma + o seu nível.',
      ],
    ),
    ...grows(
      [
        [2, 2],
        [5, 3],
        [7, 4],
        [9, 5],
        [12, 6],
        [15, 7],
        [18, 8],
      ],
      (level, count) =>
        at(
          level,
          [
            'Eldritch Invocations',
            `you know ${count}; at each level, you may swap one. Write them here.`,
          ],
          [
            'Invocações Místicas',
            `você conhece ${count}; a cada nível, pode trocar uma. Anote-as aqui.`,
          ],
        ),
    ),
    at(
      3,
      [
        'Pact Boon',
        'choose one and write it here: Pact of the Chain (a better familiar), of the Blade (a magic weapon you call to your hand), or of the Tome (three cantrips from any class).',
      ],
      [
        'Dádiva do Pacto',
        'escolha uma e anote aqui: Pacto da Corrente (um familiar melhor), da Lâmina (uma arma mágica que surge na sua mão) ou do Tomo (três truques de qualquer classe).',
      ],
    ),
    path(
      6,
      [
        'Dark One’s Own Luck',
        'once per short or long rest, add 1d10 to a check or save, after seeing the roll.',
      ],
      [
        'A Sorte do Obscuro',
        'uma vez por descanso curto ou longo, some 1d10 a um teste ou salvaguarda, depois de ver o dado.',
      ],
    ),
    path(
      10,
      [
        'Fiendish Resilience',
        'after a short or long rest, choose a type of damage to resist, except from magical or silvered weapons.',
      ],
      [
        'Resiliência Ínfera',
        'depois de um descanso curto ou longo, escolha um tipo de dano para ter resistência, menos o de armas mágicas ou de prata.',
      ],
    ),
    ...grows(
      [
        [11, ['6th level', '6º nível']],
        [13, ['6th and 7th level', '6º e 7º nível']],
        [15, ['6th, 7th, and 8th level', '6º, 7º e 8º nível']],
        [17, ['6th, 7th, 8th, and 9th level', '6º, 7º, 8º e 9º nível']],
      ] as const,
      (level, [en, pt]) =>
        at(
          level,
          [
            'Mystic Arcanum',
            `one warlock spell of ${en}, each once per long rest and without a slot. Add them under Spells.`,
          ],
          [
            'Arcana Mística',
            `uma magia de bruxo de ${pt}, cada uma uma vez por descanso longo e sem gastar espaço. Acrescente-as em Magias.`,
          ],
        ),
    ),
    path(
      14,
      [
        'Hurl Through Hell',
        'once per long rest, when you hit, send the target through the lower planes: it returns at the end of your next turn with 10d10 psychic damage, unless it is a fiend.',
      ],
      [
        'Lançar no Inferno',
        'uma vez por descanso longo, ao acertar, jogue o alvo pelos planos inferiores: ele volta no fim do seu próximo turno com 10d10 de dano psíquico, a não ser que seja um ínfero.',
      ],
    ),
    at(
      20,
      [
        'Eldritch Master',
        'once per long rest, spend 1 minute asking your patron to regain all your pact slots.',
      ],
      [
        'Mestre Místico',
        'uma vez por descanso longo, passe 1 minuto pedindo ao seu patrono e recupere todos os espaços do pacto.',
      ],
    ),
  ],
  wizard: [
    ...grows(everyOther(2), (level, slots) =>
      at(
        level,
        [
          'Arcane Recovery',
          `once per day, during a short rest, recover slots whose levels add up to ${slots}, none of 6th level or higher.`,
        ],
        [
          'Recuperação Arcana',
          `uma vez por dia, num descanso curto, recupere espaços cujos níveis somem até ${slots}, nenhum de 6º nível ou maior.`,
        ],
      ),
    ),
    path(
      2,
      ['Evocation Savant', 'copying evocation spells into your book costs half the gold and time.'],
      [
        'Versado em Evocação',
        'copiar magias de evocação para o grimório custa metade do ouro e do tempo.',
      ],
    ),
    path(
      2,
      [
        'Sculpt Spells',
        'when you cast an evocation, 1 + the spell’s level creatures you see succeed on the save and take no damage.',
      ],
      [
        'Esculpir Magias',
        'ao conjurar uma evocação, 1 + o nível da magia criaturas que você veja passam na salvaguarda e não sofrem dano.',
      ],
    ),
    path(
      6,
      ['Potent Cantrip', 'whoever saves against your cantrips still takes half the damage.'],
      [
        'Truque Potente',
        'quem passa na salvaguarda contra os seus truques ainda sofre metade do dano.',
      ],
    ),
    path(
      10,
      [
        'Empowered Evocation',
        'add your Intelligence modifier to one damage roll of your evocations.',
      ],
      [
        'Evocação Potencializada',
        'some o modificador de Inteligência a uma rolagem de dano das suas evocações.',
      ],
    ),
    path(
      14,
      [
        'Overchannel',
        'a spell of up to 5th level deals its maximum damage. After the first time in a day, you take 2d12 necrotic damage per level of the spell, and 1d12 more each time.',
      ],
      [
        'Sobrecarga',
        'uma magia de até 5º nível causa o dano máximo. Depois da primeira vez no dia, você sofre 2d12 de dano necrótico por nível da magia, e mais 1d12 a cada vez.',
      ],
    ),
    at(
      18,
      [
        'Spell Mastery',
        'choose a 1st- and a 2nd-level spell of your book and write them here: cast them at that level without a slot.',
      ],
      [
        'Maestria em Magias',
        'escolha uma magia de 1º e uma de 2º nível do grimório e anote aqui: conjure-as nesse nível sem gastar espaço.',
      ],
    ),
    at(
      20,
      [
        'Signature Spells',
        'choose two 3rd-level spells and write them here: always prepared, and each once per short or long rest without a slot.',
      ],
      [
        'Magias Assinatura',
        'escolha duas magias de 3º nível e anote aqui: sempre preparadas, e cada uma uma vez por descanso curto ou longo sem gastar espaço.',
      ],
    ),
  ],
};

/** What a class gives at a level, first what is of the class itself. */
export function featuresAt(id: ClassId, level: number, language: Language): ClassFeature[] {
  return ENTRIES[id]
    .filter((entry) => entry.level === level)
    .map(({ [language]: [title, text], ofPath = false }) => ({ title, text, ofPath }))
    .sort((a, b) => Number(a.ofPath) - Number(b.ofPath));
}

/** The titles of the path up to a level, which tell on the notes whether someone follows it. */
export function pathTitles(id: ClassId, until: number, language: Language): string[] {
  return ENTRIES[id]
    .filter(({ level, ofPath }) => ofPath && level <= until)
    .map((entry) => entry[language][0]);
}
