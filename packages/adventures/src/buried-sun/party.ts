import { carried, FIRST_SLOTS, NO_SLOTS, spells, worn } from '../character-kit.js';
import { inEachLanguage } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { ReadyCharacter } from '../ready-campaign.js';

/** Four people of the desert, of the first level, made with the SRD. */
export const PARTY = inEachLanguage<readonly ReadyCharacter[]>((say) => [
  {
    name: say('Kessra Deepwell', 'Kessra Poço-Fundo'),
    look: 'dragonborn-fighter',
    color: '#ff7d5c',
    sheet: {
      race: say('Dragonborn', 'Draconata'),
      className: say('Fighter', 'Guerreira'),
      level: 1,
      abilities: {
        ...{ strength: 17, dexterity: 13, constitution: 14 },
        ...{ intelligence: 8, wisdom: 12, charisma: 11 },
      },
      saves: ['strength', 'constitution'],
      skills: {
        ...{ athletics: 'proficient', perception: 'proficient' },
        ...{ history: 'proficient', survival: 'proficient' },
      },
      armorClass: 11,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 12,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A broad dragonborn woman near fifty, with dull brass scales gone pale on the snout and the knuckles, short blunt horns, and calm amber eyes. A faded green scarf around her neck, mail with the sleeves rolled up, and clay under her claws.',
        'Draconata larga, perto dos cinquenta anos, de escamas cor de latão, foscas, já claras no focinho e nos nós dos dedos, chifres curtos e rombudos e olhos cor de âmbar, calmos. Um lenço verde desbotado no pescoço, cota de malha de mangas arregaçadas e barro debaixo das garras.',
      ),
      notes: say(
        prose`
          A well digger. Thirty wells dug, twenty-one with water. She remembers the other nine better.

          FIGHTING STYLE: Great Weapon Fighting. When you roll a 1 or a 2 on a damage die of a two-handed weapon, roll it again and use the new number.
          SECOND WIND: as a bonus action, regain 1d10 + 1 hit points. Once per short or long rest.
          FIRE BREATH: as an action, a line 5 feet wide and 30 feet long. DC 12 Dexterity saving throw, 2d6 fire damage, half on a success. Once per short or long rest.
          BRASS DRAGON: resistance to fire damage.
          LANGUAGES: Common and Draconic.
        `,
        prose`
          Cavadora de poços. Trinta cavados, vinte e um com água. Lembra melhor dos outros nove.

          ESTILO DE LUTA: Combate com Armas Grandes. Ao tirar 1 ou 2 em um dado de dano de arma de duas mãos, role de novo e use o novo resultado.
          RETOMAR FÔLEGO: com uma ação bônus, recupera 1d10 + 1 pontos de vida. Uma vez por descanso curto ou longo.
          SOPRO DE FOGO: com uma ação, uma linha de 1,5 m de largura e 9 m de comprimento. Salvaguarda de Destreza CD 12, 2d6 de dano de fogo, metade se passar. Uma vez por descanso curto ou longo.
          DRAGÃO DE LATÃO: resistência a dano de fogo.
          IDIOMAS: Comum e Dracônico.
        `,
      ),
    },
    items: [
      ...worn('chain-mail', 'greatsword'),
      { id: 'handaxe', quantity: 2, equipped: true },
      ...carried('shovel', 'hempen-rope', 'backpack'),
      { id: 'waterskin', quantity: 2 },
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [],
  },
  {
    name: say('Matias Fairrain', 'Matias Boa-Chuva'),
    look: 'human-cleric',
    color: '#ffd166',
    sheet: {
      race: say('Human', 'Humano'),
      className: say('Cleric', 'Clérigo'),
      level: 1,
      abilities: {
        ...{ strength: 14, dexterity: 11, constitution: 15 },
        ...{ intelligence: 9, wisdom: 16, charisma: 13 },
      },
      saves: ['wisdom', 'charisma'],
      skills: {
        ...{ medicine: 'proficient', religion: 'proficient' },
        ...{ insight: 'proficient', survival: 'proficient' },
      },
      armorClass: 10,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 10,
      attacks: [],
      spellcasting: { ability: 'wisdom', slots: FIRST_SLOTS },
      appearance: say(
        'A tall, thin man of forty-five with sunburnt skin, a shaved head, and a huge black moustache turning grey. Thick eyebrows, and the smile of someone about to give good news. A sand-colored cloak over mail, and a pewter raindrop on a cord.',
        'Homem alto e magro, de quarenta e cinco anos, pele queimada de sol, cabeça raspada e um bigode preto enorme, já ficando grisalho. Sobrancelhas grossas e o sorriso de quem vai dar uma boa notícia. Capa cor de areia por cima da malha e uma gota de chuva de estanho em um cordão.',
      ),
      notes: say(
        prose`
          He walks from village to village announcing rain. He has been right four times, and all four villages still write to him.

          DISCIPLE OF LIFE: every healing spell of 1st level or higher restores another 2 + the slot’s level in hit points. Add it to what the dice show.
          LANGUAGES: Common, Celestial, and Gnomish.
        `,
        prose`
          Anda de vila em vila anunciando chuva. Acertou quatro vezes, e as quatro vilas ainda escrevem para ele.

          DISCÍPULO DA VIDA: toda magia de cura de 1º nível ou maior recupera mais 2 + o nível do espaço em pontos de vida. Some ao que os dados mostrarem.
          IDIOMAS: Comum, Celestial e Gnômico.
        `,
      ),
    },
    items: [
      ...worn('chain-mail', 'shield', 'mace', 'holy-amulet'),
      ...carried('healers-kit', 'backpack', 'waterskin'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [
      ...spells(true, 'sacred-flame', 'light', 'guidance'),
      ...spells(
        true,
        'bless',
        'cure-wounds',
        'healing-word',
        'guiding-bolt',
        'create-or-destroy-water',
        'command',
      ),
    ],
  },
  {
    name: say('Tibbo Latch', 'Tibo Trinco'),
    look: 'gnome-rogue',
    color: '#5fe0a5',
    sheet: {
      race: say('Rock gnome', 'Gnomo das rochas'),
      className: say('Rogue', 'Ladino'),
      level: 1,
      abilities: {
        ...{ strength: 8, dexterity: 15, constitution: 14 },
        ...{ intelligence: 14, wisdom: 10, charisma: 14 },
      },
      saves: ['dexterity', 'intelligence'],
      skills: {
        ...{ stealth: 'expert', sleightOfHand: 'expert', acrobatics: 'proficient' },
        ...{ deception: 'proficient', investigation: 'proficient', perception: 'proficient' },
      },
      armorClass: 12,
      armorBonus: 0,
      speed: 25,
      maxHitPoints: 10,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A small gnome man of middle age with dark brown skin, a round nose, and a cloud of curly white hair. A brass monocle on one eye, tidy sideburns, and a leather vest with more pockets than anyone could need. He looks as if he has just thought of something.',
        'Gnomo pequeno, de meia-idade, pele negra, nariz redondo e uma nuvem de cabelo branco crespo. Monóculo de latão em um olho, costeletas bem aparadas e um colete de couro com mais bolsos do que alguém precisa. Tem cara de quem acabou de ter uma ideia.',
      ),
      notes: say(
        prose`
          He sold locks by day and tested them by night. He was sued by a customer for doing it too well.

          SNEAK ATTACK: once per turn, add 1d6 to the damage if you have advantage or if an ally is within 5 feet of the target.
          GNOME CUNNING: advantage on Intelligence, Wisdom, and Charisma saving throws against magic.
          GNOME: darkvision 60 ft.; he can build small clockwork toys with an hour and 10 gp of parts.
          THIEVES’ TOOLS: +4 to pick locks and disarm traps (/r 1d20+4).
          LANGUAGES: Common, Gnomish, and thieves’ cant.
        `,
        prose`
          Vendia fechaduras de dia e testava de noite. Foi processado por um cliente por fazer isso bem demais.

          ATAQUE FURTIVO: uma vez por turno, some 1d6 ao dano se tiver vantagem ou se um aliado estiver a até 1,5 m do alvo.
          ESPERTEZA GNÔMICA: vantagem nas salvaguardas de Inteligência, Sabedoria e Carisma contra magia.
          GNOMO: visão no escuro 18 m; monta brinquedos de corda com uma hora e 10 po de peças.
          FERRAMENTAS DE LADRÃO: +4 para abrir fechaduras e desarmar armadilhas (/r 1d20+4).
          IDIOMAS: Comum, Gnômico e gíria de ladrões.
        `,
      ),
    },
    items: [
      ...worn('leather-armor', 'shortsword', 'shortbow'),
      ...carried('arrows', 'thieves-tools', 'tinkers-tools', 'crowbar', 'backpack', 'waterskin'),
    ],
    gold: 15,
    spells: [],
  },
  {
    name: say('Amaris Farglass', 'Amaris Luneta'),
    look: 'half-elf-wizard',
    color: '#c79bff',
    sheet: {
      race: say('Half-elf', 'Meio-elfa'),
      className: say('Wizard', 'Maga'),
      level: 1,
      abilities: {
        ...{ strength: 10, dexterity: 14, constitution: 14 },
        ...{ intelligence: 16, wisdom: 12, charisma: 10 },
      },
      saves: ['intelligence', 'wisdom'],
      skills: {
        ...{ arcana: 'proficient', history: 'proficient', investigation: 'proficient' },
        ...{ nature: 'proficient', perception: 'proficient', persuasion: 'proficient' },
      },
      armorClass: 12,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 8,
      attacks: [],
      spellcasting: { ability: 'intelligence', slots: FIRST_SLOTS },
      appearance: say(
        'A half-elf woman who looks sixty, with deep brown skin, slightly pointed ears, and long grey locs tied up with a blue ribbon. Narrow face, high cheekbones, one eyebrow always raised. A dark blue robe with stars sewn on by hand, not all of them straight.',
        'Meio-elfa que aparenta sessenta anos, de pele negra, orelhas levemente pontudas e dreadlocks grisalhos compridos, presos com uma fita azul. Rosto fino, maçãs altas, uma sobrancelha sempre erguida. Túnica azul-escura com estrelas costuradas à mão, nem todas retas.',
      ),
      notes: say(
        prose`
          She counts stars and writes to the academy whenever one is missing. The academy has asked her to stop. The stars have not.

          MAGE ARMOR: while the spell lasts, her AC is 15.
          ARCANE RECOVERY: once per day, during a short rest, she recovers one 1st-level slot.
          HALF-ELF: darkvision 60 ft.; advantage against being charmed; magic can’t put her to sleep.
          LANGUAGES: Common, Elvish, Draconic, and Gnomish.
        `,
        prose`
          Conta estrelas e escreve para a academia sempre que falta uma. A academia pediu para ela parar. As estrelas, não.

          ARMADURA ARCANA: enquanto a magia durar, a CA é 15.
          RECUPERAÇÃO ARCANA: uma vez por dia, num descanso curto, recupera um espaço de 1º nível.
          MEIO-ELFA: visão no escuro 18 m; vantagem contra ser enfeitiçada; magia não a faz dormir.
          IDIOMAS: Comum, Élfico, Dracônico e Gnômico.
        `,
      ),
    },
    items: [
      ...worn('quarterstaff'),
      ...carried('spellbook', 'component-pouch', 'ink', 'ink-pen', 'backpack', 'waterskin'),
    ],
    gold: 15,
    spells: [
      ...spells(true, 'ray-of-frost', 'light', 'mage-hand'),
      ...spells(true, 'magic-missile', 'shield', 'mage-armor', 'thunderwave'),
      ...spells(false, 'comprehend-languages', 'detect-magic'),
    ],
  },
]);
