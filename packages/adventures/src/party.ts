import { inEachLanguage } from './in-each-language.js';
import { prose } from './prose.js';
import type { ReadyCharacter, ReadyItem, ReadySpell } from './ready-campaign.js';

const worn = (...ids: string[]): ReadyItem[] => ids.map((id) => ({ id, equipped: true }));
const carried = (...ids: string[]): ReadyItem[] => ids.map((id) => ({ id }));
const spells = (prepared: boolean, ...ids: string[]): ReadySpell[] =>
  ids.map((id) => ({ id, prepared }));
/** Two slots of the first level, as every full spellcaster starts with. */
const FIRST_SLOTS = [2, 0, 0, 0, 0, 0, 0, 0, 0];
const NO_SLOTS = FIRST_SLOTS.map(() => 0);

/** Four first level characters for whoever wants to start right away, made with the SRD. */
export const PARTY = inEachLanguage<readonly ReadyCharacter[]>((say) => [
  {
    name: say('Dandara Steele', 'Dandara Ferro'),
    look: 'human-fighter',
    color: '#5cc8ff',
    sheet: {
      race: say('Human', 'Humana'),
      className: say('Fighter', 'Guerreira'),
      level: 1,
      abilities: {
        ...{ strength: 16, dexterity: 14, constitution: 15 },
        ...{ intelligence: 9, wisdom: 13, charisma: 11 },
      },
      saves: ['strength', 'constitution'],
      skills: {
        ...{ athletics: 'proficient', perception: 'proficient' },
        ...{ intimidation: 'proficient', survival: 'proficient' },
      },
      armorClass: 12,
      armorBonus: 1,
      speed: 30,
      maxHitPoints: 12,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A tall, broad-shouldered woman in her thirties, with dark brown skin and black hair in short braids tied back. A thin scar crosses her chin. Calm eyes and a half smile, with the dust of the road on a blue cloak.',
        'Mulher alta, de ombros largos, na casa dos trinta anos, de pele negra e cabelo preto em tranças curtas presas para trás. Uma cicatriz fina cruza o queixo. Olhar calmo, meio sorriso e poeira da estrada na capa azul.',
      ),
      notes: say(
        prose`
          Six years guarding caravans, and she knows every bad inn on the road. She goes in first so that nobody else has to.

          FIGHTING STYLE: Defense, +1 to AC while wearing armor (already added).
          SECOND WIND: as a bonus action, regain 1d10 + 1 hit points. Once per short or long rest.
          LANGUAGES: Common and Dwarvish.
        `,
        prose`
          Escoltou caravanas por seis anos e conhece cada estalagem ruim da estrada. Entra primeiro para ninguém mais precisar entrar.

          ESTILO DE LUTA: Defesa, +1 na CA enquanto usa armadura (já somado).
          RETOMAR FÔLEGO: com uma ação bônus, recupera 1d10 + 1 pontos de vida. Uma vez por descanso curto ou longo.
          IDIOMAS: Comum e Anão.
        `,
      ),
    },
    items: [
      ...worn('chain-mail', 'shield', 'longsword'),
      { id: 'javelin', quantity: 4, equipped: true },
      ...carried('backpack', 'bedroll', 'hempen-rope'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [],
  },
  {
    name: say('Anselm Mildember', 'Anselmo Brasa-Mansa'),
    look: 'dwarf-cleric',
    color: '#ffd166',
    sheet: {
      race: say('Hill dwarf', 'Anão da colina'),
      className: say('Cleric', 'Clérigo'),
      level: 1,
      abilities: {
        ...{ strength: 14, dexterity: 8, constitution: 15 },
        ...{ intelligence: 10, wisdom: 16, charisma: 12 },
      },
      saves: ['wisdom', 'charisma'],
      skills: {
        ...{ medicine: 'proficient', religion: 'proficient' },
        ...{ insight: 'proficient', persuasion: 'proficient' },
      },
      armorClass: 9,
      armorBonus: 0,
      speed: 25,
      maxHitPoints: 11,
      attacks: [],
      spellcasting: { ability: 'wisdom', slots: FIRST_SLOTS },
      appearance: say(
        'A stout old dwarf with a ruddy face, a broad nose, and a ginger beard going grey, braided and tucked into his belt. Kind, wrinkled eyes. A flour-stained apron shows under the armor.',
        'Anão velho e robusto, de rosto corado, nariz largo e barba ruiva já grisalha, trançada e presa no cinto. Olhos bondosos, cheios de rugas. Um avental sujo de farinha aparece por baixo da armadura.',
      ),
      notes: say(
        prose`
          A temple cook who became a healer because the queue for soup and the queue for the sick were the same one.

          DISCIPLE OF LIFE: every healing spell of 1st level or higher restores another 2 + the slot’s level in hit points. Add it to what the dice show.
          DWARF: darkvision 60 ft.; advantage against poison, and resistance to it.
          LANGUAGES: Common, Dwarvish, and Celestial.
        `,
        prose`
          Cozinheiro de templo que virou curandeiro porque a fila da sopa e a fila dos doentes eram a mesma.

          DISCÍPULO DA VIDA: toda magia de cura de 1º nível ou maior recupera mais 2 + o nível do espaço em pontos de vida. Some ao que os dados mostrarem.
          ANÃO: visão no escuro 18 m; vantagem contra veneno e resistência a ele.
          IDIOMAS: Comum, Anão e Celestial.
        `,
      ),
    },
    items: [
      ...worn('chain-mail', 'shield', 'warhammer', 'holy-emblem'),
      ...carried('healers-kit', 'backpack', 'mess-kit'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [
      ...spells(true, 'sacred-flame', 'light', 'thaumaturgy'),
      ...spells(
        true,
        'bless',
        'cure-wounds',
        'healing-word',
        'shield-of-faith',
        'guiding-bolt',
        'sanctuary',
      ),
    ],
  },
  {
    name: say('Nina Spark', 'Nina Fagulha'),
    look: 'halfling-rogue',
    color: '#ff8fc4',
    sheet: {
      race: say('Lightfoot halfling', 'Halfling pés-leves'),
      className: say('Rogue', 'Ladina'),
      level: 1,
      abilities: {
        ...{ strength: 8, dexterity: 17, constitution: 14 },
        ...{ intelligence: 10, wisdom: 12, charisma: 14 },
      },
      saves: ['dexterity', 'intelligence'],
      skills: {
        ...{ stealth: 'expert', perception: 'expert', sleightOfHand: 'proficient' },
        ...{ investigation: 'proficient', acrobatics: 'proficient', deception: 'proficient' },
      },
      armorClass: 13,
      armorBonus: 0,
      speed: 25,
      maxHitPoints: 10,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A small, quick adult halfling woman with freckles, curly copper hair, and a singed eyebrow. Bright green eyes and a mischievous grin. Soot on her fingers and a dark hooded cape full of pockets.',
        'Halfling adulta, pequena e ágil, de sardas, cabelo cacheado cor de cobre e uma sobrancelha chamuscada. Olhos verdes vivos e sorriso travesso. Fuligem nos dedos e uma capa escura com capuz, cheia de bolsos.',
      ),
      notes: say(
        prose`
          She grew up mending fireworks. She can open almost anything and close almost nothing.

          SNEAK ATTACK: once per turn, add 1d6 to the damage if you have advantage or if an ally is within 5 feet of the target.
          LUCKY: when you roll a natural 1 on the d20 of an attack, check, or saving throw, roll again and use the new number.
          BRAVE: advantage on saving throws against being frightened.
          NIMBLE: she can move through the space of creatures larger than she is.
          THIEVES’ TOOLS: +5 to pick locks and disarm traps (/r 1d20+5).
          LANGUAGES: Common, Halfling, and thieves’ cant.
        `,
        prose`
          Cresceu consertando fogos de artifício. Sabe abrir quase tudo e fechar quase nada.

          ATAQUE FURTIVO: uma vez por turno, some 1d6 ao dano se tiver vantagem ou se um aliado estiver a até 1,5 m do alvo.
          SORTE: ao tirar 1 natural no d20 de um ataque, teste ou salvaguarda, role de novo e use o novo resultado.
          VALENTIA: vantagem nas salvaguardas contra ficar amedrontada.
          ÁGIL: passa pelo espaço de criaturas maiores que ela.
          FERRAMENTAS DE LADRÃO: +5 para abrir fechaduras e desarmar armadilhas (/r 1d20+5).
          IDIOMAS: Comum, Halfling e gíria de ladrões.
        `,
      ),
    },
    items: [
      ...worn('leather-armor', 'rapier', 'shortbow'),
      ...carried('arrows', 'thieves-tools', 'backpack', 'hooded-lantern'),
      { id: 'oil', quantity: 2 },
    ],
    gold: 15,
    spells: [],
  },
  {
    name: 'Ilan Vesper',
    look: 'elf-wizard',
    color: '#c79bff',
    sheet: {
      race: say('High elf', 'Alto elfo'),
      className: say('Wizard', 'Mago'),
      level: 1,
      abilities: {
        ...{ strength: 8, dexterity: 16, constitution: 13 },
        ...{ intelligence: 16, wisdom: 12, charisma: 10 },
      },
      saves: ['intelligence', 'wisdom'],
      skills: {
        ...{ arcana: 'proficient', history: 'proficient', nature: 'proficient' },
        ...{ investigation: 'proficient', perception: 'proficient' },
      },
      armorClass: 13,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 7,
      attacks: [],
      spellcasting: { ability: 'intelligence', slots: FIRST_SLOTS },
      appearance: say(
        'A slim elf man with light brown skin, long pointed ears, and straight silver hair down to his shoulders. Violet eyes behind small round glasses and ink stains on his fingers. A plum robe with embroidered cuffs.',
        'Elfo esguio, de pele morena clara, orelhas longas e pontudas e cabelo prateado liso até os ombros. Olhos violeta atrás de óculos redondos pequenos e manchas de tinta nos dedos. Túnica cor de ameixa com punhos bordados.',
      ),
      notes: say(
        prose`
          He copied books for a library until he started correcting them. He writes everything down, including what he was asked to forget.

          MAGE ARMOR: while the spell lasts, his AC is 16.
          ARCANE RECOVERY: once per day, during a short rest, he recovers one 1st-level slot.
          ELF: darkvision 60 ft.; advantage against being charmed; magic can’t put him to sleep.
          LANGUAGES: Common, Elvish, and Draconic.
        `,
        prose`
          Foi copista de biblioteca até começar a corrigir os livros. Anota tudo, inclusive o que pediram para ele esquecer.

          ARMADURA ARCANA: enquanto a magia durar, a CA é 16.
          RECUPERAÇÃO ARCANA: uma vez por dia, num descanso curto, recupera um espaço de 1º nível.
          ELFO: visão no escuro 18 m; vantagem contra ser enfeitiçado; magia não o faz dormir.
          IDIOMAS: Comum, Élfico e Dracônico.
        `,
      ),
    },
    items: [
      ...worn('dagger'),
      ...carried('spellbook', 'component-pouch', 'ink', 'ink-pen', 'backpack'),
    ],
    gold: 10,
    spells: [
      ...spells(true, 'fire-bolt', 'light', 'mage-hand', 'prestidigitation'),
      ...spells(true, 'magic-missile', 'sleep', 'shield', 'mage-armor'),
      ...spells(false, 'detect-magic', 'feather-fall'),
    ],
  },
]);
