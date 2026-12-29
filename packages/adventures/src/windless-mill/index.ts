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

export const WINDLESS_MILL = inEachLanguage<ReadyCampaign>((say, language) => ({
  id: 'windless-mill',
  name: say('The Windless Mill', 'O Moinho sem Vento'),
  description: say(
    'For three nights now the mill of Waterstone has been turning without any wind. The flour that comes out of it is gray, whoever eats it dreams of the same door, and the miller is missing. His granddaughter offers what she has to anyone who finds out what is being ground down there.',
    'Há três noites o moinho de Pedra-d’Água gira sem vento nenhum. A farinha que sai dele é cinzenta, quem come dela sonha com a mesma porta, e o moleiro sumiu. A neta dele oferece o que tem a quem descobrir o que está sendo moído lá embaixo.',
  ),
  summary: say(
    'A mystery for a single night. A cursed mill, villagers who walk in their sleep, and a woman opening the wrong door for the right reason. It can be solved by fighting, by fixing, or by talking.',
    'Mistério em uma noite só. Um moinho amaldiçoado, moradores que andam dormindo e uma mulher que está abrindo a porta errada pelo motivo certo. Dá para resolver lutando, consertando ou conversando.',
  ),
  coverBiome: 'forest',
  coverSeed: 1207,
  levels: [1, 1],
  players: [3, 5],
  sessions: [1, 1],
  scenes: [
    {
      id: 'mill',
      name: say('The mill', 'O moinho'),
      ...{ columns: 30, rows: 20, gridTone: 'dark' },
      revealed: [[0, 0, 30, 20]],
      // The roofs are off, so the fog keeps the insides.
      covered: [
        [3.8, 4.8, 7.4, 5.4],
        [16, 8, 4.55],
      ],
      party: [
        [7, 17],
        [8, 17],
        [8, 18],
        [7, 18],
      ],
      tokens: [
        {
          creature: 'commoner',
          name: say('Old Celeste', 'Dona Celeste'),
          look: 'old-celeste',
          at: [21, 9],
        },
        {
          creature: 'commoner',
          name: say('Sleepwalker', 'Sonâmbulo'),
          look: 'sleepwalker',
          at: [22, 10],
        },
        {
          creature: 'commoner',
          name: say('Sleepwalker', 'Sonâmbulo'),
          look: 'sleepwalker',
          at: [21, 11],
        },
        {
          creature: 'cultist',
          name: say('Awakened', 'Desperto'),
          look: 'awakened-man',
          at: [18, 6],
        },
        {
          creature: 'cultist',
          name: say('Awakened', 'Desperto'),
          look: 'awakened-woman',
          at: [13, 9],
        },
      ],
      treasure: [
        { item: 'tin-whistle', at: [22.25, 9.25], size: 0.5, hidden: true },
        { item: 'account-book', at: [4.17, 6.35], size: 0.5 },
        {
          ...{ item: 'chest', at: [8.55, 5.2], locked: true, gold: 12 },
          inside: [healing(say), { item: 'returned-letters' }],
        },
      ],
    },
    {
      id: 'under-the-mill',
      name: say('Under the mill', 'Debaixo do moinho'),
      ...{ columns: 30, rows: 20, gridTone: 'light' },
      revealed: [[1.4, 1.4, 7.8, 7.2]],
      party: [
        [2, 4],
        [3, 4],
        [4, 3],
        [4, 2],
      ],
      tokens: [
        { creature: 'giant-rat', at: [4, 6], hidden: true },
        { creature: 'giant-rat', at: [6, 7], hidden: true },
        { creature: 'giant-rat', at: [8, 5], hidden: true },
        {
          creature: 'animated-armor',
          name: say('Armor', 'Armadura'),
          at: [15, 3],
          disguise: 'plate-armor',
        },
        {
          creature: 'commoner',
          name: say('Tomas Rudd', 'Tomé Arruda'),
          look: 'tomas-rudd',
          at: [25, 5],
        },
        {
          creature: 'acolyte',
          name: say('Brother Caldwell', 'Irmão Caldas'),
          look: 'brother-caldwell',
          at: [5, 13],
        },
        {
          creature: 'cultist',
          name: say('Awakened', 'Desperto'),
          look: 'awakened-man',
          at: [2, 12],
        },
        {
          creature: 'cultist',
          name: say('Awakened', 'Desperto'),
          look: 'awakened-man',
          at: [2, 13],
        },
        { creature: 'sister-vesna', at: [20, 11] },
        {
          creature: 'cultist',
          name: say('Awakened', 'Desperto'),
          look: 'awakened-woman',
          at: [17, 12],
        },
        {
          creature: 'cultist',
          name: say('Awakened', 'Desperto'),
          look: 'awakened-man',
          at: [18, 15],
        },
        { creature: 'dust-mephit', name: say('Speck', 'Cisco'), at: [24, 13] },
        { creature: 'dust-mephit', name: say('Chaff', 'Farelo'), at: [23, 10] },
      ],
      treasure: [
        { item: 'drawing-of-the-door', at: [6.05, 14], size: 0.5 },
        {
          ...{ item: 'chest', at: [7.4, 15.8], gold: 18 },
          inside: [{ item: 'oil' }, healing(say), healing(say), { item: 'cell-key' }],
        },
      ],
    },
  ],
  creatures: CREATURES[language],
  items: ITEMS[language],
  characters: PARTY[language],
  pages: pagesOf(PAGES[language], PLACES),
}));
