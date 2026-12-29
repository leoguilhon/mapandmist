import { inEachLanguage, pagesOf } from '../in-each-language.js';
import { PARTY } from '../party.js';
import type { ReadyCampaign } from '../ready-campaign.js';
import { healing } from '../treasure.js';
import { CREATURES } from './creatures.js';
import { ITEMS } from './items.js';
import { PAGES as EN } from './pages.en.js';
import { PAGES as PT } from './pages.pt.js';
import { PLACES } from './places.js';

const PAGES = { en: EN, pt: PT };

export const DRAGON_OF_MOUNT_ASH = inEachLanguage<ReadyCampaign>((say, language) => ({
  id: 'dragon-of-mount-ash',
  name: say('The Dragon of Mount Ash', 'O Dragão do Monte Cinza'),
  description: say(
    'It is raining, the Golden Boar is full, and the last free table has to be shared. There are goblins in the woods, orcs on the high road, and smoke over the mountain that slept for thirty years. The village of Threeoaks needs heroes. It will have to make do with whoever is at that table.',
    'Chove, o Javali Dourado está cheio, e a última mesa livre vai ter que ser dividida. Há goblins na mata, orcs na estrada alta e fumaça na montanha que dormiu por trinta anos. A vila de Três Carvalhos precisa de heróis. Vai ter que se virar com quem estiver naquela mesa.',
  ),
  summary: say(
    'The classic adventure, from the inn to the dragon. Rats in the cellar, goblins in a cave, the undead in a crypt, orcs at the gate, and a red dragon on its gold. Easy to run and good for a first campaign.',
    'A aventura clássica, da taverna ao dragão. Ratos no porão, goblins em uma caverna, mortos-vivos em uma cripta, orcs no portão e um dragão vermelho em cima do ouro. Fácil de conduzir e boa para a primeira campanha.',
  ),
  coverBiome: 'volcanic',
  coverSeed: 3010,
  levels: [1, 5],
  players: [3, 5],
  sessions: [6, 9],
  scenes: [
    {
      id: 'tavern',
      name: say('The Golden Boar', 'O Javali Dourado'),
      ...{ columns: 30, rows: 20, gridTone: 'dark' },
      revealed: [[0, 0, 20.4, 20]],
      party: [
        [4, 10],
        [6, 10],
        [4, 12],
        [6, 12],
      ],
      tokens: [
        { creature: 'commoner', name: say('Bertha', 'Berta'), look: 'bertha', at: [12, 6] },
        { creature: 'commoner', name: say('Bram', 'Bruno'), look: 'bram', at: [10, 4] },
        { creature: 'commoner', name: say('Farmer', 'Lavrador'), at: [6, 5] },
        { creature: 'commoner', name: say('Fiddler', 'Músico'), look: 'fiddler', at: [4, 7] },
        { creature: 'commoner', name: say('Oswin', 'Edmar'), look: 'oswin', at: [9, 11] },
        { creature: 'giant-rat', at: [25, 5] },
        { creature: 'giant-rat', at: [23, 13] },
        { creature: 'giant-rat', at: [24, 15] },
        { creature: 'giant-rat', at: [26, 13] },
      ],
      treasure: [
        // What Bertha keeps under the counter, one for each.
        { ...healing(say), at: [11.1, 5], size: 0.5, hidden: true },
        { ...healing(say), at: [11.1, 5.7], size: 0.5, hidden: true },
        { ...healing(say), at: [11.1, 6.4], size: 0.5, hidden: true },
        { ...healing(say), at: [11.1, 7.1], size: 0.5, hidden: true },
        // What Sister Helen brings to their table.
        { item: 'holy-water', at: [5.1, 11.35], size: 0.5, quantity: 2, hidden: true },
        { item: 'red-scale', at: [27.3, 14.5], size: 0.5 },
      ],
    },
    {
      id: 'goblin-cave',
      name: say('The goblin cave', 'A caverna dos goblins'),
      ...{ columns: 34, rows: 24, gridTone: 'light' },
      revealed: [[0, 0, 9.4, 24]],
      party: [
        [1, 11],
        [2, 11],
        [1, 12],
        [2, 12],
      ],
      tokens: [
        { creature: 'goblin', at: [7, 10] },
        { creature: 'goblin', at: [7, 14] },
        { creature: 'goat', at: [12, 17] },
        { creature: 'goblin', at: [19, 9] },
        { creature: 'goblin', at: [21, 8] },
        { creature: 'goblin', at: [15, 6] },
        { creature: 'goblin', at: [23, 9] },
        { creature: 'goblin', name: say('Jailer', 'Carcereiro'), at: [21, 15] },
        {
          creature: 'commoner',
          name: say('Tobias Cork', 'Tobias Rolha'),
          look: 'tobias-cork',
          at: [18, 18],
        },
        { creature: 'goblin', name: say('Flea', 'Pulga'), at: [21, 18] },
        { creature: 'king-grolk', at: [29, 6] },
        { creature: 'bugbear', name: say('Thump', 'Tranco'), at: [28, 8] },
        { creature: 'goblin', at: [29, 10] },
      ],
      treasure: [
        { item: 'old-boot', at: [16.1, 7.05], size: 0.5, gold: 34 },
        { item: 'silver-mirror', at: [18.25, 4], size: 0.5, hidden: true },
        { item: 'wedding-dress', at: [21.5, 10.05] },
        // On the shoulders of the king.
        {
          item: 'cloak-of-protection',
          name: say('Fur cape', 'Capa de pele'),
          at: [28.25, 6.25],
          size: 0.5,
          hidden: true,
        },
        {
          ...{ item: 'chest', at: [30.7, 9.1], gold: 85 },
          inside: [healing(say), { item: 'mountain-map' }],
        },
      ],
    },
    {
      id: 'crypt',
      name: say('The knight’s crypt', 'A cripta do cavaleiro'),
      ...{ columns: 32, rows: 24, gridTone: 'light' },
      revealed: [[1.4, 9.4, 5.7, 6.2]],
      party: [
        [3, 11],
        [4, 11],
        [3, 13],
        [4, 13],
      ],
      tokens: [
        { creature: 'skeleton', at: [15, 9] },
        { creature: 'skeleton', at: [17, 13] },
        { creature: 'skeleton', at: [12, 15] },
        { creature: 'zombie', at: [12, 11] },
        { creature: 'zombie', at: [14, 13] },
        { creature: 'ghoul', at: [15, 21] },
        { creature: 'ghoul', at: [12, 20] },
        { creature: 'wight', name: 'Edric', at: [24, 12] },
      ],
      treasure: [
        // In the closed coffins.
        { item: 'pouch', at: [17.95, 9.35], size: 0.5, gold: 20, hidden: true },
        { item: 'pouch', at: [9.5, 15.15], size: 0.5, gold: 20, hidden: true },
        // On the body of the tomb robber.
        { item: 'pouch', at: [10.25, 21.3], size: 0.5, gold: 60, hidden: true },
        { ...healing(say), at: [11, 21.2], size: 0.5, hidden: true },
        { item: 'robbers-page', at: [11.25, 22.2], size: 0.5 },
        { item: 'aldrics-sword', at: [26.6, 12] },
        { item: 'three-oaks-shield', at: [27.75, 12.25], size: 0.5, hidden: true },
      ],
    },
    {
      id: 'mountain-gate',
      name: say('The mountain gate', 'O portão da montanha'),
      ...{ columns: 34, rows: 22, gridTone: 'light' },
      revealed: [[0, 0, 9.1, 22]],
      party: [
        [1, 10],
        [2, 10],
        [1, 11],
        [2, 11],
      ],
      tokens: [
        { creature: 'orc', at: [9, 3] },
        { creature: 'orc', at: [11, 9] },
        { creature: 'orc', at: [11, 12] },
        { creature: 'orc', at: [14, 5] },
        { creature: 'orc', at: [16, 7] },
        { creature: 'ogre', name: say('Mug', 'Caneca'), at: [13, 16] },
        { creature: 'urgat', at: [30, 10] },
        { creature: 'orc', at: [28, 8] },
        { creature: 'orc', at: [28, 12] },
        { creature: 'commoner', name: 'Runa', at: [26, 19] },
        { creature: 'commoner', name: say('Farmer', 'Lavrador'), at: [24, 19] },
        {
          creature: 'commoner',
          name: say('Farmer', 'Lavradora'),
          look: 'farmer-woman',
          at: [25, 19],
        },
      ],
      treasure: [
        // In the tents.
        { item: 'pouch', at: [12.15, 3.75], size: 0.5, gold: 48, hidden: true },
        {
          item: 'dice-set',
          note: say('Made of bone', 'De osso'),
          at: [14.95, 2.75],
          size: 0.5,
          hidden: true,
        },
        { item: 'potion-of-climbing', at: [18.35, 4.15], size: 0.5, hidden: true },
        // The tribute, ready to go up.
        {
          ...{ item: 'chest', at: [23.2, 1.6], gold: 640 },
          inside: [
            { item: 'tribute-silver' },
            healing(say),
            healing(say),
            { item: 'potion-of-resistance', note: say('Fire', 'Fogo') },
          ],
        },
      ],
    },
    {
      id: 'dragon-lair',
      name: say('The dragon’s lair', 'O covil do dragão'),
      ...{ columns: 36, rows: 24, gridTone: 'light' },
      revealed: [[0, 8.6, 4.2, 5]],
      party: [
        [0, 10],
        [1, 10],
        [0, 11],
        [1, 11],
      ],
      tokens: [
        { creature: 'kobold', name: 'Snik', at: [7, 3] },
        { creature: 'kobold', at: [5, 3] },
        { creature: 'kobold', at: [5, 5] },
        { creature: 'kobold', at: [8, 4] },
        { creature: 'kobold', at: [4, 18] },
        { creature: 'kobold', at: [6, 18] },
        { creature: 'emberwing', at: [27, 9] },
      ],
      treasure: [
        // In plain sight, under the dragon.
        {
          ...{ item: 'chest', at: [29.7, 8.1], open: true, gold: 3000 },
          name: say('The dragon’s gold', 'O ouro do dragão'),
          inside: [
            { item: 'hoard-jewels' },
            // Somewhere among the coins.
            { item: 'ring-of-protection', hidden: true },
            { item: 'bag-of-holding', hidden: true },
            { item: 'wand-of-magic-missiles', hidden: true },
          ],
        },
        { item: 'chapel-bell', at: [28.3, 12.7] },
      ],
    },
  ],
  creatures: CREATURES[language],
  items: ITEMS[language],
  characters: PARTY[language],
  pages: pagesOf(PAGES[language], PLACES),
}));
