import { inEachLanguage, pagesOf } from '../in-each-language.js';
import type { ReadyCampaign } from '../ready-campaign.js';
import { healing } from '../treasure.js';
import { CREATURES } from './creatures.js';
import { ITEMS } from './items.js';
import { PAGES as EN } from './pages.en.js';
import { PAGES as PT } from './pages.pt.js';
import { PARTY } from './party.js';
import { PLACES } from './places.js';

const PAGES = { en: EN, pt: PT };

export const ENDLESS_WINTER = inEachLanguage<ReadyCampaign>((say, language) => ({
  id: 'endless-winter',
  name: say('The Endless Winter', 'O Inverno sem Fim'),
  description: say(
    'It is midsummer in Smokevale, and it is snowing. It has been snowing since autumn. At the Copper Kettle people wear paper flowers and count the firewood that is left, and nobody mentions the great drum that should have called the spring. Outside, something has started to howl.',
    'É o meio do verão no Vale da Fumaça, e está nevando. Neva desde o outono. Na Chaleira de Cobre as pessoas usam flores de papel e contam a lenha que sobrou, e ninguém fala do grande tambor que devia ter chamado a primavera. Lá fora, alguma coisa começou a uivar.',
  ),
  summary: say(
    'A long journey through the snow, from a village without a summer to a giant’s hall on a glacier. Bandits on a frozen lake, the dead in the ice, a troll who can be bargained with, and a drum that the group has to put back together piece by piece. Fights, talk, and travel in equal parts.',
    'Uma longa viagem pela neve, de uma vila sem verão até o salão de um gigante em uma geleira. Bandidos em um lago congelado, mortos no gelo, um troll com quem dá para negociar e um tambor que o grupo tem de refazer peça por peça. Lutas, conversas e viagem em partes iguais.',
  ),
  coverBiome: 'ice',
  coverSeed: 5120,
  levels: [1, 5],
  players: [3, 5],
  sessions: [7, 10],
  scenes: [
    {
      id: 'copper-kettle',
      name: say('The Copper Kettle', 'A Chaleira de Cobre'),
      ...{ columns: 32, rows: 22, gridTone: 'dark' },
      revealed: [[3.8, 5.8, 14.4, 9.4]],
      party: [
        [5, 9],
        [6, 9],
        [5, 11],
        [6, 11],
      ],
      tokens: [
        { creature: 'commoner', name: 'Olga', look: 'innkeeper-olga', at: [11, 9] },
        {
          creature: 'commoner',
          name: say('Grandmother Signe', 'Vovó Signe'),
          look: 'grandmother-signe',
          at: [9, 13],
        },
        {
          creature: 'commoner',
          name: say('Casimir Cord', 'Casimiro Lenha'),
          look: 'casimir-cord',
          at: [11, 6],
        },
        { creature: 'commoner', name: 'Nils', at: [8, 7] },
        { creature: 'commoner', name: say('Villager', 'Moradora'), at: [12, 11] },
        { creature: 'mule', at: [22, 10] },
        { creature: 'draft-horse', at: [27, 10] },
        { creature: 'wolf', at: [23, 13] },
        { creature: 'wolf', at: [25, 12] },
        { creature: 'wolf', at: [26, 14] },
        { creature: 'ice-mephit', at: [24, 3] },
      ],
      treasure: [
        { item: 'paper-flower-crown', at: [11.2, 7.35], size: 0.5, hidden: true },
        // What Olga pours for whoever goes out into the cold.
        { ...healing(say), at: [12.9, 8.2], size: 0.5, hidden: true },
        { ...healing(say), at: [12.9, 8.75], size: 0.5, hidden: true },
        { ...healing(say), at: [12.9, 9.3], size: 0.5, hidden: true },
        { ...healing(say), at: [12.9, 9.85], size: 0.5, hidden: true },
        { item: 'burnt-drum-skin', at: [26.2, 3.9], size: 0.5 },
      ],
    },
    {
      id: 'frozen-lake',
      name: say('The frozen lake', 'O lago congelado'),
      ...{ columns: 36, rows: 24, gridTone: 'dark' },
      revealed: [[0, 0, 9, 24]],
      party: [
        [1, 10],
        [2, 10],
        [1, 12],
        [2, 12],
      ],
      tokens: [
        { creature: 'bandit', at: [13, 3] },
        { creature: 'bandit', at: [15, 11] },
        { creature: 'bandit', at: [17, 10] },
        { creature: 'thug', at: [14, 10] },
        { creature: 'polar-bear', at: [12, 18] },
        { creature: 'bandit', name: 'Lasse', at: [9, 16], hidden: true },
        {
          creature: 'bandit-captain',
          name: say('Two-Finger Marta', 'Marta Dois-Dedos'),
          look: 'two-finger-marta',
          at: [24, 10],
        },
        { creature: 'bandit', at: [29, 11] },
        { creature: 'bandit', at: [31, 10] },
      ],
      treasure: [
        // In the sack that fell off the sled.
        { ...healing(say), at: [10, 14.2], size: 0.5, hidden: true },
        { item: 'casimirs-letter', at: [23.4, 9.2], size: 0.5 },
        { item: 'thaw-ring', at: [24, 11] },
        {
          ...{ item: 'chest', at: [29, 8], gold: 80 },
          inside: [healing(say), healing(say), { item: 'boots-of-the-winterlands' }],
        },
      ],
    },
    {
      id: 'barrow',
      name: say('The founder’s barrow', 'O túmulo da fundadora'),
      ...{ columns: 34, rows: 22, gridTone: 'light' },
      revealed: [[1.4, 8.9, 5.2, 4.2]],
      party: [
        [4, 9],
        [4, 10],
        [4, 11],
        [4, 12],
      ],
      tokens: [
        { creature: 'zombie', at: [10, 6] },
        { creature: 'zombie', at: [16, 6] },
        { creature: 'zombie', at: [19, 6] },
        { creature: 'zombie', at: [10, 15] },
        { creature: 'zombie', at: [13, 15] },
        { creature: 'zombie', at: [16, 15] },
        { creature: 'ogre-zombie', at: [20, 14] },
        { creature: 'specter', at: [20, 18] },
        { creature: 'ghost', name: 'Hilda', look: 'founder-hilda', at: [27, 10] },
      ],
      treasure: [
        { item: 'hildas-notes', at: [10.85, 3.05], size: 0.5 },
        { item: 'pouch', at: [14.55, 3.25], size: 0.5, gold: 30, hidden: true },
        {
          ...{ item: 'chest', at: [16.8, 19.9], gold: 45 },
          inside: [healing(say), { item: 'ring-of-warmth' }],
        },
        { item: 'hildas-beater', at: [29.7, 10.5] },
      ],
    },
    {
      id: 'troll-bridge',
      name: say('The troll’s bridge', 'A ponte do troll'),
      ...{ columns: 34, rows: 22, gridTone: 'dark' },
      revealed: [[0, 0, 19.4, 22]],
      covered: [[5.7, 4.7, 5.6, 4.6]],
      party: [
        [1, 11],
        [2, 11],
        [1, 12],
        [2, 12],
      ],
      tokens: [
        { creature: 'ice-mephit', at: [7, 7] },
        { creature: 'ice-mephit', at: [8, 5] },
        { creature: 'ice-mephit', at: [9, 7] },
        { creature: 'troll', name: say('Mumble', 'Resmungo'), at: [21, 10] },
        { creature: 'giant-goat', at: [25, 1] },
        { creature: 'giant-goat', at: [27, 2] },
        { creature: 'giant-goat', at: [29, 1] },
      ],
      treasure: [
        {
          ...{ item: 'chest', at: [6.2, 5.15], gold: 55 },
          inside: [{ item: 'potion-of-climbing' }, healing(say)],
        },
        {
          item: 'troll-skin',
          at: [28.4, 16.7],
          hidden: true,
        },
        // The drum, once its three parts are together again.
        { item: 'thaw-drum', at: [24.8, 18.2], hidden: true },
        {
          ...{ item: 'sack', at: [28.9, 19.2], gold: 140 },
          name: say('Tolls of twenty years', 'Pedágios de vinte anos'),
          inside: [healing(say), healing(say), { item: 'javelin-of-lightning' }],
        },
      ],
    },
    {
      id: 'glacier-caves',
      name: say('Under the glacier', 'Debaixo da geleira'),
      ...{ columns: 36, rows: 24, gridTone: 'dark' },
      revealed: [[0, 8.4, 4.4, 7]],
      party: [
        [0, 10],
        [1, 10],
        [0, 12],
        [1, 12],
      ],
      tokens: [
        { creature: 'ettin', name: say('Yes and No', 'Sim e Não'), at: [6, 11] },
        { creature: 'winter-wolf', at: [12, 3] },
        { creature: 'winter-wolf', at: [16, 3] },
        { creature: 'ogre', name: say('Ladle', 'Concha'), at: [15, 16] },
        {
          creature: 'white-dragon-wyrmling',
          name: say('Drip', 'Pingo'),
          at: [14, 17],
        },
        { creature: 'commoner', name: 'Ivo', look: 'hunter-ivo', at: [25, 3] },
        { creature: 'commoner', name: say('Woodcutter', 'Lenhadora'), at: [23, 3] },
        { creature: 'commoner', name: say('Woodcutter', 'Lenhador'), at: [27, 3] },
        { creature: 'berserker', at: [23, 5] },
        { creature: 'berserker', at: [26, 5] },
        { creature: 'ice-mephit', at: [21, 10] },
        { creature: 'mammoth', at: [28, 16] },
      ],
      treasure: [
        { item: 'pouch', at: [14.4, 5.2], size: 0.5, gold: 35, hidden: true },
        { item: 'giant-soup-spoon', at: [17.2, 17.4] },
        {
          item: 'gauntlets-of-ogre-power',
          name: say('Oven Gloves', 'Luvas de Forno'),
          at: [13.1, 19.2],
          size: 0.5,
        },
        {
          item: 'potion-of-resistance',
          note: say('Cold', 'Frio'),
          at: [19.4, 16.6],
          size: 0.5,
        },
        { ...healing(say), at: [24.2, 6], size: 0.5 },
        { ...healing(say), at: [24.75, 6], size: 0.5 },
      ],
    },
    {
      id: 'jarls-hall',
      name: say('The jarl’s hall', 'O salão do jarl'),
      ...{ columns: 36, rows: 24, gridTone: 'dark' },
      revealed: [[1.4, 9.4, 4, 5.2]],
      party: [
        [2, 11],
        [3, 11],
        [2, 12],
        [3, 12],
      ],
      tokens: [
        { creature: 'jarl-skadrun', at: [21, 11] },
        { creature: 'ice-mephit', at: [18, 6] },
        { creature: 'ice-mephit', at: [22, 8] },
      ],
      treasure: [
        {
          ...{ item: 'chest', at: [19.5, 18.7], gold: 2400 },
          inside: [healing(say), healing(say), { item: 'bracers-of-defense' }],
        },
        {
          ...{ item: 'chest', at: [21.1, 19.3], gold: 600 },
          inside: [{ item: 'pearl-of-power' }, { item: 'rope-of-climbing' }],
        },
        { item: 'winter-horn', at: [31, 11.5] },
      ],
    },
  ],
  creatures: CREATURES[language],
  items: ITEMS[language],
  characters: PARTY[language],
  pages: pagesOf(PAGES[language], PLACES),
}));
