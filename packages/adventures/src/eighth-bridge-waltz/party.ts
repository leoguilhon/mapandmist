import { carried, FIRST_SLOTS, NO_SLOTS, spells, worn } from '../character-kit.js';
import { inEachLanguage } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { ReadyCharacter } from '../ready-campaign.js';

/** Four who can take care of themselves in a city at night, made with the SRD. */
export const PARTY = inEachLanguage<readonly ReadyCharacter[]>((say) => [
  {
    name: say('Beatrix Latchkey', 'Beatriz Gazua'),
    look: 'human-rogue',
    color: '#ff8fc4',
    sheet: {
      race: say('Human', 'Humana'),
      className: say('Rogue', 'Ladina'),
      level: 1,
      abilities: {
        ...{ strength: 9, dexterity: 16, constitution: 14 },
        ...{ intelligence: 13, wisdom: 11, charisma: 15 },
      },
      saves: ['dexterity', 'intelligence'],
      skills: {
        ...{ stealth: 'expert', sleightOfHand: 'proficient', perception: 'proficient' },
        ...{ investigation: 'proficient', deception: 'proficient', insight: 'proficient' },
      },
      armorClass: 13,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 10,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A slender woman of about forty with deep brown skin, short silver-streaked black hair, and a gold tooth. Sharp, amused eyes, a dark red coat with a high collar, and thin leather gloves. She wears a ring of old keys on her belt like jewelry.',
        'Mulher esguia, de uns quarenta anos, pele negra, cabelo preto curto com fios prateados e um dente de ouro. Olhos atentos e divertidos, casaco vermelho-escuro de gola alta e luvas finas de couro. Leva um molho de chaves velhas no cinto, como se fosse joia.',
      ),
      notes: say(
        prose`
          She used to rob houses. Now the owners pay her to try, and to tell them how she got in. She always leaves the place tidier than she found it.

          SNEAK ATTACK: once per turn, add 1d6 to the damage if you have advantage or if an ally is within 5 feet of the target.
          EXPERTISE: twice the proficiency bonus with Stealth and thieves’ tools.
          THIEVES’ TOOLS: +7 to pick locks and disarm traps (/r 1d20+7).
          PLAYING ALONE: whoever goes with you counts as an ally for Sneak Attack. Stay side by side.
          LANGUAGES: Common, Elvish, and thieves’ cant.
        `,
        prose`
          Roubava casas. Hoje os donos pagam para ela tentar, e para contar por onde entrou. Sempre deixa o lugar mais arrumado do que achou.

          ATAQUE FURTIVO: uma vez por turno, some 1d6 ao dano se tiver vantagem ou se um aliado estiver a até 1,5 m do alvo.
          ESPECIALIZAÇÃO: o dobro do bônus de proficiência em Furtividade e nas ferramentas de ladrão.
          FERRAMENTAS DE LADRÃO: +7 para abrir fechaduras e desarmar armadilhas (/r 1d20+7).
          JOGANDO SOZINHO(A): quem vai com você conta como aliado para o Ataque Furtivo. Fiquem lado a lado.
          IDIOMAS: Comum, Élfico e gíria de ladrões.
        `,
      ),
    },
    items: [
      ...worn('leather-armor', 'rapier', 'shortbow'),
      ...carried('arrows', 'thieves-tools', 'backpack', 'crowbar'),
    ],
    gold: 15,
    spells: [],
  },
  {
    name: say('Magnus Anvil', 'Magno Bigorna'),
    look: 'dwarf-paladin',
    color: '#ffd166',
    sheet: {
      race: say('Hill dwarf', 'Anão da colina'),
      className: say('Paladin', 'Paladino'),
      level: 1,
      abilities: {
        ...{ strength: 15, dexterity: 10, constitution: 15 },
        ...{ intelligence: 8, wisdom: 13, charisma: 14 },
      },
      saves: ['wisdom', 'charisma'],
      skills: {
        ...{ athletics: 'proficient', persuasion: 'proficient' },
        ...{ insight: 'proficient', religion: 'proficient' },
      },
      armorClass: 10,
      armorBonus: 0,
      speed: 25,
      maxHitPoints: 13,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A broad dwarf man of about sixty with weathered light skin, a bald head, and a magnificent white beard in three braids tied with small bronze bells. Thick eyebrows, kind grey eyes, and chain mail polished until it shines, under a dark blue mantle.',
        'Anão largo, de uns sessenta anos, pele clara curtida, careca, com uma barba branca magnífica em três tranças presas com sininhos de bronze. Sobrancelhas grossas, olhos cinzentos bondosos e uma cota de malha polida até brilhar, sob um manto azul-escuro.',
      ),
      notes: say(
        prose`
          He rang the bells of a mountain temple for thirty years and is a little deaf in one ear. He sings while he fights, and never the right song.

          DIVINE SENSE: as an action, he knows where celestials, fiends, and undead within 60 feet are. 3 times per long rest.
          LAY ON HANDS: a pool of 5 hit points per long rest, to heal with a touch; all 5 end a poison or a disease.
          DWARF: darkvision 60 ft.; advantage against poison, and resistance to it. Armor does not slow him down.
          PLAYING ALONE: the easiest of the four. From 2nd level on, Divine Smite is made for this story.
          LANGUAGES: Common, Dwarvish, and Celestial.
        `,
        prose`
          Tocou os sinos de um templo na montanha por trinta anos e é meio surdo de um ouvido. Canta enquanto luta, e nunca a música certa.

          SENTIDO DIVINO: com uma ação, sabe onde há celestiais, ínferos e mortos-vivos a até 18 m. 3 vezes por descanso longo.
          CURA PELAS MÃOS: uma reserva de 5 pontos de vida por descanso longo, para curar com um toque; os 5 juntos acabam com um veneno ou uma doença.
          ANÃO: visão no escuro 18 m; vantagem contra veneno e resistência a ele. A armadura não o deixa mais lento.
          JOGANDO SOZINHO(A): o mais fácil dos quatro. A partir do 2º nível, a Destruição Divina é feita para esta história.
          IDIOMAS: Comum, Anão e Celestial.
        `,
      ),
    },
    items: [
      ...worn('chain-mail', 'shield', 'warhammer', 'holy-emblem'),
      { id: 'javelin', quantity: 3 },
      ...carried('backpack', 'bell'),
    ],
    gold: 10,
    spells: [],
  },
  {
    name: say('Linnet Rivers', 'Lineu Ribeira'),
    look: 'elf-bard',
    color: '#5cc8ff',
    sheet: {
      race: say('High elf', 'Alto elfo'),
      className: say('Bard', 'Bardo'),
      level: 1,
      abilities: {
        ...{ strength: 8, dexterity: 16, constitution: 13 },
        ...{ intelligence: 11, wisdom: 12, charisma: 15 },
      },
      saves: ['dexterity', 'charisma'],
      skills: {
        ...{ performance: 'proficient', persuasion: 'proficient', deception: 'proficient' },
        ...{ perception: 'proficient', history: 'proficient', insight: 'proficient' },
      },
      armorClass: 13,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 9,
      attacks: [],
      spellcasting: { ability: 'charisma', slots: FIRST_SLOTS },
      appearance: say(
        'A tall, lanky elf man with golden-brown skin, long pointed ears, and wavy auburn hair tied back with a green ribbon. A thin moustache he is proud of, a mustard-yellow waistcoat with mismatched buttons, and a viol on his back.',
        'Elfo alto e magro, de pele morena dourada, orelhas longas e pontudas e cabelo ondulado castanho-avermelhado, preso com uma fita verde. Um bigode fino de que se orgulha, colete amarelo-mostarda com botões desiguais e uma viola de arco nas costas.',
      ),
      notes: say(
        prose`
          He plays at weddings, funerals, and one trial. He remembers every tune he has ever heard, and nobody’s name.

          BARDIC INSPIRATION: as a bonus action, he gives someone within 60 feet a d6 to add to one check, attack, or saving throw in the next 10 minutes. 2 times per long rest.
          ELF: darkvision 60 ft.; advantage against being charmed; magic can’t put him to sleep.
          PLAYING ALONE: talk first. Give your inspiration to whoever goes with you, and keep Healing Word for the worst moment.
          LANGUAGES: Common, Elvish, and Dwarvish.
        `,
        prose`
          Toca em casamentos, enterros e em um julgamento. Lembra de toda melodia que já ouviu, e do nome de ninguém.

          INSPIRAÇÃO DE BARDO: com uma ação bônus, dá a alguém a até 18 m um d6 para somar a um teste, ataque ou salvaguarda nos próximos 10 minutos. 2 vezes por descanso longo.
          ELFO: visão no escuro 18 m; vantagem contra ser enfeitiçado; magia não o faz dormir.
          JOGANDO SOZINHO(A): converse primeiro. Dê a sua inspiração a quem vai com você e guarde a Palavra Curativa para a pior hora.
          IDIOMAS: Comum, Élfico e Anão.
        `,
      ),
    },
    items: [
      ...worn('leather-armor', 'rapier'),
      ...carried('viol', 'backpack', 'fine-clothes', 'dagger'),
    ],
    gold: 10,
    spells: [
      ...spells(true, 'vicious-mockery', 'minor-illusion', 'fire-bolt'),
      ...spells(true, 'healing-word', 'thunderwave', 'charm-person', 'disguise-self'),
    ],
  },
  {
    name: say('Zuleika Inkwell', 'Zuleica Tinteiro'),
    look: 'tiefling-wizard',
    color: '#c79bff',
    sheet: {
      race: 'Tiefling',
      className: say('Wizard', 'Maga'),
      level: 1,
      abilities: {
        ...{ strength: 8, dexterity: 14, constitution: 13 },
        ...{ intelligence: 16, wisdom: 12, charisma: 12 },
      },
      saves: ['intelligence', 'wisdom'],
      skills: {
        ...{ arcana: 'proficient', investigation: 'proficient' },
        ...{ history: 'proficient', persuasion: 'proficient' },
      },
      armorClass: 12,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 7,
      attacks: [],
      spellcasting: { ability: 'intelligence', slots: FIRST_SLOTS },
      appearance: say(
        'A stout tiefling woman of about fifty with wine-red skin, short curled horns, and thick black hair in a bun held by two ink pens. Amber eyes, round cheeks, a severe grey dress with a lace collar, and violet ink on her cuffs.',
        'Tiefling robusta, de uns cinquenta anos, pele cor de vinho, chifres curtos e curvos e cabelo preto cheio em um coque preso com duas penas de escrever. Olhos cor de âmbar, bochechas redondas, vestido cinza severo com gola de renda e tinta violeta nos punhos.',
      ),
      notes: say(
        prose`
          She taught in the city’s school until she failed the mayor’s son. Now she corrects the world for free.

          MAGE ARMOR: while the spell lasts, her AC is 15.
          ARCANE RECOVERY: once per day, during a short rest, she recovers one 1st-level slot.
          TIEFLING: darkvision 60 ft.; resistance to fire damage; she knows thaumaturgy.
          PLAYING ALONE: the hardest of the four. Cast Mage Armor as soon as the night starts, and let someone with a shield stand in front of you.
          LANGUAGES: Common, Infernal, and Draconic.
        `,
        prose`
          Deu aula na escola da cidade até reprovar o filho do prefeito. Agora corrige o mundo de graça.

          ARMADURA ARCANA: enquanto a magia durar, a CA é 15.
          RECUPERAÇÃO ARCANA: uma vez por dia, num descanso curto, recupera um espaço de 1º nível.
          TIEFLING: visão no escuro 18 m; resistência a dano de fogo; conhece taumaturgia.
          JOGANDO SOZINHO(A): a mais difícil dos quatro. Lance a Armadura Arcana assim que a noite começar e deixe alguém de escudo na sua frente.
          IDIOMAS: Comum, Infernal e Dracônico.
        `,
      ),
    },
    items: [
      ...worn('quarterstaff'),
      ...carried('spellbook', 'component-pouch', 'ink', 'ink-pen', 'backpack'),
    ],
    gold: 10,
    spells: [
      ...spells(true, 'fire-bolt', 'light', 'mage-hand', 'thaumaturgy'),
      ...spells(true, 'magic-missile', 'burning-hands', 'shield', 'mage-armor'),
      ...spells(false, 'detect-magic', 'find-familiar'),
    ],
  },
]);
