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

export const BURIED_SUN = inEachLanguage<ReadyCampaign>((say, language) => {
  const greaterHealing = {
    item: 'potion-of-healing',
    note: say('Greater healing: 4d4 + 4', 'Cura maior: 4d4 + 4'),
  };
  const arc = (note: string) => ({ item: 'sun-arc', note });
  return {
    id: 'buried-sun',
    name: say('The Buried Sun', 'O Sol Enterrado'),
    description: say(
      'In Sevenwells, water is counted by the cup, and lately the count comes out wrong. Three wells have gone dry, one a week, and nobody drank them. Whoever crosses the Hollow Sands stops at the Last Shade, because there is nowhere else to stop. Tonight, the inn’s own well has gone quiet.',
      'Em Sete Poços, a água é contada em copos, e ultimamente a conta não fecha. Três poços secaram, um por semana, e ninguém bebeu. Quem cruza as Areias Ocas para na Última Sombra, porque não há outro lugar onde parar. Esta noite, o poço da estalagem ficou quieto.',
    ),
    summary: say(
      'A dead king drinks an oasis from below, and the only thing that can put him back to sleep was stolen and cut in three. Bandits on rope bridges, a city under the sand, a sphinx who collects stories, a pyramid with traps, and a last fight decided with mirrors and sunlight.',
      'Um rei morto bebe um oásis por baixo da terra, e a única coisa capaz de fazê-lo dormir de novo foi roubada e cortada em três. Bandidos em pontes de corda, uma cidade debaixo da areia, uma esfinge que coleciona histórias, uma pirâmide com armadilhas e uma última luta decidida com espelhos e luz do sol.',
    ),
    coverBiome: 'desert',
    coverSeed: 4207,
    levels: [1, 5],
    players: [3, 5],
    sessions: [7, 10],
    scenes: [
      {
        id: 'caravanserai',
        name: say('The Last Shade', 'A Última Sombra'),
        ...{ columns: 36, rows: 22, gridTone: 'light' },
        revealed: [[0, 0, 26.4, 22]],
        covered: [
          [20.2, 7.7, 4.6, 3.4],
          [17.2, 15.2, 7.6, 3.6],
        ],
        party: [
          [10, 5],
          [12, 4],
          [12, 6],
          [11, 6],
        ],
        tokens: [
          {
            creature: 'commoner',
            name: say('Gaspar Halfcup', 'Gaspar Meio-Copo'),
            look: 'gaspar-halfcup',
            at: [15, 6],
          },
          {
            creature: 'commoner',
            name: say('Cosmo Tun', 'Cosmo Tonel'),
            look: 'cosmo-tun',
            at: [8, 4],
          },
          { creature: 'commoner', name: say('Date seller', 'Vendedora de tâmaras'), at: [6, 4] },
          { creature: 'commoner', name: say('Salt trader', 'Mercador de sal'), at: [6, 6] },
          {
            creature: 'scout',
            name: say('Talia Rope', 'Tália Corda'),
            look: 'talia-rope',
            at: [16, 9],
          },
          {
            creature: 'commoner',
            name: say('Joss Thimble', 'Jonas Dedal'),
            look: 'joss-thimble',
            at: [12, 11],
          },
          { creature: 'commoner', name: say('Cook', 'Cozinheiro'), at: [20, 4] },
          { creature: 'camel', name: say('Duchess', 'Duquesa'), at: [7, 16] },
          { creature: 'camel', at: [11, 16] },
          { creature: 'jackal', at: [12, 20], hidden: true },
          { creature: 'jackal', at: [13, 21], hidden: true },
          { creature: 'jackal', at: [17, 20], hidden: true },
          { creature: 'jackal', at: [18, 21], hidden: true },
          { creature: 'hyena', at: [15, 20], hidden: true },
          { creature: 'hyena', at: [15, 21], hidden: true },
          { creature: 'dust-mephit', at: [15, 10], hidden: true },
          { creature: 'zombie', at: [32, 15] },
          { creature: 'zombie', at: [29, 16] },
        ],
        treasure: [
          { item: 'clay-token', at: [14.75, 5.1], size: 0.5, quantity: 4, hidden: true },
          // What Talia keeps on her table and by the door.
          { item: 'channel-plan', at: [21.7, 11.8], size: 0.5, hidden: true },
          { ...healing(say), at: [22.5, 11.85], size: 0.5, quantity: 2, hidden: true },
          // What the water merchant would rather not show.
          { item: 'cosmos-contract', at: [21.3, 10.25], size: 0.5, hidden: true },
          {
            ...arc(say('Dawn', 'Aurora')),
            name: say('Arc of Dawn', 'Arco da Aurora'),
            at: [23.4, 9.4],
            size: 0.5,
            hidden: true,
          },
          // On those who came down to clean the well, and on the sealed jars.
          { item: 'pouch', at: [29.35, 5.35], size: 0.5, gold: 12 },
          { ...healing(say), at: [29.55, 13.35], size: 0.5, hidden: true },
          { item: 'pouch', at: [32.95, 13.35], size: 0.5, gold: 30, hidden: true },
        ],
      },
      {
        id: 'rope-canyon',
        name: say('The canyon of ropes', 'O cânion das cordas'),
        ...{ columns: 36, rows: 22, gridTone: 'dark' },
        revealed: [[0, 0, 11.4, 22]],
        party: [
          [0, 10],
          [1, 10],
          [0, 11],
          [1, 11],
        ],
        tokens: [
          { creature: 'bandit', name: say('Lookout', 'Vigia'), at: [7, 7] },
          { creature: 'scout', at: [6, 4], hidden: true },
          { creature: 'thug', name: say('Brick', 'Tijolo'), at: [17, 6] },
          { creature: 'bandit', name: say('Cook', 'Cozinheiro'), at: [15, 7] },
          { creature: 'bandit', at: [18, 3] },
          { creature: 'bandit', name: say('Nod', 'Cochilo'), at: [17, 15] },
          {
            creature: 'bandit-captain',
            name: say('Rhea Two-Moons', 'Reia Duas-Luas'),
            look: 'rhea-two-moons',
            at: [33, 4],
          },
          { creature: 'thug', at: [28, 4] },
          { creature: 'thug', at: [28, 6] },
          { creature: 'commoner', name: say('Grandmother', 'Avó'), at: [32, 15] },
          { creature: 'commoner', name: say('Boy', 'Menino'), at: [32, 17] },
          { creature: 'commoner', name: say('Shepherd', 'Pastora'), at: [30, 16] },
          { creature: 'dust-mephit', at: [22, 10], hidden: true },
          { creature: 'dust-mephit', at: [24, 13], hidden: true },
          { creature: 'dust-mephit', at: [22, 18], hidden: true },
          { creature: 'dust-mephit', at: [10, 12], hidden: true },
        ],
        treasure: [
          // The prize of the plank.
          { item: 'rope-of-climbing', at: [18.05, 4.35], size: 0.5 },
          {
            ...{ item: 'chest', at: [16.7, 16.7], gold: 45 },
            inside: [healing(say), { item: 'dice-set' }],
          },
          {
            ...{ item: 'chest', at: [34.1, 6.2], gold: 90, locked: true },
            inside: [
              { ...arc(say('Noon', 'Meio-Dia')), name: say('Arc of Noon', 'Arco do Meio-Dia') },
              { item: 'brooch-of-shielding' },
              healing(say),
            ],
          },
        ],
      },
      {
        id: 'sunken-city',
        name: say('The city under the sand', 'A cidade debaixo da areia'),
        ...{ columns: 36, rows: 24, gridTone: 'dark' },
        revealed: [[0, 0, 13.4, 24]],
        covered: [[4, 3, 7, 4.6]],
        party: [
          [3, 11],
          [4, 11],
          [3, 12],
          [4, 12],
        ],
        tokens: [
          { creature: 'camel', name: say('Duchess', 'Duquesa'), at: [1, 11] },
          {
            creature: 'ghost',
            name: say('Old Farthing', 'Velho Vintém'),
            look: 'farthing-ghost',
            at: [7, 4],
          },
          { creature: 'gnoll', at: [18, 13] },
          { creature: 'gnoll', at: [20, 12] },
          { creature: 'gnoll', at: [21, 14] },
          { creature: 'gnoll', at: [16, 9] },
          { creature: 'giant-hyena', at: [17, 15] },
          { creature: 'giant-scorpion', at: [28, 6], hidden: true },
          { creature: 'specter', at: [25, 18], hidden: true },
          { creature: 'specter', at: [29, 19], hidden: true },
        ],
        treasure: [
          // On the counter, and everything has a price.
          { item: 'goggles-of-night', at: [6.5, 5.65], size: 0.5 },
          { item: 'midnight-tray', at: [7.2, 5.65], size: 0.5 },
          { item: 'necklace-of-adaptation', at: [7.9, 5.65], size: 0.5 },
          // In the house under the roof.
          { item: 'pouch', at: [10.6, 17.2], size: 0.5, gold: 40, hidden: true },
          // What the gnolls took and can’t eat.
          { item: 'pouch', at: [21.65, 12.75], size: 0.5, gold: 65 },
          { ...healing(say), at: [15.15, 10.35], size: 0.5 },
          // Vesk, at the bottom of the pool, and somebody older.
          { item: 'vesks-notebook', at: [26.9, 3.9], size: 0.5, hidden: true },
          {
            ...arc(say('Dusk', 'Ocaso')),
            name: say('Arc of Dusk', 'Arco do Ocaso'),
            at: [27.5, 4.5],
            size: 0.5,
            hidden: true,
          },
          { item: 'boots-of-striding-and-springing', at: [30.35, 2.95], size: 0.5, hidden: true },
          { item: 'pouch', at: [32.45, 20.55], size: 0.5, gold: 50, hidden: true },
        ],
      },
      {
        id: 'observatory',
        name: say('The tower of hours', 'A torre das horas'),
        ...{ columns: 34, rows: 24, gridTone: 'light' },
        revealed: [[0, 0, 8.2, 24]],
        party: [
          [1, 11],
          [2, 11],
          [1, 12],
          [2, 12],
        ],
        tokens: [
          { creature: 'gynosphinx', name: say('Ninth Hour', 'Nona Hora'), at: [5, 11] },
          { creature: 'gargoyle', at: [12, 5], hidden: true },
          { creature: 'gargoyle', at: [19, 18], hidden: true },
          {
            creature: 'will-o-wisp',
            name: say('Reading lamp', 'Lâmpada de leitura'),
            at: [28, 10],
          },
        ],
        treasure: [
          { item: 'spyglass', at: [9.95, 10.4], size: 0.5 },
          { item: 'ilvanes-diary', at: [27.8, 11.6], size: 0.5 },
          { item: 'pearl-of-power', at: [29.4, 13.3], size: 0.5, hidden: true },
          { ...greaterHealing, at: [30.6, 13.7], size: 0.5, hidden: true },
          { item: 'gem-of-brightness', at: [26.95, 13.95], size: 0.5, hidden: true },
          // What the light makes out of the three arcs.
          { item: 'sun-rim', at: [15.5, 11.5], hidden: true },
        ],
      },
      {
        id: 'noon-stair',
        name: say('The Stair of Noon', 'A Escada do Meio-Dia'),
        ...{ columns: 34, rows: 24, gridTone: 'light' },
        revealed: [[1.4, 8.4, 5, 7.2]],
        party: [
          [2, 10],
          [3, 10],
          [2, 13],
          [3, 13],
        ],
        tokens: [
          { creature: 'mummy', at: [14, 9] },
          { creature: 'mummy', at: [19, 14] },
          { creature: 'mimic', at: [20, 21], disguise: 'chest' },
          { creature: 'thirsty-cupbearer', at: [28, 11] },
          { creature: 'skeleton', name: say('Waiter', 'Garçom'), at: [26, 9] },
          { creature: 'skeleton', name: say('Waiter', 'Garçom'), at: [28, 9] },
          { creature: 'skeleton', name: say('Waiter', 'Garçom'), at: [26, 14] },
          { creature: 'skeleton', name: say('Waiter', 'Garçom'), at: [28, 14] },
        ],
        treasure: [
          { item: 'high-noon', at: [16.4, 21.2] },
          {
            ...{ item: 'chest', at: [20, 19], gold: 180 },
            inside: [
              greaterHealing,
              {
                item: 'potion-of-resistance',
                note: say('Necrotic', 'Necrótico'),
                quantity: 2,
              },
            ],
          },
          { item: 'pouch', at: [13.55, 21.85], size: 0.5, gold: 60, hidden: true },
          { ...greaterHealing, at: [30.55, 6.35], size: 0.5, hidden: true },
        ],
      },
      {
        id: 'drained-lake',
        name: say('The drained lake', 'O lago seco'),
        ...{ columns: 36, rows: 24, gridTone: 'light' },
        revealed: [
          [0, 10.2, 7.4, 3.6],
          [7.6, 12, 3.4],
        ],
        party: [
          [2, 11],
          [3, 11],
          [2, 12],
          [3, 12],
        ],
        tokens: [
          { creature: 'king-ozmereth', at: [21, 10] },
          { creature: 'zombie', at: [16, 8], hidden: true },
          { creature: 'zombie', at: [16, 15], hidden: true },
          { creature: 'zombie', at: [27, 7], hidden: true },
          { creature: 'zombie', at: [27, 16], hidden: true },
        ],
        treasure: [
          { item: 'pouch', at: [12.55, 8.75], size: 0.5, gold: 25 },
          {
            ...{ item: 'chest', at: [29.3, 16.7], gold: 600 },
            inside: [greaterHealing, { item: 'ring-of-water-walking' }],
          },
          {
            item: 'decanter-of-endless-water',
            at: [22.65, 13.95],
            size: 0.5,
            hidden: true,
          },
        ],
      },
    ],
    creatures: CREATURES[language],
    items: ITEMS[language],
    characters: PARTY[language],
    pages: pagesOf(PAGES[language], PLACES),
  };
});
