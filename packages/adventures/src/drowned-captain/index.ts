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

export const DROWNED_CAPTAIN = inEachLanguage<ReadyCampaign>((say, language) => ({
  id: 'drowned-captain',
  name: say('The Drowned Captain', 'O Capitão Afogado'),
  description: say(
    'Nine boats in nine months. On every new moon the fog comes in, a ship with green lights comes with it, and in the morning one more name is wiped off the slate at the Crooked Octopus. Nobody in Gullhaven goes to sea any more. Then, one night, something knocks against the pier.',
    'Nove barcos em nove meses. A cada lua nova vem a névoa, com ela vem um navio de luzes verdes, e de manhã há um nome a menos na lousa do Polvo Torto. Ninguém mais sai ao mar em Porto Gaivota. Até que, uma noite, alguma coisa bate no píer.',
  ),
  summary: say(
    'Pirates, living and dead, and then the bottom of the sea. A smugglers’ cave where the tide comes in, a boarding fight full of onions, an island that is on no chart, a drowned town with merfolk and sahuagin, and a captain who can’t be killed until somebody holds the line.',
    'Piratas, vivos e mortos, e depois o fundo do mar. Uma caverna de contrabandistas onde a maré sobe, uma abordagem cheia de cebolas, uma ilha fora das cartas, uma cidade afogada com povo do mar e sahuagins, e um capitão que não morre enquanto ninguém segurar a linha.',
  ),
  coverBiome: 'coast',
  coverSeed: 6070,
  levels: [1, 5],
  players: [3, 5],
  sessions: [7, 10],
  scenes: [
    {
      id: 'crooked-octopus',
      name: say('The Crooked Octopus', 'O Polvo Torto'),
      ...{ columns: 32, rows: 22, gridTone: 'light' },
      revealed: [[0, 0, 17.4, 15]],
      party: [
        [11, 7],
        [13, 7],
        [11, 10],
        [13, 10],
      ],
      tokens: [
        { creature: 'commoner', name: say('Dot', 'Dora'), look: 'dot-brine', at: [11, 3] },
        {
          creature: 'spy',
          name: say('Silas Finch', 'Silas Tordo'),
          look: 'silas-finch',
          at: [12, 5],
        },
        { creature: 'commoner', name: say('Percival Knott', 'Porfírio Nó'), at: [10, 5] },
        {
          creature: 'commoner',
          name: say('Ottilie', 'Otília'),
          look: 'ottilie-marsh',
          at: [15, 9],
        },
        { creature: 'commoner', name: say('Sailor', 'Marinheiro'), at: [9, 7] },
        // Under the pier.
        { creature: 'giant-crab', at: [9, 16] },
        { creature: 'giant-crab', at: [11, 17] },
        { creature: 'giant-crab', at: [8, 19] },
        { creature: 'giant-crab', at: [4, 18] },
        // What comes in with the fog.
        {
          creature: 'commoner',
          name: say('Barrel', 'Barril'),
          disguise: 'barrel',
          at: [27, 6],
          hidden: true,
        },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [28, 4], hidden: true },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [28, 8], hidden: true },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [25, 8], hidden: true },
      ],
      treasure: [
        {
          item: 'iron-pot',
          name: say('Dot’s best pot', 'A melhor panela da Dora'),
          ...{ at: [10.2, 17.6], size: 0.5, hidden: true },
        },
        { item: 'tithe-coin', at: [27.2, 7.6], size: 0.5, hidden: true },
        // What the harbourmaster pays in advance.
        { item: 'pouch', at: [11.6, 4.5], size: 0.5, gold: 100, hidden: true },
      ],
    },
    {
      id: 'whistling-cave',
      name: say('The whistling cave', 'A caverna que assobia'),
      ...{ columns: 34, rows: 22, gridTone: 'light' },
      revealed: [[0, 0, 7.4, 22]],
      party: [
        [2, 11],
        [3, 11],
        [2, 12],
        [3, 12],
      ],
      tokens: [
        { creature: 'bandit', name: say('Moll', 'Mara'), at: [17, 6] },
        { creature: 'bandit', at: [19, 6] },
        { creature: 'bandit', name: say('Beans', 'Feijão'), at: [14, 7] },
        { creature: 'thug', name: say('Big Sorrel', 'Alazã'), at: [29, 7] },
        { creature: 'bandit', at: [26, 4] },
        { creature: 'bandit', at: [28, 4] },
        { creature: 'merfolk', name: 'Sael', at: [20, 15] },
        { creature: 'giant-octopus', at: [23, 16] },
        {
          creature: 'spy',
          name: say('Silas Finch', 'Silas Tordo'),
          look: 'silas-finch',
          at: [31, 11],
        },
        { creature: 'bandit', at: [28, 11] },
      ],
      treasure: [
        // On the bones of the diver.
        { item: 'divers-notebook', at: [9.6, 18.4], size: 0.5, hidden: true },
        // Under the bed, in the medicine box.
        { ...healing(say), at: [23.2, 6.1], size: 0.5, hidden: true },
        { ...healing(say), at: [23.2, 6.7], size: 0.5, hidden: true },
        { item: 'playing-cards', at: [27.5, 5.9], size: 0.5, gold: 36 },
        { item: 'green-lamp', at: [27.85, 13.15], size: 0.5 },
        {
          ...{ item: 'chest', at: [30.9, 13.1], gold: 180 },
          inside: [
            { item: 'smugglers-ledger' },
            healing(say),
            { item: 'potion-of-climbing' },
            { item: 'pearl-of-power' },
          ],
        },
      ],
    },
    {
      id: 'side-by-side',
      name: say('Side by side', 'Lado a lado'),
      ...{ columns: 34, rows: 20, gridTone: 'dark' },
      revealed: [
        [0, 9.4, 34, 10.6],
        [11.6, 0, 22.4, 9.4],
      ],
      party: [
        [9, 13],
        [12, 13],
        [9, 16],
        [12, 16],
      ],
      tokens: [
        {
          creature: 'commoner',
          name: say('Ottilie', 'Otília'),
          look: 'ottilie-marsh',
          at: [3, 14],
        },
        { creature: 'commoner', name: say('Sailor', 'Marinheiro'), at: [7, 14] },
        { creature: 'commoner', name: say('Sailor', 'Marinheira'), at: [21, 14] },
        {
          creature: 'bandit-captain',
          name: say('Red Nan', 'Nana Rubra'),
          look: 'red-nan',
          at: [12, 5],
        },
        { creature: 'bandit', at: [12, 7] },
        { creature: 'bandit', at: [16, 7] },
        { creature: 'bandit', at: [19, 7] },
        { creature: 'bandit', at: [23, 3] },
        { creature: 'thug', name: say('Hook', 'Gancho'), at: [15, 3] },
      ],
      treasure: [
        { item: 'spyglass', at: [8.6, 6.3], size: 0.5 },
        {
          ...{ item: 'chest', at: [6.1, 6.6], gold: 250 },
          inside: [
            { item: 'blacktide-map' },
            { item: 'cloak-of-the-manta-ray' },
            healing(say),
            healing(say),
          ],
        },
      ],
    },
    {
      id: 'uncharted-island',
      name: say('The island on no chart', 'A ilha fora das cartas'),
      ...{ columns: 36, rows: 24, gridTone: 'dark' },
      revealed: [[0, 0, 9.3, 24]],
      party: [
        [6, 10],
        [7, 10],
        [6, 11],
        [7, 11],
      ],
      tokens: [
        { creature: 'harpy', at: [4, 5], hidden: true },
        { creature: 'harpy', at: [8, 3], hidden: true },
        { creature: 'lizardfolk', name: 'Kessith', at: [19, 6] },
        { creature: 'lizardfolk', at: [22, 6] },
        { creature: 'lizardfolk', at: [24, 7] },
        { creature: 'lizardfolk', at: [15, 8] },
        { creature: 'lizardfolk', at: [14, 12] },
        {
          creature: 'commoner',
          name: say('Old Wick', 'Velho Pavio'),
          look: 'old-wick',
          at: [19, 17],
        },
        { creature: 'skeleton', at: [31, 16], hidden: true },
        { creature: 'skeleton', at: [33, 16], hidden: true },
        { creature: 'skeleton', at: [33, 13], hidden: true },
        { creature: 'skeleton', at: [29, 15], hidden: true },
        { creature: 'chuul', at: [29, 5], hidden: true },
      ],
      treasure: [
        // In the nest.
        {
          item: 'signal-whistle',
          name: say('Silver whistle', 'Apito de prata'),
          ...{ at: [6.5, 4.6], size: 0.5, gold: 45, hidden: true },
        },
        {
          ...{ item: 'chest', at: [31.9, 14.6], gold: 900, hidden: true },
          inside: [{ item: 'blacktide-log' }, { item: 'blacktide-jewels' }],
        },
        { item: 'breath-pearl', quantity: 6, at: [32.4, 5.75], size: 0.5, hidden: true },
      ],
    },
    {
      id: 'drowned-town',
      name: say('The drowned town', 'A cidade afogada'),
      ...{ columns: 36, rows: 24, gridTone: 'light' },
      revealed: [[0, 0, 9.4, 24]],
      party: [
        [1, 10],
        [2, 10],
        [1, 12],
        [2, 12],
      ],
      tokens: [
        { creature: 'hunter-shark', at: [7, 10] },
        { creature: 'reef-shark', at: [6, 9] },
        { creature: 'reef-shark', at: [8, 12] },
        { creature: 'sahuagin', at: [15, 9] },
        { creature: 'sahuagin', at: [19, 9] },
        { creature: 'sahuagin', at: [15, 12] },
        { creature: 'sahuagin', at: [19, 12] },
        { creature: 'merfolk', name: 'Ondra', at: [17, 3] },
        { creature: 'merfolk', at: [15, 4] },
        { creature: 'merfolk', at: [18, 4] },
        { creature: 'sahuagin-tidecaller', at: [31, 10] },
        { creature: 'sahuagin', at: [28, 7] },
        { creature: 'sahuagin', at: [28, 13] },
        {
          creature: 'ghost',
          name: say('Hester Hale', 'Ester Valente'),
          look: 'hester-hale',
          at: [29, 19],
          hidden: true,
        },
      ],
      treasure: [
        {
          ...{ item: 'chest', at: [32.6, 14.4], gold: 320 },
          inside: [
            { item: 'merfolk-conch' },
            { item: 'ring-of-swimming' },
            healing(say),
            healing(say),
          ],
        },
        { item: 'hester-harpoon', at: [29.3, 20.2], hidden: true },
      ],
    },
    {
      id: 'drowned-cavern',
      name: say('The drowned cavern', 'A caverna afogada'),
      ...{ columns: 36, rows: 24, gridTone: 'light' },
      revealed: [[0, 8.2, 5, 6]],
      party: [
        [1, 10],
        [2, 10],
        [1, 11],
        [2, 11],
      ],
      tokens: [
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [5, 9] },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [5, 7] },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [5, 14] },
        { creature: 'merrow', at: [10, 2], hidden: true },
        { creature: 'merrow', at: [10, 11], hidden: true },
        { creature: 'captain-blacktide', at: [13, 7], hidden: true },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [17, 5] },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [20, 9] },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [26, 6] },
        { creature: 'wight', name: say('The Purser', 'O Contador'), at: [21, 18] },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [20, 21] },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [26, 18] },
        { creature: 'zombie', name: say('Drowned', 'Afogado'), at: [28, 20] },
        { creature: 'commoner', name: say('Prisoner', 'Prisioneiro'), at: [15, 17] },
        { creature: 'commoner', name: say('Prisoner', 'Prisioneira'), at: [17, 19] },
        { creature: 'commoner', name: say('Rose', 'Rosa'), at: [18, 20] },
      ],
      treasure: [
        // In the flour of the Fair Promise.
        { ...healing(say), at: [4.9, 6.4], size: 0.5, hidden: true },
        { ...healing(say), at: [5.5, 6.4], size: 0.5, hidden: true },
        {
          ...{ item: 'chest', at: [30.1, 19.3], open: true, gold: 2200 },
          name: say('The tithe', 'O dízimo'),
          inside: [
            { item: 'tithe-jewels' },
            { item: 'decanter-of-endless-water' },
            { item: 'bracers-of-defense' },
            { item: 'javelin-of-lightning' },
          ],
        },
      ],
    },
  ],
  creatures: CREATURES[language],
  items: ITEMS[language],
  characters: PARTY[language],
  pages: pagesOf(PAGES[language], PLACES),
}));
