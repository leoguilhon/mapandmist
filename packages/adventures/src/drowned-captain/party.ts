import { carried, FIRST_SLOTS, NO_SLOTS, spells, worn } from '../character-kit.js';
import { inEachLanguage } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { ReadyCharacter } from '../ready-campaign.js';

/** Four who know the sea, each for a different reason, made with the SRD. */
export const PARTY = inEachLanguage<readonly ReadyCharacter[]>((say) => [
  {
    name: say('Jandira Keel', 'Jandira Quilha'),
    look: 'half-orc-fighter',
    color: '#5cc8ff',
    sheet: {
      race: say('Half-orc', 'Meio-orc'),
      className: say('Fighter', 'Guerreira'),
      level: 1,
      abilities: {
        ...{ strength: 17, dexterity: 12, constitution: 15 },
        ...{ intelligence: 8, wisdom: 13, charisma: 10 },
      },
      saves: ['strength', 'constitution'],
      skills: {
        ...{ athletics: 'proficient', perception: 'proficient', survival: 'proficient' },
        ...{ intimidation: 'proficient', insight: 'proficient' },
      },
      armorClass: 11,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 12,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A thickset half-orc woman of fifty with olive-green skin, two short tusks, one of them capped with brass, and black hair with a wide grey streak, tied back with tarred cord. Rolled-up sleeves over forearms full of rope burns, and a bosun’s whistle around her neck.',
        'Meio-orc encorpada, de cinquenta anos, pele verde-oliva, duas presas curtas, uma delas com ponta de latão, e cabelo preto com uma mecha grisalha larga, preso com cordão alcatroado. Mangas arregaçadas, antebraços cheios de marcas de corda e um apito de contramestre no pescoço.',
      ),
      notes: say(
        prose`
          Thirty years a boatswain, on eleven ships, two of which are still afloat. She folds other people’s blankets without noticing.

          FIGHTING STYLE: Dueling, +2 damage with a melee weapon held in one hand when the other holds no weapon. Add it to what the dice show.
          SECOND WIND: as a bonus action, regain 1d10 + 1 hit points. Once per short or long rest.
          RELENTLESS ENDURANCE: when she drops to 0 hit points, she drops to 1 instead. Once per long rest.
          SAVAGE ATTACKS: on a critical hit with a melee weapon, roll one of its damage dice one more time and add it.
          HALF-ORC: darkvision 60 ft.
          LANGUAGES: Common and Orc.
        `,
        prose`
          Trinta anos de contramestre, em onze navios, dos quais dois ainda flutuam. Dobra o cobertor dos outros sem perceber.

          ESTILO DE LUTA: Duelismo, +2 de dano com uma arma corpo a corpo em uma mão quando a outra não segura arma. Some ao que os dados mostrarem.
          RETOMAR FÔLEGO: com uma ação bônus, recupera 1d10 + 1 pontos de vida. Uma vez por descanso curto ou longo.
          RESISTÊNCIA IMPLACÁVEL: quando cairia a 0 pontos de vida, fica com 1. Uma vez por descanso longo.
          ATAQUES SELVAGENS: em um acerto crítico com arma corpo a corpo, role mais uma vez um dos dados de dano da arma e some.
          MEIO-ORC: visão no escuro 18 m.
          IDIOMAS: Comum e Orc.
        `,
      ),
    },
    items: [
      ...worn('chain-mail', 'shield', 'trident'),
      { id: 'handaxe', quantity: 2, equipped: true },
      ...carried('backpack', 'hempen-rope', 'signal-whistle', 'bedroll'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [],
  },
  {
    name: say('Pim Tidewell', 'Pim Maresia'),
    look: 'gnome-cleric',
    color: '#ffd166',
    sheet: {
      race: say('Rock gnome', 'Gnomo das rochas'),
      className: say('Cleric', 'Clérigo'),
      level: 1,
      abilities: {
        ...{ strength: 10, dexterity: 13, constitution: 15 },
        ...{ intelligence: 10, wisdom: 15, charisma: 12 },
      },
      saves: ['wisdom', 'charisma'],
      skills: {
        ...{ medicine: 'proficient', persuasion: 'proficient' },
        ...{ insight: 'proficient', religion: 'proficient' },
      },
      armorClass: 11,
      armorBonus: 0,
      speed: 25,
      maxHitPoints: 10,
      attacks: [],
      spellcasting: { ability: 'wisdom', slots: FIRST_SLOTS },
      appearance: say(
        'A small gnome man of about thirty with dark brown skin, a round face, tight black curls, and a short, well-kept beard. Big ears, a gap between his front teeth, and a yellow oilskin over scale armor. He wears a tiny brass lighthouse on a chain.',
        'Gnomo pequeno, de uns trinta anos, pele negra, rosto redondo, cachos pretos bem fechados e barba curta e cuidada. Orelhas grandes, dentes da frente separados e uma capa de chuva amarela por cima da cota de escamas. Leva um farolzinho de latão em uma corrente.',
      ),
      notes: say(
        prose`
          He keeps the seamen’s chapel of a port nobody visits. He blesses boats for free and is seasick on every one of them.

          DISCIPLE OF LIFE: every healing spell of 1st level or higher restores another 2 + the slot’s level in hit points. Add it to what the dice show.
          GNOME CUNNING: advantage on Intelligence, Wisdom, and Charisma saving throws against magic.
          GNOME: darkvision 60 ft.
          LANGUAGES: Common, Gnomish, and Aquan, learned from a very patient book.
        `,
        prose`
          Cuida da capela dos marinheiros em um porto que ninguém visita. Abençoa barcos de graça e enjoa em todos eles.

          DISCÍPULO DA VIDA: toda magia de cura de 1º nível ou maior recupera mais 2 + o nível do espaço em pontos de vida. Some ao que os dados mostrarem.
          ESPERTEZA GNÔMICA: vantagem nas salvaguardas de Inteligência, Sabedoria e Carisma contra magia.
          GNOMO: visão no escuro 18 m.
          IDIOMAS: Comum, Gnômico e Aquan, aprendido em um livro muito paciente.
        `,
      ),
    },
    items: [
      ...worn('scale-mail', 'shield', 'mace', 'holy-amulet'),
      ...carried('healers-kit', 'backpack', 'hooded-lantern'),
      { id: 'oil', quantity: 2 },
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [
      ...spells(true, 'sacred-flame', 'guidance', 'light'),
      ...spells(
        true,
        'bless',
        'cure-wounds',
        'healing-word',
        'guiding-bolt',
        'create-or-destroy-water',
      ),
    ],
  },
  {
    name: say('Corin Reef', 'Corin Recife'),
    look: 'half-elf-monk',
    color: '#5fe0a5',
    sheet: {
      race: say('Half-elf', 'Meio-elfo'),
      className: say('Monk', 'Monge'),
      level: 1,
      abilities: {
        ...{ strength: 12, dexterity: 16, constitution: 14 },
        ...{ intelligence: 10, wisdom: 14, charisma: 10 },
      },
      saves: ['strength', 'dexterity'],
      skills: {
        ...{ acrobatics: 'proficient', stealth: 'proficient', perception: 'proficient' },
        ...{ athletics: 'proficient', survival: 'proficient', sleightOfHand: 'proficient' },
      },
      // Unarmored Defense: 10 + Dexterity + Wisdom.
      armorClass: 15,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 10,
      attacks: [
        {
          name: say('Unarmed Strike', 'Ataque Desarmado'),
          ...{ ability: 'dexterity', proficient: true, bonus: 0 },
          ...{ damage: '1d4', addsAbility: true },
          damageType: say('bludgeoning', 'concussão'),
        },
      ],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A lean, sun-browned half-elf man in his mid-forties, with slightly pointed ears and salt-bleached hair to his jaw. Pale grey eyes, always half closed against the light. Barefoot, with scarred hands, patched canvas trousers, and a blue sash wound many times around his waist.',
        'Meio-elfo magro, de uns quarenta e cinco anos, queimado de sol, de orelhas levemente pontudas e cabelo descorado de sal até o queixo. Olhos cinza-claros, sempre meio fechados contra a luz. Descalço, de mãos cheias de cicatrizes, calça de lona remendada e uma faixa azul enrolada muitas vezes na cintura.',
      ),
      notes: say(
        prose`
          He grew up among pearl divers, whose first lesson is to be calm and whose second is to be calm anyway. He can hold his breath, his tongue, and a grudge.

          MARTIAL ARTS: after the Attack action with an unarmed strike or a monk weapon, one unarmed strike as a bonus action.
          UNARMORED DEFENSE: his AC without armor is already 15.
          FEY ANCESTRY: advantage against being charmed; magic can’t put him to sleep.
          THIEVES’ TOOLS: +5 to pick locks and disarm traps (/r 1d20+5).
          HALF-ELF: darkvision 60 ft.
          LANGUAGES: Common, Elvish, and Aquan.
        `,
        prose`
          Cresceu entre catadores de pérolas, cuja primeira lição é ficar calmo e a segunda é ficar calmo assim mesmo. Sabe prender a respiração, a língua e o rancor.

          ARTES MARCIAIS: depois da ação Atacar com um ataque desarmado ou uma arma de monge, um ataque desarmado com a ação bônus.
          DEFESA SEM ARMADURA: a CA dele sem armadura já é 15.
          ANCESTRALIDADE FEÉRICA: vantagem contra ser enfeitiçado; magia não o faz dormir.
          FERRAMENTAS DE LADRÃO: +5 para abrir fechaduras e desarmar armadilhas (/r 1d20+5).
          MEIO-ELFO: visão no escuro 18 m.
          IDIOMAS: Comum, Élfico e Aquan.
        `,
      ),
    },
    items: [
      ...worn('shortsword'),
      { id: 'dart', quantity: 10, equipped: true },
      ...carried('thieves-tools', 'fishing-tackle', 'backpack', 'silk-rope'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [],
  },
  {
    name: say('Raissa Thunderhead', 'Raíssa Trovoada'),
    look: 'dragonborn-sorcerer',
    color: '#c79bff',
    sheet: {
      race: say('Dragonborn', 'Draconata'),
      className: say('Sorcerer', 'Feiticeira'),
      level: 1,
      abilities: {
        ...{ strength: 10, dexterity: 13, constitution: 14 },
        ...{ intelligence: 10, wisdom: 12, charisma: 16 },
      },
      saves: ['constitution', 'charisma'],
      skills: {
        ...{ arcana: 'proficient', intimidation: 'proficient' },
        ...{ nature: 'proficient', perception: 'proficient' },
      },
      // Draconic Resilience: 13 + Dexterity.
      armorClass: 14,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 9,
      attacks: [],
      spellcasting: { ability: 'charisma', slots: FIRST_SLOTS },
      appearance: say(
        'A tall dragonborn woman in her thirties with the head of a blue dragon, deep blue scales that turn violet at the throat, a single short horn on her nose, and golden eyes. No hair and no wings. A long storm-grey coat with too many silver buttons, all of them polished.',
        'Draconata alta, na casa dos trinta anos, de cabeça de dragão azul, escamas de um azul profundo que puxam para o violeta na garganta, um chifre curto no focinho e olhos dourados. Sem cabelo e sem asas. Casaco comprido cinza-tempestade com botões de prata demais, todos polidos.',
      ),
      notes: say(
        prose`
          She sold good weather to captains until the day she was asked to prove it. The storm that answered was much bigger than the contract.

          BREATH WEAPON: with an action, lightning in a line 5 ft. wide and 30 ft. long. Dexterity save DC 12, 2d6 lightning damage, half on a success. Once per short or long rest.
          DRACONIC ANCESTRY: resistance to lightning. Her AC without armor is already 14, and her extra hit point is already counted.
          SPELLS: attack bonus +5, save DC 13.
          LANGUAGES: Common and Draconic.
        `,
        prose`
          Vendia tempo bom para capitães, até o dia em que pediram uma prova. A tempestade que atendeu era bem maior que o contrato.

          SOPRO: com uma ação, raios em uma linha de 1,5 m de largura e 9 m de comprimento. Salvaguarda de Destreza CD 12, 2d6 de dano elétrico, metade se passar. Uma vez por descanso curto ou longo.
          ANCESTRALIDADE DRACÔNICA: resistência a dano elétrico. A CA dela sem armadura já é 14, e o ponto de vida extra já está contado.
          MAGIAS: bônus de ataque +5, CD 13.
          IDIOMAS: Comum e Dracônico.
        `,
      ),
    },
    items: [
      { id: 'dagger', quantity: 2, equipped: true },
      ...carried('component-pouch', 'spyglass', 'backpack', 'fine-clothes'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 15,
    spells: [
      ...spells(true, 'ray-of-frost', 'shocking-grasp', 'light', 'prestidigitation'),
      ...spells(true, 'thunderwave', 'shield'),
    ],
  },
]);
