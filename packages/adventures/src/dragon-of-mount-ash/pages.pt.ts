import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { PageId } from './pages.en.js';

const BEFORE = 'Antes de jogar';
const INN = '1. O Javali Dourado';
const GOBLINS = '2. Goblins na mata';
const CRYPT = '3. A cripta do cavaleiro';
const GATE = '4. O portão dos orcs';
const DRAGON = '5. O dragão';

export const PAGES: Readonly<Record<PageId, PageText>> = {
  story: {
    chapter: BEFORE,
    title: 'A história em uma página',
    text: prose`
      Há trinta anos, um jovem dragão vermelho desceu do **Monte Cinza** e queimou metade de **Três Carvalhos**. Um cavaleiro, **Dom Aldric**, subiu atrás dele com uma espada feita para matar dragões. Abriu uma ferida debaixo da asa esquerda da fera e a empurrou de volta para dentro da montanha, mas morreu das queimaduras no caminho de casa. A vila o enterrou nas colinas, com espada e tudo, e tentou esquecer.

      O dragão não esqueceu. **Asa-de-Brasa** dormiu, cresceu e acordou nesta primavera, com uma asa que ainda dói e uma montanha de ouro que parece pequena demais.

      Agora ele manda os outros fazerem o trabalho. Um chefe orc, **Urgat Punho-de-Pedra**, tomou o velho portão dos anões na estrada da montanha e junta ali o tributo do dragão. Um bando de goblins, comandado por um “rei”, **Grolk**, rouba as carroças na mata e manda a sua parte lá para cima.

      Três Carvalhos acaba de receber o seu recado: **todo o ouro até a lua cheia, ou fogo**. Faltam dez dias, e ninguém na vila sabe lutar.

      ## O caminho dos heróis
      - Eles se conhecem na taverna, limpam o porão e ouvem o recado do dragão.
      - Libertam os prisioneiros dos goblins e descobrem quem está por trás de tudo.
      - Tiram a espada de Dom Aldric do túmulo.
      - Tomam o portão dos orcs, a única subida.
      - Enfrentam Asa-de-Brasa em cima do ouro dele.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Como conduzir a campanha',
    text: prose`
      Foi feita para **quatro personagens, do 1º ao 5º nível**, e leva de seis a nove sessões. Cada capítulo tem um mapa, menos os trechos de estrada entre eles.

      ## Preparação
      - Em **Personagens** há quatro prontos para jogar. Para entregar um, abra a ficha, escolha editar e indique a pessoa em “De quem é”.
      - Em **Mapas** estão os cinco mapas, com os monstros e os tesouros no lugar. A névoa cobre o que ainda não foi explorado: revele cada sala quando o grupo chegar. Quem estiver ao lado de algo pode pegar, com as moedas que houver. O grupo abre os baús que alcançar e vê de uma vez o que há dentro. O que está com alguém ou guardado está oculto: revele quando acharem.
      - Os pinos com número abrem estas páginas. Só você os vê.

      ## Subir de nível
      Não conte pontos de experiência. Todos sobem de nível:
      - quando chegam à caverna dos goblins (2º);
      - quando voltam de lá (3º);
      - quando saem da cripta com a espada (4º);
      - quando tomam o portão dos orcs (5º).

      ## Mais ou menos gente
      - Com três, tire um monstro comum de cada luta e dê 100 pontos de vida a Asa-de-Brasa.
      - Com cinco, acrescente um, e dê 150 pontos de vida a Asa-de-Brasa.

      ## Descansos
      Cada capítulo é mais ou menos um dia de aventura: um descanso curto no meio e um longo no fim. A vila é sempre um lugar seguro, e a lua cheia só chega quando a história precisar.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Quem é quem',
    text: prose`
      ## Em Três Carvalhos
      - **Berta Caneca-Cheia**, a taverneira. Voz alta, coração grande, contas exatas. Conhece todo mundo e escuta tudo.
      - **Bruno Forja**, o ferreiro. Era menino quando o dragão veio e ainda tem a queimadura no braço. Quer ir com o grupo e tem medo de querer.
      - **Irmã Helena**, que cuida da capela. Tem setenta anos e lavou ela mesma o corpo de Dom Aldric. Guarda o segredo dele há trinta.
      - **Edmar Junco**, o prefeito. Um homem bom em um cargo que ficou grande demais. Já está juntando o ouro para pagar.
      - **Tobias Rolha**, mercador de vinho. Fala muito, paga o que deve. Está com os goblins.

      ## Do outro lado
      - **Grolk Primeiro**, Rei da Mata. Um goblin com uma coroa de colheres e um bugbear de guarda-costas. Vaidoso, cruel e com pavor do dragão.
      - **Pulga**, um goblin de quem os outros riem. Preferia estar em qualquer outro lugar.
      - **Urgat Punho-de-Pedra**, chefe dos orcs. Serve ao dragão porque viu o que ele fez com o chefe anterior.
      - **Asa-de-Brasa**, o jovem dragão vermelho. Vaidoso, ganancioso e ainda com dor. Fala antes de morder, porque adora se ouvir.
    `,
  },
  tavern: {
    chapter: INN,
    title: '1. Uma noite na taverna',
    text: prose`
      > Chove na estrada, mas dentro do Javali Dourado há fogo, cheiro de ensopado e alguém tocando rabeca muito mal. Todas as mesas estão ocupadas. A taverneira, uma mulher larga com quatro canecas em cada mão, aponta com o queixo a última que sobrou. “Vocês aí vão ter que dividir. Ninguém nunca morreu de fazer amigos.”

      Os personagens são desconhecidos na mesma mesa, ou velhos companheiros que pararam para dormir. Deixe cada pessoa contar como é o seu, e o que ele fazia na estrada.

      ## O que pode acontecer
      - Um lavrador desafia alguém para uma queda de braço: Força (Atletismo) contra a dele, com bônus de +3. Quem perde paga uma rodada.
      - A corda da rabeca arrebenta, e o músico pergunta se mais alguém sabe tocar.
      - [[Plebeu|Bruno]] bebe sozinho e olha para toda espada que vê. Pergunta quanto ela pesa.
      - Berta cobra 5 pp pela cama, e o primeiro prato de ensopado é por conta dela.

      Quando a conversa esfriar, vem um grito da despensa. Um menino sai correndo, branco como farinha: “Ratos! No porão! Dos **grandes**!”

      Berta olha para as únicas pessoas armadas do salão. Oferece **5 po para cada um** e uma semana de cama. Siga para [[2. Ratos no porão]].
    `,
  },
  rumors: {
    chapter: INN,
    title: 'Conversa de mesa',
    text: prose`
      Quem perguntar por aí, ou pagar uma bebida para alguém, ouve uma destas.

      - “Tobias Rolha devia ter chegado há dois dias com o vinho. Ele nunca se atrasa. Não quando tem dinheiro no meio.”
      - “Tem goblin na mata de novo. Levaram a minha cabra. Deixaram o sino.”
      - “A montanha está soltando fumaça. Minha avó dizia que ela só faz isso quando **ele** está acordado.” O velho não diz quem é ele.
      - “Pergunte do cavaleiro à Irmã Helena. Ela não vai contar. Mas olhe para a cara dela.”
      - “Orcs na estrada alta. Meu primo viu, levando baús para **cima**. Quem leva ouro para cima de uma montanha?”
      - “O prefeito está indo de porta em porta. Pergunta o que a gente tem e anota. Ninguém sabe por quê.”

      É tudo verdade. Edmar, o prefeito, recebeu um aviso há uma semana e está calado para ninguém entrar em pânico.
    `,
  },
  cellar: {
    chapter: INN,
    title: '2. Ratos no porão',
    text: prose`
      > A escada range até o cheiro de cerveja e pelo molhado. Há barris ao longo da parede, e um deles foi roído até abrir. Alguma coisa arranha no escuro, para, e arranha de novo, mais perto.

      Quatro [[Rato gigante|ratos gigantes]]: um aqui, entre os barris, e três na sala do fundo, comendo farinha. Revele a primeira sala, depois a segunda.

      ## A luta
      É a primeira, então mantenha leve. Os ratos vão em quem estiver sozinho ou carregando comida. Quando sobrar só um, ele foge pelo buraco.

      - Dá para rolar um barril pelo corredor: Força CD 12, e cada criatura no caminho faz uma salvaguarda de Destreza CD 12 ou cai no chão.
      - Os ratos têm medo de fogo. Uma tocha sacudida com uma ação dá a eles desvantagem no próximo ataque contra aquela pessoa.

      ## O buraco na parede
      > Atrás dos sacos, a parede foi quebrada **pelo lado de fora**. O túnel é baixo e recém-cavado, e há pegadas na lama, pequenas e descalças. Muitas.

      - Sabedoria (Sobrevivência) CD 10: goblins, quatro ou cinco, que vêm e vão toda noite. A cerveja que falta na conta da Berta não é culpa dos ratos.
      - O túnel sai atrás da taverna, e os rastros vão para a mata. Com a chuva, somem em poucos minutos.
      - No chão há uma **[[Escama Vermelha|escama vermelha]] do tamanho de uma mão**, em um cordão, morna ao toque. Um goblin deixou cair.

      Quando o grupo subir com a notícia, a porta da taverna se abre. Siga para [[O recado do dragão]].
    `,
  },
  message: {
    chapter: INN,
    title: 'O recado do dragão',
    text: prose`
      > A porta se escancara e a chuva entra. Lá fora está uma mula encharcada, ainda presa a meia carroça. Não há ninguém nas rédeas. Uma flecha está cravada no assento, e dela pende uma tira de couro com letras marcadas a fogo.

      > “TODO O OURO DE TRÊS CARVALHOS. NO PORTÃO VELHO, ATÉ A LUA CHEIA. OU EU VOU BUSCAR.” Embaixo, no lugar do nome, há a marca de uma garra, comprida como um antebraço.

      É a carroça de Tobias Rolha. Edmar, o prefeito, se senta devagar e conta a verdade: este é o segundo recado. Ele juntou 312 peças de ouro, umas colheres e uma aliança. Não basta. Nunca bastaria.

      Todos falam ao mesmo tempo. **Bruno** pergunta quem vai atrás de Tobias. Ninguém responde, e as pessoas começam a olhar para a mesa dos personagens.

      ## O que oferecem a eles
      - A vila tem pouco: **100 po** para o grupo se Tobias e os outros levados na estrada voltarem vivos.
      - Bruno conserta armas e armaduras de graça. Berta dá a cada um uma [[Poção de Cura]] que está debaixo do balcão desde o tempo do pai dela. Elas estão ocultas sobre o balcão do mapa.
      - Irmã Helena segura a escama vermelha por muito tempo e não diz nada. Ela fala quando voltarem: veja [[A história de Dom Aldric]].

      A mula sabe voltar ao lugar onde a carroça foi atacada. Siga para [[Emboscada na estrada]].
    `,
  },
  ambush: {
    chapter: GOBLINS,
    title: 'Emboscada na estrada',
    text: prose`
      > A outra metade da carroça está na beira da estrada, sem mais nada dentro. No meio do caminho, porém, três barris de vinho estão em pé, em uma fila perfeita, sem um arranhão, como se alguém os tivesse deixado de presente. A mula para e não dá mais um passo. Um dos barris espirra.

      Há um [[Goblin|goblin]] dentro de cada barril. O truque já funcionou quatro vezes este mês. Esta cena não tem mapa: descreva, ou desenhe uma estrada em um mapa vazio.

      - Quem for olhar sem desconfiar é surpreendido quando as tampas voam.
      - Quem pensar em rolar, tombar ou pregar um barril consegue com um teste de Força CD 10, e aquele goblin está fora da luta, reclamando muito alto.
      - O último em pé se rende. Em troca da vida, conta tudo: a caverna, o riacho, os prisioneiros e “Sua Majestade, que tem um guarda-costas do tamanho de uma porta”.

      ## O rastro
      Sem prisioneiro, basta Sabedoria (Sobrevivência) CD 10: eles arrastaram uma carroça inteira de barris. Se falhar, o grupo chega do mesmo jeito, mas de noite e cansado, e os goblins da entrada da caverna não podem ser surpreendidos.

      ## Na carroça
      Debaixo do assento, onde goblin não olha: o livro de contas de Tobias, 15 po e uma garrafa de vinho muito bom.

      Depois de uma hora de caminhada ao longo de um riacho, eles veem a fumaça. **Todos chegam ao 2º nível.** Mostre o mapa da caverna e siga para [[3. A boca da caverna]].
    `,
  },
  mouth: {
    chapter: GOBLINS,
    title: '3. A boca da caverna',
    text: prose`
      > O riacho sai de dentro de um morro, por uma abertura com pedras empilhadas dos dois lados. Dois goblins montam guarda, se é que se pode chamar assim: um joga pedrinhas no outro. Lá de dentro vem um cheiro de fumaça, palha molhada e vinho derramado e, de vez em quando, um berro de cabra.

      Dois [[Goblin|goblins]] na entrada. Na caverna ao sul, atrás de uma cerca, estão os bichos roubados dos sítios: quatro galinhas e uma [[Cabra|cabra]] muito ofendida.

      ## Jeitos de entrar
      - **Em silêncio**: Destreza (Furtividade) CD 11 para cada um, graças ao barulho da água. Os guardas estão entediados.
      - **Com um truque**: eles esperam mais vinho. Quem subir o riacho rolando um barril e falando alto chama a atenção dos dois com Carisma (Enganação) CD 12.
      - **À força**: se a luta passar da segunda rodada, um deles corre para avisar [[4. O acampamento goblin]].

      ## A cabra
      Ela berra para todo desconhecido, e os goblins aprenderam a prestar atenção. Algo de comer, ou um teste de Sabedoria (Lidar com Animais) CD 12, a deixa quieta. Se não, o [[4. O acampamento goblin|acampamento]] está acordado quando o grupo chegar.

      Solta, ela investe contra o primeiro goblin que vir. Faz uma semana que espera por isso.

      O riacho é raso. Andar por ele custa o dobro, e encobre passos e cheiro.
    `,
  },
  camp: {
    chapter: GOBLINS,
    title: '4. O acampamento goblin',
    text: prose`
      > A caverna se abre em volta de uma fogueira grande. Barris com a marca do Javali Dourado estão empilhados na parede, junto de caixotes, sacos e um vestido de noiva que alguém anda usando de cobertor. Os goblins discutem de quem é a vez de cozinhar.

      Quatro [[Goblin|goblins]]. Dois estão junto do fogo e dois dormem, a não ser que tenha havido alarme.

      ## O lugar
      - Uma ponte de tábuas cruza o riacho. Dá para arrancá-la com uma ação.
      - Os barris estão cheios de cerveja roubada. Goblins que beberam a tarde toda têm desvantagem nos testes de Sabedoria (Percepção).
      - Chutar a fogueira: cada criatura a até 1,5 m faz uma salvaguarda de Destreza CD 12 ou sofre 3 (1d6) de dano de fogo, e a caverna fica escura.

      Quando dois goblins caírem, os outros correm para a [[6. A corte do Rei Grolk|sala do trono]], gritando pelo rei.

      ## O que foi roubado
      A cerveja e o vinho (Berta dá 20 po por eles), 34 po dentro de uma [[Bota Velha|bota]] e um [[Espelhinho de Prata|espelhinho de prata]] que vale 25 po. O [[Vestido de Noiva|vestido]] é da filha do prefeito, que se casa daqui a um mês.

      ## Saídas
      - Ao sul, uma passagem desce até as [[5. As jaulas|jaulas]].
      - A leste, a “sala do trono”.
    `,
  },
  cages: {
    chapter: GOBLINS,
    title: '5. As jaulas',
    text: prose`
      > Grades de ferro fecham o fundo da caverna. Em uma jaula, um homem redondo de casaco de veludo estragado explica o preço do vinho para ninguém. Na outra está um goblin muito pequeno, abraçado aos joelhos. O carcereiro dorme em um banquinho, com as chaves no cinto e a boca aberta.

      Um [[Goblin|goblin]] de guarda, dormindo. Para pegar as chaves: Destreza (Prestidigitação) CD 12.

      **Tobias Rolha** tem hematomas e uma opinião sobre tudo. Viu os goblins mandarem um baú “lá para o portão” toda semana, e ouviu Grolk dizer que “o Vermelhão conta tudo pessoalmente”. Dois lavradores que foram presos com ele também foram mandados para cima, para trabalhar para os orcs.

      **Pulga** está preso porque deixou um prisioneiro beber água. Se forem gentis com ele, conta que:
      - O perigoso não é o rei. É o guarda-costas, **Tranco**. E Tranco não recebe desde o inverno.
      - Há uma passagem por trás, daqui até a [[6. A corte do Rei Grolk|sala do trono]]. Quem vai por ela chega pelas **costas** dele.
      - A capa que ele usa é mágica. Era para o dragão, e ninguém teve coragem de contar a ele.

      Pulga pode ir embora livre, ir para a vila (Berta o põe para lavar canecas, e ele fica feliz) ou seguir o grupo. Ele não luta, mas se esconde muito bem.
    `,
  },
  grolk: {
    chapter: GOBLINS,
    title: '6. A corte do Rei Grolk',
    text: prose`
      > Um tapete roxo, uma cama de verdade e um trono feito de meio barril e uma almofada de veludo. Nele se senta um goblin com uma capa de pele três números maior que ele e uma coroa de colheres tortas. Ao lado, uma coisa enorme e peluda limpa as unhas com uma faca. “Ajoelhem”, diz o goblin. “Ou o Tranco ajuda vocês a ajoelhar.”

      [[Rei Grolk]], o guarda-costas **Tranco**, que é um [[Bugbear|bugbear]], e um [[Goblin|goblin]] que segura a capa.

      ## A luta
      - Grolk dá ordens de trás do trono e deixa os outros lutarem.
      - Tranco bate forte. Mas, se alguém oferecer **25 po** a ele, ou só perguntar quando foi que recebeu pela última vez, ele se senta para pensar por uma rodada. Com um teste de Carisma (Persuasão) CD 13, vai para casa.
      - Quando fica sozinho, o rei tira a coroa e a oferece em troca da vida, junto com o que sabe.

      ## O que ele sabe
      “É um dragão, tá bom? Um **dragão**. Vermelho. Eu mando o baú para o Urgat, no portão velho, e o Urgat manda lá para cima. Se eu não mando, ele me come. Se vocês subirem, ele come vocês. Isso é política. Ele está com uma asa ruim e um humor pior ainda, e nada do que vocês têm aí vai nem arranhar.”

      ## Tesouro
      - No baú: 85 po, uma [[Poção de Cura]] e um **[[Mapa do Monte Cinza|mapa da montanha]]**, com o portão e a cratera marcados a carvão.
      - A capa de pele nos ombros dele é um [[Manto da Proteção]]. Devia ter ido para cima, e não foi.

      Na vila há festa, e Tobias conta a história com o dobro de goblins. **Todos chegam ao 3º nível.** Tarde da noite, Irmã Helena vem até a mesa deles. Siga para [[A história de Dom Aldric]].
    `,
  },
  legend: {
    chapter: CRYPT,
    title: 'A história de Dom Aldric',
    text: prose`
      > A velha freira se senta sem pedir licença e põe a escama vermelha na mesa. “Eu tinha quarenta anos quando isto caiu na minha capela”, diz. “Sei de quem é. E sei o que o feriu.”

      ## O que ela conta
      - O dragão se chama **Asa-de-Brasa**. Há trinta anos já era do tamanho de uma carroça com cavalo e tudo.
      - A espada de Dom Aldric foi forjada para matar dragões. Abriu debaixo da asa esquerda uma ferida que **nunca fechou**. Ela ouviu a fera gritar daqui.
      - Ele morreu nos braços dela. Pediu para ser enterrado com a espada e que ninguém soubesse, para que nenhum tolo subisse a montanha e morresse com ela na mão.
      - Os seis companheiros foram enterrados com ele. O mais novo, o escudeiro **Edric**, tinha fugido do dragão. Enforcou-se na semana seguinte. Ela o enterrou lá também, por pena, e desde então se pergunta se fez mal.

      “Fiquei calada para salvar vidas”, ela diz. “Acho que agora tenho de falar pelo mesmo motivo.”

      ## O que ela entrega
      A chave da cripta, dois frascos de [[Água Benta (frasco)|água benta]] e o que está escrito acima das estátuas, que ela sabe de cor: “**Primeiro ouvimos. Depois falamos. Só então golpeamos.**” É o que abre [[8. As três estátuas]]. Os frascos estão ocultos na mesa do grupo, no mapa da taverna.

      A cripta fica a meio dia dali, nas colinas verdes. Mostre o mapa e siga para [[7. O salão dos mortos]].
    `,
  },
  dead: {
    chapter: CRYPT,
    title: '7. O salão dos mortos',
    text: prose`
      > A chave gira como se tivesse sido azeitada ontem. Depois da escada, tochas se acendem sozinhas, uma a uma, com uma chama azul que não esquenta. O salão tem cinco caixões de pedra. A tampa de três deles está no chão. Alguém de armadura enferrujada se vira, bem devagar, para ver quem entrou.

      Três [[Esqueleto|esqueletos]] e dois [[Zumbi|zumbis]] com as cores de Dom Aldric. São os companheiros dele, e não descansam porque quem devia guardá-los já não é o que era.

      ## A luta
      - Os esqueletos atiram primeiro e se protegem atrás dos pilares. Os zumbis andam em linha reta.
      - Quem disser em voz alta o nome de Dom Aldric, ou mostrar o símbolo sagrado da capela, faz um esqueleto hesitar e perder o turno. Funciona uma vez.

      ## Saídas
      - Norte, uma porta de madeira: [[8. As três estátuas]].
      - Sul, uma porta inchada que cheira a terra: [[9. A sala dos ossos]].
      - Leste, duas folhas de pedra cinzenta, sem maçaneta nem fechadura. Só se abrem pela sala das estátuas. Forçá-las pede um teste de Força CD 22 e acorda tudo o que há aqui.

      Nos caixões fechados estão dois companheiros que descansam em paz, com 40 po em moedas antigas. Quem pegar leva um olhar frio da Irmã Helena, que vai saber.
    `,
  },
  kings: {
    chapter: CRYPT,
    title: '8. As três estátuas',
    text: prose`
      > Três cavaleiros de pedra estão lado a lado. O primeiro tem a mão atrás da orelha. O segundo está de boca aberta. O terceiro ergue uma espada. Na frente de cada um há uma placa redonda no chão, gasta pelo uso. Acima deles, em letras cheias de musgo: “Primeiro ouvimos. Depois falamos. Só então golpeamos.”

      As placas devem ser pisadas em ordem: **a orelha, a boca, a espada**. A porta de pedra do [[10. O túmulo de Dom Aldric|túmulo]] se abre com um estrondo.

      ## Se errarem
      Dardos saem das paredes dos lados. Cada criatura na sala faz uma salvaguarda de Destreza CD 13 e sofre 7 (2d6) de dano perfurante se falhar, ou metade se passar. Depois as placas sobem de novo, e dá para continuar tentando.

      ## Pistas
      - O musgo sai com a mão. Se ninguém conseguir ler, Irmã Helena já disse as palavras a eles.
      - Inteligência (Investigação) CD 12 encontra os furos nas paredes antes de alguém pisar em qualquer coisa.
      - A primeira estátua está mesmo ouvindo: toda pergunta cochichada na orelha dela recebe um “sim” ou um “não” bem baixinho, uma vez por pessoa. Ela só sabe o que aconteceu na cripta.
    `,
  },
  charnel: {
    chapter: CRYPT,
    title: '9. A sala dos ossos',
    text: prose`
      > Ossos até o joelho, ossos até o teto, todos limpos há muito pouco tempo. Em um canto o chão afundou, e do buraco vem um barulho de mastigar. O barulho para.

      Dois [[Carniçal|carniçais]] cavaram até aqui vindos das colinas. Não fazem parte da história deste lugar: só têm fome.

      ## A luta
      - As garras deles paralisam. Lembre aos jogadores que elfos são imunes, e que quem está paralisado pode tentar de novo no fim de cada turno.
      - Os ossos tornam o chão terreno difícil, menos para os carniçais.
      - Carne jogada, mesmo que seja ração seca, distrai um deles por uma rodada.

      ## O que há aqui
      - Uma [[Poção de Cura]] e 60 po no corpo de um ladrão de túmulos que não teve sorte.
      - Na mão do ladrão, uma [[Página do Ladrão de Túmulos|página]]: “o escudeiro anda de noite. Não procura ouro. **Procura alguém que o perdoe.**” Ajuda muito em [[10. O túmulo de Dom Aldric]].

      Esta sala não fica no caminho. Um grupo muito ferido pode deixar a porta fechada.
    `,
  },
  tomb: {
    chapter: CRYPT,
    title: '10. O túmulo de Dom Aldric',
    text: prose`
      > Uma luz branca cai de lugar nenhum sobre um túmulo de pedra clara. O cavaleiro esculpido na tampa segura uma espada de verdade, sem uma mancha de ferrugem. Diante dele há alguém ajoelhado, com uma corda no pescoço. Ele se levanta, e os olhos são duas luzes pequenas e frias. “Ele me mandou ficar”, diz a voz. “Eu fugi uma vez. Não fujo mais. Ninguém toca na espada.”

      [[Inumano|Edric]], o escudeiro. A culpa não o deixou descansar, e algo ruim se aproveitou disso.

      ## A luta
      Edric luta sozinho, luta bem e não sai da sala. Usa o arco se ficarem longe. Os quatro pilares dão cobertura.

      ## Sem luta
      Ele escuta quem fala de Aldric, e não de ouro.
      - Contar que o dragão voltou e que a espada é necessária: Carisma (Persuasão) CD 15.
      - Se alguém o **perdoar**, com quaisquer palavras, ou disser que Irmã Helena o enterrou aqui de propósito, a CD cai para 10.
      - Quando dá certo, ele desamarra a corda, a põe no chão e vira pó com um suspiro. Conta como vitória.

      ## A espada
      > Quando uma mão se fecha no punho, uma voz de homem, cansada e gentil, diz apenas: “Debaixo da asa esquerda.”

      É a [[Espada de Dom Aldric]], uma espada longa [[Matadora de Dragões]], e está sobre o túmulo para quem a pegar. Contra Asa-de-Brasa ela vale ainda mais: veja [[A luta com Asa-de-Brasa]]. Dentro do túmulo há também o [[Escudo dos Três Carvalhos]], um **escudo +1**.

      **Todos chegam ao 4º nível.** Siga para [[A subida da montanha]].
    `,
  },
  climb: {
    chapter: GATE,
    title: 'A subida da montanha',
    text: prose`
      > Acima dos últimos pinheiros só há pedra. A estrada foi feita por anões, larga para duas carroças, e há duzentos anos vai caindo no abismo. O vento cheira a enxofre. De noite, as nuvens sobre o pico são vermelhas por baixo.

      A subida leva dois dias. Não tem mapa; use uma ou duas destas cenas.

      - **O trecho caído.** Seis metros de estrada desabaram. Força (Atletismo) CD 12 com uma corda, ou uma boa ideia. Quem falha escorrega e sofre 7 (2d6) de dano de concussão antes de a corda segurar.
      - **A carroça dos orcs.** Dois [[Orc|orcs]] e uma carroça com um baú de 120 po, atolados na lama. Quem ficar com as capas deles e a carroça tem vantagem para enganar os guardas do portão.
      - **A sombra.** Alguma coisa passa na frente da lua. Todos se deitam entre as pedras e ouvem asas: uma batida forte, uma fraca, uma forte, uma fraca. Asa-de-Brasa está voando, e voa mal.
      - **O sobrevivente.** Um velho mineiro, Dunn, mora em um buraco e come líquen. Conhece o portão: três guardas, um muro “e o grandão, no cercado. Não dão comida para ele. Ele odeia todos eles”. Veja [[12. O cercado do ogro]].

      Mostre o mapa do portão e siga para [[11. O portão]].
    `,
  },
  gate: {
    chapter: GATE,
    title: '11. O portão',
    text: prose`
      > O desfiladeiro termina em um muro entre duas torres. Os anões gravaram uma frase acima do arco, e alguém pintou um olho vermelho por cima. Uma folha do portão pende de uma dobradiça só. Atrás há fogueiras, risadas e o som de um machado sendo afiado.

      Três [[Orc|orcs]] de guarda: um na torre norte e dois atrás do portão. Mais dois comem junto do fogo e chegam na segunda rodada de uma luta barulhenta.

      ## Jeitos de entrar
      - **Pelo portão**, lutando. O da torre atira azagaias e tem três quartos de cobertura.
      - **Disfarçados**, com o tributo. Carisma (Enganação) CD 14, com vantagem para quem trouxer a carroça dos orcs. São mandados para o salão do fundo.
      - **Por cima do muro**, no escuro: Força (Atletismo) CD 13 e Destreza (Furtividade) CD 12. Dá nas barracas ou no cercado do ogro.
      - **Com o ogro**: solte-o e espere.

      ## Se derem o alarme
      Todos no pátio vêm. Urgat não: ele fecha a porta do salão e espera. Se o grupo vencer, dê tempo para um descanso curto em uma das torres.

      Nas barracas: 48 po, dados feitos de osso e uma [[Poção de Escalada]].
    `,
  },
  ogre: {
    chapter: GATE,
    title: '12. O cercado do ogro',
    text: prose`
      > Atrás de uma cerca que não seguraria uma vaca, um ogro está sentado na palha com uma corrente no tornozelo. É magro, para um ogro. Desenha na terra com um osso. Parece ser uma galinha.

      Ele se chama **Caneca**. É um [[Ogro|ogro]], e os orcs o deixam com fome para que lute melhor.

      ## Fazer um amigo
      - Comida para quatro pessoas faz com que ele escute. Sem teste.
      - Carisma (Persuasão) ou Sabedoria (Lidar com Animais) CD 12, e ele faz uma coisa por quem lhe deu de comer. “Bater nos orcs” é a coisa de que ele mais gosta.
      - A corrente se quebra com um teste de Força CD 16 ou 10 de dano (CA 15).

      Solto, Caneca luta do lado do grupo no pátio e depois vai para casa, montanha abaixo, levando a palha. Não entra no salão: o teto é baixo.

      ## Se lutarem com ele
      Os orcs o soltam quando a luta no pátio vai mal. Ele ataca quem estiver mais perto, seja de que lado for. Com a fome que tem, dá para pará-lo com um presunto no meio da batalha, e é uma cena para lembrar.
    `,
  },
  chief: {
    chapter: GATE,
    title: '13. O salão de Urgat',
    text: prose`
      > Anões de pedra seguram o teto, todos com o rosto arrancado a machado. No fim de um tapete vermelho, em uma cadeira grande demais para qualquer um, um orc com uma mão de pedra cinzenta conta moedas. Termina a pilha antes de levantar os olhos. “Ele disse que vinha alguém”, diz. “Disse para guardar os ossos.”

      [[Urgat Punho-de-Pedra]] e dois [[Orc|orcs]]. É a luta mais difícil até aqui: garanta que o grupo descansou.

      ## A luta
      - Urgat se levanta, grita **Avante!** e vai em quem estiver com a espada de Aldric. Ele sabe o que ela é.
      - A mesa pode ser virada para servir de cobertura. Os estandartes pegam fogo.
      - Quando os dois guerreiros caírem e ele estiver com 20 pontos de vida ou menos, para e escuta. Serve ao dragão por medo, e pode receber uma oferta melhor: a vida, e a estrada para baixo.

      ## Os prisioneiros
      Atrás das grades ao sul estão quatro lavradores e uma jovem anã, **Runa**, que veio procurar o salão dos antepassados. Ela sabe a subida: a porta atrás do trono leva aos **túneis dos kobolds**, e eles, ao covil.

      ## O tributo
      Na sala ao norte, pronto para subir: 640 po, [[Prataria do Tributo|prataria]] que vale 200 po, duas [[Poção de Cura|poções de cura]] e uma [[Poção de Resistência|poção de resistência a fogo]]. Pertence a uma dúzia de vilas. O que o grupo faz com isso diz muito sobre ele.

      **Todos chegam ao 5º nível.** Dá para dormir aqui com a porta trancada. Siga para [[14. Os túneis dos kobolds]].
    `,
  },
  kobolds: {
    chapter: DRAGON,
    title: '14. Os túneis dos kobolds',
    text: prose`
      > A escada termina e começa a rocha. Faz calor. As paredes estão cobertas de desenhinhos a carvão: sempre o mesmo dragão vermelho, sempre enorme, sempre com figurinhas em volta, de braços erguidos. Em alguns dos mais novos, as figurinhas estão sendo comidas.

      Seis [[Kobold|kobolds]]: quatro na caverna ao norte, em volta de uma fogueira, e dois na despensa ao sul. Eles adoram Asa-de-Brasa, e ultimamente andam sumindo.

      ## Armadilhas
      - No túnel principal, uma corda na altura do tornozelo: Sabedoria (Percepção) CD 13 para ver. Ela derruba pedras: salvaguarda de Destreza CD 13 ou 10 (3d6) de dano de concussão.
      - Os kobolds riem quando funciona, e com isso se entregam.

      ## Conversar
      O líder deles, **Snik**, tem seis anos e é muito sério. Carisma (Persuasão ou Intimidação) CD 13, ou Dracônico falado com educação, e ele mostra a **passagem estreita** ao norte: ela sai atrás das pedras do covil, perto da ponte de tábuas. Quem chega por ali não é visto.

      ## Na despensa
      Carne defumada, barris de água e a armadura de um cavaleiro de quem ninguém se lembra. Quem se encharcar com um barril de água tem vantagem na **primeira** salvaguarda contra o sopro do dragão.
    `,
  },
  lair: {
    chapter: DRAGON,
    title: '15. O covil',
    text: prose`
      > O calor bate como uma porta. A caverna é do tamanho da vila inteira, cortada em duas por um rio de fogo. Do outro lado há uma montanha de ouro: moedas, coroas, pratos, o sino de alguma igreja. A montanha respira. Um olho se abre no meio dela, amarelo, maior que a sua cabeça.

      > “Trinta anos”, diz o dragão, sem pressa. “Eu sinto o cheiro dessa espada nos meus sonhos. Cheguem mais perto, pequeninos. Digam qual de vocês quer morrer primeiro, e eu deixo esse para o fim.”

      ## O lugar
      - **O rio de fogo**: quem cai nele ou começa ali o turno sofre 22 (4d10) de dano de fogo. Sair custa metade do deslocamento.
      - **A ponte de pedra** tem 3 m de largura e é segura. **A ponte de tábuas**, ao norte, aguenta uma pessoa por vez e queima se o dragão soprar nela.
      - **As pedras grandes** dão três quartos de cobertura, que também vale nas salvaguardas contra o sopro.
      - **O ouro** é terreno difícil, para todos menos para o dono.

      ## Falar com Asa-de-Brasa
      Ele adora elogios e odeia que riam dele. Enquanto estiver se divertindo, não ataca: use isso para o grupo tomar posição. Carisma (Enganação ou Atuação) CD 14 para cada minuto ganho. Não aceita nenhum acordo em que fique com menos ouro.

      Quando alguém atacar, tocar em uma moeda ou sacar a espada de Aldric, siga para [[A luta com Asa-de-Brasa]].
    `,
  },
  fight: {
    chapter: DRAGON,
    title: 'A luta com Asa-de-Brasa',
    text: prose`
      Abra a ficha de [[Asa-de-Brasa]] e deixe esta página ao lado.

      ## As primeiras rodadas
      - Ele começa com o **sopro de fogo**, tentando pegar pelo menos duas pessoas.
      - Depois morde quem mais o estiver ferindo. Se o sopro voltar, ele usa.
      - De vez em quando voa por cima do rio para separar o grupo. Voa baixo e pousa torto: **descreva a asa ruim**.

      ## A ferida antiga
      Um acerto crítico, ou qualquer acerto com a espada de Aldric, reabre a ferida. Daí em diante **ele não consegue voar**, e ruge tão alto que o ouro rola montanha abaixo.

      ## Quando chega à metade dos pontos de vida
      > O dragão recua e, pela primeira vez, olha para a saída. Depois olha para o ouro. E fica.

      Ele é ganancioso demais para fugir. O teto começa a tremer: no começo de cada rodada, escolha um ponto de 3 m de diâmetro e avise a todos. No fim da rodada, caem pedras ali: salvaguarda de Destreza CD 13 ou 7 (2d6) de dano de concussão.

      ## Se der tudo errado
      - Asa-de-Brasa não acaba com quem caiu: ele quer plateia.
      - Snik e os kobolds podem escolher este momento para mudar de lado e puxar alguém para trás de uma pedra.
      - Se todos caírem, acordam na despensa, sem armas, reservados para o jantar. Não é o fim.

      Quando ele tombar, siga para [[A volta para casa]].
    `,
  },
  home: {
    chapter: DRAGON,
    title: 'A volta para casa',
    text: prose`
      > O dragão cai sobre o ouro, e as moedas continuam rolando muito depois de todo o resto ficar em silêncio. A luz vermelha nas paredes enfraquece. Lá em cima, por uma fenda que ninguém tinha notado, aparece um pedaço de céu azul.

      ## O tesouro
      - 3.000 po em moedas, e [[Joias do Tesouro|joias]] que valem outros 1.000.
      - Um [[Anel da Proteção]], uma [[Bolsa Dimensional]] e uma [[Varinha dos Mísseis Mágicos]], em algum lugar no meio das moedas. No mapa, estão dentro do ouro, ocultos: revele para quem revirar o monte.
      - O [[Sino da Capela de Três Carvalhos|sino da capela de Três Carvalhos]], roubado há trinta anos. É pesado. Vale a pena carregar.

      ## Na vila
      > Vocês veem a fumaça das chaminés e depois as pessoas, todas elas, paradas na estrada. Ninguém diz nada. Então Berta Caneca-Cheia sobe em um barril, levanta oito canecas de uma vez e grita tão alto que devem ter ouvido na montanha: “**É por conta da casa!**”

      - **Bruno** pendura uma placa nova: o javali agora monta um dragão.
      - **Irmã Helena** toca o sino ela mesma. Pergunta o que Edric disse e escuta até o fim.
      - **A espada de Aldric** pode voltar para o túmulo ou ficar com quem a carregou. Ela só pede que desta vez todos saibam.
      - Os três carvalhos ganham uma pedra com nomes. Quem joga escolhe o que está escrito.

      Dê a cada pessoa um momento para contar o que o seu personagem faz naquela noite, e na manhã seguinte.
    `,
  },
  after: {
    chapter: DRAGON,
    title: 'Se a campanha continuar',
    text: prose`
      Os personagens são heróis de 5º nível, e a região percebeu.

      - **O salão dos anões.** Runa quer reabri-lo. A porta lá do fundo foi trancada pelo lado de cá, e alguma coisa está batendo.
      - **O ovo.** Debaixo do ouro havia um lugar vazio, redondo e morno. Snik e os kobolds foram embora de noite, carregando algo com muito cuidado.
      - **O ouro de uma dúzia de vilas.** Agora todo mundo sabe com quem está. Um barão com papéis antigos diz que é dele.
      - **Quem ensinou o dragão.** Alguém mostrou a Asa-de-Brasa como escrever, e como cobrar tributo em vez de só queimar. A letra no couro é elegante.
      - **Uma noite de descanso.** A uma semana dali, em Pedra-d’Água, um moinho está girando sem vento. É “O Moinho sem Vento”, a outra campanha pronta. Foi feita para o 1º nível, então dobre o número de inimigos.
    `,
  },
};
