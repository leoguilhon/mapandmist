import { newItem } from '@app/dnd5e';
import { forged } from '../forged.js';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyOwnItem } from '../ready-campaign.js';

/** Whoever takes one reads its text, so it tells only what can be seen. */
export const ITEMS = inEachLanguage<readonly ReadyOwnItem[]>((say, language) => [
  {
    id: 'tithe-coin',
    item: {
      ...newItem(),
      ...{ cost: 200, weight: 0.05 },
      name: say('Tithe Coin', 'Moeda do Dízimo'),
      text: say(
        'Old gold, cold and always a little wet. On one side there is a ship; on the other, ten strokes, with one of them crossed out.',
        'Ouro velho, frio e sempre um pouco molhado. De um lado há um navio; do outro, dez riscos, com um deles cortado.',
      ),
    },
  },
  {
    id: 'divers-notebook',
    basedOn: 'book',
    item: {
      ...newItem(),
      ...{ weight: 1 },
      name: say('The Diver’s Notebook', 'Caderno do Mergulhador'),
      text: say(
        'Waxed paper, in capitals. “THIRD DIVE. SHIP WHOLE. MAN NAILED TO THE MAST WITH A HARPOON, LINE TIED TO A DEAD WOMAN’S WRIST. HER HAND WAS STILL CLOSED. TOOK THE IRON OUT TO SELL. HE OPENED HIS EYES. DROPPED EVERYTHING. THE CURRENT TOOK HER EAST, IRON AND ALL.”',
        'Papel encerado, em letras de forma. “TERCEIRO MERGULHO. NAVIO INTEIRO. HOMEM PREGADO NO MASTRO COM UM ARPÃO, A LINHA NO PULSO DE UMA MULHER MORTA. A MÃO DELA AINDA FECHADA. TIREI O FERRO PARA VENDER. ELE ABRIU OS OLHOS. LARGUEI TUDO. A CORRENTE LEVOU A MULHER PARA LESTE, COM FERRO E TUDO.”',
      ),
    },
  },
  {
    id: 'smugglers-ledger',
    basedOn: 'book',
    item: {
      ...newItem(),
      ...{ weight: 2 },
      name: say('Silas Finch’s Ledger', 'Livro-Caixa de Silas Tordo'),
      text: say(
        'Neat columns. One of them has nine dates, each a new moon, each with the name of a ship and the words “lamp lit, paid in old gold”. On the last page: “Map of B.’s island, sold to R. Nan. She thinks it is about gold.”',
        'Colunas caprichadas. Uma delas tem nove datas, todas de lua nova, cada uma com o nome de um navio e as palavras “lanterna acesa, pago em ouro velho”. Na última página: “Mapa da ilha de B., vendido a Nana R. Ela acha que é por causa do ouro.”',
      ),
    },
  },
  {
    id: 'green-lamp',
    basedOn: 'hooded-lantern',
    item: {
      ...newItem(),
      ...{ cost: 500, weight: 2 },
      name: say('Green Lamp', 'Lanterna Verde'),
      text: say(
        'A ship’s lantern with thick green glass, seen for miles. The glass has been polished more often than the brass.',
        'Uma lanterna de navio com vidro verde grosso, que se vê a quilômetros. Alguém poliu mais o vidro do que o latão.',
      ),
    },
  },
  {
    id: 'blacktide-map',
    basedOn: 'map-case',
    item: {
      ...newItem(),
      ...{ weight: 0.5 },
      name: say('Blacktide’s Map', 'Mapa do Maré-Negra'),
      text: say(
        'An island with a lagoon, a pointed rock, and a cross. In the corner: “Where the shadow drinks, when the sun goes home.” Someone has dug at the cross in red ink, five times, and written a rude word beside each one.',
        'Uma ilha com uma lagoa, uma pedra pontuda e uma cruz. No canto: “Onde a sombra bebe, quando o sol vai para casa.” Alguém marcou cinco buracos em volta da cruz, em tinta vermelha, com um palavrão ao lado de cada um.',
      ),
    },
  },
  {
    id: 'blacktide-log',
    basedOn: 'book',
    item: {
      ...newItem(),
      ...{ weight: 3 },
      name: say('Log of The Tithe', 'Diário de bordo do Dízimo'),
      text: say(
        'The last page: “The healers give me until spring. In the house of the shells I have found someone who will take a better offer. Thirty hands, given on the water, and I need never die. They will drink my health and sleep. All but Hale, who does not drink. I shall have to speak with Hale.”',
        'A última página: “Os curandeiros me dão até a primavera. Na casa das conchas encontrei quem aceite proposta melhor. Trinta almas, entregues sobre a água, e não preciso morrer nunca. Vão beber à minha saúde e dormir. Todos menos Valente, que não bebe. Vou ter que falar com Valente.”',
      ),
    },
  },
  {
    id: 'blacktide-jewels',
    basedOn: 'periapt-of-health',
    item: {
      ...newItem(),
      ...{ cost: 60_000, weight: 1 },
      name: say('Jewels in a Sock', 'Joias em uma Meia'),
      text: say(
        'Rings, earrings, and a small crown, kept in a long woollen sock. The sock has been darned with great care.',
        'Anéis, brincos e uma coroa pequena, guardados em uma meia comprida de lã. A meia foi cerzida com muito capricho.',
      ),
    },
  },
  {
    id: 'breath-pearl',
    basedOn: 'pearl-of-power',
    item: {
      ...newItem(),
      rarity: 'uncommon',
      ...{ cost: 25_000, weight: 0 },
      name: say('Breath Pearl', 'Pérola do Fôlego'),
      text: say(
        'A sea-green pearl that hums. Kept under the tongue, it lets you breathe and speak under water, and gives you a swimming speed equal to your walking speed. It works until it is taken out of the mouth, and as many times as you like. It tastes of oysters.',
        'Uma pérola verde-mar que zumbe. Debaixo da língua, ela deixa você respirar e falar dentro d’água e dá um deslocamento de natação igual ao de caminhada. Funciona até ser tirada da boca, e quantas vezes você quiser. Tem gosto de ostra.',
      ),
    },
  },
  {
    id: 'merfolk-conch',
    item: {
      ...newItem(),
      ...{ cost: 5000, weight: 4 },
      name: say('Conch of Lower Haven', 'Búzio de Porto de Baixo'),
      text: say(
        'A great spiral shell with a silver mouthpiece, worn thin by many hands. Even lying still, it sounds like people talking in the next room.',
        'Uma grande concha em espiral com bocal de prata, gasto por muitas mãos. Mesmo parada, parece gente conversando no quarto ao lado.',
      ),
    },
  },
  {
    id: 'hester-harpoon',
    item: {
      ...forged(language, 'weapon-1-2-or-3', 'javelin', say('Hester’s Harpoon', 'Arpão de Ester')),
      text: say(
        'You have a +1 bonus to attack and damage rolls made with this magic weapon. It is black iron on an ash shaft, without a speck of rust, with 60 feet of pale line that never tangles. The name H. HALE is burned into the wood. It is heavier than it looks when nobody holds the other end.',
        'Você tem um bônus de +1 nas jogadas de ataque e de dano feitas com esta arma mágica. É de ferro preto em um cabo de freixo, sem uma mancha de ferrugem, com 18 m de linha clara que nunca embaraça. O nome E. VALENTE está gravado a fogo na madeira. Pesa mais do que parece quando ninguém segura a outra ponta.',
      ),
    },
  },
  {
    id: 'tithe-jewels',
    basedOn: 'gem-of-brightness',
    item: {
      ...newItem(),
      ...{ cost: 90_000, weight: 2 },
      name: say('Nine Ships’ Worth', 'O Valor de Nove Navios'),
      text: say(
        'Wedding rings, captains’ medals, a christening spoon, and a bag of loose stones. Most of it has a name on it.',
        'Alianças, medalhas de capitão, uma colher de batizado e um saco de pedras soltas. Quase tudo tem um nome gravado.',
      ),
    },
  },
]);
