import { carried, FIRST_SLOTS, NO_SLOTS, spells, worn } from '../character-kit.js';
import { inEachLanguage } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { ReadyCharacter } from '../ready-campaign.js';

/** Four who are used to the cold, or hate it, made with the SRD. */
export const PARTY = inEachLanguage<readonly ReadyCharacter[]>((say) => [
  {
    name: say('Ragna Icebreaker', 'Ragna Quebra-Gelo'),
    look: 'human-barbarian',
    color: '#5cc8ff',
    sheet: {
      race: say('Human', 'Humana'),
      className: say('Barbarian', 'Bárbara'),
      level: 1,
      abilities: {
        ...{ strength: 16, dexterity: 14, constitution: 15 },
        ...{ intelligence: 9, wisdom: 13, charisma: 11 },
      },
      saves: ['strength', 'constitution'],
      skills: {
        ...{ athletics: 'proficient', survival: 'proficient' },
        ...{ perception: 'proficient', animalHandling: 'proficient' },
      },
      // Unarmored Defense: 10 + Dexterity + Constitution.
      armorClass: 14,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 14,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A stocky woman of forty with wind-burned pale skin, a crooked nose, and short grey-blond hair shaved on one side. A seal-hide coat without sleeves, in any weather. Arms like oars and a laugh that starts dogs barking.',
        'Mulher atarracada, de quarenta anos, pele clara queimada de vento, nariz torto e cabelo loiro-grisalho curto, raspado de um lado. Casaco de couro de foca sem mangas, faça o tempo que fizer. Braços de remadora e uma risada que faz os cachorros latirem.',
      ),
      notes: say(
        prose`
          For fifteen winters she stood at the bow of a ferry and broke the ice with an axe. She has never been early in her life, and has never arrived without breaking something.

          RAGE: as a bonus action, for 1 minute: advantage on Strength checks and saves, +2 damage with Strength melee weapons, and resistance to bludgeoning, piercing, and slashing damage. Twice per long rest.
          UNARMORED DEFENSE: her AC without armor is already 14.
          LANGUAGES: Common and Giant, mostly insults.
        `,
        prose`
          Por quinze invernos ficou na proa de uma balsa, quebrando o gelo a machado. Nunca chegou cedo na vida, e nunca chegou sem quebrar alguma coisa.

          FÚRIA: com uma ação bônus, por 1 minuto: vantagem em testes e salvaguardas de Força, +2 de dano com armas corpo a corpo de Força e resistência a dano de concussão, cortante e perfurante. Duas vezes por descanso longo.
          DEFESA SEM ARMADURA: a CA dela sem armadura já é 14.
          IDIOMAS: Comum e Gigante, quase só xingamentos.
        `,
      ),
    },
    items: [
      ...worn('greataxe'),
      { id: 'handaxe', quantity: 2, equipped: true },
      ...carried('backpack', 'bedroll', 'hempen-rope', 'tinderbox'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [],
  },
  {
    name: say('Theo Shortstep', 'Teo Passo-Curto'),
    look: 'halfling-cleric',
    color: '#ffd166',
    sheet: {
      race: say('Lightfoot halfling', 'Halfling pés-leves'),
      className: say('Cleric', 'Clérigo'),
      level: 1,
      abilities: {
        ...{ strength: 13, dexterity: 14, constitution: 14 },
        ...{ intelligence: 8, wisdom: 15, charisma: 11 },
      },
      saves: ['wisdom', 'charisma'],
      skills: {
        ...{ insight: 'proficient', medicine: 'proficient' },
        ...{ religion: 'proficient', history: 'proficient' },
      },
      armorClass: 12,
      armorBonus: 0,
      speed: 25,
      maxHitPoints: 10,
      attacks: [],
      spellcasting: { ability: 'wisdom', slots: FIRST_SLOTS },
      appearance: say(
        'A lean halfling in his sixties with brown skin, a neat white moustache, and round red-rimmed ears that stick out from under a felt cap. A mail bag across the chest, with a small brass lantern sewn to it as a holy symbol.',
        'Halfling magro, de sessenta e poucos anos, pele marrom, bigode branco bem aparado e orelhas redondas, vermelhas de frio, saindo de um gorro de feltro. Uma bolsa de carteiro atravessada no peito, com uma lanterninha de latão costurada nela como símbolo sagrado.',
      ),
      notes: say(
        prose`
          He carried letters over the passes for forty years in the name of the god of roads and late arrivals. He still has eleven that he could not deliver, and doesn’t consider the matter closed.

          DISCIPLE OF LIFE: every healing spell of 1st level or higher restores another 2 + the slot’s level in hit points. Add it to what the dice show.
          LUCKY: when he rolls a natural 1 on the d20 of an attack, check, or saving throw, he rolls again and uses the new number.
          BRAVE: advantage on saving throws against being frightened.
          LANGUAGES: Common, Halfling, Dwarvish, and Giant.
        `,
        prose`
          Levou cartas pelas serras por quarenta anos, em nome do deus das estradas e de quem chega atrasado. Ainda tem onze que não conseguiu entregar, e não dá o assunto por encerrado.

          DISCÍPULO DA VIDA: toda magia de cura de 1º nível ou maior recupera mais 2 + o nível do espaço em pontos de vida. Some ao que os dados mostrarem.
          SORTE: ao tirar 1 natural no d20 de um ataque, teste ou salvaguarda, rola de novo e usa o novo resultado.
          VALENTIA: vantagem nas salvaguardas contra ficar amedrontado.
          IDIOMAS: Comum, Halfling, Anão e Gigante.
        `,
      ),
    },
    items: [
      ...worn('scale-mail', 'shield', 'mace', 'holy-emblem'),
      ...carried('healers-kit', 'backpack', 'hooded-lantern', 'blanket'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 15,
    spells: [
      ...spells(true, 'sacred-flame', 'light', 'guidance'),
      ...spells(true, 'bless', 'cure-wounds', 'healing-word', 'guiding-bolt', 'sanctuary'),
    ],
  },
  {
    name: say('Dorte Blackpine', 'Dorte Pinheiro-Preto'),
    look: 'dwarf-ranger',
    color: '#5fe0a5',
    sheet: {
      race: say('Hill dwarf', 'Anã da colina'),
      className: say('Ranger', 'Patrulheira'),
      level: 1,
      abilities: {
        ...{ strength: 13, dexterity: 15, constitution: 14 },
        ...{ intelligence: 10, wisdom: 15, charisma: 8 },
      },
      saves: ['strength', 'dexterity'],
      skills: {
        ...{ survival: 'proficient', perception: 'proficient', stealth: 'proficient' },
        ...{ nature: 'proficient', animalHandling: 'proficient' },
      },
      armorClass: 12,
      armorBonus: 0,
      speed: 25,
      maxHitPoints: 13,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A compact dwarf woman of about sixty, young for her people, with tawny skin, a black braid as thick as a rope, and snow goggles carved out of bone pushed up on her forehead. She says little and points a lot.',
        'Anã compacta, de uns sessenta anos, jovem para o seu povo, de pele acobreada, trança preta grossa como uma corda e óculos de neve feitos de osso levantados na testa. Fala pouco e aponta muito.',
      ),
      notes: say(
        prose`
          She counts the animals of the high woods for nobody in particular and writes the numbers on a stick. This year the numbers are wrong.

          FAVORED ENEMY: giants. Advantage on Wisdom (Survival) checks to track them and on Intelligence checks to recall facts about them.
          NATURAL EXPLORER: the arctic. In cold country her group doesn’t get lost, and she stays alert to danger whatever else she is doing.
          DWARF: darkvision 60 ft.; advantage against poison, and resistance to it.
          LANGUAGES: Common, Dwarvish, and Giant.
        `,
        prose`
          Conta os bichos da mata alta para ninguém em especial e anota os números em um pau. Este ano os números estão errados.

          INIMIGO FAVORITO: gigantes. Vantagem nos testes de Sabedoria (Sobrevivência) para rastreá-los e nos de Inteligência para lembrar o que sabe deles.
          EXPLORADORA NATURAL: o ártico. Em terra fria, o grupo dela não se perde, e ela continua atenta ao perigo faça o que fizer.
          ANÃ: visão no escuro 18 m; vantagem contra veneno e resistência a ele.
          IDIOMAS: Comum, Anão e Gigante.
        `,
      ),
    },
    items: [
      ...worn('scale-mail', 'longbow'),
      { id: 'shortsword', quantity: 2, equipped: true },
      ...carried('arrows', 'quiver', 'backpack', 'hunting-trap'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [],
  },
  {
    name: say('Cassius Cinder', 'Cássio Cinzas'),
    look: 'tiefling-sorcerer',
    color: '#ff7d5c',
    sheet: {
      race: 'Tiefling',
      className: say('Sorcerer', 'Feiticeiro'),
      level: 1,
      abilities: {
        ...{ strength: 8, dexterity: 14, constitution: 13 },
        ...{ intelligence: 11, wisdom: 12, charisma: 17 },
      },
      saves: ['constitution', 'charisma'],
      skills: {
        ...{ persuasion: 'proficient', deception: 'proficient' },
        ...{ arcana: 'proficient', sleightOfHand: 'proficient' },
      },
      // Draconic Resilience: 13 + Dexterity.
      armorClass: 15,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 8,
      attacks: [],
      spellcasting: { ability: 'charisma', slots: FIRST_SLOTS },
      appearance: say(
        'A thin young tiefling man, about twenty-five, with copper-orange skin, small golden scales along his cheekbones, short straight horns, and a tail wrapped twice around his waist for warmth. He wears three scarves.',
        'Tiefling jovem e magro, de uns vinte e cinco anos, pele laranja-acobreada, pequenas escamas douradas nas maçãs do rosto, chifres curtos e retos e a cauda enrolada duas vezes na cintura para esquentar. Usa três cachecóis.',
      ),
      notes: say(
        prose`
          A cook’s helper who never needed matches. He came north to see snow once. That was in spring, and he would like it noted that he has seen enough.

          DRACONIC ANCESTRY: gold. His AC without armor is already 15, and he has 1 more hit point per level.
          TIEFLING: darkvision 60 ft.; resistance to fire damage; he knows thaumaturgy.
          LANGUAGES: Common, Infernal, and Draconic.
        `,
        prose`
          Ajudante de cozinha que nunca precisou de fósforo. Veio ao norte para ver neve uma vez. Isso foi na primavera, e ele gostaria de deixar registrado que já viu o bastante.

          ANCESTRAL DRACÔNICO: ouro. A CA dele sem armadura já é 15, e ele tem 1 ponto de vida a mais por nível.
          TIEFLING: visão no escuro 18 m; resistência a dano de fogo; conhece taumaturgia.
          IDIOMAS: Comum, Infernal e Dracônico.
        `,
      ),
    },
    items: [
      { id: 'dagger', quantity: 2, equipped: true },
      ...carried('component-pouch', 'cooks-utensils', 'backpack', 'blanket'),
      { id: 'rations', quantity: 3 },
    ],
    gold: 15,
    spells: [
      ...spells(true, 'fire-bolt', 'light', 'prestidigitation', 'minor-illusion', 'thaumaturgy'),
      ...spells(true, 'burning-hands', 'shield'),
    ],
  },
]);
