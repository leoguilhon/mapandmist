import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { PageId } from './pages.en.js';

const BEFORE = 'Antes de jogar';
const INN = '1. O Polvo Torto';
const CAVE = '2. A lanterna verde';
const SHIPS = '3. A Mula Teimosa';
const ISLAND = '4. A ilha fora das cartas';
const TOWN = '5. A cidade afogada';
const CAVERN = '6. O Dízimo';

export const PAGES: Readonly<Record<PageId, PageText>> = {
  story: {
    chapter: BEFORE,
    title: 'A história em uma página',
    text: prose`
      Há quarenta anos, o pirata **Balthazar Blacktide** estava morrendo de uma tosse. Ele levava um décimo de cada carga que encontrava, por isso o navio se chamava **O Dízimo**, e achou que a morte se pagava do mesmo jeito. Em uma ruína, em uma ilha que não está em carta nenhuma, encontrou algo que escuta: **o Fundo**. Ele não tem rosto e nunca fala. Responde com marés. O trato era simples: trinta vidas, entregues sobre a água, e ele não morreria nunca.

      Ele pôs sonífero no rum da própria tripulação. A imediata, a arpoadora **Hester Hale**, não bebeu. Atravessou o capitão com o arpão, pregou-o no mastro grande, amarrou a linha no pulso e segurou enquanto o navio afundava. A conta saiu incompleta, então ele só ganhou metade do trato: não podia morrer e não podia viver. Ficou quarenta anos naquele mastro, no fundo do mar, acordado.

      Há nove meses, um mergulhador atrás de ouro arrancou o arpão.

      O Fundo deu ao capitão dez luas novas para pagar tudo: **trinta pessoas vivas no porão quando a maré virar**. Todo mês, O Dízimo sobe no meio da névoa e leva um barco com todos a bordo. Em **Porto Gaivota**, ninguém mais tem coragem de pescar nem de comerciar. Ontem à noite ele levou a Boa Promessa, a nona. Já tem vinte e nove. A décima lua nova é daqui a vinte e oito dias.

      ## O caminho dos heróis
      - Eles se conhecem na taverna do píer e salvam o único marinheiro que voltou.
      - Descobrem quem acende a lanterna verde que escolhe os navios.
      - Vão ao mar atrás de uma pirata viva, que tem o mapa do capitão.
      - Encontram a ilha e as pérolas que fazem respirar debaixo d’água.
      - Descem a uma cidade afogada e pedem o arpão a uma morta.
      - Sobem a bordo do Dízimo na noite da lua nova.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Como conduzir a campanha',
    text: prose`
      Foi feita para **quatro personagens, do 1º ao 5º nível**, e leva de sete a dez sessões. Cada capítulo tem um mapa, e as viagens entre eles são contadas em uma ou duas páginas.

      ## Preparação
      - Em **Personagens** há quatro prontos para jogar, todos feitos para esta história. Cada pessoa escolhe um ao entrar, ou traz o seu.
      - Em **Mapas** estão os seis mapas, com as criaturas e os tesouros no lugar. A névoa cobre o que ainda não foi explorado: revele cada parte quando o grupo chegar lá. Algumas criaturas e coisas estão escondidas, como o que espera embaixo do píer: revele quando elas aparecerem.
      - Quem está ao lado de alguma coisa pode pegá-la, e as moedas junto. Os baús mostram o que têm dentro quando alguém os abre.
      - Os pinos numerados abrem estas páginas. Só você os vê.

      ## Subir de nível
      Não conte pontos de experiência. Todos sobem de nível:
      - quando partem para a caverna dos contrabandistas (2º);
      - quando saem dela sabendo quem acendia a lanterna (3º);
      - quando deixam a ilha com as pérolas (4º);
      - quando recebem o arpão (5º).

      ## Mais ou menos gente
      - Com três, tire uma criatura comum de cada luta e dê 100 pontos de vida ao Capitão Blacktide.
      - Com cinco, acrescente uma e dê 150 pontos de vida ao capitão. Há seis pérolas.

      ## Descanso e tempo
      Cada capítulo tem espaço para um descanso longo, quase sempre a bordo, e um ou dois curtos. A lua nova só chega quando a história precisar. Se o grupo estiver tranquilo demais, faça alguém contar os dias em voz alta no café da manhã.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Quem é quem',
    text: prose`
      ## Em Porto Gaivota
      - **Josephine Byrne**, dona do Polvo Torto. Uma perna só, risada alta, paciência nenhuma. O tubarão que levou a outra perna está pendurado em cima da lareira. “Ainda está aí dentro”, diz ela, e dá um tapinha nele.
      - **Percival Norton**, mestre do porto. Um homem magro com um livro grande. Anota tudo, porque assim as mãos param de tremer.
      - **Charlotte Marsh**, sessenta anos, capitã da Mula Teimosa. Nove meses parada no porto com o porão cheio de cebolas. Conversa com o navio e dá bronca nele.
      - **George Garner**, cozinheiro da Boa Promessa. Está vivo porque cabe em um barril de conserva.
      - **Silas Finch**, vendedor de artigos para navios. Simpático, prestativo e de botas novas em uma cidade onde ninguém vende nada desde a primavera.

      ## No mar
      - **Anne Redmond**, capitã do Tubarão Risonho. Uma pirata viva, com muito orgulho. Ela rouba as pessoas; não afoga ninguém.
      - **Velho Warwick**, setenta anos, náufrago. Foi a segunda pessoa que se recusou a beber.
      - **Naomi**, a mais velha do povo-lagarto da lagoa. Acha que Warwick é uma criança grande e não muito esperta, e gosta dele.
      - **Samuel** e **Adela**, do povo do mar de Porto de Baixo: um mensageiro que caiu em uma rede e a anciã que o mandou.
      - **Uriah, o Chama-Maré**, sacerdote dos sahuagins. Acha que o Fundo o ama.

      ## A bordo do Dízimo
      - **Capitão Blacktide**. Educado, cansado e sem vergonha nenhuma. Chama as pessoas de “cabeças”, e está falando de um número.
      - **O Contador**, que faz a conta. Em vida era trapaceiro, e desde então tem que ser exato.
      - **Hester Hale**, a imediata, que está em outro lugar. Ela ainda está segurando a linha.
    `,
  },
  sea: {
    chapter: BEFORE,
    title: 'As regras do mar',
    text: prose`
      Quase tudo que importa cabe nesta página. Conte a primeira parte aos jogadores assim que alguém da cidade puder saber.

      ## O que os afogados podem fazer
      - Eles só podem levar quem está **sobre a água**: em um navio, em um píer, em um barco. Quem tem terra firme debaixo dos pés está a salvo. Eles param na última tábua e esperam.
      - A conta tem que ser exata: trinta, nem vinte e nove nem trinta e um. Por isso eles voltam por causa de um homem só.
      - Quem é levado fica vivo no porão até a décima lua nova. **Ninguém morreu ainda.**

      ## Nadar
      - Sem deslocamento de natação, cada metro custa dois. Em água agitada, Força (Atletismo) CD 10 para sair do lugar.
      - Quem usa armadura pesada faz esse teste com desvantagem.
      - Todo mundo prende a respiração por 1 minuto, mais 1 para cada ponto do modificador de Constituição, no mínimo meio minuto. Depois disso, aguenta tantas rodadas quanto esse modificador, no mínimo uma, antes de cair a 0 pontos de vida.

      ## Lutar debaixo d’água
      - Com uma [[Pérola do Fôlego]] debaixo da língua, todos respiram, falam e nadam tão rápido quanto andam. **No corpo a corpo, lutam como em terra.**
      - Sem deslocamento de natação, os ataques corpo a corpo têm desvantagem, menos com adaga, azagaia, espada curta, lança ou tridente.
      - Armas à distância só alcançam a distância normal e têm desvantagem, a não ser que sejam bestas, redes ou coisas arremessadas como uma azagaia.
      - Todos têm resistência a dano de fogo. O raio faz o que sempre faz.
      - Esqueça a altura. Jogue como se fosse plano e deixe cada um descrever como nada.
    `,
  },
  inn: {
    chapter: INN,
    title: '1. Uma noite no Polvo Torto',
    text: prose`
      > A taverna tem um pé no cais e outro no mar. O chão range como um convés. Em cima da lareira há um tubarão empalhado, comprido como uma mesa, com cara de muito satisfeito. São trinta marinheiros no salão, e nenhum está brindando a nada. “Sentem”, diz a dona, batendo a perna de pau no chão. “Vocês são os primeiros a **entrar** nesta cidade desde a primavera. A sopa está quente. Não perguntem o que tem nela.”

      Josephine junta os desconhecidos na mesa do meio para só ter que andar uma vez. Deixe cada jogador dizer como é o seu personagem e por que veio a um porto de onde nenhum navio sai.

      ## Coisas que podem acontecer
      - Um marinheiro aposta 2 po que ninguém consegue pôr a mão na boca do tubarão e deixar lá enquanto ele conta uma história. Salvaguarda de Sabedoria CD 10. O tubarão não faz nada. A história é muito boa.
      - [[Plebeu|Charlotte Marsh]] está perdendo no baralho para ela mesma. Pergunta se alguém quer comprar cebola. Ela tem quatro toneladas.
      - [[Espião|Silas Finch]] paga uma rodada para o grupo e pergunta, com toda a gentileza, onde estão hospedados e por quanto tempo.
      - [[Plebeu|Percival Norton]] entra, vai até a lousa atrás do balcão e apaga um nome: Boa Promessa, quatro tripulantes. Todos tiram o chapéu.

      Se alguém perguntar da lousa, o salão responde aos pedaços. Use [[O que se diz no balcão]].

      Quando a conversa esfriar, vem um estrondo de baixo do assoalho e, depois, um berro de pura raiva da cozinha. “Minha PANELA!” Josephine sai com uma concha na mão. “Levaram minha panela! **Dez peças de ouro** e cama de graça para quem trouxer de volta!” Siga para [[2. Uma coisa embaixo do píer]].
    `,
  },
  bar: {
    chapter: INN,
    title: 'O que se diz no balcão',
    text: prose`
      Quem pergunta por aí, ou põe uma caneca na frente da pessoa certa, ouve uma destas.

      - “Nove barcos em nove meses. Sempre na lua nova, sempre com névoa. Nenhum destroço, nenhum corpo, nem uma tábua.”
      - “É O Dízimo. Meu pai viu, no tempo dele. Dez riscos na bandeira, um cortado. Afundou há quarenta anos, então não venha me dizer o que eu vi.”
      - “O Blacktide sempre levava um décimo. Minha avó dizia que era o único ladrão honesto da costa. Aí, um ano, ele levou tudo.”
      - “Eles não vêm à terra. O velho Brandon correu praia acima, e eles ficaram parados na arrebentação, olhando para ele. Hoje ele vende chapéu. Longe do mar.”
      - “Tinha uma luz. Lá no penhasco, no fim da tarde. Verde, que nem olho de gato. Minha mulher diz que eu estava bêbado. Estava, mas era verde.”
      - “Pergunte quem está bem de vida. Vai. Olhe para os pés das pessoas.”

      Tudo isso é verdade. A última é de um sapateiro, que não vende um par de botas desde a primavera e reparou que Silas Finch está usando umas novas.

      ## Se falarem com Silas agora
      Ele vende corda, piche e óleo de lamparina, e tem pena de todo mundo. Sabedoria (Intuição) CD 13: ele pergunta quanta gente há em cada navio, e não tem curiosidade por mais nada. Vai embora cedo, “antes da névoa”. Hoje não há motivo nenhum para esperar névoa.
    `,
  },
  crabs: {
    chapter: INN,
    title: '2. Uma coisa embaixo do píer',
    text: prose`
      > A escada desce até uma faixa de pedras molhadas que cheira a alga e corda velha. As gaiolas de pesca estão espalhadas como uma cidade depois do terremoto. Uma das formas no meio delas está usando uma grande panela de ferro, e está indo embora.

      Quatro [[Caranguejo gigante|caranguejos gigantes]]. Revele a praia quando o grupo descer a escada. Eles vieram pelos restos da cozinha, e um deles encontrou a casa perfeita.

      ## A luta
      É a primeira, então pegue leve. O caranguejo agarra um tornozelo e puxa para a água. Quando dois caírem, os outros vão embora, de lado.

      - O caranguejo da panela tem CA 19, não vê para onde vai e soa como um gongo quando é acertado. Duas pessoas tiram a panela com um teste de Força CD 12.
      - Um balde de peixe da cozinha faz com que eles se esqueçam de todo mundo por uma rodada. Josephine joga da janela, se alguém gritar pedindo.
      - As redes em cima das pedras seguram um caranguejo até ele se soltar, o que gasta o turno inteiro dele.

      ## O que mais há ali
      - Debaixo de um barco emborcado há uma tampa de barril com o nome BOA PROMESSA, ainda seca de um lado. Destroço sempre dá na praia. Desses nove barcos, nunca tinha vindo nenhum, até agora.
      - Sabedoria (Percepção) CD 12: a praia ficou quieta. Nenhuma gaivota, nenhuma onda. A ponta do píer sumiu.

      > A névoa não vem chegando. Ela simplesmente está lá, como se sempre tivesse estado, e no meio dela alguma coisa de madeira bate no píer: devagar, com paciência, três vezes.

      Siga para [[3. Um barril na névoa]].
    `,
  },
  barrel: {
    chapter: INN,
    title: '3. Um barril na névoa',
    text: prose`
      > Um barril grande bate no último poste do píer. Cheira a vinagre. Quando vocês encostam nele, uma voz lá dentro diz: “Tem gente!”

      Revele o barril. Dentro há noventa pepinos em conserva e [[Plebeu|George Garner]], cozinheiro da Boa Promessa. Ele entrou quando a névoa chegou, e está lá desde ontem à noite. É educado, está verde e duro como uma tábua: não consegue andar.

      Dê ao grupo um minuto com ele. Depois, uma coisa molhada se agarra ao píer.

      > Uma mão passa pela borda, depois um braço em uma manga podre. O homem que sobe tem algas na barba, e escorre água da boca dele. Ele não olha para as armas de vocês. Olha para o barril e diz, como um escriturário: “Trinta. Temos vinte e nove.”

      Três afogados, que lutam como [[Zumbi|zumbis]]. Revele um por vez, um a cada rodada.

      ## A luta
      Eles só querem George. Passam direto por quem não está no caminho e batem em quem os segura. Quando dois deles chegam ao barril, começam a rolá-lo para fora do píer.

      - **Eles param na beira das tábuas.** Se George chegar às pedras do cais, eles ficam em fila, contam George mais uma vez e se deixam cair de costas na água. Não explique. Deixe os jogadores tentarem.
      - O barril rola: uma ação e um teste de Força (Atletismo) CD 10 o levam 9 m. Ele passa muito bem por cima de zumbis: 2d6 de dano, e eles caem no chão.
      - Dá para enganar a conta. Se outra pessoa entrar no barril, os afogados levam essa pessoa no lugar dele, e ficam muito confusos no meio da baía.

      ## Se der errado
      Os afogados não matam. Carregam as pessoas para a água, e Josephine aparece com um croque e todos os fregueses. Se levarem George, ele volta à tona uma hora depois: boia bem demais. O que importa é o que ele viu.

      Debaixo da língua de cada um deles há uma [[Moeda do Dízimo]]. Revele a que ficou no píer.
    `,
  },
  council: {
    chapter: INN,
    title: 'A cadeira vazia',
    text: prose`
      George ganha um cobertor, um conhaque e a cadeira perto do fogo. Ele conta bem, porque ficou ensaiando no barril.

      > “A gente viu uma luz verde no penhasco, e o capitão disse: ótimo, é o porto. Não era. Aí veio a névoa. Aí um navio do lado, sem barulho nenhum, e um cavalheiro de casaco fino que nos desejou boa noite. Não mataram ninguém. Eles nos **contaram**. E ele disse para um magro com um ábaco: ‘Deu trinta?’ E o magro disse: ‘Vinte e nove, senhor. Tem um nos pepinos.’”

      ## O que o salão conclui
      - As tripulações estão vivas, ou estavam ontem à noite. George ouviu gente cantando lá embaixo, mal, só para irritar o cavalheiro.
      - Eles não podem vir à terra. É por isso que ele ainda está aqui.
      - Alguém acende aquela lanterna, e não são os mortos. Morto não sobe penhasco.

      Percival Norton abre o livro. Daqui a vinte e oito dias há outra lua nova, a décima, e ainda restam sete barcos no porto. Ele oferece **100 po agora**, do dinheiro do porto, e mais 400 se os navios puderem voltar a sair. Charlotte Marsh diz que quem lhe der alguém para perseguir pode levar a Mula, com ela a bordo, e as cebolas.

      Uma cadeira da mesa grande continua vazia. Josephine é a primeira a reparar. “Cadê o Finch?” Ele saiu pela porta dos fundos quando George disse a palavra lanterna.

      ## Para onde agora
      - A loja de Silas Finch está trancada e foi esvaziada às pressas. Na lareira há meia tábua de marés, com as marés baixas sublinhadas.
      - Um menino o viu pegar o caminho do penhasco com um saco nas costas.
      - George sabe exatamente de que lado vinha a luz verde. Cozinheiro olha muito por janela pequena.

      Todos sobem para o **2º nível** quando partem. Siga para [[O caminho do penhasco]].
    `,
  },
  cliff: {
    chapter: CAVE,
    title: 'O caminho do penhasco',
    text: prose`
      > Acima da cidade, o vento entortou todos os arbustos para o lado da terra, como se estivessem todos indo embora. O caminho é estreito, branco de cocô de gaivota, e bem mais pisado do que deveria ser um caminho que não leva a lugar nenhum.

      É uma hora a pé. Não há mapa: conte, e pergunte a cada jogador o que o seu personagem faz pelo caminho.

      ## A lanterna
      No ponto mais alto há uma armação de ferro onde cabe uma lanterna de navio. Tem cera verde em cima e óleo fresco embaixo. Dali se vê cada navio do porto, e dá para ler o nome deles.

      - Sabedoria (Sobrevivência) CD 11: botas de sola nova, indo e vindo. Elas saem do caminho perto de uma moita de tojo.
      - Atrás da moita há um buraco no chão, com uma escada, e dele sai um assobio comprido, grave e alegre. É o vento na caverna lá embaixo. Na cidade dizem que é um fantasma. Foi Silas quem começou.

      ## Duas entradas
      - **Pela escada.** Ela acaba no salão grande, perto da fogueira: é rápido e discreto, mas há gente sentada ali. Destreza (Furtividade) CD 12, com vantagem enquanto o vento assobia. Ponha os tokens do grupo no pé da escada.
      - **Pelo mar.** Charlotte empresta um barco a remo. A boca só dá passagem na maré baixa, e os remos fazem barulho. Comece no lado oeste do mapa.

      ## Uma terceira pessoa no caminho
      Uma pastora de cabras chamada Tina vende queijo aos contrabandistas. Por uma peça de prata, ela conta quantos são (sete, “e o seu Finch, que não paga”) e que há “um homem-peixe” no poço, que chora de noite. Ela quer que o soltem. Pode segurar a escada ou gritar lá para baixo que a alfândega está chegando, o que for mais engraçado.
    `,
  },
  mouth: {
    chapter: CAVE,
    title: '4. A boca da caverna',
    text: prose`
      > O mar entra no penhasco por uma fenda, inspira, expira e assobia. Lá dentro há um atracadouro com dois barcos, uma fogueira e cheiro de peixe frito. Alguém está perdendo nos dados e reclamando disso.

      Três [[Bandido|bandidos]] em volta do fogo: Marion, o irmão dela e um homem que chamam de Benson. Não são cruéis. Descarregam caixas por dinheiro, e mandaram que não perguntassem da lanterna.

      ## Como passar
      - **Em silêncio.** A parede norte fica na sombra até o depósito. Destreza (Furtividade) CD 13 para passar pela fogueira.
      - **Com barulho.** Um deles corre pela ponte para avisar o depósito, a menos que alguém o segure. A ponte são duas tábuas molhadas: Destreza CD 11 para quem correr nela, ou cai no canal, que puxa para o poço.
      - **Com conversa.** Eles acham que os afogados são só história. Uma [[Moeda do Dízimo]] em cima da mesa muda isso na hora: Carisma (Persuasão) CD 11, e vão embora em um dos barcos. Marion conta o que sabe: Silas está no escritório, atrás do depósito, “arrumando as botas na mala”.

      Se a luta for mal para eles, pulam na água e saem nadando. Se o grupo perder, acorda amarrado na sala baixa, ao sul do atracadouro. Veja [[Como a maré sobe]].

      ## A sala baixa
      Há peixes pendurados para secar, e alguém que ficou ali tempo demais. Os ossos perto da parede usam um cinto de mergulhador, e um tornozelo está acorrentado. Chamava-se **Lawrence**, e queria mais dinheiro para ficar calado. No cinto está o [[Caderno do Mergulhador]], em pano encerado. É a coisa mais importante da caverna: revele quando revistarem os ossos.
    `,
  },
  tide: {
    chapter: CAVE,
    title: 'Como a maré sobe',
    text: prose`
      A caverna só fica seca por um tempo, e é isso que dá emoção. Ponha seis moedas na mesa e tire uma cada vez que:

      - o grupo revista bem uma sala ou descansa alguns minutos;
      - uma luta acaba;
      - alguém falha em algo que leva tempo.

      ## O que cada moeda faz
      - **Restam quatro:** a fenda da entrada está debaixo d’água. Ninguém mais sai remando.
      - **Restam três:** água pelo joelho na sala baixa. A ponte boia de um lado.
      - **Restam duas:** água pelo tornozelo no salão grande, e a fogueira apaga com um chiado. Tudo ali é terreno difícil. O polvo já consegue sair do poço, e sai.
      - **Resta uma:** água pela cintura no salão e na sala baixa. Quem estiver acorrentado lá tem que prender a respiração.
      - **Nenhuma:** só o depósito, o escritório e a escada ficam fora d’água. O mar fica por cinco horas. Depois vai embora como se nada tivesse acontecido.

      > O assobio da caverna muda. Era uma música, e agora é uma nota só, comprida, cada vez mais aguda.

      ## Se estiverem presos
      Eles acordam com três moedas sobrando e as suas coisas no salão de cima. A corrente tem um cadeado (Destreza com ferramentas de ladrão CD 13), a argola na parede está enferrujada (Força CD 15, duas pessoas podem tentar juntas), e a faca de Lawrence continua embaixo dos ossos. É um lugar ruim para estar, mas não é o fim.

      Diga em voz alta quantas moedas restam sempre que isso mudar. Em segredo não tem graça.
    `,
  },
  store: {
    chapter: CAVE,
    title: '5. O depósito seco',
    text: prose`
      > Três degraus acima, a caverna é seca e quase aconchegante. Há camas, uma mesa, uma vela em uma garrafa. E há caixas até o teto, caixas demais, de lugares demais.

      Dois [[Bandido|bandidos]] e uma [[Capanga|capanga]] chamada **Bridget**, que guarda a porta do escritório. Se o barulho na fogueira foi alto, eles viraram a mesa e esperam atrás dela: meia cobertura para eles.

      ## A luta
      Bridget luta na porta e não sai dali. Os bandidos jogam coisas das prateleiras: quase sempre louça, uma vez, sem querer, uma lamparina. Quando Bridget cai, ou é convencida, os outros desistem.

      - **O irmão de Bridget estava na Boa Promessa.** Ela não sabe que o barco foi levado: Silas disse que tinha partido. Quem disser o nome dele vê o rosto dela mudar. Carisma (Persuasão) CD 10, e ela mesma abre a porta e segura para eles passarem.
      - Os barris são de óleo de lamparina. Fogo aqui é uma péssima ideia, o que pode ser o plano de alguém: 3d6 de dano de fogo em todos que estiverem perto, salvaguarda de Destreza CD 12 para metade.

      ## O que há nas caixas
      Renda, chá e vinho contrabandeados. Mas também coisas que ninguém contrabandeia: um tambor de criança, sapatos de noiva, um sino de navio, uma caixa de cartas. Cada uma tem um numerozinho pintado, de um a nove. São coisas dos navios. Vieram dar na praia da caverna, um caixote depois de cada lua nova, como uma gorjeta.

      - As poções estão na caixa de remédios, debaixo de uma das camas: revele para quem procurar.
      - O vinho pode ser vendido por 50 po. As cartas deveriam voltar para casa. Percival vai chorar.
    `,
  },
  pool: {
    chapter: CAVE,
    title: '6. O poço do polvo',
    text: prose`
      > Atrás de uma grade de ferro, o canal termina em um poço largo e escuro. Na parte rasa há uma rede, e tem alguém nela: um rapaz magro com cauda de peixe, de pele já sem brilho. Ele põe um dedo nos lábios. Depois aponta para baixo.

      **[[Povo do mar|Samuel]]** é um mensageiro do povo do mar. Veio pedir ajuda ao porto e nadou direto para a rede de Silas. Silas o guarda porque talvez valha alguma coisa, e tem um [[Polvo gigante|polvo gigante]] porque sai mais barato que um vigia.

      ## O polvo
      Ele dorme no fundo e não tem pressa. Acorda se alguém entrar na água fazendo barulho (Furtividade CD 12), cortar a rede sem segurá-la (Destreza CD 12) ou sangrar.

      - Ele adora peixe. O balde na beirada dá para uma refeição, e um polvo de barriga cheia deixa as pessoas trabalharem por dez rodadas.
      - Ele agarra uma pessoa e a leva para baixo. Quem lhe causar 10 de dano de um golpe só faz com que ele solte.
      - Com metade dos pontos de vida, enche o poço de tinta e sai pelas grades, mais fino do que qualquer um achava possível.
      - A grade é velha: Força CD 15, ou uma chave que está pendurada no escritório.

      ## O que Samuel sabe
      Ele fala Aquan e um Comum cuidadoso, de livro.

      - Há nove meses, a corrente trouxe ao povo dele uma mulher morta, com uma corda no pulso e um arpão na outra ponta. Eles a enterraram em coral branco, como se fosse deles, porque ela parecia alguém que tinha terminado um trabalho difícil.
      - Pouco depois vieram os sahuagins e tomaram a cidade, **Porto de Baixo**. O sacerdote deles quer o que está naquele túmulo e não consegue chegar perto.
      - Quem respira ar não consegue descer até lá. “Só com as pérolas. Mas elas estão na ilha das quatro conchas, e essa não está em carta nenhuma.”

      Se o soltarem, ele dá a palavra de que o seu povo vai ajudar, e nada para casa na frente deles.
    `,
  },
  office: {
    chapter: CAVE,
    title: '7. O escritório de Silas Finch',
    text: prose`
      > Três lanternas verdes ardem em uma sala com um bom tapete. Atrás da mesa, um homem de botas esplêndidas tenta fechar um baú sentando em cima dele. “Ah”, diz Silas Finch. “Fregueses.”

      **[[Espião|Silas]]** e um [[Bandido|bandido]], que preferia não estar ali. Silas fala enquanto puder e, enquanto fala, vai chegando perto da passagem para o poço.

      ## A luta
      Ele só luta se for encurralado: uma besta, depois a mesa entre ele e todo mundo, depois a passagem. Se o polvo estiver acordado, não é amigo dele. Com 10 pontos de vida ou menos, larga tudo e diz as palavras mágicas: “Eu sei onde está **enterrado**!”

      ## O que ele conta
      Ele conta a verdade, porque é tudo que lhe sobrou para vender.

      - Mandou Lawrence descer atrás de ouro. Lawrence voltou branco como papel, falando de um homem em um mastro. Uma semana depois, O Dízimo veio à caverna. Um cavalheiro saiu da água e ofereceu trabalho: uma lanterna, uma vez por mês, no penhasco, apontando para um navio com boa tripulação.
      - “Eu pensei: eles vão levar alguém. Pelo menos eu vou saber quem.” Ele espera que alguém concorde.
      - O capitão não morre. Uma tripulação inteira tentou. Você o corta, e ele **escorre como água** e volta na noite seguinte. “Só aquele ferro segurou ele. E eu vendi... não. Eu **perdi**.”
      - Blacktide enterrou o tesouro em uma ilha, e o diário de bordo junto. Ele anotava tudo. Se há um jeito de desfazer o trato, está ali. Silas achou o mapa entre as coisas velhas do capitão e o vendeu a **Anne Redmond**, do Tubarão Risonho. Ela partiu ontem.

      ## Depois
      O baú e o [[Livro-Caixa de Silas Finch|livro-caixa]] são prova suficiente para qualquer juiz. A cidade quer jogá-lo do píer; Josephine quer que ele lave louça até morrer. Deixe o grupo dizer o que acha.

      Alguém deveria levar uma [[Lanterna Verde]]. Uma lanterna que chama O Dízimo pode ser útil para outras pessoas também.

      Todos sobem para o **3º nível**. Siga para [[Cebolas e lona]].
    `,
  },
  aboard: {
    chapter: SHIPS,
    title: 'Cebolas e lona',
    text: prose`
      > A Mula Teimosa sai de Porto Gaivota de manhã, e a cidade inteira está no cais para ver, porque já esqueceu como é. “Não se atreva”, diz Charlotte Marsh ao navio, baixinho. A Mula range, pensa no assunto e vai.

      Anne Redmond está dois dias na frente, mas para para roubar gente. Charlotte tem uma tripulação de seis, todos mais velhos do que dizem. Ela dá um serviço a cada personagem. Deixe os jogadores escolherem:

      - **Leme.** Destreza ou Sabedoria, para sentir o que o navio está prestes a recusar.
      - **Velas.** Força (Atletismo) ou Destreza (Acrobacia), lá em cima, onde mais balança.
      - **Vigia.** Sabedoria (Percepção), e as melhores histórias.
      - **Cozinha.** O que conseguirem justificar. Os ingredientes são cebolas.

      ## Três dias no mar
      Jogue uma cena por dia, e deixe uma pessoa diferente decidir cada uma. CD 12; falhar custa alguma coisa, mas nunca acaba com a viagem.

      - **O barco parado.** Um barco de pesca sem vento, com dois irmãos que não se falam. Eles viram velas vermelhas indo para sudoeste ontem. Só contam isso por meio de uma terceira pessoa.
      - **A tempestade.** Por dez minutos, cada um tem o serviço da sua vida. Para cada falha, algo cai no mar: uma vela, um barril, o chapéu de alguém, alguém. Trazer uma pessoa de volta pede uma corda e um teste de Força (Atletismo) CD 12.
      - **A canção.** De noite, uma voz canta debaixo da quilha, uma música fora de moda há quarenta anos. Os marinheiros velhos descem e fecham a escotilha. É um dos afogados, andando pelo fundo, indo para o mesmo lado. Se alguém cantar de volta, ele para, ouve até o fim e deixa uma [[Moeda do Dízimo]] no leme.

      Na terceira tarde, o vigia vê velas vermelhas. Siga para [[Velas vermelhas]].
    `,
  },
  chase: {
    chapter: SHIPS,
    title: 'Velas vermelhas',
    text: prose`
      > O Tubarão Risonho é comprido, vermelho e bonito, e muito mais rápido que vocês. Na popa, alguém pintou uma boca com dentes demais. Uma figura pequena de chapéu grande olha para vocês por uma luneta, e acena.

      A Mula não consegue alcançá-lo, então alguém tem que ter uma ideia. Peça um plano e, depois, **três testes** de três pessoas diferentes. CD 13, e 10 para algo esperto. Use o atributo que combinar com o que elas descreverem.

      ## Algumas ideias, se precisarem
      - **Parecer uma presa.** Velas soltas, convés inclinado, barris ao mar. Anne dá meia-volta sozinha. Enganação, Atuação ou ferramentas de carpinteiro.
      - **Usar o raso.** A Mula é chata como uma bandeja e passa por cima do banco de areia que Anne precisa contornar. Sabedoria (Sobrevivência) ou ferramentas de navegador.
      - **Acender a lanterna verde.** Todo pirata desta costa já ouviu falar dela. Anne Redmond para na hora, apaga todas as luzes, e fica de péssimo humor quando descobre.
      - **Mandar um convite.** Uma garrafa, uma bandeira, uma música grosseira sobre o chapéu. Ela tem muito orgulho do chapéu.

      ## Como termina
      - **Dois ou três sucessos:** o grupo escolhe o momento. Os dois navios se encontram do jeito dele: age primeiro na primeira rodada, ou pode conversar antes que alguém puxe a espada.
      - **Um:** os ganchos voam dos dois lados ao mesmo tempo. Ninguém leva vantagem.
      - **Nenhum:** Anne escolhe. O primeiro disparo quebra a amurada da Mula: cada personagem faz uma salvaguarda de Destreza CD 12 ou sofre 1d10 de dano das lascas.

      Aconteça o que acontecer, eles acabam amurada com amurada. Abra o mapa e siga para [[8. Lado a lado]].
    `,
  },
  boarding: {
    chapter: SHIPS,
    title: '8. Lado a lado',
    text: prose`
      > Os ganchos mordem a amurada. As pranchas caem com estrondo. Entre os dois navios, o mar pula como um cachorro que quer brincar, e há barbatanas nele. “Boa noite, Mula!”, grita uma voz debaixo de um chapéu enorme. “O que estamos levando?” Charlotte Marsh estufa o peito. “CEBOLAS”, ela ruge, e parece uma ameaça.

      **[[Capitão dos bandidos|Anne Redmond]]**, quatro [[Bandido|bandidos]] e um [[Capanga|capanga]] com um gancho. Os velhos marinheiros da Mula ocupam o resto da tripulação dela: não role dados por eles, mas descreva um a cada rodada.

      ## A luta
      A gente de Anne atravessa as pranchas de dois em dois. Ela espera no próprio convés, procura quem luta melhor e pergunta o nome antes de atacar. Está se divertindo muito.

      - **Pranchas.** Quem estiver em uma delas e sofrer 5 de dano ou mais faz uma salvaguarda de Destreza CD 10 ou cai. Na água há tubarões: 2d6 de dano no fim de cada turno, e um teste de Força (Atletismo) CD 11 para subir por uma corda.
      - **Ganchos.** Corte uma das três cordas com uma ação, e os navios começam a girar. Com duas cortadas, as pranchas caem.
      - **Cebolas.** Estão por toda parte na Mula. Quem correr ali faz um teste de Destreza CD 10 ou cai no chão. A tripulação da Mula já se acostumou.
      - **Balista.** Uma ação para virar, outra para atirar: +5 para acertar, 2d10 de dano. Ou pode derrubar uma vela em cima de quem estiver embaixo.

      ## Como acaba
      Anne se rende com 20 pontos de vida, ou quando quase toda a sua gente tiver caído: gosta mais do navio que do orgulho. Se o grupo estiver perdendo, ela também para, e o tranca na cabine até alguém lhe fazer uma boa proposta. É uma prisão com o mapa dentro.

      **Ou ninguém luta.** Ela odeia o capitão mais do que eles: no quarto mês, ele levou o barco da irmã dela. Carisma (Persuasão) CD 14, ou 10 para quem mostrar o [[Livro-Caixa de Silas Finch|livro-caixa]], onde o barco está anotado com o preço.

      Siga para [[9. A cabine de Anne Redmond]].
    `,
  },
  cabin: {
    chapter: SHIPS,
    title: '9. A cabine de Anne Redmond',
    text: prose`
      > Um tapete vermelho, uma cama de verdade, uma mesa com mapas presos por quatro adagas diferentes. Na parede há uma pintura pequena de duas meninas com o mesmo chapéu enorme.

      Anne serve bebida para todos, inimigos inclusive. O baú no fundo guarda a parte dela da temporada, e o [[Mapa do Blacktide|mapa]] está por cima. Se lutaram com ela, aceita bem a derrota e não tão bem a perda do dinheiro.

      ## O que ela sabe
      - Já foi duas vezes à ilha. Cavou cinco buracos na cruz e achou areia, areia, água, um caranguejo e areia.
      - “Diz: onde a sombra bebe. Tem uma pedra que parece um dente. Esperei a sombra dela encostar na lagoa e cavei lá. Nada!” Inteligência (Investigação) CD 13, ou um jogador que pense no assunto: “quando o sol vai para casa” é à tardinha. À tardinha a sombra cai para leste, longe da lagoa. **Então o mapa foi desenhado de cabeça para baixo**, ou a água de que ela bebe não é a da lagoa.
      - Há gente de escamas na ilha. Jogaram-na de volta no mar, com muita educação, as duas vezes.
      - Há harpias no navio quebrado ao norte. Ela perdeu um cozinheiro para elas. “Um cozinheiro ruim. Mas enfim.”

      ## O que ela quer
      A irmã, **Rose**, de volta, e o capitão no fundo do mar de vez. Se o grupo a tratar com decência, ela promete estar perto da **Pedra do Dente** na noite da lua nova, com o Tubarão Risonho, e vai estar. Pirata lembra de data.

      ## Se tomarem o navio dela
      Charlotte não quer dois navios. A tripulação de Anne pode ser deixada na próxima praia com água e cebolas, trancada no porão ou simplesmente solta, em troca da palavra. As três coisas funcionam.

      Daqui até a ilha é uma noite. Siga para [[10. A praia]].
    `,
  },
  beach: {
    chapter: ISLAND,
    title: '10. A praia',
    text: prose`
      > De manhã, há uma ilha onde a carta só mostra água. Areia branca, palmeiras, uma lagoa atrás das árvores, azul como um prato pintado. Nas pedras ao norte, há meio navio. E alguém está cantando em cima dele, e é a coisa mais linda que vocês já ouviram.

      A Mula fica fora do recife. O grupo rema e desembarca na praia oeste. Duas [[Harpia|harpias]] têm um ninho no navio quebrado: revele quando a primeira cantar.

      ## A luta
      Uma canta, e a outra espera nas pedras por quem vier. Quem falha contra a canção anda por água funda para chegar lá.

      - Cera, lã ou miolo de pão no ouvido funciona. Um amigo que segura funciona melhor: um agarrão, ou uma corda na cintura.
      - Barulho ajuda: um apito, um tambor, a Onda Trovejante, ou cantar pior. Quem abafar a canção com uma ação dá vantagem na salvaguarda a todos que estiverem perto.
      - Quando uma harpia cai, a outra voa para os penhascos, xingando em Comum.

      No ninho há um apito de prata, 45 po em moedas miúdas e o chapéu de cozinheiro do Tubarão Risonho. Revele quando alguém subir lá.

      ## Aonde a praia leva
      - Um caminho segue para leste, por entre as árvores, até a lagoa. Está varrido, e a cada curva há uma concha espetada em um pau.
      - Sabedoria (Sobrevivência) CD 12: pés descalços com garras, grandes e pequenos. E um par de botas, muito velhas, com solas diferentes uma da outra.
      - Sabedoria (Percepção) CD 13: estão sendo observados desde que desembarcaram. Alguma coisa nas moitas suspirou quando eles caíram na conversa das harpias.

      Uma cabeça verde-amarelada sai do meio das folhas, olha para eles por um bom tempo e diz, em um Comum muito antiquado: “Podeis seguir-me agora, com mil raios.” Siga para [[11. O povo da lagoa]].
    `,
  },
  lizards: {
    chapter: ISLAND,
    title: '11. O povo da lagoa',
    text: prose`
      > Três cabanas redondas, uma fogueira, peixes secando em fileiras, por tamanho. Uma dúzia de lagartos de pé para o que está fazendo. A mais velha está sentada em uma figura de proa como se fosse um trono, e pintou os olhos dela fechados. “Os últimos cavaram buracos”, diz ela. “Vocês são gente que cava buraco?”

      **[[Povo-lagarto|Naomi]]** e a sua gente aprenderam Comum com um náufrago, há quarenta anos, e ele era marinheiro. Acham que “com mil raios” quer dizer “por favor”.

      Eles não são inimigos, a não ser que o grupo queira. São mais do que os tokens no mapa e, em uma luta, não matam: carregam quem perdeu até a praia e apontam para o mar.

      ## O que eles querem
      Eles guardam a ruína do nordeste porque uma coisa saiu dela, uma vez. Há quarenta anos, um homem de casaco fino fez uma pergunta ali, e desde então a maré da lagoa está errada. Não deixam ninguém entrar. Para mudar isso, o grupo pode fazer uma destas coisas:

      - **Tapar os buracos.** Todos os cinco. É uma hora de trabalho no sol, e deixa todos profundamente comovidos.
      - **Ganhar na prancha.** Duas pessoas, uma prancha sobre a lagoa, dois sacos molhados. Força (Atletismo) ou Destreza (Acrobacia) contra +4, melhor de três. Quem perde é mais aplaudido que quem ganha.
      - **Contar a verdade.** Sobre o capitão, os navios, o arpão. Carisma (Persuasão) CD 13, ou 10 se foi Samuel quem os mandou.
      - **Pedir a Warwick que fale por eles.** Veja [[12. Velho Warwick]]. Naomi faz as vontades dele, para ele não chorar.

      ## O que as crianças cantam
      Enquanto os mais velhos conversam, os pequenos pulam corda. Leia devagar e repita se pedirem. É isso que abre a ruína.

      > “A rosa acorda, a branca se estica, a roxa vai embora, a cinza cochila. Sopra direito e bebe do mar, sopra errado e ele vem te buscar!”

      Naomi avisa sobre a água do meio. “Tem um morador. Não é de conversa.”
    `,
  },
  wick: {
    chapter: ISLAND,
    title: '12. Velho Warwick',
    text: prose`
      > Ao lado de uma cabana encostada em uma palmeira, um homem muito velho cozinha um peixe muito pequeno. A pedra atrás dele está coberta de riscos, em fileiras caprichadas de sete. Ele levanta os olhos. “Hoje é quinta?”, pergunta, e a voz quebra no meio.

      **[[Plebeu|Warwick]]** tinha trinta anos e era camareiro de bordo quando sentiu um cheiro errado no rum. Contou à imediata. Ela mandou que ele deixasse um barco pronto. O capitão descobriu e o largou aqui dois dias antes do fim, com uma faca e um biscoito. Ele ainda tem a faca.

      Dê tempo a ele. Quer saber quem é o rei, se ainda fazem aquele bolo de ameixa e se Hester conseguiu fugir.

      ## O que ele sabe
      - **O que o capitão fez**, e com quem. Foi ele que levou a lamparina quando Blacktide foi à casa das conchas. “Ele perguntou, e a água subiu. Perguntou de novo, e ela desceu. Ele apertou a mão dela. Da **água**.”
      - **Hester Hale.** A melhor arpoadora da costa. Rezava antes de comer e xingava o tempo. Se alguém contar como ela foi encontrada, ele fica calado por muito tempo. “Segurando. É, só podia ser.”
      - **Pedra do Dente.** O navio afundou ali, e debaixo da pedra há uma caverna do tamanho de uma igreja. Só dá para entrar na maré mais baixa de todas: na noite da lua nova.
      - **As pérolas.** Estão na ruína. O povo da lagoa mergulhava com elas, antes.

      ## O que ele dá
      Um cachecol cinza de lã, muito remendado. Ela jogou para ele quando o puseram em terra. “Entreguem a ela. Digam que eu estava com o barco pronto.” Isso importa em [[19. O túmulo da arpoadora]]: anote com quem ficou.

      Ele quer voltar para casa? Morre de medo. Se os jogadores pedirem direito, ele vem, e Naomi prepara um lanche para a viagem dele.
    `,
  },
  dig: {
    chapter: ISLAND,
    title: '13. Onde a sombra bebe',
    text: prose`
      > Em uma clareira há uma pedra pontuda, como um dente. Do lado da lagoa, alguém cavou cinco buracos, cada um com mais raiva que o anterior.

      Ninguém precisa cavar aqui para seguir em frente, mas seria uma pena não cavar. Deixe os jogadores quebrarem a cabeça com o [[Mapa do Blacktide]].

      ## O enigma
      O capitão desenhou o norte embaixo e riu disso por anos: Warwick lembra que ele não conseguia ler um mapa sem virá-lo. Com o mapa do lado certo, a sombra do dente à tardinha termina bem em cima de uma **pedra chata com um oco no meio**, do lado oposto ao dos buracos. Quando chove, o oco enche. É ali que a sombra bebe.

      - Se ninguém descobrir, sente com eles até o fim da tarde. A sombra atravessa a pedra, e a última luz brilha no oco como se fosse água.
      - São duas horas cavando, ou um teste de Força CD 13 para fazer em uma.

      ## Quem está embaixo
      Pirata não gosta de deixar testemunha. Quatro [[Esqueleto|esqueletos]] em farrapos saem da areia por todos os lados quando a pá bate na madeira. Revele todos juntos. São os quatro que cavaram o buraco.

      - Lutam sem raiva, e ficam entre o baú e o caminho.
      - Obedeciam ao capitão em vida, e ninguém lhes deu outra ordem. Quem disser em voz alta que o turno acabou, com um teste de Carisma (Intimidação ou Persuasão) CD 14, vê dois deles pararem, baterem continência e se deitarem.

      ## O baú
      Revele. Ele guarda 900 po em ouro velho, [[Joias em uma Meia|uma meia]] e o [[Diário de bordo do Dízimo]]. Deixe alguém ler a última página em voz alta. Ela entrega o trato, o número e a única pessoa de quem ele teve medo na vida.

      Inteligência (Religião ou Arcanismo) CD 12: era uma dívida, e uma dívida que não pode ser paga está desfeita. **Se não houver trinta no porão quando a décima lua nova passar, ele não tem com que pagar.**
    `,
  },
  shells: {
    chapter: ISLAND,
    title: '14. A casa das quatro conchas',
    text: prose`
      > Ela não tem teto, e talvez nunca tenha tido. Quatro conchas de pedra, grandes como rodas, ficam nos cantos, e no meio há um tanque redondo, tão escuro que parece olhar de volta. A casa toda zumbe, bem grave, como alguém que está pensando.

      As conchas são de pedras diferentes: **branca** no noroeste, **rosa** no nordeste, **cinza** no sudeste, **roxa** no sudoeste. Cada uma tem um buraco para soprar, gasto e liso.

      ## O enigma
      Elas chamam as quatro partes da maré. Na ordem certa, o tanque se esvazia, e aparece um degrau que leva a um nicho na parede leste. A ordem está na canção de [[11. O povo da lagoa]]:

      - **rosa**, a enchente, que acorda;
      - **branca**, a maré cheia, que se estica;
      - **roxa**, a vazante, que vai embora;
      - **cinza**, a maré baixa, que cochila.

      Soprar uma concha gasta uma ação. Com as três primeiras certas, a água já está se mexendo. Com as quatro, ela desce com um suspiro, e o que mora nela desce junto, por uma fenda, com ar de ofendido.

      ## Se errarem
      Um punho de água sai do tanque. Todos na casa fazem uma salvaguarda de Força CD 13, ou sofrem 2d6 de dano de concussão e são jogados contra a parede. Depois do **segundo** erro, o [[Chuul|chuul]] vem ver quem está fazendo esse barulho. Revele-o.

      É uma luta difícil para este nível, e ninguém precisa vencê-la. Ele não sai da casa. Arrasta quem pegar para o tanque. Alguém pode continuar soprando enquanto os outros o distraem, e esse é o melhor jeito de jogar esta cena.

      ## O nicho
      Em uma tigela de pedra preta há seis [[Pérola do Fôlego|pérolas do fôlego]]. Quando alguém pega a primeira, todos ouvem uma coisa: um silêncio muito grande, muito paciente, que reparou neles. É o Fundo. Não acontece nada. Se alguém rir, anote quem foi.

      Todos sobem para o **4º nível** quando deixam a ilha. Siga para [[A descida]].
    `,
  },
  descent: {
    chapter: TOWN,
    title: 'A descida',
    text: prose`
      > “Doze metros”, diz Charlotte, e puxa o prumo. “Já passei por aqui umas cem vezes. Nunca soube que tinha uma **cidade**.” Ela olha para a pérola na mão de vocês. “E vocês põem isso na boca. Alguém lavou?”

      Porto de Baixo foi o primeiro porto desta costa. Afundou em uma noite, há trezentos anos, e o povo do mar se mudou para lá: o aluguel era bom. Fica a meio dia da ilha, e a Pedra do Dente fica mais meio dia adiante. Samuel conhece o caminho. Sem ele, Warwick ou Naomi conhecem.

      ## A primeira respiração
      Dê esse momento a cada jogador. O corpo não acredita na pérola. Pergunte o que o personagem faz: pula, é empurrado, testa antes em um balde?

      - Parece respirar sopa fria. Depois de um minuto, a gente esquece.
      - As vozes vão longe e soam perto. Cochichar é impossível, e chegar de mansinho com uma armadura que chacoalha também: desvantagem, como sempre.
      - Repita as regras de luta de [[As regras do mar]]. Com a pérola, quase nada muda.

      ## No caminho
      Escolha um, ou deixe que eles escolham o que olhar.

      - **Um navio com jardim.** Alguém plantou anêmonas em todas as vigias. Sete cavalos-marinhos velhos, amarrados na amurada, esperam cavaleiros.
      - **O sino.** Ele toca com a corrente, sem ritmo nenhum. Samuel diz que a sua gente o acertava todas as manhãs. Faz nove meses que ninguém acerta.
      - **Marcas na areia.** Muitos pés de pato, sempre de quatro em quatro, sempre em círculos. Sabedoria (Sobrevivência) CD 12: uma patrulha, que acabou de passar. O grupo tem um tempinho.

      Abra o mapa. Eles chegam pelo oeste, em frente ao recife.
    `,
  },
  reef: {
    chapter: TOWN,
    title: '15. O portão do recife',
    text: prose`
      > Duas muralhas de coral, laranja e roxas, mais altas que casas, deixam no meio um vão da largura de uma rua. Do outro lado há telhados. No vão, três sombras dão voltas, devagar, como alguém andando de um lado para o outro diante de uma porta.

      Um [[Tubarão caçador|tubarão caçador]] e dois [[Tubarão de recife|tubarões de recife]]. Os sahuagins os treinaram para ficar no portão e comer o que passar por ele.

      ## Como passar
      - **Lutar.** O grande vai em quem estiver sangrando. Os pequenos ficam perto dele. Quando o grande estiver bem ferido, os três perdem o interesse no emprego.
      - **Dar comida.** Eles são alimentados todo fim de tarde, por um sahuagin com um chocalho. Um saco de peixe e qualquer coisa que chacoalhe servem: Sabedoria (Lidar com Animais) CD 12.
      - **Dar a volta.** Ao norte há uma floresta de algas. É lenta e cheia de olhos. Destreza (Furtividade) CD 12 para o grupo: todos rolam, e metade precisa passar.
      - **Ir por baixo.** Ao sul, o chão acaba em uma fossa. Pela beira dela corre uma saliência. Ninguém os incomoda ali. Mas, no meio do caminho, cada um sente que alguém anda ao seu lado no escuro, do lado em que não há chão. Salvaguarda de Sabedoria CD 12, ou começam a próxima luta amedrontados, por uma rodada.

      ## Um amigo
      Se soltaram Samuel, ele espera atrás do primeiro muro com uma sacola de rede. Nela há duas [[Poção de Cura|poções de cura]] e um pepino-do-mar, que é um presente. Ele cochicha, o que se ouve a cem metros.

      Daqui se veem a praça e a prefeitura, ao norte dela, onde ainda há luz na janela. Revele as duas. Siga para [[16. A praça]].
    `,
  },
  square: {
    chapter: TOWN,
    title: '16. A praça',
    text: prose`
      > A praça é calçada, e a corrente a varre. Em volta há estátuas de prefeitos esquecidos, com caranguejos no chapéu. No meio, um grande sino de bronze está suspenso em um anel de pedra e fala quando tem vontade. Embaixo dele, quatro figuras com lanças e dentes demais jogam ossinhos, e roubam.

      Quatro [[Sahuagin|sahuagins]]. Eles vigiam a porta da prefeitura, onde o povo do mar se trancou. Não esperam ninguém pelas costas.

      ## A luta
      O cheiro de sangue os enlouquece, e eles se esquecem uns dos outros. Quando sobram dois, um nada até o templo para dar o alarme. Se chegar lá, o templo estará pronto.

      - **O sino.** Quem bater nele com uma ação deixa surdos e tontos todos a até 6 m: salvaguarda de Constituição CD 13, ou desvantagem nos ataques até o fim do próximo turno. Amigos avisados podem tapar os ouvidos.
      - **O povo do mar.** Na segunda rodada, uma janela da prefeitura se abre, e [[Povo do mar|alguém do povo do mar]], com uma lança de cozinha, grita algo heroico. Dois deles entram na luta se o grupo estiver indo bem. Não ganham uma briga há nove meses.
      - Os muros quebrados dão cobertura, e sempre há outro jeito de contornar uma casa sem telhado.

      ## Sem lutar
      - Os quatro estão entediados e devem dinheiro uns aos outros. Quem falar a língua deles, ou gesticular bem, pode começar uma briga: Carisma (Enganação) CD 14, e dois deles vão perguntar ao sacerdote quem tem razão.
      - As conchas grandes dos telhados podem ser roladas em cima deles: salvaguarda de Destreza CD 12, 3d6 de dano.

      Com a praça livre, alguém lá dentro arrasta um armário, e depois outro. Siga para [[17. Quem ficou]].
    `,
  },
  hall: {
    chapter: TOWN,
    title: '17. Quem ficou',
    text: prose`
      > Vinte pessoas do povo do mar moram em uma sala feita para a câmara municipal. Há crianças dormindo em conchas gigantes. Alguém desenhou os dias na parede, e depois parou. Uma velha de cauda prateada flutua até vocês e olha as pernas de cada um, uma depois da outra. “Duas para cada um”, diz ela. “Como vocês **decidem**?”

      **[[Povo do mar|Adela]]**, a anciã, governa com uma colher na mão. Este é um lugar para descansar: um descanso longo aqui é seguro se a praça estiver livre.

      ## O que ela conta
      - A corrente trouxe **a mulher da linha** no outono. “Não temos palavra para o que ela era. Estava morta e estava **ocupada**.” Fizeram para ela o melhor túmulo que sabiam.
      - O sacerdote **Uriah** diz que devem uma dívida ao Fundo, e que o ferro poderia desfazer o trato. Quer jogá-lo na fossa. Mas ninguém com ódio dentro de si consegue atravessar o coral branco: a pessoa vê a morta e vai embora chorando.
      - Ele tem um buraco no chão do templo, que desce até o fim. Ele o alimenta. “Primeiro com peixe.” Ela não continua.
      - O povo de Adela não quer pegar o arpão. Não é dele. “Mas alguém podia pedir a ela.”

      ## O que eles oferecem
      - Quatro do povo do mar que lutam, se alguém for na frente. No templo, eles seguram os [[Sahuagin|sahuagins]] de um lado: tire um deles da luta.
      - A entrada dos fundos. A porta sul do templo fica atrás das algas, e o sacerdote nunca olha para lá, porque se acha importante demais.
      - O [[Búzio de Porto de Baixo|búzio]] da cidade, se o trouxerem de volta do templo. A voz dele chega a todo o povo dela, onde quer que esteja. Eles virão quando ouvirem, **uma vez**, em qualquer noite, a qualquer lugar do mar.

      O túmulo fica atrás do templo, e o único caminho até ele passa pela porta sul. Para chegar lá, é preciso resolver o assunto com Uriah, ou enganá-lo.
    `,
  },
  temple: {
    chapter: TOWN,
    title: '18. O templo do chama-maré',
    text: prose`
      > Oito colunas, estandartes verdes e um chão limpo como um prato. No meio há um buraco redondo, e dele sai uma luz verde que cresce e diminui, como se alguma coisa dormisse lá embaixo. Uma figura alta, com uma coroa de barbatanas, está diante dele de braços abertos. “Ele reparou em vocês”, diz. “Ele me contou. Ele me conta tudo.” Ele nunca lhe contou nada.

      **[[Uriah, o Chama-Maré]]** e dois [[Sahuagin|sahuagins]]. É a grande luta do capítulo.

      ## A luta
      Uriah fica perto do buraco e usa a maré para empurrar as pessoas para dentro dele. Os guardas protegem os lados. Na metade das forças, ele assobia, e um [[Tubarão de recife|tubarão de recife]] sai do buraco.

      - **O buraco.** Quem for empurrado para ele faz uma salvaguarda de Destreza CD 12 para agarrar a borda. Quem cai volta no fim do próximo turno, com 2d6 de dano de frio e sem conseguir dizer o que viu.
      - **As colunas** estão rachadas. Força CD 15, ou 15 de dano, derruba uma: 3d6 de dano em quem estiver embaixo, salvaguarda de Destreza CD 13 para metade.
      - **Os estandartes** podem ser arrancados e jogados na cabeça de alguém, e valem tanto quanto uma rede.

      Uriah não se rende. Se estiver para perder, vira-se para o buraco e grita por socorro. A luz verde se apaga. Ele tem o tempo exato de entender.

      ## Sem ele
      Uma mentira também funciona: que o túmulo está vazio, que o capitão está chamando, que o Fundo mudou de ideia. Carisma (Enganação) CD 15, com vantagem para quem mostrar uma [[Moeda do Dízimo]]. Ele junta os guardas e nada para a Pedra do Dente, muito orgulhoso. Volta em um dia, e volta furioso.

      ## O baú
      Guarda 320 po em moedas furadas, um [[Anel da Natação]] e o [[Búzio de Porto de Baixo|búzio]].

      Quando o último sahuagin vai embora, alguém na praça acerta o sino. Ele bate as horas pela primeira vez em nove meses. Está vinte minutos errado, e ninguém liga.
    `,
  },
  grave: {
    chapter: TOWN,
    title: '19. O túmulo da arpoadora',
    text: prose`
      > O coral branco cresce em um anel aqui, tão fechado que parece nevar para cima. No meio há uma laje simples. Uma mulher está sentada nela, de costas para vocês. Tem cabelo grisalho curto e ombros de porta. Uma corda vai do pulso dela até dentro da pedra. Ela não se vira. “Quem está segurando a linha?”, pergunta.

      **Hester Hale** é um [[Fantasma|fantasma]], e não é inimiga. Revele-a. Há quarenta anos ela só tem um pensamento, e tem medo do que acontece se o soltar. Se alguém a atacar ou tentar arrancar o arpão à força, ela usa a Aparência Horripilante uma vez, e quem falhar se vê do lado de fora do anel.

      ## Falar com ela
      Ela não sabe que o arpão foi arrancado. Alguém tem que contar. Essa é a parte mais difícil, e não pede teste nenhum.

      Depois ela pergunta para que eles o querem. Escute os jogadores. Se disserem algo verdadeiro, basta. Se quiser um teste, é Carisma (Persuasão) **CD 15**, ou **CD 10** com uma destas coisas:

      - o cachecol de Warwick, e o que ele disse do barco;
      - os nomes das pessoas do porão, ou de algumas;
      - alguém que admita que está com medo.

      Se falhar, ela balança a cabeça e pergunta algo mais difícil: e você, o que foi que já segurou na vida? Quem responder ganha uma segunda chance. No fim, sempre dá certo; o que muda é quanto custa a eles.

      > Ela desfaz o nó, devagar, porque o deu bem dado. Estende a ponta da corda. “Não é o ferro que segura ele lá”, diz. “Nunca foi. É que alguém não solta.”

      ## O que eles ganham
      O [[Arpão de Hester|arpão]]: revele. Leia para eles o que ele faz com o capitão: **um acerto com ele prega o capitão; pregado, ele não se cura, não escorre e não volta; e é mais fácil para ele se soltar se ninguém estiver segurando a linha.** Quem o levar tem que prometer. Peça a promessa em voz alta.

      Todos sobem para o **5º nível**. Hester fica onde está. Só vai se sentar um pouco, com as mãos vazias.
    `,
  },
  moon: {
    chapter: CAVERN,
    title: 'A noite da lua nova',
    text: prose`
      > Não há lua, e parece que alguém apagou as estrelas uma por uma. O mar baixou mais do que qualquer pessoa já viu. Em volta da Pedra do Dente, o recife está seco, pingando, e no pé da pedra há uma abertura, alta como um mastro. Ela solta névoa pela boca.

      O grupo tem um dia para se preparar, a bordo da Mula ou em Porto de Baixo. Pergunte a todos quem está do lado deles. Cada amigo vale alguma coisa esta noite.

      ## Quem vem
      - **Charlotte e a Mula** esperam lá fora. Cabem quarenta pessoas a bordo. Trinta, com as cebolas.
      - **Anne Redmond**, se eles se despediram como amigos. Ela acende a lanterna verde a uma milha dali, e alguns dos afogados saem para procurar um navio que não existe: **tire dois zumbis do convés.**
      - **O povo do mar**, com o [[Búzio de Porto de Baixo|búzio]]. Eles ocupam os dois merrows da água negra e tiram de lá quem cair.
      - **Warwick**, que quer remar o barco. Faz quarenta anos que está com ele pronto.

      ## Dois jeitos de vencer
      Diga os dois em voz alta, se os jogadores os descobriram:

      - **Pregar o capitão** com o arpão e acabar com ele antes que o arranque.
      - **Estragar a conta.** Se não houver trinta pessoas no porão quando a maré virar, a dívida não pode ser paga, e ele vira um homem de noventa anos com uma tosse feia. Ele tem vinte e nove, então só precisa de um dos heróis. Tirem os outros de lá, e nem todos eles bastam.

      Eles podem fazer um, o outro ou os dois ao mesmo tempo. Os melhores planos dividem o trabalho sem dividir o grupo por muito tempo.

      ## Quanto tempo eles têm
      A partir do momento em que entram, a água sobe. Dá para a praia, o porão e o convés, e um descanso curto se eles se esconderem bem em um dos navios quebrados. Quando alguém quiser o segundo, o sino do navio começa a tocar. Siga para [[20. A caverna afogada]].
    `,
  },
  cavern: {
    chapter: CAVERN,
    title: '20. A caverna afogada',
    text: prose`
      > É grande como uma igreja, e tão quieta quanto. Há lanternas verdes penduradas na névoa. Em uma praia de pedras pretas, os navios estão uns por cima dos outros, e vocês conhecem os nomes deles da lousa da taverna. E, atrás deles, em uma água sem uma única onda, está O Dízimo. É muito maior do que vocês pensavam. Sobe e desce um pouquinho. Como quem respira.

      O barco chega à praia, no oeste. Três afogados, que lutam como [[Zumbi|zumbis]], carregam caixas dos navios quebrados e as põem no chão de novo. Só reparam em quem chega perto, corre ou leva uma luz que não seja verde.

      ## A praia
      - **Os navios quebrados** dão cobertura até a prancha. Destreza (Furtividade) CD 12, com vantagem atrás de uma [[Lanterna Verde]].
      - Andar no meio dos afogados também funciona, para quem conseguir parar de parecer vivo: braços caídos, boca aberta, sem conversa. Carisma (Atuação) CD 12. Representem isso na mesa.
      - No navio do norte, a Boa Promessa, a cozinha de George está intacta. Há duas [[Poção de Cura|poções de cura]] na farinha. Revele se George contou onde procurar, ou se eles revistarem.

      ## Dois jeitos de subir a bordo
      - **A prancha**, na popa. Ela range. Leva ao convés alto, perto do leme.
      - **Os buracos no casco**, para quem nada. Na água negra moram dois [[Merrow|merrows]], pagos com restos. Eles puxam as pessoas das cordas, um de cada lado. Um presente de comida de verdade (a farinha de George não serve) compra um minuto. Do outro lado, sai-se direto no porão.

      ## O sino
      Se houver uma luta barulhenta na praia, o sino do navio bate uma vez. O capitão sabe que tem visita, e fica contente. Só falta um. Vai esperar por eles no convés, com bons modos.

      Revele o convés quando eles estiverem na prancha, e o desenho do porão, embaixo, quando alguém descer. Siga para [[21. O porão]] ou [[22. O convés do capitão]].
    `,
  },
  hold: {
    chapter: CAVERN,
    title: '21. O porão',
    text: prose`
      > Alguém está cantando aqui, mal, de propósito. Atrás de uma fileira de grades há gente sentada em esteiras de palha, pálida, esfarrapada e muito viva. Do lado de cá, em uma mesinha com uma vela, está um homem magro sem lábios. Ele empurra uma conta no ábaco. Olha para vocês, e empurra mais quatro.

      O **Contador** é um [[Inumano|inumano]], com três afogados, que lutam como [[Zumbi|zumbis]]. Atrás das grades há **vinte e nove pessoas** de nove barcos. Receberam água, biscoito de bordo e nenhuma explicação. O token de cada grupo vale por muitas.

      ## A luta
      O Contador protege a mesa antes de se proteger. É muito preciso, e ataca quem acabou de ser curado, “para fechar a conta”.

      - **Ele não consegue deixar uma soma errada.** Quem derrubar o ábaco, apagar a vela ou gritar números enquanto ele conta (uma ação, sem teste na primeira vez; depois, Carisma (Enganação) CD 13) faz com que ele perca o turno. Ele põe as contas no lugar e começa de novo.
      - Os prisioneiros ajudam como podem: uma perna entre as grades, uma esteira na cabeça de alguém. Uma vez por rodada, dê vantagem a alguém.
      - As grades têm fechadura: a chave está no cinto dele, com ferramentas de ladrão é CD 15, e com um bom pé de cabra é um teste de Força CD 17.

      ## Sem lutar
      Ele já foi trapaceiro, e sente falta. Digam que o capitão sempre ficou com uma parte escondida, ou lembrem que ele mesmo estava na lista dos trinta, há quarenta anos, no número dezessete. Carisma (Persuasão) CD 15. Ele fecha o livro, põe a chave na mesa e vai olhar o mar.

      ## Tirar todo mundo
      Vinte e nove pessoas precisam de **quatro rodadas** para subir a escada e passar pela prancha, se o caminho estiver livre, e alguém precisa mostrar por onde. Rose, a irmã de Anne, assume metade. Os colegas do cozinheiro querem saber se George está bem. Em um canto, o irmão de Bridget andou ensinando a todos uma canção de trinta estrofes.

      ## O dízimo
      Na proa está o que ele juntou: 2.200 po, um [[Jarro da Água Infinita]], [[Braçadeiras da Defesa]], uma [[Azagaia do Relâmpago]] e [[O Valor de Nove Navios|os valores de nove tripulações]].
    `,
  },
  deck: {
    chapter: CAVERN,
    title: '22. O convés do capitão',
    text: prose`
      > O convés está molhado, e tão limpo quanto alga consegue ser. No leme, de costas para vocês, está um homem alto em um casaco que já foi muito bom. Escorre água das mangas, e ela não para. No mastro grande, à frente dele, há um buraco velho e fundo. “Eu ficava olhando para isso”, diz ele. “Não dava para olhar para outra coisa, sabem? Por quarenta anos.” Ele se vira e sorri como quem recebe visita. “Na verdade, só preciso de um de vocês.”

      O **[[Capitão Blacktide]]** conversa antes de lutar. Está há muito tempo sozinho com a tripulação, que não é de falar. Revele-o.

      ## O que ele oferece
      - **Emprego.** Ele precisa de gente que possa andar em terra. Silas foi uma decepção.
      - **Uma troca.** Um deles desce para o porão por vontade própria, e os outros podem remar para casa e nunca mais vê-lo. Ele cumpriria a palavra. Não comenta o que acontece com os trinta.
      - **Nunca morrer.** Ele diz isso como quem vende uma casa da qual quer se livrar.

      ## O que ele não sabe
      - Que Hester soltou a corda por vontade própria. Ele acha que o arpão se perdeu. Quando o vê, dá um passo para trás. É o primeiro da vida dele. **Na primeira rodada, tem desvantagem nos ataques contra quem o segura.**
      - Que Warwick está vivo. Se ele estiver ali e disser boa noite, o capitão esquece o que ia dizer.
      - Que o porão está vazio, se estiver. O Contador não tem coragem de contar.

      Deixe a conversa durar enquanto for boa. Depois ele ajeita os punhos da camisa. Siga para [[A luta com o Capitão Blacktide]].
    `,
  },
  fight: {
    chapter: CAVERN,
    title: 'A luta com o Capitão Blacktide',
    text: prose`
      Três afogados estão no convés com ele, e agem no fim da rodada. Tudo que ele sabe fazer está na ficha: [[Capitão Blacktide]].

      ## Como ele luta
      - Ele começa perto do leme e se diverte. Usa a **Maré Negra** assim que três pessoas ficam juntas, e ela leva as pessoas escada abaixo.
      - Toda vez que é cercado, **escorre** por entre as tábuas e sobe em outro lugar: atrás de quem faz magia, na escotilha, na amurada.
      - Ele se cura enquanto não está pregado. Os jogadores devem ver: as feridas se fecham como água. Diga isso, com todas as letras, na primeira rodada.
      - Com metade dos pontos de vida, chama todos ao convés. Os afogados que ainda estiverem no porão sobem a escada.

      ## O arpão
      - Qualquer acerto com ele prega o capitão, arremessado ou na mão. Se errar, a linha o traz de volta: isso gasta uma ação bônus.
      - Pregado, ele só luta com quem chega perto, e usa o **Repuxo** para arrastar as pessoas até ele. No turno dele, tenta arrancar o ferro se estiver perdendo.
      - **Quem segura a linha** lhe dá desvantagem nisso. Ele também sabe, e vai para cima dessa pessoa com tudo que tem. Se ela cair, outra tem que pegar a corda. Faça disso um momento.

      ## O convés
      - Os buracos levam ao porão: 1d6 de dano e meio turno para subir de volta.
      - A balista ainda funciona: duas ações, +5 para acertar, 2d10 de dano.
      - Uma vela pode ser solta: salvaguarda de Destreza CD 13, ou ele fica embaixo dela, sem enxergar, até o próximo turno dele.
      - Se todos os prisioneiros saírem do navio durante a luta, a maré vira sem eles: o casaco dele fica cinza, e o cabelo, branco. Ele perde **Feito de Mar**, **Escorrer** e a **Maré Negra**, e olha para as próprias mãos.

      ## O fim
      > A água escorre dele, e desta vez nada volta. Por um instante, há só um velho agarrado a um mastro. “Hale”, ele diz. “É você?” A corda se estica. Alguém a puxa, três vezes, de muito fundo: tudo bem. Depois, é só uma corda.

      ## Se eles perderem
      Ele não mata ninguém. Eles acordam atrás das grades, no meio de vinte e nove pessoas que a esta altura conhecem bem o navio, com uma hora até a maré virar. O capitão está de ótimo humor. O Contador tenta lhe explicar que agora são demais, e que assim também não serve. A chave está onde sempre está. O arpão está na mesa do capitão, e ele fica sentado ali, sem conseguir tirar os olhos dele.
    `,
  },
  home: {
    chapter: CAVERN,
    title: 'De volta ao porto',
    text: prose`
      O Dízimo se desfaz quando o mar volta a entrar: primeiro as velas, depois as luzes verdes, depois o resto, como alguém que finalmente pode se sentar. Dá o tempo exato para todos entrarem nos barcos.

      > Porto Gaivota os vê ao amanhecer. Não é um navio só: um vermelho, um gordo e, atrás deles, tudo que boia, cheio de gente. No começo ninguém comemora. No cais, Percival Norton abriu o livro e está lendo os nomes, bem baixinho. Depois de cada um, alguém grita lá da água: “**Presente!**”

      Vinte e nove vezes. Dê tempo a isso. Depois começa o barulho.

      ## O que acontece com cada um
      - **Josephine** tira a lousa da parede e faz dela uma tábua de cozinha. Vinte e nove pessoas que passaram meses comendo biscoito de bordo ganham sopa. A receita é de George. Tem pepino em conserva.
      - **Percival** paga os 400 po e depois pergunta se alguém pode segurar o livro um minuto.
      - **Charlotte** vendeu as cebolas. Todas, para Josephine. Não sabe o que fazer da vida.
      - **Anne Redmond** e Rose somem antes que alguém se lembre da recompensa pela cabeça delas. No píer fica um chapéu muito grande, para quem lutou melhor.
      - **Warwick** ganha a cadeira perto do fogo. É quinta-feira. Alguém fez um bolo de ameixa.
      - **O arpão.** O povo do mar o penduraria em cima da porta; Josephine, em cima da lareira, ao lado do tubarão. Ou fica com quem prometeu. Na maré baixa seguinte, há um galho branco de coral na ponta do píer, onde não cresce coral.

      ## A última pergunta
      Quem segurou a linha no fim ouve a pergunta mais uma vez, meio dormindo, naquela noite: “Quem está segurando agora?” Pergunte a esse jogador o que o personagem responde.
    `,
  },
  after: {
    chapter: CAVERN,
    title: 'Se a campanha continuar',
    text: prose`
      Os personagens são heróis de 5º nível, e há um porto cheio de gente que lhes deve um favor.

      - **O Fundo continua lá.** Foi enganado duas vezes no mesmo trato e não ficou com raiva. Ele só guarda os nomes. Um dos jogadores riu na casa das conchas.
      - **O buraco no templo** continua aberto, e alguma coisa começou a empurrar objetos **para cima** por ele: um botão, um sapato, uma carta da semana passada, endereçada a um dos personagens.
      - **A trigésima voz.** Percival leu vinte e nove nomes no cais. É um homem cuidadoso, e contou as respostas também. Foram trinta.
      - **Os outros sócios.** O diário do capitão cita mais dois capitães que perguntaram o caminho da casa das conchas. Um deles hoje é almirante, e tem uma saúde excelente.
      - **Um navio.** A Mula precisa de quem a comande: Charlotte quer plantar alguma coisa que não seja cebola. Só vende a pessoas de quem o navio goste.
      - **Montanhas, para variar.** Terra firme também tem os seus problemas. Longe do mar, uma montanha que dormiu por trinta anos está soltando fumaça. É “O Dragão do Monte Cinza”, outra campanha pronta. Ela começa no 1º nível, então dobre o número de inimigos e dê companhia a Asa-de-Brasa.
    `,
  },
};
