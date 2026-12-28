import { newItem } from '@app/dnd5e';
import { forged } from '../forged.js';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyOwnItem } from '../ready-campaign.js';

/** Whoever takes one reads its text, so it tells only what can be seen. */
export const ITEMS = inEachLanguage<readonly ReadyOwnItem[]>((say, language) => [
  {
    id: 'red-scale',
    item: {
      ...newItem(),
      ...{ weight: 0.25 },
      name: say('Red Scale', 'Escama Vermelha'),
      text: say(
        'As big as a hand and tied to a cord, for someone to wear around the neck. It is warm to the touch, and it doesn’t cool down.',
        'Do tamanho de uma mão e presa a um cordão, para alguém usar no pescoço. É morna ao toque, e não esfria.',
      ),
    },
  },
  {
    id: 'old-boot',
    item: {
      ...newItem(),
      ...{ weight: 1 },
      name: say('Old Boot', 'Bota Velha'),
      text: say(
        'Only the left one. It smells of goblin.',
        'Só o pé esquerdo. Tem cheiro de goblin.',
      ),
    },
  },
  {
    id: 'silver-mirror',
    basedOn: 'steel-mirror',
    item: {
      ...newItem(),
      ...{ cost: 2500, weight: 0.25 },
      name: say('Small Silver Mirror', 'Espelhinho de Prata'),
      text: say(
        'A hand mirror with flowers on the handle. A goblin has been making faces at it.',
        'Um espelho de mão com flores no cabo. Um goblin andou fazendo caretas nele.',
      ),
    },
  },
  {
    id: 'wedding-dress',
    item: {
      ...newItem(),
      ...{ weight: 3 },
      name: say('Wedding Dress', 'Vestido de Noiva'),
      text: say(
        'White, embroidered by hand, and used as a blanket for a week. Nothing that a good wash won’t fix.',
        'Branco, bordado à mão e usado como cobertor por uma semana. Nada que uma boa lavada não resolva.',
      ),
    },
  },
  {
    id: 'mountain-map',
    basedOn: 'map-case',
    item: {
      ...newItem(),
      name: say('Map of Mount Ash', 'Mapa do Monte Cinza'),
      text: say(
        'Drawn on hide by someone in a hurry. The old dwarven gate and the crater are marked in charcoal, with a road between them.',
        'Desenhado em couro por alguém com pressa. O velho portão dos anões e a cratera estão marcados a carvão, com uma estrada entre os dois.',
      ),
    },
  },
  {
    id: 'robbers-page',
    basedOn: 'parchment',
    item: {
      ...newItem(),
      name: say('The Tomb Robber’s Page', 'Página do Ladrão de Túmulos'),
      text: say(
        '“The squire walks at night. He isn’t looking for gold. He is looking for someone to forgive him.”',
        '“O escudeiro anda de noite. Não procura ouro. Procura alguém que o perdoe.”',
      ),
    },
  },
  {
    id: 'aldrics-sword',
    basedOn: 'dragon-slayer',
    item: forged(
      language,
      'dragon-slayer',
      'longsword',
      say('Sir Aldric’s Sword', 'Espada de Dom Aldric'),
    ),
  },
  {
    id: 'three-oaks-shield',
    basedOn: 'shield-1-2-or-3',
    item: forged(
      language,
      'shield-1-2-or-3',
      'shield',
      say('Shield of the Three Oaks', 'Escudo dos Três Carvalhos'),
    ),
  },
  {
    id: 'tribute-silver',
    item: {
      ...newItem(),
      ...{ cost: 20_000, weight: 10 },
      name: say('Silver of the Tribute', 'Prataria do Tributo'),
      text: say(
        'Plates, candlesticks, and cups from a dozen villages. Some still have a family’s name on them.',
        'Pratos, castiçais e taças de uma dúzia de vilas. Alguns ainda têm o nome de uma família.',
      ),
    },
  },
  {
    id: 'hoard-jewels',
    basedOn: 'elemental-gem',
    item: {
      ...newItem(),
      ...{ cost: 100_000, weight: 1 },
      name: say('Jewels of the Hoard', 'Joias do Tesouro'),
      text: say(
        'Rings, brooches, and loose stones, still warm from who was sleeping on them.',
        'Anéis, broches e pedras soltas, ainda quentes de quem dormia em cima deles.',
      ),
    },
  },
  {
    id: 'chapel-bell',
    basedOn: 'bell',
    item: {
      ...newItem(),
      ...{ weight: 70 },
      name: say('Bell of the Threeoaks Chapel', 'Sino da Capela de Três Carvalhos'),
      text: say(
        'Bronze, black with smoke, with three oaks around the rim. It still rings true.',
        'De bronze, preto de fumaça, com três carvalhos em volta da borda. Ainda soa afinado.',
      ),
    },
  },
]);
