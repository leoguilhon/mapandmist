import { CLASSES, withFeature, type ClassId } from './classes.js';
import {
  raceRules,
  scoresOf,
  type Ancestry,
  type BackgroundId,
  type Creation,
  type CreationWords,
  type FightingStyle,
  type RaceId,
} from './creation.js';
import type { Language } from './language.js';
import { abilityModifier } from './sheet.js';

/** The words of a new character, in our own summary of the SRD 5.1 (see SRD_ATTRIBUTION). */

type In<Value> = Readonly<Record<Language, Value>>;
type Trait = In<readonly [title: string, text: string]>;

interface RaceWords {
  readonly name: In<string>;
  /** Where it is another one. */
  readonly feminine?: string;
  /** What to know before choosing it, in a line. */
  readonly hint: In<string>;
  readonly traits: readonly Trait[];
}

const trait = (en: readonly [string, string], pt: readonly [string, string]): Trait => ({ en, pt });
const speaks = (en: string, pt: string): Trait => trait(['Languages', en], ['Idiomas', pt]);
const DARKVISION = trait(['Darkvision', '60 ft.'], ['Visão no Escuro', '18 m.']);

export const RACE_WORDS: Readonly<Record<RaceId, RaceWords>> = {
  human: {
    name: { en: 'Human', pt: 'Humano' },
    feminine: 'Humana',
    hint: {
      en: 'Good at everything. Goes with any class.',
      pt: 'Bom em tudo. Combina com qualquer classe.',
    },
    traits: [speaks('Common and another one of your choice.', 'Comum e mais um à sua escolha.')],
  },
  'high-elf': {
    name: { en: 'High elf', pt: 'Alto elfo' },
    feminine: 'Alta elfa',
    hint: {
      en: 'Agile and clever, sees in the dark and knows a wizard’s cantrip.',
      pt: 'Ágil e inteligente, vê no escuro e sabe um truque de mago.',
    },
    traits: [
      DARKVISION,
      trait(
        ['Fey Ancestry', 'advantage on saves against being charmed; magic can’t put you to sleep.'],
        [
          'Ancestral Feérico',
          'vantagem nas salvaguardas contra ser enfeitiçado; magia não faz você dormir.',
        ],
      ),
      trait(
        ['Trance', 'you rest for 4 hours in meditation instead of sleeping 8.'],
        ['Transe', 'você descansa 4 horas em meditação em vez de dormir 8.'],
      ),
      speaks('Common, Elvish, and another one.', 'Comum, Élfico e mais um à sua escolha.'),
    ],
  },
  'hill-dwarf': {
    name: { en: 'Hill dwarf', pt: 'Anão da colina' },
    feminine: 'Anã da colina',
    hint: {
      en: 'The toughest: more hit points and resistance to poison.',
      pt: 'O mais resistente: mais pontos de vida e resistência a veneno.',
    },
    traits: [
      DARKVISION,
      trait(
        ['Dwarven Resilience', 'advantage on saves against poison, and resistance to its damage.'],
        ['Resiliência Anã', 'vantagem nas salvaguardas contra veneno e resistência ao dano dele.'],
      ),
      trait(
        [
          'Dwarven Combat Training',
          'you know how to use battleaxes, handaxes, light hammers, and warhammers.',
        ],
        [
          'Treino Anão em Combate',
          'você sabe usar machados de batalha, machadinhas, martelos leves e martelos de guerra.',
        ],
      ),
      trait(
        ['Stonecunning', 'on History checks about stonework, add twice your proficiency bonus.'],
        [
          'Conhecimento de Pedras',
          'em testes de História sobre trabalhos em pedra, some o dobro da proficiência.',
        ],
      ),
      speaks('Common and Dwarvish.', 'Comum e Anão.'),
    ],
  },
  'lightfoot-halfling': {
    name: { en: 'Lightfoot halfling', pt: 'Halfling pés-leves' },
    hint: {
      en: 'Small, quick, and lucky: rolls every natural 1 again.',
      pt: 'Pequeno, ligeiro e sortudo: rola de novo todo 1 natural.',
    },
    traits: [
      trait(
        [
          'Lucky',
          'when you roll a 1 on the d20 of an attack, check, or save, roll again and use the new roll.',
        ],
        [
          'Sorte',
          'ao tirar 1 no d20 de um ataque, teste ou salvaguarda, role de novo e use o novo resultado.',
        ],
      ),
      trait(
        ['Brave', 'advantage on saves against being frightened.'],
        ['Valentia', 'vantagem nas salvaguardas contra ficar amedrontado.'],
      ),
      trait(
        ['Nimble', 'you move through the space of larger creatures, and may hide behind them.'],
        [
          'Agilidade',
          'você passa pelo espaço de criaturas maiores e pode se esconder atrás delas.',
        ],
      ),
      speaks('Common and Halfling.', 'Comum e Halfling.'),
    ],
  },
  dragonborn: {
    name: { en: 'Dragonborn', pt: 'Draconato' },
    feminine: 'Draconata',
    hint: {
      en: 'Strong, breathes like a dragon and resists what it breathes.',
      pt: 'Forte, tem sopro de dragão e resiste ao mesmo tipo de dano.',
    },
    traits: [speaks('Common and Draconic.', 'Comum e Dracônico.')],
  },
  'rock-gnome': {
    name: { en: 'Rock gnome', pt: 'Gnomo das rochas' },
    feminine: 'Gnoma das rochas',
    hint: {
      en: 'Very clever, hard to fool with magic, and good with gadgets.',
      pt: 'Muito inteligente, difícil de enganar com magia e bom com engenhocas.',
    },
    traits: [
      DARKVISION,
      trait(
        ['Gnome Cunning', 'advantage on Intelligence, Wisdom, and Charisma saves against magic.'],
        [
          'Esperteza Gnômica',
          'vantagem nas salvaguardas de Inteligência, Sabedoria e Carisma contra magia.',
        ],
      ),
      trait(
        [
          'Tinker',
          'with an hour and 10 gp, you build a small clockwork toy, fire starter, or music box.',
        ],
        [
          'Engenhoqueiro',
          'com 1 hora e 10 PO, você monta um brinquedo de corda, um acendedor ou uma caixa de música.',
        ],
      ),
      speaks('Common and Gnomish.', 'Comum e Gnômico.'),
    ],
  },
  'half-elf': {
    name: { en: 'Half-elf', pt: 'Meio-elfo' },
    feminine: 'Meio-elfa',
    hint: {
      en: 'Charming and versatile: two more skills, and two scores to improve.',
      pt: 'Carismático e versátil: duas perícias a mais e dois atributos para melhorar.',
    },
    traits: [
      DARKVISION,
      trait(
        ['Fey Ancestry', 'advantage on saves against being charmed; magic can’t put you to sleep.'],
        [
          'Ancestral Feérico',
          'vantagem nas salvaguardas contra ser enfeitiçado; magia não faz você dormir.',
        ],
      ),
      speaks('Common, Elvish, and another one.', 'Comum, Élfico e mais um à sua escolha.'),
    ],
  },
  'half-orc': {
    name: { en: 'Half-orc', pt: 'Meio-orc' },
    hint: {
      en: 'Strong and stubborn: stays up when anyone else would fall.',
      pt: 'Forte e teimoso: fica de pé quando qualquer outro cairia.',
    },
    traits: [
      DARKVISION,
      trait(
        [
          'Relentless Endurance',
          'once per long rest, when you would drop to 0 hit points, drop to 1 instead.',
        ],
        [
          'Resistência Implacável',
          'uma vez por descanso longo, ao cair a 0 pontos de vida, fique com 1.',
        ],
      ),
      trait(
        [
          'Savage Attacks',
          'on a melee critical hit, roll one of the weapon’s dice once more and add it.',
        ],
        [
          'Ataques Selvagens',
          'em um crítico corpo a corpo, role mais uma vez um dos dados da arma e some.',
        ],
      ),
      speaks('Common and Orc.', 'Comum e Orc.'),
    ],
  },
  tiefling: {
    name: { en: 'Tiefling', pt: 'Tiefling' },
    hint: {
      en: 'Charismatic, with horns, a tail, and resistance to fire.',
      pt: 'Carismático, com chifres, cauda e resistência a fogo.',
    },
    traits: [
      DARKVISION,
      trait(
        ['Hellish Resistance', 'resistance to fire damage.'],
        ['Resistência Infernal', 'resistência a dano de fogo.'],
      ),
      trait(
        [
          'Infernal Legacy',
          'you know Thaumaturgy. At level 3, cast Hellish Rebuke once per long rest, and at level 5, Darkness.',
        ],
        [
          'Legado Infernal',
          'você sabe Taumaturgia. No nível 3, conjure Repreensão Infernal uma vez por descanso longo e, no nível 5, Escuridão.',
        ],
      ),
      speaks('Common and Infernal.', 'Comum e Infernal.'),
    ],
  },
};

const LINE = { en: 'a 5 by 30 ft. line, Dexterity', pt: 'uma linha de 1,5 por 9 m, Destreza' };
const cone = (en: string, pt: string) => ({
  en: `a 15 ft. cone, ${en}`,
  pt: `um cone de 4,5 m, ${pt}`,
});
const DEXTERITY_CONE = cone('Dexterity', 'Destreza');
const CONSTITUTION_CONE = cone('Constitution', 'Constituição');
const dragon = (
  color: readonly [en: string, pt: string],
  damage: readonly [en: string, pt: string],
  area: In<string>,
) => ({ name: { en: color[0], pt: color[1] }, damage: { en: damage[0], pt: damage[1] }, area });

export const ANCESTRY_WORDS: Readonly<Record<Ancestry, ReturnType<typeof dragon>>> = {
  black: dragon(['Black', 'Preto'], ['acid', 'ácido'], LINE),
  blue: dragon(['Blue', 'Azul'], ['lightning', 'elétrico'], LINE),
  brass: dragon(['Brass', 'Latão'], ['fire', 'de fogo'], LINE),
  bronze: dragon(['Bronze', 'Bronze'], ['lightning', 'elétrico'], LINE),
  copper: dragon(['Copper', 'Cobre'], ['acid', 'ácido'], LINE),
  gold: dragon(['Gold', 'Ouro'], ['fire', 'de fogo'], DEXTERITY_CONE),
  green: dragon(['Green', 'Verde'], ['poison', 'de veneno'], CONSTITUTION_CONE),
  red: dragon(['Red', 'Vermelho'], ['fire', 'de fogo'], DEXTERITY_CONE),
  silver: dragon(['Silver', 'Prata'], ['cold', 'de frio'], CONSTITUTION_CONE),
  white: dragon(['White', 'Branco'], ['cold', 'de frio'], CONSTITUTION_CONE),
};

export const BACKGROUND_WORDS: Readonly<
  Record<BackgroundId, { readonly name: In<string>; readonly story: In<string> }>
> = {
  acolyte: {
    name: { en: 'Acolyte', pt: 'Acólito' },
    story: {
      en: 'Grew up serving in a temple, among prayers and people in need of advice.',
      pt: 'Cresceu servindo em um templo, entre orações e gente que precisava de conselho.',
    },
  },
  caravan: {
    name: { en: 'Caravan guard', pt: 'Guarda de caravana' },
    story: {
      en: 'Walked beside the wagons for years, always with an eye on the edge of the road.',
      pt: 'Andou anos ao lado das carroças, sempre de olho na beira da estrada.',
    },
  },
  healer: {
    name: { en: 'Village healer', pt: 'Curandeiro de vila' },
    story: {
      en: 'Learned from an aunt which herbs cure and which ones only taste bad.',
      pt: 'Aprendeu com uma tia quais ervas curam e quais só têm gosto ruim.',
    },
  },
  workshop: {
    name: { en: 'Workshop apprentice', pt: 'Aprendiz de oficina' },
    story: {
      en: 'Spent years taking things apart, putting them together, and selling them.',
      pt: 'Passou anos desmontando coisas, montando de novo e vendendo.',
    },
  },
  hunter: {
    name: { en: 'Forest hunter', pt: 'Caçador da mata' },
    story: {
      en: 'Fed a whole house with a bow, patience, and wet boots.',
      pt: 'Alimentou uma casa inteira com um arco, paciência e botas molhadas.',
    },
  },
  copyist: {
    name: { en: 'Library copyist', pt: 'Copista de biblioteca' },
    story: {
      en: 'Copied hundreds of books, and read a few that should have stayed closed.',
      pt: 'Copiou centenas de livros e leu alguns que deviam ter ficado fechados.',
    },
  },
  stage: {
    name: { en: 'Traveling performer', pt: 'Artista de estrada' },
    story: {
      en: 'Played every square in the region, for applause, soup, or a place to sleep.',
      pt: 'Já se apresentou em toda praça da região, por aplauso, sopa ou lugar para dormir.',
    },
  },
  market: {
    name: { en: 'Market trickster', pt: 'Trapaceiro de feira' },
    story: {
      en: 'Three cups, one pea, and the habit of leaving before the crowd counts its coins.',
      pt: 'Três copos, uma ervilha e o costume de sair antes que contem as moedas.',
    },
  },
  stable: {
    name: { en: 'Stable hand', pt: 'Ajudante de estábulo' },
    story: {
      en: 'Carried hay, calmed horses, and learned to sleep through any noise.',
      pt: 'Carregou feno, acalmou cavalos e aprendeu a dormir com qualquer barulho.',
    },
  },
  herald: {
    name: { en: 'Herald’s helper', pt: 'Ajudante de arauto' },
    story: {
      en: 'Took messages from hall to hall, and learned what people say without saying it.',
      pt: 'Levou recados de salão em salão e aprendeu o que as pessoas dizem sem dizer.',
    },
  },
};

export const STYLE_WORDS: Readonly<Record<FightingStyle, Trait>> = {
  archery: trait(
    ['Archery', '+2 to hit with ranged weapons.'],
    ['Arquearia', '+2 para acertar com armas à distância.'],
  ),
  defense: trait(
    ['Defense', '+1 AC while wearing armor.'],
    ['Defesa', '+1 na CA enquanto usa armadura.'],
  ),
  dueling: trait(
    ['Dueling', '+2 damage with a single one-handed weapon.'],
    ['Duelo', '+2 no dano com uma só arma de uma mão.'],
  ),
  'great-weapon': trait(
    [
      'Great Weapon Fighting',
      'with both hands on a melee weapon, reroll each 1 and 2 of the damage once.',
    ],
    [
      'Armas Grandes',
      'com as duas mãos em uma arma corpo a corpo, role de novo, uma vez, cada 1 e 2 do dano.',
    ],
  ),
  protection: trait(
    [
      'Protection',
      'with a shield, use your reaction to give disadvantage to an attack on someone within 5 ft. of you.',
    ],
    [
      'Proteção',
      'com um escudo, use a reação para dar desvantagem a um ataque contra alguém a até 1,5 m de você.',
    ],
  ),
  'two-weapon': trait(
    [
      'Two-Weapon Fighting',
      'add your ability modifier to the damage of the second weapon’s attack.',
    ],
    ['Duas Armas', 'some o modificador de atributo ao dano do ataque da segunda arma.'],
  ),
};

interface ClassWords {
  readonly name: In<string>;
  readonly feminine?: string;
  readonly hint: In<string>;
  readonly traits: readonly Trait[];
}

const trained = (en: string, pt: string): Trait =>
  trait(['Weapons and armor', en], ['Armas e armaduras', pt]);

/** A feature that grows has the title it has in class-features.ts, which takes its place. */
export const CLASS_WORDS: Readonly<Record<ClassId, ClassWords>> = {
  barbarian: {
    name: { en: 'Barbarian', pt: 'Bárbaro' },
    feminine: 'Bárbara',
    hint: {
      en: 'Hits hard, takes even more, and gets angry. Easy to play.',
      pt: 'Bate forte, aguenta mais ainda e entra em fúria. Fácil de jogar.',
    },
    traits: [
      trait(
        [
          'Rage',
          'as a bonus action, 2 times per long rest, for 1 minute: +2 damage with Strength melee weapons, advantage on Strength checks and saves, and resistance to bludgeoning, piercing, and slashing damage. Not in heavy armor.',
        ],
        [
          'Fúria',
          'com uma ação bônus, 2 vezes por descanso longo, por 1 minuto: +2 no dano corpo a corpo com Força, vantagem em testes e salvaguardas de Força e resistência a dano contundente, perfurante e cortante. Não vale com armadura pesada.',
        ],
      ),
      trait(
        [
          'Unarmored Defense',
          'without armor, your AC is 10 + Dexterity + Constitution (already on the sheet).',
        ],
        [
          'Defesa sem Armadura',
          'sem armadura, a CA é 10 + Destreza + Constituição (já está na ficha).',
        ],
      ),
      trained(
        'light and medium armor, shields, and every weapon.',
        'armaduras leves e médias, escudos e todas as armas.',
      ),
    ],
  },
  bard: {
    name: { en: 'Bard', pt: 'Bardo' },
    feminine: 'Barda',
    hint: {
      en: 'Helps everyone, talks to anyone, and casts spells with music.',
      pt: 'Ajuda todo mundo, conversa com qualquer um e faz magia com música.',
    },
    traits: [
      trait(
        [
          'Bardic Inspiration',
          'as a bonus action, a creature within 60 ft. gets a 1d6 to add to a check, attack, or save in the next 10 minutes. As many times per long rest as your Charisma modifier.',
        ],
        [
          'Inspiração de Bardo',
          'com uma ação bônus, uma criatura a até 18 m ganha 1d6 para somar a um teste, ataque ou salvaguarda nos próximos 10 minutos. Tantas vezes por descanso longo quanto o modificador de Carisma.',
        ],
      ),
      trained(
        'light armor, simple weapons, hand crossbows, longswords, rapiers, and shortswords.',
        'armaduras leves, armas simples, bestas de mão, espadas longas, rapieiras e espadas curtas.',
      ),
    ],
  },
  cleric: {
    name: { en: 'Cleric', pt: 'Clérigo' },
    feminine: 'Clériga',
    hint: {
      en: 'Heals, protects, and wears heavy armor. Every group likes one.',
      pt: 'Cura, protege e usa armadura pesada. Todo grupo gosta de ter um.',
    },
    traits: [
      trait(
        [
          'Disciple of Life',
          'healing spells of 1st level or higher restore another 2 + the slot’s level in hit points.',
        ],
        [
          'Discípulo da Vida',
          'magias de cura de 1º nível ou maior recuperam mais 2 + o nível do espaço em pontos de vida.',
        ],
      ),
      trained(
        'all armor, shields, and simple weapons.',
        'todas as armaduras, escudos e armas simples.',
      ),
    ],
  },
  druid: {
    name: { en: 'Druid', pt: 'Druida' },
    hint: {
      en: 'Magic of nature: plants, weather, and, from level 2, turning into animals.',
      pt: 'Magia da natureza: plantas, clima e, do nível 2 em diante, virar animais.',
    },
    traits: [
      trait(
        ['Druidic', 'you know the secret language of druids.'],
        ['Druídico', 'você sabe a língua secreta dos druidas.'],
      ),
      trained(
        'light and medium armor and shields, not of metal; clubs, daggers, darts, javelins, maces, quarterstaffs, scimitars, sickles, slings, and spears.',
        'armaduras leves e médias e escudos, sem metal; clavas, adagas, dardos, azagaias, maças, bordões, cimitarras, foices curtas, fundas e lanças.',
      ),
    ],
  },
  fighter: {
    name: { en: 'Fighter', pt: 'Guerreiro' },
    feminine: 'Guerreira',
    hint: {
      en: 'Master of every weapon and armor. The best one to begin with.',
      pt: 'Domina todas as armas e armaduras. A melhor para começar.',
    },
    traits: [
      trait(
        [
          'Second Wind',
          'as a bonus action, regain 1d10 + 1 hit points. Once per short or long rest.',
        ],
        [
          'Retomar Fôlego',
          'com uma ação bônus, recupera 1d10 + 1 pontos de vida. Uma vez por descanso curto ou longo.',
        ],
      ),
      trained('every armor, shield, and weapon.', 'todas as armaduras, escudos e armas.'),
    ],
  },
  monk: {
    name: { en: 'Monk', pt: 'Monge' },
    feminine: 'Monja',
    hint: {
      en: 'Quick, without armor, fights with bare hands.',
      pt: 'Rápido, sem armadura, luta de mãos vazias.',
    },
    traits: [
      trait(
        [
          'Martial Arts',
          'your unarmed strikes and monk weapons may use Dexterity and deal at least 1d4; after attacking with them, make an unarmed strike as a bonus action.',
        ],
        [
          'Artes Marciais',
          'seus ataques desarmados e armas de monge podem usar Destreza e causam ao menos 1d4; depois de atacar com eles, faça um ataque desarmado com a ação bônus.',
        ],
      ),
      trait(
        [
          'Unarmored Defense',
          'without armor or a shield, your AC is 10 + Dexterity + Wisdom (already on the sheet).',
        ],
        [
          'Defesa sem Armadura',
          'sem armadura nem escudo, a CA é 10 + Destreza + Sabedoria (já está na ficha).',
        ],
      ),
      trained('simple weapons and shortswords.', 'armas simples e espadas curtas.'),
    ],
  },
  paladin: {
    name: { en: 'Paladin', pt: 'Paladino' },
    feminine: 'Paladina',
    hint: {
      en: 'A knight with an oath: heavy armor and healing hands. Spells come at level 2.',
      pt: 'Combatente com um juramento: armadura pesada e cura pelas mãos. As magias vêm no nível 2.',
    },
    traits: [
      trait(
        [
          'Lay on Hands',
          'as an action, heal by touch from a pool of 5 hit points per long rest; 5 of them cure a disease or a poison.',
        ],
        [
          'Cura pelas Mãos',
          'com uma ação, cure pelo toque, de uma reserva de 5 pontos de vida por descanso longo; 5 deles curam uma doença ou um veneno.',
        ],
      ),
      trait(
        [
          'Divine Sense',
          'as an action, sense celestials, fiends, and undead within 60 ft. until the end of your next turn. 1 + Charisma modifier times per long rest.',
        ],
        [
          'Sentido Divino',
          'com uma ação, perceba celestiais, ínferos e mortos-vivos a até 18 m até o fim do seu próximo turno. 1 + modificador de Carisma vezes por descanso longo.',
        ],
      ),
      trained('every armor, shield, and weapon.', 'todas as armaduras, escudos e armas.'),
    ],
  },
  ranger: {
    name: { en: 'Ranger', pt: 'Patrulheiro' },
    feminine: 'Patrulheira',
    hint: {
      en: 'Archer and tracker, at home in the wild. Spells come at level 2.',
      pt: 'Arqueiro e rastreador, em casa na mata. As magias vêm no nível 2.',
    },
    traits: [
      trait(
        [
          'Favored Enemy',
          'choose a type of creature and write it here: advantage to track them and to remember what you know about them, and you speak a language of theirs.',
        ],
        [
          'Inimigo Favorito',
          'escolha um tipo de criatura e anote aqui: vantagem para rastrear e para lembrar o que sabe dela, e você fala um idioma dela.',
        ],
      ),
      trait(
        [
          'Natural Explorer',
          'choose a terrain and write it here: there the group does not get lost, is not slowed down, and finds twice the food.',
        ],
        [
          'Explorador Natural',
          'escolha um terreno e anote aqui: nele o grupo não se perde, não se atrasa e acha o dobro de comida.',
        ],
      ),
      trained(
        'light and medium armor, shields, and every weapon.',
        'armaduras leves e médias, escudos e todas as armas.',
      ),
    ],
  },
  rogue: {
    name: { en: 'Rogue', pt: 'Ladino' },
    feminine: 'Ladina',
    hint: {
      en: 'Sneaks, opens locks, and hits where it hurts.',
      pt: 'Anda sem ser visto, abre fechaduras e acerta onde dói.',
    },
    traits: [
      trait(
        [
          'Sneak Attack',
          'once per turn, add 1d6 to the damage with a finesse or ranged weapon, with advantage or with an ally within 5 ft. of the target.',
        ],
        [
          'Ataque Furtivo',
          'uma vez por turno, some 1d6 ao dano com uma arma de acuidade ou à distância, com vantagem ou com um aliado a até 1,5 m do alvo.',
        ],
      ),
      trait(
        [
          'Thieves’ Cant',
          'you know the secret signs and slang of thieves, and how to use their tools.',
        ],
        [
          'Gíria de Ladrão',
          'você sabe os sinais e a gíria dos ladrões, e usar as ferramentas deles.',
        ],
      ),
      trained(
        'light armor, simple weapons, hand crossbows, longswords, rapiers, and shortswords.',
        'armaduras leves, armas simples, bestas de mão, espadas longas, rapieiras e espadas curtas.',
      ),
    ],
  },
  sorcerer: {
    name: { en: 'Sorcerer', pt: 'Feiticeiro' },
    feminine: 'Feiticeira',
    hint: {
      en: 'Magic in the blood: few spells, a lot of power.',
      pt: 'Magia no sangue: poucas magias, muito poder.',
    },
    traits: [
      trait(
        [
          'Draconic Resilience',
          '1 more hit point per level, and AC 13 + Dexterity without armor (already on the sheet).',
        ],
        [
          'Resiliência Dracônica',
          'mais 1 ponto de vida por nível, e CA 13 + Destreza sem armadura (já estão na ficha).',
        ],
      ),
      trait(
        [
          'Dragon Ancestor',
          'you speak Draconic. Choose the color of the dragon in your blood and write it here.',
        ],
        [
          'Ancestral Dracônico',
          'você fala Dracônico. Escolha a cor do dragão do seu sangue e anote aqui.',
        ],
      ),
      trained(
        'daggers, darts, slings, quarterstaffs, and light crossbows.',
        'adagas, dardos, fundas, bordões e bestas leves.',
      ),
    ],
  },
  warlock: {
    name: { en: 'Warlock', pt: 'Bruxo' },
    feminine: 'Bruxa',
    hint: {
      en: 'Power from a pact: few slots, which come back with a short rest.',
      pt: 'Poder de um pacto: poucos espaços, que voltam com um descanso curto.',
    },
    traits: [
      trait(
        [
          'Dark One’s Blessing',
          'when you bring an enemy to 0 hit points, gain temporary hit points equal to Charisma + your level.',
        ],
        [
          'Bênção do Obscuro',
          'ao levar um inimigo a 0 pontos de vida, ganhe pontos de vida temporários iguais a Carisma + o seu nível.',
        ],
      ),
      trait(
        ['Pact Magic', 'your slot comes back with a short or a long rest.'],
        ['Magia de Pacto', 'o seu espaço volta com um descanso curto ou longo.'],
      ),
      trained('light armor and simple weapons.', 'armaduras leves e armas simples.'),
    ],
  },
  wizard: {
    name: { en: 'Wizard', pt: 'Mago' },
    feminine: 'Maga',
    hint: {
      en: 'The most spells of all, in a book. Fragile, but with an answer to everything.',
      pt: 'A maior variedade de magias, em um livro. Frágil, mas tem resposta para tudo.',
    },
    traits: [
      trait(
        ['Arcane Recovery', 'once per day, during a short rest, recover a 1st-level slot.'],
        [
          'Recuperação Arcana',
          'uma vez por dia, num descanso curto, recupere um espaço de 1º nível.',
        ],
      ),
      trained(
        'daggers, darts, slings, quarterstaffs, and light crossbows.',
        'adagas, dardos, fundas, bordões e bestas leves.',
      ),
    ],
  },
};

/** The name to write: the feminine one only where the language has it. */
export const nameIn = (
  { name, feminine }: Pick<RaceWords, 'name' | 'feminine'>,
  language: Language,
  isFeminine: boolean,
): string => (language === 'pt' && isFeminine && feminine) || name[language];

const breath = (choice: Creation): Trait => {
  const { name, damage, area } = ANCESTRY_WORDS[choice.ancestry];
  const difficulty = 10 + abilityModifier({ abilities: scoresOf(choice) }, 'constitution');
  return trait(
    [
      'Breath Weapon',
      `${name.en.toLowerCase()} dragon. As an action, once per short or long rest: ${area.en} save DC ${difficulty}, 2d6 ${damage.en} damage, or half. You also resist ${damage.en} damage.`,
    ],
    [
      'Sopro de Dragão',
      `dragão ${name.pt.toLowerCase()}. Com uma ação, uma vez por descanso curto ou longo: ${area.pt} CD ${difficulty}, 2d6 de dano ${damage.pt}, ou metade. Você também resiste a dano ${damage.pt}.`,
    ],
  );
};
const styleOf = ({ style }: Creation): Trait => {
  const { en, pt } = STYLE_WORDS[style];
  return trait(['Fighting Style', `${en[0]}: ${en[1]}`], ['Estilo de Luta', `${pt[0]}: ${pt[1]}`]);
};

/** Everything the sheet says in words, in a language. */
export function creationWords(choice: Creation, language: Language): CreationWords {
  const { race, classId, background, feminine } = choice;
  const [raceWords, classWords] = [RACE_WORDS[race], CLASS_WORDS[classId]];
  const { name, story } = BACKGROUND_WORDS[background];
  const traits = [
    ...(classId === 'fighter' ? [styleOf(choice)] : []),
    ...classWords.traits,
    ...(raceRules(race).hasAncestry ? [breath(choice)] : []),
    ...raceWords.traits,
  ];
  return {
    race: nameIn(raceWords, language, feminine),
    className: nameIn(classWords, language, feminine),
    notes: traits.reduce(
      (notes, { [language]: [title, text] }) => withFeature(notes, { title, text }),
      `${name[language]}. ${story[language]}\n`,
    ),
    unarmed:
      language === 'pt'
        ? { name: 'Ataque desarmado', damageType: 'contundente' }
        : { name: 'Unarmed strike', damageType: 'bludgeoning' },
  };
}

export const hitDieIn = (classId: ClassId): string => `d${CLASSES[classId].hitDie}`;
