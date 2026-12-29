import { carried, FIRST_SLOTS, NO_SLOTS, spells, worn } from '../character-kit.js';
import { inEachLanguage } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { ReadyCharacter } from '../ready-campaign.js';

/** Four first level characters with a reason to be at the edge of the forest. */
export const PARTY = inEachLanguage<readonly ReadyCharacter[]>((say) => [
  {
    name: say('Urda Stillwater', 'Urda Água-Mansa'),
    look: 'half-orc-paladin',
    color: '#ffd166',
    sheet: {
      race: say('Half-orc', 'Meio-orc'),
      className: say('Paladin', 'Paladina'),
      level: 1,
      abilities: {
        ...{ strength: 17, dexterity: 10, constitution: 14 },
        ...{ intelligence: 8, wisdom: 12, charisma: 14 },
      },
      saves: ['wisdom', 'charisma'],
      skills: {
        ...{ athletics: 'proficient', persuasion: 'proficient' },
        ...{ intimidation: 'proficient', medicine: 'proficient', survival: 'proficient' },
      },
      armorClass: 10,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 12,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A broad half-orc woman of forty-five with olive-green skin, small tusks, and grey-streaked black hair in one thick braid. A nose that was broken once and forgiven. Her mail is spotless; her hands are a ferrywoman’s.',
        'Meio-orc de quarenta e cinco anos, larga, de pele verde-oliva, presas pequenas e cabelo preto com fios grisalhos em uma trança grossa. O nariz já foi quebrado e perdoado. A malha está impecável; as mãos são de barqueira.',
      ),
      notes: say(
        prose`
          She rowed a ferry for twenty years and never left anyone on the wrong bank. One night she swore to go on doing it without the boat.

          DIVINE SENSE: as an action, she knows where celestials, fiends, and undead within 60 feet are. 3 times per long rest.
          LAY ON HANDS: a pool of 5 hit points per long rest, to heal with a touch; all 5 end a poison or a disease.
          RELENTLESS ENDURANCE: once per long rest, when she would drop to 0 hit points, she drops to 1.
          SAVAGE ATTACKS: a critical hit with a melee weapon rolls one more of the weapon’s dice.
          HALF-ORC: darkvision 60 ft.
          LANGUAGES: Common and Orc.
        `,
        prose`
          Remou uma balsa por vinte anos e nunca deixou ninguém na margem errada. Uma noite jurou continuar fazendo isso sem o barco.

          SENTIDO DIVINO: com uma ação, sabe onde há celestiais, ínferos e mortos-vivos a até 18 m. 3 vezes por descanso longo.
          CURA PELAS MÃOS: uma reserva de 5 pontos de vida por descanso longo, para curar com um toque; os 5 juntos acabam com um veneno ou uma doença.
          RESISTÊNCIA IMPLACÁVEL: uma vez por descanso longo, quando cairia para 0 pontos de vida, fica com 1.
          ATAQUES SELVAGENS: um acerto crítico corpo a corpo rola mais um dado da arma.
          MEIO-ORC: visão no escuro 18 m.
          IDIOMAS: Comum e Orc.
        `,
      ),
    },
    items: [
      ...worn('chain-mail', 'shield', 'battleaxe', 'holy-emblem'),
      { id: 'javelin', quantity: 5, equipped: true },
      ...carried('backpack', 'bedroll', 'hempen-rope'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [],
  },
  {
    name: say('Maelis Underleaf', 'Maelis Sobrefolha'),
    look: 'elf-druid',
    color: '#5fe0a5',
    sheet: {
      race: say('High elf', 'Alta elfa'),
      className: say('Druid', 'Druida'),
      level: 1,
      abilities: {
        ...{ strength: 8, dexterity: 16, constitution: 13 },
        ...{ intelligence: 13, wisdom: 15, charisma: 10 },
      },
      saves: ['intelligence', 'wisdom'],
      skills: {
        ...{ nature: 'proficient', medicine: 'proficient', perception: 'proficient' },
        ...{ animalHandling: 'proficient', history: 'proficient' },
      },
      armorClass: 13,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 9,
      attacks: [],
      spellcasting: { ability: 'wisdom', slots: FIRST_SLOTS },
      appearance: say(
        'A tall old elf woman with deep brown skin, long pointed ears, and white hair cropped very short. Pale green eyes that take their time. A cloak of layered leaf-shaped cloth, patched by somebody patient.',
        'Elfa alta e idosa, de pele marrom-escura, orelhas longas e pontudas e cabelo branco bem curto. Olhos verde-claros, sem pressa. Uma capa de panos em forma de folha, remendada por alguém paciente.',
      ),
      notes: say(
        prose`
          She was born at a court in this forest and left before it went silent. She has come back to ask why nobody writes.

          DRUIDIC: she knows the secret language of the druids and can leave messages in it.
          SHILLELAGH: as a bonus action, her quarterstaff uses Wisdom to hit and rolls 1d8 + 2 for 1 minute.
          SPELLS: after a long rest she can prepare 3 from the whole druid list; some more are written here.
          ELF: darkvision 60 ft.; advantage against being charmed; magic can’t put her to sleep.
          LANGUAGES: Common, Elvish, Sylvan, and Druidic.
        `,
        prose`
          Nasceu em uma corte desta floresta e partiu antes de ela se calar. Voltou para perguntar por que ninguém escreve.

          DRUÍDICO: conhece a língua secreta dos druidas e pode deixar mensagens nela.
          BORDÃO MÍSTICO: com uma ação bônus, o bordão usa Sabedoria para acertar e rola 1d8 + 2 por 1 minuto.
          MAGIAS: depois de um descanso longo, pode preparar 3 de toda a lista de druida; algumas a mais já estão anotadas.
          ELFA: visão no escuro 18 m; vantagem contra ser enfeitiçada; magia não a faz dormir.
          IDIOMAS: Comum, Élfico, Silvestre e Druídico.
        `,
      ),
    },
    items: [
      ...worn('leather-armor', 'shield', 'quarterstaff', 'sprig-of-mistletoe'),
      ...carried('herbalism-kit', 'backpack', 'blanket'),
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [
      ...spells(true, 'shillelagh', 'produce-flame', 'mage-hand'),
      ...spells(true, 'entangle', 'cure-wounds', 'goodberry'),
      ...spells(false, 'healing-word', 'faerie-fire', 'speak-with-animals', 'thunderwave'),
    ],
  },
  {
    name: say('Jory Longstride', 'Joca Passo-Largo'),
    look: 'halfling-ranger',
    color: '#c5d88c',
    sheet: {
      race: say('Lightfoot halfling', 'Halfling pés-leves'),
      className: say('Ranger', 'Patrulheiro'),
      level: 1,
      abilities: {
        ...{ strength: 12, dexterity: 17, constitution: 13 },
        ...{ intelligence: 10, wisdom: 14, charisma: 9 },
      },
      saves: ['strength', 'dexterity'],
      skills: {
        ...{ stealth: 'proficient', perception: 'proficient', survival: 'proficient' },
        ...{ nature: 'proficient', athletics: 'proficient' },
      },
      armorClass: 13,
      armorBonus: 0,
      speed: 25,
      maxHitPoints: 11,
      attacks: [],
      spellcasting: { ability: null, slots: NO_SLOTS },
      appearance: say(
        'A wiry halfling man of fifty with tanned, weathered skin, a grey-blond beard trimmed short, and squinting blue eyes. A green felt hat with a pheasant feather. He is less than three feet tall and corrects nobody about the surname.',
        'Halfling magro e rijo de cinquenta anos, de pele curtida de sol, barba loira grisalha aparada e olhos azuis apertados. Chapéu de feltro verde com uma pena de faisão. Tem menos de um metro e não explica o sobrenome a ninguém.',
      ),
      notes: say(
        prose`
          He draws maps of forests for people who pay. This is the first forest that has made him redo one, twice, on the same day.

          FAVORED ENEMY (plants): advantage on Wisdom (Survival) checks to track them and on Intelligence checks to recall what he knows about them.
          NATURAL EXPLORER (forest): in a forest, nature slows nobody in the group, and his proficiency bonus counts twice in Intelligence and Wisdom checks about it.
          LUCKY: when he rolls a natural 1 on the d20 of an attack, check, or saving throw, he rolls again and uses the new number.
          BRAVE: advantage on saving throws against being frightened.
          NIMBLE: he can move through the space of creatures larger than he is, and hide behind them.
          LANGUAGES: Common, Halfling, and Sylvan.
        `,
        prose`
          Desenha mapas de florestas para quem paga. Esta é a primeira que o fez refazer um, duas vezes, no mesmo dia.

          INIMIGO FAVORITO (plantas): vantagem nos testes de Sabedoria (Sobrevivência) para rastreá-las e nos de Inteligência para lembrar o que sabe delas.
          EXPLORADOR NATURAL (floresta): em uma floresta, o terreno não atrasa ninguém do grupo, e o bônus de proficiência dele conta em dobro nos testes de Inteligência e Sabedoria sobre ela.
          SORTE: ao tirar 1 natural no d20 de um ataque, teste ou salvaguarda, rola de novo e usa o novo resultado.
          VALENTIA: vantagem nas salvaguardas contra ficar amedrontado.
          ÁGIL: passa pelo espaço de criaturas maiores que ele e se esconde atrás delas.
          IDIOMAS: Comum, Halfling e Silvestre.
        `,
      ),
    },
    items: [
      ...worn('leather-armor', 'shortbow', 'shortsword'),
      ...carried('arrows', 'backpack', 'cartographers-tools', 'tinderbox'),
      { id: 'torch', quantity: 5 },
      { id: 'rations', quantity: 5 },
    ],
    gold: 10,
    spells: [],
  },
  {
    name: say('Ambrose Viol', 'Ambrósio Viola'),
    look: 'tiefling-bard',
    color: '#ff8fc4',
    sheet: {
      race: 'Tiefling',
      className: say('Bard', 'Bardo'),
      level: 1,
      abilities: {
        ...{ strength: 8, dexterity: 14, constitution: 13 },
        ...{ intelligence: 11, wisdom: 12, charisma: 17 },
      },
      saves: ['dexterity', 'charisma'],
      skills: {
        ...{ performance: 'proficient', persuasion: 'proficient', insight: 'proficient' },
        ...{ deception: 'proficient', history: 'proficient' },
      },
      armorClass: 12,
      armorBonus: 0,
      speed: 30,
      maxHitPoints: 9,
      attacks: [],
      spellcasting: { ability: 'charisma', slots: FIRST_SLOTS },
      appearance: say(
        'A stout tiefling man of fifty-odd with dusky rose skin, curling ram’s horns, one of them chipped, and a silver moustache waxed to points. Laughing black eyes. A mustard coat with too many buttons and a viol on his back.',
        'Tiefling robusto de cinquenta e tantos anos, de pele rosa-escura, chifres curvos de carneiro, um deles lascado, e bigode prateado com pontas enceradas. Olhos pretos risonhos. Casaco mostarda com botões demais e uma viola de arco nas costas.',
      ),
      notes: say(
        prose`
          He collects counting rhymes and lullabies. He has noticed that in this valley they all give the same three pieces of advice.

          BARDIC INSPIRATION: as a bonus action, he gives someone within 60 feet a d6 to add to one check, attack, or saving throw in the next 10 minutes. 3 times per long rest.
          TIEFLING: darkvision 60 ft.; resistance to fire damage.
          LANGUAGES: Common, Infernal, and Elvish.
        `,
        prose`
          Coleciona cantigas de contar e de ninar. Já reparou que, neste vale, todas dão os mesmos três conselhos.

          INSPIRAÇÃO DE BARDO: com uma ação bônus, dá a alguém a até 18 m um d6 para somar a um teste, ataque ou salvaguarda nos próximos 10 minutos. 3 vezes por descanso longo.
          TIEFLING: visão no escuro 18 m; resistência a dano de fogo.
          IDIOMAS: Comum, Infernal e Élfico.
        `,
      ),
    },
    items: [
      ...worn('leather-armor', 'rapier'),
      { id: 'dagger', equipped: true },
      ...carried('viol', 'backpack', 'ink', 'ink-pen'),
      { id: 'paper', quantity: 10 },
    ],
    gold: 15,
    spells: [
      ...spells(true, 'vicious-mockery', 'minor-illusion', 'thaumaturgy'),
      ...spells(true, 'healing-word', 'faerie-fire', 'heroism', 'hideous-laughter'),
    ],
  },
]);
