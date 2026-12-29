import { newItem } from '@app/dnd5e';
import { forged } from '../forged.js';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyOwnItem } from '../ready-campaign.js';

/** Whoever takes one reads its text, so it tells only what can be seen. */
export const ITEMS = inEachLanguage<readonly ReadyOwnItem[]>((say, language) => [
  {
    id: 'paper-flower-crown',
    item: {
      ...newItem(),
      name: say('Paper Flower Crown', 'Coroa de Flores de Papel'),
      text: say(
        'Everyone in Smokevale wears one at midsummer. This year they had to be made of paper: old letters, a page of accounts, a love poem.',
        'Todo mundo no Vale da Fumaça usa uma na festa do meio do verão. Este ano tiveram de ser de papel: cartas velhas, uma folha de contas, um poema de amor.',
      ),
    },
  },
  {
    id: 'burnt-drum-skin',
    basedOn: 'parchment',
    item: {
      ...newItem(),
      name: say('Piece of a Drum Skin', 'Pedaço de Couro de Tambor'),
      text: say(
        'Grey, thick, and scorched along one edge. The other edge was cut with shears, in one straight line, by someone who took their time.',
        'Cinzento, grosso e chamuscado de um lado. O outro lado foi cortado com tesoura, em linha reta, por alguém que não tinha pressa.',
      ),
    },
  },
  {
    id: 'casimirs-letter',
    basedOn: 'paper',
    item: {
      ...newItem(),
      name: say('Letter with a Log on the Seal', 'Carta com uma Tora no Selo'),
      text: say(
        '“Bring me nothing of it back. Burn the skin, sink the ring. For every week that the snow lasts, twenty gold pieces and all the wood you can carry. You do not know me. C.”',
        '“Não me tragam nada de volta. Queimem o couro, afundem o aro. Para cada semana que a neve durar, vinte peças de ouro e toda a lenha que conseguirem levar. Vocês não me conhecem. C.”',
      ),
    },
  },
  {
    id: 'thaw-ring',
    basedOn: 'drum',
    item: {
      ...newItem(),
      ...{ weight: 12 },
      name: say('Ring of the Thaw Drum', 'Aro do Tambor do Degelo'),
      text: say(
        'The body of a great drum, of ash wood and black iron, without its skin. Forty small bronze leaves run around it. The snow doesn’t stick to it.',
        'O corpo de um tambor grande, de freixo e ferro preto, sem o couro. Quarenta folhinhas de bronze dão a volta nele. A neve não gruda.',
      ),
    },
  },
  {
    id: 'hildas-notes',
    basedOn: 'book',
    item: {
      ...newItem(),
      ...{ weight: 1 },
      name: say('Hilda’s Workbook', 'Caderno de Hilda'),
      text: say(
        'Orders for nails and horseshoes. Then, in larger letters: “Three strikes, a breath, one strike. Ice is stubborn, not deaf.” On the last page there is a drawing of a troll holding out its own back like a coat, and a price: “one hot supper”.',
        'Encomendas de pregos e ferraduras. Depois, em letras maiores: “Três batidas, um respiro, uma batida. O gelo é teimoso, não é surdo.” Na última página há o desenho de um troll oferecendo o couro das próprias costas, como quem tira um casaco, e um preço: “um jantar quente”.',
      ),
    },
  },
  {
    id: 'hildas-beater',
    basedOn: 'mace',
    item: forged(language, 'weapon-1-2-or-3', 'mace', say('Hilda’s Beater', 'Baqueta de Hilda')),
  },
  {
    id: 'troll-skin',
    item: {
      ...newItem(),
      ...{ weight: 8 },
      name: say('Troll Skin', 'Couro de Troll'),
      text: say(
        'Green, thick as a thumb, still warm. A hole made in it closes while you watch. Keep it away from fire.',
        'Verde, grosso como um polegar, ainda morno. Um furo feito nele se fecha enquanto você olha. Mantenha longe do fogo.',
      ),
    },
  },
  {
    id: 'thaw-drum',
    basedOn: 'drum',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'rare', weight: 20 },
      name: say('Thaw Drum', 'Tambor do Degelo'),
      text: say(
        'It hangs from one shoulder. As an action, you can beat the rhythm of the thaw on it: three strikes, a breath, one strike. All the ice within 60 feet cracks. Until the end of your next turn, creatures in that area that are made of ice or covered in it lose their resistances. Creatures made of ice also take 10 (3d6) thunder damage.\nPeople who hear it feel their fingers again.',
        'Pendura-se em um ombro. Com uma ação, você pode bater nele o ritmo do degelo: três batidas, um respiro, uma batida. Todo o gelo a até 18 m racha. Até o fim do seu próximo turno, as criaturas nessa área que são feitas de gelo ou estão cobertas dele perdem as resistências. As feitas de gelo também sofrem 10 (3d6) de dano de trovão.\nQuem o ouve volta a sentir os dedos.',
      ),
    },
  },
  {
    id: 'giant-soup-spoon',
    item: {
      ...newItem(),
      ...{ weight: 15 },
      name: say('Giant’s Soup Spoon', 'Colher de Sopa de Gigante'),
      text: say(
        'As long as a person and dented on one side. It can be used as a greatclub, a paddle, or a very bad sled.',
        'Do tamanho de uma pessoa e amassada de um lado. Serve de clava grande, de remo ou de um trenó muito ruim.',
      ),
    },
  },
  {
    id: 'winter-horn',
    basedOn: 'horn',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'very-rare', weight: 8 },
      name: say('Winter Horn', 'Trompa do Inverno'),
      text: say(
        'The horn of a beast nobody has seen, bound with gold, with frost on the mouthpiece. Blown at dusk, it brings snow to everything within ten miles until the next dusk. Under the frost there are words in an old tongue: “One night in the year. No more.”',
        'O chifre de um bicho que ninguém viu, com anéis de ouro e geada no bocal. Soprada ao anoitecer, traz neve a tudo em um raio de 16 km até o anoitecer seguinte. Debaixo da geada há palavras em uma língua antiga: “Uma noite por ano. Não mais.”',
      ),
    },
  },
]);
