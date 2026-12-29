import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { PageId } from './pages.en.js';

const BEFORE = 'Antes de jogar';
const INN = '1. A Última Sombra';
const CANYON = '2. O cânion das cordas';
const CITY = '3. A cidade debaixo da areia';
const TOWER = '4. A torre das horas';
const STAIR = '5. A Escada do Meio-Dia';
const KING = '6. O rei que bebe';

export const PAGES: Readonly<Record<PageId, PageText>> = {
  story: {
    chapter: BEFORE,
    title: 'A história em uma página',
    text: prose`
      Há novecentos anos, as Areias Ocas eram verdes, e **Tessaru** era a sua cidade. O último rei, **Ozmereth**, foi amado até ficar velho. Aí jurou que ele, sozinho entre todas as coisas debaixo do céu, não ia se pôr. Mandou que o enterrassem vivo em uma ilha, no lago que alimentava a cidade, com uma promessa: a água o guardaria, e ele voltaria.

      Funcionou, e esse foi o problema. A astrônoma dele, **Ilvane**, viu o lago baixar um pouco a cada noite. Não podia matá-lo. Então pendurou um grande disco de ouro em cima da cama do rei e levou o sol até lá com espelhos. O **Disco do Sol** não é uma homenagem. É uma **tampa**. Debaixo da luz dele, o rei dorme.

      Há quatro meses, ladrões de túmulos pagos por um mercador de água de **Sete Poços** acharam a pirâmide. O disco era pesado demais, então arrancaram a borda de ouro, em **três arcos**, e fugiram. O disco se apagou. O rei abriu os olhos, e estava com sede.

      Agora ele bebe o oásis pelos seus velhos canais, **um poço por semana**. Quando o sétimo secar, ele será carne de novo, e vai sair andando à procura de outra terra para beber.

      ## O caminho dos heróis
      - Eles se conhecem em uma estalagem, na noite em que o poço dela fica quieto, e descem para ver por quê.
      - Recuperam os três arcos: de um mercador, de uma capitã de bandidos e de um morto.
      - Em um velho observatório, aprendem a conduzir a luz e tornam a borda inteira.
      - Abrem a pirâmide e trazem o sol para baixo, um espelho de cada vez.
      - Enfrentam Ozmereth na ilha dele e fazem o rei se pôr.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Como conduzir a campanha',
    text: prose`
      Esta é uma aventura clássica com areia no sapato: uma estalagem, bandidos, ruínas, uma esfinge, uma pirâmide, um rei morto. O que aparece destacado, como uma citação, é para ler em voz alta, ou contar com as suas palavras.

      Cada capítulo se joga de um jeito. A estalagem é uma **defesa**, o cânion é uma **negociação** ou um furto, a cidade é **exploração**, a torre é um **enigma**, a pirâmide são **armadilhas**, e o lago é a luta que junta tudo isso. Se a sua mesa adora uma dessas coisas, demore mais nela.

      ## Preparação
      - Em **Personagens** há quatro prontos para jogar, todos feitos para esta história. Cada pessoa escolhe um ao entrar, ou traz o seu.
      - Em **Mapas** estão os seis mapas, com os monstros e os tesouros no lugar. A névoa cobre o que ainda não foi explorado: revele cada parte quando o grupo chegar. O que está enterrado, guardado ou de tocaia está oculto: revele na hora certa.
      - Os pinos com número abrem estas páginas. Só você os vê.

      ## Níveis
      Não conte pontos de experiência. Todos sobem de nível:
      - quando deixam a estalagem (2º);
      - quando deixam o cânion com o arco (3º);
      - quando deixam a cidade enterrada (4º);
      - quando a borda está inteira outra vez (5º).

      ## Mais ou menos gente
      - Com três, tire um monstro comum de cada luta e dê 55 pontos de vida ao Copeiro e 100 a Ozmereth.
      - Com cinco, acrescente um, e dê 95 pontos de vida ao Copeiro e 150 a Ozmereth.

      ## Descansos
      Um descanso longo entre os capítulos e um curto no meio de cada um. O deserto se atravessa de manhã cedo e no fim da tarde. Ao meio-dia, quem tem juízo está debaixo de alguma coisa.

      ## Se alguém morrer
      O mercador de água paga um herói novo por vergonha, os bandidos emprestam um por orgulho, e sempre há mais um viajante na estalagem.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Quem é quem',
    text: prose`
      ## Em Sete Poços
      - **Gaspar Meio-Copo**, dono da Última Sombra. Enche todo copo exatamente até a metade e chama isso de filosofia. Generoso com todo o resto.
      - **Tália Corda**, zeladora dos poços, como a mãe e a avó. Sabe de cor a profundidade de cada um. Dorme mal, e ultimamente nem isso.
      - **Cosmo Tonel**, mercador de água. Rico, educado e doente de culpa. Pagou pelo disco, queria um enfeite de parede e ganhou isto.
      - **Jonas Dedal**, o último dos ladrões de túmulos. Bebeu um gole do lago do rei. Desde então bebe o dia inteiro, e não é ele quem engole.
      - **Duquesa**, uma camela. Aluga-se por dia. Tem opiniões, e elas estão certas.

      ## No deserto
      - **Capitã Reia Duas-Luas**, que rouba a água das caravanas e mais nada. A gente dela é o que sobrou de três vilas cujos poços morreram primeiro.
      - **Cochilo**, um bandido capaz de dormir em qualquer lugar, e que dorme.
      - **Velho Vintém**, lojista em Tessaru. Morreu há novecentos anos e ainda não fechou.
      - **Nona Hora**, uma esfinge. Guarda o observatório e já leu tudo o que há nele. Duas vezes.

      ## Debaixo dele
      - **O Copeiro**, que serviu o rei em vida e nunca recebeu licença para parar.
      - **Rei Ozmereth**, que não acha que esteja fazendo nada de errado. Era tudo dele: o lago, os poços, as pessoas. Só está tomando o que é seu.
    `,
  },
  wells: {
    chapter: BEFORE,
    title: 'Os sete poços',
    text: prose`
      Os poços de Sete Poços têm nome, e as pessoas falam deles como quem fala das tias. Um seca a cada semana. É o relógio da campanha: sempre que o grupo voltar, ou encontrar alguém da vila, diga qual se foi.

      - **O Avarento** foi o primeiro. Nunca deu muita água. Ninguém estranhou.
      - **As Gêmeas** foram o segundo e o terceiro. Faziam tudo juntas, com uma semana de diferença.
      - **A Faladeira**, no pátio da estalagem, é o quarto. Sempre gorgolejou. Fica quieta na primeira noite da história.
      - **A Noiva**, onde as pessoas se casam, seca enquanto o grupo está no cânion.
      - **O Cego**, que tem telhado, seca enquanto eles estão na cidade enterrada.
      - **A Avó**, o mais antigo e mais fundo, é o último. Aguenta até o fim, se eles não pararem para admirar a vista.

      ## O que muda na vila
      Com quatro secos, há filas. Com cinco, um guarda em cada poço. Com seis, famílias carregam os camelos de noite e não se despedem.

      ## Não dá para simplesmente fazer água?
      Dá, e é uma gentileza. [[Criar ou Destruir Água]] enche os copos de algumas famílias por um dia. A vila vai se lembrar disso. O rei bebe mais do que isso antes do café da manhã.

      ## Água na estrada
      Não conte cada gole. Quem atravessa um dia de deserto sem água faz uma salvaguarda de Constituição CD 10 ao anoitecer, ou ganha um nível de exaustão. Perder um cantil deve assustar uma vez, não todo dia.
    `,
  },
  disc: {
    chapter: BEFORE,
    title: 'O disco, a luz e o rei',
    text: prose`
      Deixe esta página por perto. Tudo o que o grupo aprende vem dar aqui.

      ## Os três arcos
      - **Aurora** está debaixo da cama de Cosmo Tonel, na estalagem: [[5. O que Cosmo comprou]].
      - **Meio-Dia** está no baú da Capitã Reia, no cânion: [[10. O teto da capitã]].
      - **Ocaso** está no corpo de Vesk, que chefiava os ladrões, na cidade enterrada: [[15. Os banhos secos]].

      Cada um é um [[Arco do Disco do Sol]]. Em [[20. O olho da torre]], a luz da primeira hora junta os três na [[Borda do Disco do Sol]].

      ## A estrada da luz
      O coração do disco continua em cima da cama do rei. Para acendê-lo, o sol tem que chegar lá. Ele entra pela porta da pirâmide, atravessa os salões de cima em linha reta, de espelho em espelho, desce a escada e chega ao lago.

      - Três espelhos dos salões de cima precisam ser acertados: [[21. A porta sem sombra]], [[23. Os que serviram]] e [[26. A mesa do Copeiro]].
      - Do lado de fora, alguém tem que manter o sol na porta depois do meio-dia. É para isso que serve [[A caravana dos espelhos]].
      - Lá embaixo, os dois últimos espelhos se viram no meio de uma luta.

      ## Se faltar um arco
      Nada para. Se deixaram algum para trás, o dono dele aparece na torre: Cosmo por vergonha, Reia por curiosidade, ou uma camela muito orgulhosa com uma coisa dourada no alforje.
    `,
  },
  inn: {
    chapter: INN,
    title: '1. Uma ficha, um copo',
    text: prose`
      > Depois de quatro dias de areia, uma casa quadrada com quatro torres quadradas e palmeiras que já viram semanas melhores. Lá dentro, lampiões, tapetes, cheiro de pão e de hortelã. Um homem redondo, com um copinho de medida preso a uma corrente, olha as suas botas, os seus rostos e os seus cantis vazios, nessa ordem. “Bem-vindos à Última Sombra. A comida é barata, a cama é barata, a fofoca é de graça. A água é uma ficha o copo. Não fui eu que escolhi a semana.”

      Os personagens vieram com a mesma caravana, ou chegam de estradas diferentes no mesmo momento. A única mesa livre é baixa, com quatro almofadas. Deixe cada pessoa contar como é o seu, e o que ele faz deste lado do mundo.

      ## O que pode acontecer
      - **Gaspar** dá uma [[Ficha de Água]] a cada hóspede, com um copo carimbado. Revele quando ele as puser na mesa. Depois disso elas custam 5 pc, e amanhã vão custar mais. Ele odeia cada moeda dessas.
      - Um mercador de sal joga dados valendo fichas em vez de dinheiro. Sabedoria (Intuição) CD 11 basta para ver que ele perde de propósito, para um menino com cara de sede.
      - [[Camelo|Duquesa]] está no estábulo. Cospe em um personagem, escolhido por você, e daí em diante só obedece a ele.
      - Uma mulher com um rolo de corda no ombro atravessa o pátio de hora em hora, joga uma pedra no poço, conta baixinho e vai embora com a cara pior do que antes. É **Tália**.

      Deixe que se acomodem. Então alguém repara no homem sentado junto do poço. Siga para [[2. O homem que bebe]].
    `,
  },
  rumors: {
    chapter: INN,
    title: 'O que se diz na sombra',
    text: prose`
      Quem perguntar por aí, ou dividir um copo, ouve uma destas.

      - “Três poços em três semanas. E não é o calor. Na seca a água fica baixa, fica suja, fica velha. Essa estava ótima no jantar e tinha sumido no café.”
      - “Tem bandido no cânion vermelho que só leva água. Me deixaram a prata, as sedas e a dignidade. Nunca fui tão ofendido.”
      - “Minha prima viu uma cidade por lá depois da última tempestade. Só os telhados. Voltou com uma pá, e já estava coberta de novo.”
      - “Cosmo Tonel anda dando água para as crianças. **Cosmo.** Ou está morrendo, ou fez alguma coisa.”
      - “A torre velha, no pico? Tem alguém lá em cima que paga por histórias. Não, não em ouro. Em deixar você ir embora.”
      - “Aquele magro do poço chegou há dois meses. Bebeu a minha semana inteira em uma noite, e pagou. Perguntei se queria comida. Ele chorou.”

      É tudo verdade, como sempre. Ninguém juntou os pedaços, porque cada um acha que o seu é só fofoca.
    `,
  },
  thirsty: {
    chapter: INN,
    title: '2. O homem que bebe',
    text: prose`
      > Ele está sentado no chão, com as costas no poço, magro como um ancinho, com uma fila de copos vazios na frente. Bebe mais um, fecha os olhos e espera. Não acontece nada. Põe o copo na fila com os outros. “Não fica”, diz, para ninguém. “Entra, e não fica.”

      **Jonas Dedal** gastou tudo o que tinha em água. Não é perigoso. Está apavorado.

      ## Se o ajudarem
      - Sabedoria (Medicina) CD 12: nem febre, nem ferida. Os lábios estão rachados como fundo de lago. Quem encosta o ouvido no peito dele escuta água correndo, muito longe.
      - [[Detectar Magia]] mostra um fio de necromancia, fino como um cabelo, que vai da garganta dele até o fundo do poço.
      - Com uma palavra gentil, ou um copo de alguém da mesa, ele fala. Eram cinco. Tiraram uma coisa de debaixo da areia. Um deles, **Vesk**, disse que era como roubar uma porta. Ele, Jonas, estava com sede, e lá embaixo havia um lago.
      - Não conta quem pagou. Olha para o lampião do quarto a leste enquanto não conta.

      ## O que acaba com a noite
      > O poço gorgolejou a noite toda, como quem conta uma história de boca cheia. Vocês já nem ouviam mais. Agora ele para, e todo mundo no pátio se vira ao mesmo tempo.

      Tália joga uma pedra. Conta até quatro. Não há barulho de água. “A Faladeira”, ela diz. “É o número quatro.”

      Lá fora, no escuro, alguma coisa ri. Jonas se levanta como quem foi chamado pelo nome. Siga para [[3. A noite dos chacais]].
    `,
  },
  jackals: {
    chapter: INN,
    title: '3. A noite dos chacais',
    text: prose`
      > Olhos, para lá da fogueira da caravana. Quatro, oito, doze. Os bichos do deserto descobriram que não há mais água em nenhum outro lugar, e que aqui há jarros. O portão está aberto. O homem que devia ter fechado está em pé em cima de uma mesa.

      Quatro [[Chacal|chacais]] e duas [[Hiena|hienas]] chegam ao portão, ocultos no mapa até você revelar. Na terceira rodada, quando as coisas se acalmam, um [[Mephit da poeira]] sai se arrastando do poço seco, tossindo.

      ## O portão
      - Está emperrado. Fechá-lo pede um teste de Força (Atletismo) CD 12, com uma ação. Duas pessoas juntas têm vantagem.
      - Até ele se fechar, entram dois bichos por rodada. Não vêm atrás de gente: querem os jarros do pátio, e quem estiver no caminho.
      - Cada jarro que quebra é um dia de água de uma família. São três. Diga isso em voz alta quando o primeiro se for.

      ## Outros jeitos
      - Fogo no portão segura todos lá fora por uma rodada. Os toldos queimam muito bem, e Gaspar vai comentar.
      - Uma bacia de água posta do lado de **fora** do muro atrai todos os bichos que não estiverem feridos. Custa quatro fichas, e é o que Tália teria feito.
      - Duquesa, se alguém a soltar, dá um coice em um inimigo por rodada: +5 para acertar, 5 (1d6 + 2) de dano.

      ## O que veio do poço
      O mephit vai direto em Jonas, cochicha “o rei está com sede” e tenta arrastá-lo para dentro. Se morrer perto dele, estoura: lembre-se da nuvem que ele solta ao morrer.

      Se o grupo cair, a vila acorda e enxota os bichos com panelas. Todos os jarros se perdem, e Tália desce sozinha. Alguém vai ter que ir atrás dela.
    `,
  },
  well: {
    chapter: INN,
    title: '4. O fundo do poço',
    text: prose`
      > A corda range por doze metros. No fundo vocês esperavam lama, e há uma sala redonda de pedra talhada, mais velha que a vila, com um fio de água limpa ainda cruzando o chão. Tália baixa a lamparina e franze a testa. “Água desce”, ela diz. “Descer é para **lá**.” A água corre para o outro lado.

      Tália baixa quem for e entrega ao grupo duas [[Poção de Cura|poções]] que guarda em cima da mesa. Mostre ao grupo o lado direito do mapa: é o que há debaixo do pátio.

      ## O que há para ver
      - Um rolo de corda, um caixote quebrado e os ossos do primeiro cavador, com uma algibeira e 12 po.
      - Inteligência (História) CD 12: isto não é um poço. É a cisterna de uma cidade muito maior, e os outros seis devem ser iguais.
      - Quem põe a mão na água sente que ela **puxa**, de leve, como quem puxa o cobertor dormindo.

      ## A sala selada
      No fim do túnel há quatro pilares, jarros e uma grade entre dois sóis dourados. Dois [[Zumbi|zumbis]], secos como couro, estão ali de costas. São cavadores do tempo da avó de Tália, e empurram a água para a frente com as mãos.

      - Não reagem até alguém tocar na água ou chegar a 3 m.
      - São **os Sedentos**: vão primeiro em quem tiver o cantil mais cheio. Um cantil derramado no chão faz os dois se ajoelharem e perderem um turno.

      ## O selo
      Debaixo de cada sol está gravada a mesma marca: uma cabeça coroada, bebendo. Tália a conhece de um papel antigo, a [[Planta dos Canais Antigos]]. É o selo de Tessaru, uma cidade que não existe. As sete linhas daquele papel vão todas para lá.

      Lá em cima, um homem de roupão de seda espera junto do poço, muito pálido. Siga para [[5. O que Cosmo comprou]].
    `,
  },
  confession: {
    chapter: INN,
    title: '5. O que Cosmo comprou',
    text: prose`
      > O mercador de água fecha a porta do quarto, gira a chave e aí não sabe o que fazer com as mãos. “Tenho uma casa com onze paredes”, diz, por fim. “Queria alguma coisa para a décima segunda.” Ele se ajoelha e puxa um embrulho de debaixo da cama. É de ouro, é curvo, e quando a luz do lampião encosta nele, ele zumbe.

      Se o grupo não for até ele, ele vem até o grupo. Se desconfiarem dele, o [[Contrato sem Perguntas]] em cima da mesa conta tudo.

      ## O que ele conta
      - Pagou o bando de Vesk por um **disco de ouro** de um túmulo. Trouxeram um pedaço e pediram o triplo pelos outros. Ele recusou. Sentiu-se muito esperto.
      - O primeiro poço secou uma semana depois. Ele fez as contas naquela mesma noite. É bom de contas.
      - O bando se separou. Um arco pagou o pedágio da **Capitã Reia**, no cânion vermelho. **Vesk** ficou com o último e voltou para a cidade enterrada, para se esconder. Ninguém o viu desde então.

      ## O que ele dá
      O **Arco da Aurora**, um [[Arco do Disco do Sol]], e **150 po** para a viagem. Paga os camelos, a comida e uma lápide com o nome dele, virada para baixo. Se a vila fica sabendo hoje à noite, quem decide é o grupo. Se guardarem o segredo, ele mesmo conta no capítulo 4, na frente de todos, e assim é melhor.

      ## O que fazer agora
      Tália abre a planta na mesa: os canais vão para oeste, depois do cânion. Se alguém abriu alguma coisa, alguém pode fechar. Mas primeiro eles precisam dos pedaços.

      **Todos chegam ao 2º nível.** Duquesa já está selada. Ninguém sabe quem fez isso. Siga para [[Três dias de areia]].
    `,
  },
  sands: {
    chapter: CANYON,
    title: 'Três dias de areia',
    text: prose`
      > De manhã o deserto é cor-de-rosa e parece uma promessa. Às dez, é branco e já se esqueceu de vocês. Vocês andam com a sombra na frente, depois embaixo, depois atrás, e no terceiro dia se pegam pedindo desculpas quando pisam nela.

      Esta estrada não tem mapa. Dê meia hora a ela, e deixe cada pessoa contar como o seu personagem aguenta o calor. Depois escolha uma ou duas destas.

      ## No caminho
      - **A vila seca.** Onze casas, portas fechadas com cuidado e um poço coberto com um pano, como se tivesse morrido. Em uma parede, a giz: “Fomos com a Reia.” Aqui eles entendem uma coisa sobre os bandidos.
      - **O comerciante honesto.** Um homem vende água a 5 po o cantil. Sabedoria (Intuição) CD 12: ele os enche dos barris roubados de Cosmo. Se alguém disser isso, ele desmonta, e ainda ensina o caminho.
      - **A noite fria.** Alguma coisa anda em volta do acampamento e nunca entra na luz. De manhã, há um círculo de pegadas descalças, muito secas, todas apontando para oeste. Um par sai do círculo e vai até onde Jonas teria dormido, se o trouxeram.
      - **Duquesa para.** Não dá mais um passo. Se insistirem, a crosta cede: salvaguarda de Destreza CD 12, ou 7 (2d6) de dano e uma hora cavando. Se confiarem nela, acham debaixo da areia a boca de uma velha cisterna, com dois cantis de água.

      ## Se perderem o caminho
      Falhar em um teste de Sabedoria (Sobrevivência) CD 11 custa um dia, não a aventura. Some mais uma ruga de preocupação na testa de Tália e siga em frente.

      Na terceira tarde, o chão acaba. Siga para [[6. A boca do cânion]].
    `,
  },
  mouth: {
    chapter: CANYON,
    title: '6. A boca do cânion',
    text: prose`
      > O deserto foi cortado à faca. Do outro lado de uma garganta vermelha, tendas e toldos; entre aqui e lá, dois pilares de pedra, sozinhos no ar, e tudo amarrado com corda. Um gongo de latão está pendurado na beira. Um homem se senta ao lado dele, em um banquinho, comendo tâmaras e contando os caroços.

      Um [[Bandido|bandido]] vigia a ponte do norte, entediado. Uma [[Batedor|batedora]] está escondida entre as pedras, nada entediada: Percepção passiva 16 ou mais a nota.

      ## Jeitos de atravessar
      - **Anunciando-se.** Alguém bate uma vez no gongo, põe a sua água no chão, à vista, e espera. É assim que os vizinhos fazem, e a gente de Reia respeita. São levados pela ponte do norte até [[7. A feira das cordas]].
      - **Em silêncio.** A ponte do sul é mais velha, e ninguém gosta dela. Destreza (Furtividade) CD 12, de pedra em pedra, e a ponte leva até [[8. A vigia do Cochilo]].
      - **Com uma história.** Bandidos sempre precisam de quem cozinhe, cure ou conserte uma roldana. Carisma (Enganação) CD 13, com vantagem se for verdade.
      - **À força.** O gongo toca na primeira rodada, e na terceira há seis pessoas do outro lado da ponte, com uma faca na corda. Elas preferem conversar. O grupo também devia.

      ## O cânion fala
      O eco daqui é famoso. Tudo o que se diz acima de um cochicho se ouve nas quatro margens. Se o grupo fizer o plano em voz alta, que Reia o repita para eles mais tarde, palavra por palavra.

      ## Cair
      O fundo fica a 24 m. Em uma ponte, quem falha feio não cai: fica pendurado em uma corda por uma mão, e alguém tem uma rodada para fazer alguma coisa. Cair, só depois disso.
    `,
  },
  market: {
    chapter: CANYON,
    title: '7. A feira das cordas',
    text: prose`
      > O primeiro pilar tem o tamanho de uma praça de vila, e é uma. Debaixo de dois toldos listrados, as pessoas remendam sandálias, discutem por causa de cebolas e estendem roupa em cima de vinte e quatro metros de nada. Um homem grande, de nariz achatado, vira um espeto. Uma menina passa andando pelo corrimão.

      Dois [[Bandido|bandidos]] e um [[Capanga|capanga]] chamado **Tijolo**, que é o campeão da prancha e conta isso para todo mundo. Ninguém ataca um hóspede que chegou pelo gongo.

      ## O que há para fazer
      - **Comer.** É cabrito com tâmaras, e é de graça. Água não oferecem. Quem oferecer da sua fez amizade com todo mundo neste pilar.
      - **Negociar.** Vendem corda, sandálias, toldos e um mapa honesto das pontes. Compram qualquer coisa que guarde água.
      - **Escutar.** Carisma (Persuasão) CD 12, ou um copo dividido: a capitã tem um poço na caverna, e ele está **baixando**. Ela diz que não. Mede de noite, quando acha que todos dormem.
      - **Olhar.** Em cima da mesa há um rolo de corda de seda que se mexe um pouco sozinho. É uma [[Corda da Escalada]], e é de quem ganhar do Tijolo em [[9. A prancha]].

      ## Como ver a capitã
      Ela recebe quem tem um motivo, e ouro de ladrão é um ótimo motivo. Mas a regra do cânion é que estranhos só cruzam a última ponte depois que alguém cai dela, “para todo mundo ficar calmo”. Tijolo já está tirando a camisa.

      ## Se começar uma luta aqui
      Eles lutam em duplas e empurram as pessoas para a beira: Força (Atletismo) contra Força (Atletismo) ou Destreza (Acrobacia). Quando Tijolo cai, os outros apagam a fogueira, cortam a ponte do norte e correm para leste, até a capitã.
    `,
  },
  larder: {
    chapter: CANYON,
    title: '8. A vigia do Cochilo',
    text: prose`
      > O segundo pilar é uma despensa com vista: caixotes, sacos, barris com a marca de uma dúzia de mercadores. No meio, um rapaz com uma lança atravessada nos joelhos toma conta de tudo. Dorme profundamente. Está sorrindo.

      **Cochilo**, um [[Bandido|bandido]], ficou com a vigia do sul porque ali não atrapalha ninguém. Passar por ele pede um teste de Destreza (Furtividade) CD 10. Se alguém falhar, ele resmunga “mais cinco minutinhos” e se vira. Só acorda com duas falhas, ou se alguma coisa cair.

      ## Se ele acordar
      Não grita, porque aí teria que se explicar. Pede, bem baixinho, que eles por favor tenham vindo pela outra ponte. Em troca da promessa de não contar, responde a três perguntas.

      - A coisa dourada está no baú ao lado da cadeira da capitã. Ela se senta naquela cadeira. Tem bom ouvido.
      - Todos os outros estão na caverna a esta hora, com as crianças. São dezenove crianças.
      - A capitã só chora perto do poço da caverna, e ninguém viu, e ele não disse nada.

      ## Nos caixotes
      Tudo aqui foi tirado de caravanas: barris vazios, quase tudo. O baú tem 45 po, uma [[Poção de Cura]] e um jogo de dados. Inteligência (Investigação) CD 12: os roubos estão anotados em um livro, com nomes e datas, debaixo do título **“A devolver.”**

      ## Saídas
      - A ponte do norte vai para [[7. A feira das cordas]].
      - A ponte do leste sai na boca da caverna. De lá, um teste de Destreza (Furtividade) CD 13 dá a volta nas tendas até [[10. O teto da capitã]] sem ninguém ver.
    `,
  },
  plank: {
    chapter: CANYON,
    title: '9. A prancha',
    text: prose`
      > No meio da ponte mais comprida, tiram os corrimões e entregam a você uma vara longa, enrolada em lã. O cânion inteiro veio assistir. Alguém passa sementes torradas. “O primeiro que sentar perde”, diz Tijolo. “O primeiro que **cair** também perde, mas tem uma rede.” Ele olha para baixo. “Tinha uma rede.”

      Há uma rede. Fica doze metros abaixo e cheira a peixe.

      ## O duelo
      Uma pessoa do grupo contra **Tijolo**. A cada rodada os dois escolhem em segredo e mostram ao mesmo tempo:
      - **Empurrar** ganha de **firmar**.
      - **Firmar** ganha de **esquivar**.
      - **Esquivar** ganha de **empurrar**.

      Depois os dois rolam: Força (Atletismo) ou Destreza (Acrobacia), Tijolo com +4. Quem escolheu melhor tem vantagem. Quem perde a rolagem perde o equilíbrio. Na terceira vez, vai para a rede.

      ## Tijolo tem manias
      Sabedoria (Intuição) CD 12, ou uma conversa na feira: ele sempre empurra depois de perder uma rodada, e sempre olha para os pés do outro antes de esquivar. Um amigo na margem pode gritar conselhos. O eco garante que Tijolo também ouça.

      ## Depois
      - **Se ganharem**, o cânion enlouquece, Tijolo dá um beijo na testa de cada um, e a [[Corda da Escalada]] é deles. A capitã assistiu a tudo e está de bom humor.
      - **Se perderem**, saem da rede cobertos de escamas, e todos dão tapinhas nas costas deles. Atravessam do mesmo jeito. A capitã está de ótimo humor, e isso é pior para negociar: CD +2.
      - **Se trapacearem**, Tijolo não percebe. A capitã, sim. Ela diz isso baixinho, e gosta mais deles.

      Siga para [[10. O teto da capitã]].
    `,
  },
  rhea: {
    chapter: CANYON,
    title: '10. O teto da capitã',
    text: prose`
      > Um tapete sobre a rocha nua, uma mesa baixa, uma cadeira que saiu de algum palácio. A mulher sentada nela tem fios brancos nas tranças, duas luas crescentes tatuadas debaixo de um olho e uma bota em cima de um baú trancado. “Vocês vieram pelo ouro”, diz a Capitã Reia. “Todo mundo que vem pelo ouro traz uma espada. Vocês também trouxeram uma camela. Sentem. Me contem da camela.”

      **Reia Duas-Luas** ([[Capitão dos bandidos]]) e dois [[Capanga|capangas]]. O **Arco do Meio-Dia** está no baú debaixo da bota dela. Ela o recebeu como pedágio de um ladrão que bebia a água do próprio cavalo. Não sabe para que serve. Ultimamente, sonha com ele.

      ## O que ela quer
      Ouro, não. Quer água para sessenta pessoas, e saber por que o seu poço está morrendo. O grupo é o primeiro a ter uma resposta.

      - **A verdade.** Quem contar dos poços e mostrar a planta dos canais faz com que ela se levante e vá olhar a água. Carisma (Persuasão) CD 12, sem rolar se deram água à gente dela.
      - **Um acordo.** Cosmo tem barris e vergonha. Oferecer a água dele em nome dele é ousado, e ele vai cumprir.
      - **Uma troca.** Ela aceita um item mágico, um segredo de alguém ou uma promessa séria, por escrito, no livro chamado “A devolver”.

      ## Se roubarem
      A fechadura é CD 14, e a cadeira dela range. Se escaparem, ela vai atrás com todo mundo, e chega bem na hora de [[11. A poeira sobe]].

      ## Se lutarem
      Ela luta de costas para a mesa e manda os capangas protegerem as tendas. Com metade dos pontos de vida, abaixa a espada e diz, sem fôlego: “Chega. Tem criança atrás de mim.” Cumpre a palavra se eles cumprirem a deles.

      Quando o baú se abre, há também um [[Broche da Proteção]] e 90 po. Ela empurra o broche pela mesa: “Era de alguém que não quis ouvir.” Então o poço da caverna gorgoleja, e para.
    `,
  },
  storm: {
    chapter: CANYON,
    title: '11. A poeira sobe',
    text: prose`
      > Na caverna, alguém grita. A água está girando. Desce como em uma banheira sem tampa e, quando o último gole se vai, uma voz sai da pedra, seca, educada e muito velha: “**Meu.**” Então o fundo do cânion começa a subir. É poeira, e há mãos dentro dela.

      O rei sentiu o arco. Em poucos minutos o cânion estará cheio de poeira até a borda, e sessenta pessoas precisam chegar à margem oeste por duas pontes que não foram feitas para correr. Reia e os capangas estão do lado do grupo, não importa o que tenha acontecido antes.

      ## Cinco rodadas
      Quatro [[Mephit da poeira|mephits da poeira]] atacam, ocultos no mapa: dois na primeira rodada, dois na terceira. Vão nas **cordas**. Cada ponte aguenta 15 de dano (CA 11), e a cada rodada:
      - **1ª rodada:** as famílias saem da caverna. Alguém tem que dizer para onde ir. Carisma (Persuasão ou Intimidação) CD 12.
      - **2ª rodada:** a ponte do sul perde as tábuas. Salvaguarda de Destreza CD 12 para quem estiver nela.
      - **3ª rodada:** a avó não vai embora sem os jarros. Dá para carregar a avó, ou os jarros. Duquesa consegue levar os dois.
      - **4ª rodada:** não se enxerga nada além de 4,5 m. Quem estiver com o gongo pode guiar os outros pelo som.
      - **5ª rodada:** os últimos atravessam, e alguém corta as cordas atrás deles.

      ## Como termina
      Para cada rodada sem uma boa ideia ou um teste bem-sucedido, uma família fica pendurada, e salvá-la custa a alguém 7 (2d6) de dano. Ninguém precisa morrer para isto ser sério.

      ## Na outra margem
      Contam as cabeças. Reia conta duas vezes. Depois tira o arco de dentro da própria camisa, se ele ainda estiver lá, e o entrega ao grupo. “Achem quem disse **meu**”, ela diz. “Tenho umas perguntas sobre propriedade.” Ela leva a sua gente para Sete Poços, para bater na porta de Cosmo. **Todos chegam ao 3º nível.** Siga para [[A estrada que não está lá]].
    `,
  },
  road: {
    chapter: CITY,
    title: 'A estrada que não está lá',
    text: prose`
      > A oeste do cânion não há rastros, nem arbustos, nem pássaros. Ao meio-dia aparece um lago no horizonte, azul, com palmeiras e torres brancas, de cabeça para baixo. Duquesa olha para ele com desprezo e vira à esquerda.

      O último acampamento de Vesk é fácil de seguir: ele jogou fora tudo o que não dava para beber. São dois dias de viagem, sem mapa.

      ## O lago no ar
      É uma miragem, mas teimosa. Mostra **Tessaru** como era: barcos, pontes, gente acenando. Quem olha por tempo demais faz uma salvaguarda de Sabedoria CD 12, ou sai andando para lá, feliz, até alguém o puxar pela manga. O que viram é verdade. Dê a eles uma vantagem na cidade: lembram onde ficava uma rua.

      ## Asas
      Dois [[Abutre gigante|abutres gigantes]] seguem o grupo por um dia e pousam quando alguém parece fraco. Preferem o saco de comida a uma briga. Com barulho, fogo ou um deles ferido, o outro desiste.

      ## O acampamento de Vesk
      Uma tenda rasgada, uma fogueira morta e um círculo de copos. Nas cinzas, uma página que não queimou: “Ele chama o Jonas de noite. Me chama também. O Jonas vai até a água. Eu vou para onde não tem nenhuma.” Sabedoria (Sobrevivência) CD 11: um homem, mancando, seguiu para as ruínas. Uma coisa de **oito patas** foi atrás dele, mais tarde, sem pressa.

      ## A cidade
      De tarde o vento cai, e eles a veem: telhados planos em fila, colunas, a ponta de um obelisco, tudo na altura dos pés, e entre eles uma rua que a areia deixou aberta. Sobe fumaça do meio. Alguém mora ali. Alguém está rindo. Siga para [[12. A rua dos telhados]].
    `,
  },
  avenue: {
    chapter: CITY,
    title: '12. A rua dos telhados',
    text: prose`
      > Vocês entram entre duas fileiras de colunas que um dia seguraram sombra. Dos dois lados, casas enterradas até o beiral; dava para pisar no telhado quase sem levantar o pé. O vento varreu as pedras da rua. Varreu também as pegadas, menos as frescas.

      Os gnolls estão na praça, mais adiante, e a fumaça vem de lá. Enquanto ninguém gritar, este lado da cidade é só do grupo.

      ## Os telhados
      São tábuas de novecentos anos com areia em cima. Até 50 kg não acontece nada. Com mais que isso: salvaguarda de Destreza CD 13, ou uma queda de 3 m para dentro da casa, 3 (1d6) de dano, com um barulho que vai longe.

      ## Duquesa vai às compras
      Alguém deixou um saco de tâmaras no telhado maior. Vesk, provavelmente. Antes que alguém diga alguma coisa, a camela está lá em cima. Depois não está mais. Um som muito ofendido sai do buraco.

      Ela está bem. Está em uma sala de jantar. Tirar de lá uma camela que pesa tanto quanto quatro pessoas é um problema para a mesa toda:
      - Desenterrar a porta por dentro: duas horas, e um teste de Força (Atletismo) CD 13 para não derrubar a parede.
      - Cordas, uma coluna de roldana e paciência: Força CD 15, menos 2 para cada boa ideia.
      - Suborná-la para subir a escada. Há uma escada. Ninguém pensou em olhar.

      ## Dentro da casa
      A mesa ainda está posta. Em uma gaveta há 40 po em moedas com uma cabeça coroada e, riscado no reboco, por uma criança: um círculo grande em cima de um rei pequeno, com raios em volta. A criança desenhou como uma **tampa em uma panela**.

      ## Saídas
      - Ao norte, uma loja de velas acesas: [[13. A loja do Velho Vintém]].
      - A leste, a fumaça e as risadas: [[14. A agulha caída]].
    `,
  },
  shop: {
    chapter: CITY,
    title: '13. A loja do Velho Vintém',
    text: prose`
      > O sino da porta toca, embora não haja sino, e porta, quase nenhuma. Dentro, nem um grão de poeira. Jarros em fila, livros por ordem de tamanho, duas velas. Atrás do balcão, um velhinho ajeita o avental, e dá para ver a estante através dele. “Fregueses!”, ele diz, com lágrimas nos olhos. “Entrem, entrem. Cuidado com o degrau. Antes tinha um degrau.”

      **Velho Vintém** é um [[Fantasma]], e o mais educado que existe. Morreu no balcão, em um dia comum, com as contas abertas. Naquele dia tinha atendido noventa e nove fregueses. Sempre fechava no **centésimo**.

      ## As mercadorias
      São de verdade, e têm preço. Ele aceita moedas de Tessaru, uma troca justa ou alguma coisa que nunca viu. Recusa presentes, pena e desconto.
      - [[Óculos da Noite]], “para ler na cama”.
      - [[Colar da Adaptação]], “para a época da poeira”. Protege contra tudo o que o rei sopra.
      - Uma [[Bandeja de Bronze]] com uma lua atrás. “Um homem com pressa me vendeu, por dois cantis de água. Mancava. Mal-educado.” É o quarto espelho de [[18. O salão das horas]].

      ## O que ele sabe
      Fala de Tessaru como se ela estivesse lá fora. O rei anda adoentado, dizem. A astrônoma sobe à torre de madrugada e desce chorando. Há um disco novo para o túmulo real, enorme. “Presente estranho. Não se dá uma **lâmpada** para um homem dormir.”

      ## O centésimo
      Quem fechar a primeira compra honesta é o número cem. Ele anota no livro, soma a coluna, e a conta bate. Ele ri. Desamarra o avental. As velas se apagam sozinhas, e o sino toca mais uma vez, do lado de fora.

      Se o roubarem ou o atacarem, ele só fica triste, e a loja está vazia: as mercadorias viram pó nas mãos deles. Se forem embora sem comprar, ele acena. Amanhã vai estar aqui.
    `,
  },
  gnolls: {
    chapter: CITY,
    title: '14. A agulha caída',
    text: prose`
      > No meio da praça está deitado um obelisco comprido como um navio, quebrado na base. Em volta, uma fogueira, dois couros em varas e ossos. Quatro criaturas com cabeça de hiena discutem por causa de uma bota. Ela ainda tem cadarço. Uma coisa muito maior, que não está presa a nada, ergue o focinho e olha bem para vocês.

      Quatro [[Gnoll|gnolls]] e uma [[Hiena gigante]]. Vieram seguindo a sede e comem o que sai das casas. Sabem que alguma coisa mora na construção redonda ao norte, e não vão mais lá. Antes eram seis.

      ## A luta
      - A hiena vem primeiro e vai em quem estiver sozinho. Os gnolls atiram de trás do obelisco e avançam quando alguém cai.
      - O obelisco dá meia cobertura, e dá para correr por cima dele. Ele balança. Força (Atletismo) CD 14, do lado de cima, o faz rolar: cada criatura no caminho faz uma salvaguarda de Destreza CD 13 ou sofre 10 (3d6) de dano de concussão.
      - Eles têm medo do escorpião. Quem imitar o estalo das garras dele, com Carisma (Atuação) CD 13, faz dois recuarem por uma rodada.

      ## Sem lutar
      - Em volta da praça, pelos telhados: Destreza (Furtividade) CD 13, e os telhados cedem como em [[12. A rua dos telhados]].
      - Carne jogada para o norte faz a hiena correr até os banhos. Os gnolls correm atrás dela, e o escorpião faz o resto.
      - Não dá para negociar com eles. Aceitam o que for oferecido, e depois comem quem ofereceu.

      ## O que eles têm
      No saco e no caixote há 65 po, uma [[Poção de Cura]] e uma excelente bota esquerda. No obelisco, quem limpar a areia pode ler, nas letras de Tessaru: “**Ele não se porá.**” Embaixo, riscado mais tarde com um prego, em outra letra: “**Vai, sim.**”
    `,
  },
  baths: {
    chapter: CITY,
    title: '15. Os banhos secos',
    text: prose`
      > Um salão redondo, sem teto, com uma piscina no meio, de azulejos azuis. Com água, devia ser uma beleza. Está cheia de areia de um lado, e do outro há ossos: uns velhos, brancos, e uns que ainda vestem um casaco. O casaco tem um caderno no bolso. A areia está muito lisa. É a única areia lisa desta cidade inteira.

      Um [[Escorpião gigante]] dorme debaixo dela, oculto no mapa. Ele sente passos. Acorda quando alguém anda no fundo da piscina, a não ser que ande bem devagar: Destreza (Furtividade) CD 14, uma vez na ida e outra na volta.

      ## Pegar o casaco sem o escorpião
      - Da borda, com uma corda, um gancho ou [[Mão Arcana]]: o caderno vem fácil. O arco é pesado e raspa nos azulejos. Um teste de Destreza CD 12, ou a areia se mexe.
      - Uma pedra jogada do outro lado faz o bicho sair por lá. Aí eles têm duas rodadas.
      - Água. Um cantil derramado do lado oposto, e ele vai beber. Também está com sede. Todo mundo está.

      ## A luta
      - Ele agarra um e ferroa o mesmo, e arrasta a presa para a areia. Quem estiver agarrado pode ser puxado por um amigo: Força CD 12.
      - Os degraus são a única saída rápida da piscina. A borda pede um teste de Força (Atletismo) CD 10.
      - Com um terço dos pontos de vida, ele se enterra e não volta mais.

      ## Vesk
      Veio para o lugar mais seco que conhecia, para o rei não o encontrar. Deu certo. Com ele estão o **Arco do Ocaso**, um [[Arco do Disco do Sol]], e o [[Caderno de Vesk]]. Debaixo de um banco, de alguém muito mais antigo: [[Botas de Caminhar e Saltar]].

      O caderno diz onde os ladrões leram sobre o disco: nas paredes de [[16. O salão dos reis]].
    `,
  },
  kings: {
    chapter: CITY,
    title: '16. O salão dos reis',
    text: prose`
      > Aqui quase não entrou areia. Seis colunas, dois juízes de pedra e, no fundo, um disco dourado na parede, que de perto é só gesso pintado. As paredes estão cobertas de figuras, todas da mesma mão paciente. Em um canto alguém deixou uma lanterna, uma corda e dois sacos de dormir. Ninguém dormiu neles.

      Dois do bando de Vesk ficaram aqui. Agora são [[Espectro|espectros]], ocultos no mapa, e saem das paredes quando alguém lê a última figura, ou ao pôr do sol.

      ## As três paredes
      - **Norte.** Um rei jovem abre canais, e sete vilas bebem. Todos sorriem. Ele era bom nisso.
      - **Sul.** O rei está velho. Proíbe os espelhos, depois o pôr do sol. Barcos o levam, vivo, para uma ilha debaixo da terra. O lago da figura diminui de um quadro para o outro.
      - **Leste.** Uma mulher em uma torre apanha o sol com um espelho e o manda para outro, e outro, escada abaixo, até um disco em cima de uma cama. O rei dorme. Em volta do disco há três figuras: a aurora, o meio-dia, o ocaso.

      Embaixo: “**Enquanto brilhar, ele dorme. Me perdoem. — Ilvane.**” Qualquer personagem consegue concluir o resto. Se ninguém concluir, um teste de Inteligência (História ou Religião) CD 11 diz com todas as letras: o disco era uma fechadura. A luz é a chave.

      ## A luta
      Os espectros querem que quem está acordado deixe de estar. Atravessam as colunas e nunca ficam em fila. **A luz do sol os machuca**: perto da porta oeste, ou na frente de um espelho que apanhe o último sol, eles têm desvantagem. Deixe o grupo descobrir isso aqui, porque mais tarde vai valer um reino.

      Se alguém disser o nome dos dois, que está no [[Caderno de Vesk|caderno]], Mira e Tuca, eles hesitam e perdem um turno.

      Na mão da estátua há 50 po que ninguém teve coragem de pegar. Na última figura, uma torre em um pico, com uma estrela em cima. Ela ainda está lá: dá para ver da porta. **Todos chegam ao 4º nível.** Siga para [[Mil e um degraus]].
    `,
  },
  steps: {
    chapter: TOWER,
    title: 'Mil e um degraus',
    text: prose`
      > A escada dá três voltas na montanha. Alguém numerou os degraus. No duzentos, o deserto é um tapete. No quinhentos, vocês estão acima dos abutres, e eles parecem sem graça. No oitocentos vocês entram em uma nuvem, e ela é molhada. **Molhada.** Duquesa fica ali de boca aberta, e nada neste mundo a tira do lugar.

      A subida leva um dia. Não tem mapa, e ninguém ataca. Deixe que respirem, riam e conversem sobre o que viram. Depois faça uma pergunta a cada um e leve a resposta a sério: o que o seu personagem faria com mais uma vida inteira?

      ## Na subida
      - **Degrau 212.** Um banco. Gravado nele, pequeno: “Longe demais. Vou voltar. — I.” No degrau 213: “Não. — I.”
      - **Degrau 480.** Um vão de 3 m onde a escada caiu. Um pulo fácil para uns, uma corda para os outros. Força (Atletismo) CD 10, e quem cai para na volta de baixo: 7 (2d6) de dano.
      - **Degrau 777.** Uma bacia de pedra cheia de água da chuva. Quem bebe recupera todos os Dados de Vida. Quem enche um cantil com ela tem uma coisa que o rei nunca provou: jogada em um dos Sedentos, ou no Copeiro, causa 10 (3d6) de dano radiante.
      - **Degrau 1000.** “Se você contar mais um, é o tipo de pessoa que eu gostaria de conhecer. — I.”

      ## Olhar para trás
      Da última volta dá para ver tudo: o cânion, os telhados da cidade e, muito longe, a mancha verde de Sete Poços. Está menor do que devia. Dos sete pontinhos dos poços, três ainda brilhavam quando eles partiram. Agora é um. **O Cego** secou.

      No alto há dois pilares, um terraço redondo e alguém deitado nele. Siga para [[17. A guardiã da porta]].
    `,
  },
  keeper: {
    chapter: TOWER,
    title: '17. A guardiã da porta',
    text: prose`
      > Ela está deitada entre os pilares, de patas cruzadas, com corpo de leão, asas dobradas e o rosto de uma mulher que acabou de terminar um livro e não gostou do final. “Visitas”, diz a esfinge. “Faz cento e quarenta anos. O último queria saber se eu era de verdade. Por favor, sejam melhores do que isso.”

      **Nona Hora** é uma [[Ginoesfinge]]. Ela não é uma luta. Se alguém a atacar, ela suspira, segura a pessoa com uma pata até ela pedir desculpas, e cobra duas histórias em vez de uma.

      Ilvane pediu que ela só deixasse entrar quem soubesse o que fazer com a luz. Ela se paga em histórias, e está com muita fome.

      ## O preço
      Eles escolhem um:
      - **Um enigma.** “De manhã saio com você, maior do que você. Ao meio-dia me escondo debaixo dos seus pés. De tarde volto a me gabar. Na casa do rei, fui proibida.” A resposta é **a sombra**. Três tentativas. É também o jeito de entrar na pirâmide, e ela diz isso se agradecerem.
      - **Uma história que ela não conheça.** Uma coisa que aconteceu com eles, contada por um dos personagens. Cada um na mesa conta um detalhe. Sem rolar. Se tiver a camela, ela quer conhecer a camela.
      - **Uma verdade.** Um deles diz alguma coisa que nunca contou aos outros. Ela guarda. É o único preço que chama de caro.

      ## Uma pergunta de volta
      Ela responde a uma, com franqueza. Sabe quem é Ozmereth, que ele só sangra quando o disco está aceso, e que Ilvane morreu aqui, muito velha, olhando para oeste para conferir se a luz continuava acesa.

      ## Antes de entrarem
      “Os espelhos têm dois guardas. Disseram a eles que ninguém devia tocar nos espelhos. **Ninguém** é uma palavra muito larga. Ah, e a lâmpada da biblioteca não é uma lâmpada.” Ela fecha os olhos. “Eu teria contado mais se vocês tivessem trazido chá.”
    `,
  },
  hours: {
    chapter: TOWER,
    title: '18. O salão das horas',
    text: prose`
      > O chão é um relógio de sol do tamanho do salão, doze horas de latão em pedra azul. Por uma fenda na parede entra uma única lâmina de luz, reta, que cai em um espelho de bronze sobre um suporte. O espelho a joga em lugar nenhum, contra a parede. No centro, debaixo de anéis de latão, um olho de vidro do tamanho de uma roda de carroça encara o teto e não vê nada.

      Quatro suportes: **aurora** (nordeste), **meio-dia** (sudeste), **ocaso** (sudoeste) e **meia-noite** (noroeste). O último não tem espelho. Na borda do mostrador: “**O dia dá uma volta na casa, e depois se senta no meio.**”

      ## A solução
      A luz tem que ir da aurora ao meio-dia, do meio-dia ao ocaso, do ocaso à meia-noite, e de lá para o olho. Virar um espelho custa uma ação. Acertar direitinho é um teste CD 13: Inteligência, Destreza ou ferramentas de funileiro. Falhar manda a luz para um lugar bobo e mostra para que lado foi demais.

      ## O espelho que falta
      - A [[Bandeja de Bronze]] da loja do fantasma tem um pino que cabe no furo. Há uma lua nos dois.
      - Um [[Espelho de Aço]], um escudo polido ou um peitoral na mão também servem. Quem segurar tem que ficar parado até o fim da cena.

      ## Os guardas
      Quando o segundo espelho se move, as estátuas do noroeste e do sudeste abrem os olhos. São duas [[Gárgula|gárgulas]], ocultas no mapa, e obedecem a uma ordem antiga.
      - Atacam quem tocou em um espelho por último. Não saem do salão.
      - **A luz as faz voltar a ser pedra.** Uma gárgula no feixe não pode se mover nem agir até o começo do próximo turno dela. Alguém virando espelhos vale mais aqui do que duas espadas.
      - Com as duas presas na luz ao mesmo tempo, ou quando alguém disser “Ilvane está dormindo, podem descansar”, elas voltam aos seus lugares.

      É a lição da última luta, com consequências mais leves. Se estiverem gostando, deixe durar. Quando a luz chegar ao meio, siga para [[20. O olho da torre]].
    `,
  },
  library: {
    chapter: TOWER,
    title: '19. A lâmpada que escuta',
    text: prose`
      > Nenhuma janela. Estantes em toda a volta, até onde o escuro começa. O sol nunca deve entrar aqui: faz mal aos livros. Em cima da mesa flutua uma luz pequena, firme, esverdeada, perfeita para ler. Quando vocês abrem a porta, ela chega um pouco mais perto, como quem puxa a cadeira.

      É um [[Fogo-fátuo]]. Mora aqui há séculos, e aprendeu uma coisa com a astrônoma: gosta que **leiam para ele**. Ela lia toda noite. Desde então, ninguém.

      ## O jogo
      Alguém lê em voz alta, sem parar, enquanto os outros procuram. Qualquer livro serve.
      - Quem lê faz um teste de Carisma (Atuação) CD 11 a cada dez minutos. Se falhar, a luz pisca e chega mais perto. Na segunda vez, ataca quem está lendo.
      - Fazer as vozes dá vantagem. Quem joga tem que fazer as vozes.
      - Cada um dos outros procura uma vez a cada dez minutos. Inteligência (Investigação) CD 12.

      ## O que há para achar
      Nesta ordem, uma coisa por sucesso:
      - O [[Diário de Ilvane]], aberto em cima da mesa. Conta como juntar a borda no olho da torre, e que a pirâmide se abre “**quando a agulha não tem nada a esconder**”.
      - Uma [[Gema da Claridade]], usada como marcador de página.
      - Uma [[Pérola do Poder]], no bolso de um casaco pendurado atrás da porta.
      - Uma [[Poção de Cura]] maior, com a etiqueta “para os joelhos”.

      ## Se virar luta
      Ele se apaga e ataca de trás das estantes. Não sai do escuro, e não segue ninguém até o salão. Livro queimado não volta. A esfinge vai perguntar qual.

      ## Um final feliz para uma lâmpada
      Se terminarem uma história, a luz diminui, satisfeita. Se alguém prometer voltar, ou deixar o livro aberto no capítulo seguinte, ela ilumina o caminho até a porta. Em Sete Poços há uma escola sem professor da noite. É só uma ideia.
    `,
  },
  lens: {
    chapter: TOWER,
    title: '20. O olho da torre',
    text: prose`
      > A luz dá uma volta no salão e se senta no meio. O olho de vidro se enche como um copo. Então o teto some: há um céu ali, mais antigo, e debaixo dele uma terra verde com um lago azul. Uma velha de mãos sujas de tinta olha para vocês, de muito longe. “Ah, que bom”, ela diz. “Alguém contou os degraus.”

      Não é um fantasma. É um recado, e não responde. Tem novecentos anos, e ela ensaiou.

      ## O que Ilvane diz
      - O rei não está morto, nem está vivo. É um homem que se recusa a terminar. Enquanto o disco brilha, ele dorme e enfraquece. **No escuro, nenhuma ferida o segura.**
      - A luz tem que entrar pela porta, atravessar a casa dele em linha reta e chegar à cama. Três espelhos em cima. No lago, outros. “Pus mais do que precisava. Não confiei no chão.”
      - “Ele vai oferecer alguma coisa a vocês. Vai ser uma coisa boa. Ele foi um bom rei, antes.”

      ## A borda
      No anel em volta do olho há três encaixes. Com os três arcos no lugar, a luz corre pelo ouro, e soa uma única nota, limpa, como um dedo na beira de um copo. A [[Borda do Disco do Sol]] está inteira. Ela aparece no mapa quando você revelar.

      Se alguém estiver tocando nela nesse momento, vê por um instante o que o disco vê: um lago escuro, quase vazio, e uma mão magra roçando a água. A mão tem pele. Antes não tinha.

      ## Para onde ir
      O último raio sai pela fenda e pousa em uma duna como outra qualquer, a meio dia para o sul. Tem uma beirada muito reta, para uma duna.

      **Todos chegam ao 5º nível.** Na descida, há fumaça ao pé da montanha: um acampamento, e dos grandes. Siga para [[A caravana dos espelhos]].
    `,
  },
  caravan: {
    chapter: TOWER,
    title: 'A caravana dos espelhos',
    text: prose`
      > Metade de Sete Poços está lá embaixo, e o cânion inteiro. Tendas, camelos, crianças, uma panela do tamanho de uma banheira. Tália Corda sobe ao encontro de vocês com uma cara que vocês nunca viram nela. Ela dormiu. “A Avó está com três metros de água”, diz. “A gente podia ficar lá sentado, contando. Achou melhor vir atrapalhar.”

      ## O conselho
      Todo mundo fala, e o grupo decide. Deixe que contem o que aprenderam, e veja quem leva a mal.
      - **Cosmo Tonel** sobe em um caixote e conta a verdade toda, se ninguém contou por ele. Há um longo silêncio. Então a **Capitã Reia** diz que uma vez roubou quarenta barris dele, e que retira o pedido de desculpas que tinha preparado.
      - **Gaspar** trouxe todas as bandejas, panelas e bacias da Última Sombra, polidas. Chora um pouco por causa da grande.
      - **Jonas** mal fica em pé. Ouve o rei engolir. Pode dizer quando ele está acordado, e para onde olha.
      - **Cochilo** se oferece para segurar um espelho. É um serviço em que se fica parado.

      ## O plano
      Ao meio-dia o sol cai na porta da pirâmide, só por alguns minutos. Com sessenta pessoas nas dunas, passando a luz de uma para outra, a porta tem sol **até o anoitecer**. É o que torna possível todo o resto.

      Pergunte a cada pessoa o que o seu personagem faz para ajudar antes de partir: ensinar, polir, rezar, contar uma piada. Cada um ganha de alguém uma **[[Poção de Cura]]**, com um nome amarrado nela.

      ## A noite anterior
      É o último momento de calma. Alguém toca, mal. Duquesa come um chapéu. Se algum dos personagens tem alguma coisa a dizer a outro, o lugar é este, e você pode ir buscar mais chá.

      De manhã, cavam, todos eles. Às onze, uma pá bate em pedra. Siga para [[21. A porta sem sombra]].
    `,
  },
  door: {
    chapter: STAIR,
    title: '21. A porta sem sombra',
    text: prose`
      > Eles só desenterraram a ponta, e ela tem a altura de uma casa. Na parede lisa e dourada não há porta, só o contorno de uma, fino como um cabelo. Na frente, uma agulha de pedra preta se ergue sobre uma placa redonda, e a sua sombra se deita na placa como o ponteiro de um relógio. Em cima, uma linha de letras antigas: “Eu me abro para quem não esconde nada.”

      A porta se abre quando a agulha **não tem sombra**.

      ## Jeitos de entrar
      - Esperar o meio-dia. Em uma hora o sol está bem em cima, a sombra escorrega para debaixo da agulha, e a pedra desce com um suspiro.
      - Uma luz bem em cima da agulha faz o mesmo: [[Luz]] em uma pedra na ponta de uma vara, ou um espelho e os ombros de alguém.
      - Quem cobrir a agulha com um pano ouve um clique. Ela estava escondendo alguma coisa, afinal. Salvaguarda de Destreza CD 13, ou 10 (3d6) de dano perfurante vindo da parede.

      ## A entrada
      Mostre o mapa. Uma escada desce até uma sala quadrada com dois juízes de pedra, e o primeiro **espelho da casa** está na linha da luz. Está inteiro. Olha para o chão, com educação.

      - Erguê-lo custa uma ação e nenhum teste. O feixe cruza a sala e bate na primeira porta. É de madeira e cheira a cedro.
      - Atrás do juiz da direita, pequena, a giz, está a marca de Vesk, e uma seta. Os ladrões passaram por aqui. Embaixo: “4ª placa. Perguntar ao Tuca.” Não dá mais para perguntar.

      ## A regra desta casa
      A luz corre pela linha dourada do chão. **Toda porta nessa linha tem que ficar aberta**, e todo espelho tem que olhar para o lado certo. Aqui as portas se fecham sozinhas, devagar, como quem escuta. O que as mantém abertas está em [[24. O relógio de areia]].

      Siga para [[22. As taças e os olhos]].
    `,
  },
  corridor: {
    chapter: STAIR,
    title: '22. As taças e os olhos',
    text: prose`
      > Um corredor, doze placas quadradas no chão, em duas fileiras. Em cada uma há uma figura: uma taça, um olho, uma taça, um olho. Nas paredes está pintada uma longa fila de gente carregando água. Todos olham para o chão. Nenhum olha para cima. Entre os pés pintados há furos, finos como juncos.

      ## A regra
      “O rei bebe. O rei não deve ser olhado.” Pode-se pisar nas **taças**, nunca nos olhos. As taças vão em zigue-zague, uma em cada par, então os passos têm que ser largos.

      - Passar sem pressa: Destreza (Acrobacia) CD 10. De armadura pesada, com desvantagem. Com a mão de quem já passou, com vantagem.
      - Quem pisa em um olho faz uma salvaguarda de Destreza CD 14: 14 (4d6) de dano perfurante, ou metade se passar. Os dardos vêm dos dois lados, então quem estiver na placa seguinte também rola.

      ## Pistas
      - Os servos pintados olham para as taças. É um teste de Sabedoria (Percepção) CD 12, ou basta alguém perguntar “para onde eles estão olhando?”
      - Inteligência (Investigação) CD 13 encontra os furos e seis dardos caídos no chão. A quarta placa tem uma mancha marrom.
      - Ferramentas de ladrão, CD 14: uma cunha debaixo de um olho trava a placa. São seis olhos, e há tempo para três antes de as portas começarem a se fechar.

      ## A luz
      As placas só sentem peso, então a luz passa. Quando a porta do fundo está aberta, o feixe atravessa o corredor na altura do peito. Quem anda nele vê a própria sombra indo na frente, muito comprida. Em uma casa onde as sombras eram proibidas, dá gosto.

      A porta do fundo não está trancada. É só pesada. Siga para [[23. Os que serviram]].
    `,
  },
  servants: {
    chapter: STAIR,
    title: '23. Os que serviram',
    text: prose`
      > Oito caixas de pedra estão ao longo das paredes, cada uma com um rosto gravado na tampa e, debaixo de cada rosto, um ofício: quem penteia, quem prova, quem diz sim. Seis estão fechadas. Duas, não. No meio do salão, um espelho de bronze pende torto do suporte, como um homem de pescoço quebrado.

      Duas [[Múmia|múmias]]: **quem prova** e **quem diz sim**. Esperam até o grupo estar no meio.

      ## A luta
      - São lentas e teimosas. Cada uma escolhe um alvo e não larga. Lembre-se da podridão nos punhos delas: quem a tem não recupera pontos de vida até ser curado.
      - São faixas e resina. O fogo as machuca em dobro, e ainda ilumina o salão.
      - Quem diz sim obedece a qualquer ordem clara dada com voz de rei: Carisma (Enganação ou Intimidação) CD 15, uma vez, e perde o turno fazendo isso.
      - Vencidas, não se levantam mais. Na luz do espelho, até parecem aliviadas.

      ## A podridão
      Cura-se com [[Remover Maldição]] ou outra magia que acabe com maldições. Sem isso: água da chuva do degrau 777, ou uma hora deitado no feixe de luz da entrada. Ilvane pensou em quem viria.

      ## O segundo espelho
      O pescoço está torto. Força CD 14 o endireita à força. Ferramentas de funileiro, CD 12, fazem isso sem o barulho. Se ele quebrar, a tampa polida de uma caixa serve, com alguém para segurar.

      ## Saídas
      - Ao norte, uma porta com uma roda gravada: [[24. O relógio de areia]].
      - Ao sul, uma porta com um laço de fita gravado: [[25. Os presentes que ninguém abriu]].
      - A leste, uma porta dourada, alta, sem maçaneta. Só se abre pelo relógio. Atrás dela, alguém está pondo a mesa.
    `,
  },
  clock: {
    chapter: STAIR,
    title: '24. O relógio de areia',
    text: prose`
      > Uma roda mais alta que vocês, de dentes de bronze, e uma menor ao lado. Na parede, duas bocas redondas. Em um poste há uma alavanca de cabo brilhante, e é fácil adivinhar que brilha porque todo mundo quis pôr a mão. Há areia no chão, não muita. No canto, um esqueleto de braços cruzados, enterrado até a cintura, com cara de quem tinha avisado que não ia dar certo.

      O relógio move as portas da casa. Quando se dá corda nele, **todas se abrem e ficam abertas até o anoitecer**. Enquanto se dá corda, a areia jorra das duas bocas, e a porta desta sala fica fechada.

      ## Dar corda
      A alavanca começa tudo. Daí em diante são precisos **três sucessos** na roda: Força (Atletismo) CD 13, ou ferramentas de funileiro, uma vez por rodada. Duas pessoas podem tentar, cada uma com a sua rolagem.
      - **1ª rodada:** areia até os tornozelos.
      - **2ª rodada:** até os joelhos. Terreno difícil.
      - **3ª rodada:** até a cintura. Salvaguarda de Força CD 12, ou a pessoa fica impedida.
      - **4ª rodada:** até o pescoço. Para gente pequena, por cima dele.
      - **5ª rodada:** quem não saiu prende a respiração.

      Com o terceiro sucesso, a areia para, a porta se abre, e a porta dourada do salão se escancara sem um som.

      ## Sendo espertos
      - Dá para tapar as bocas. Um saco de dormir e um teste de Força CD 12 seguram uma delas por duas rodadas.
      - Do lado de fora, a porta cede com 20 de dano ou um teste de Força CD 16, e a areia escorre por ela.
      - O esqueleto tem um martelo na mão. Estava para quebrar a roda pequena. Tinha razão: sem ela (CA 15, 10 pontos de vida), bastam dois sucessos.

      ## Se desistirem
      Também dá para escorar as portas com tampas de caixão, quatro delas, pesadas e barulhentas. O Copeiro vai ouvir, e vai estar em pé bem atrás da última.
    `,
  },
  gifts: {
    chapter: STAIR,
    title: '25. Os presentes que ninguém abriu',
    text: prose`
      > Quando ele era um rei jovem, as pessoas lhe mandavam presentes, e ele guardou todos. Potes de mel, uma cadeira para uma criança bem pequena, o desenho de um barco. Depois há uma prateleira sem nada, e daí em diante os presentes são mais caros, e todos continuam embrulhados.

      Uma sala quieta, para procurar e para um descanso curto. Aqui as portas não se fecham. Até os servos a evitavam.

      ## O que há
      - Na mesa, em um pano, uma espada grande polida como um espelho: [[Sol a Pino]]. O bilhete diz: “Ao nosso rei, para que se veja como nós o vemos. Os ferreiros de Tessaru.” Ele nunca abriu.
      - Um baú com 180 po, uma [[Poção de Cura]] maior e duas poções de resistência necrótica, que vão ser úteis daqui a mais ou menos uma hora.
      - Entre os potes, 60 po em uma meia. As economias de uma criança. “Para o rei comprar uma coisa bonita.”

      ## O outro baú
      São dois. O do canto tem um laço em cima. É um [[Mímico]], e está há novecentos anos com fome.
      - Sabedoria (Percepção) CD 14, ou só bom senso: há poeira em tudo nesta sala, menos nele.
      - Ataca quando tocam nele. Se alguém jogar comida antes, ele come, pensa um pouco e deixa passar. Dá até para levá-lo junto. Ninguém recomenda.

      ## Sol a Pino
      A lâmina apanha a luz como os espelhos de bronze. Quem a empunha pode usar uma ação para **fazer o papel de um espelho** por uma rodada, no feixe. Em [[A luta contra Ozmereth]], isso pode valer mais do que o fio.

      Alguém devia ler os bilhetes dos presentes. Eles fazem do rei mais um homem, e vai ficar mais difícil odiá-lo, e está certo assim.
    `,
  },
  feast: {
    chapter: STAIR,
    title: '26. A mesa do Copeiro',
    text: prose`
      > Duas mesas compridas, postas para quarenta. Pratos de ouro, com poeira servida em porções caprichadas. Quatro esqueletos de avental, muito eretos. Entre as mesas espera uma figura alta, de faixas douradas, com uma jarra de prata contra o peito. Ela faz uma reverência. “Chegaram tarde”, diz o Copeiro. “Mas o rei já disse que todos chegam tarde, comparados com ele. Sentem-se, por favor. Quem vai querer a água?”

      [[O Copeiro]] e quatro [[Esqueleto|esqueletos]] que servem as mesas.

      ## Questão de educação
      Ele não pode atacar um convidado. Quem se senta com uma taça à frente está a salvo enquanto ficar sentado e não fizer mal a ninguém. Os esqueletos obedecem à mesma regra. Então o grupo pode **conversar** primeiro, com as pernas debaixo da mesa.
      - Ele serve há novecentos anos, e nunca ouviu um obrigado. Diz isso sem emoção nenhuma, duas vezes.
      - Não deixa ninguém chegar à escada, nem ao espelho na frente dela. “A luz faz mal ao rei.”
      - Se um convidado se levantar, pegar a jarra e servir uma taça a **ele**, ele não sabe o que fazer. Carisma (Persuasão) CD 15, com vantagem se for a água da chuva da montanha. Se der certo, ele bebe, se senta e vira pó antes de a taça tocar a mesa.

      ## A luta
      - O Copeiro vai em quem estiver com a borda. Os esqueletos seguram os braços das pessoas para ajudar.
      - Ele usa Servir assim que pegar dois no cone, e de novo sempre que puder.
      - O **terceiro espelho** está na frente da escada, preto de fuligem. Limpá-lo custa uma ação. Depois uma segunda ação, Destreza ou Inteligência CD 13, o vira. Se os outros dois estiverem prontos, a luz cai no Copeiro: veja as características dele.

      ## Depois
      Em um dos jarros há uma [[Poção de Cura]] maior. Aqui dá para fazer um descanso curto, e é prudente. Escada abaixo, o feixe segue sem eles, direto para o escuro. Alguma coisa lá embaixo diz, bem baixinho: “Quem abriu as cortinas?”

      Siga para [[27. A margem]].
    `,
  },
  shore: {
    chapter: KING,
    title: '27. A margem',
    text: prose`
      > A escada acaba, e o teto também. A luz de vocês se perde em uma planície de lama rachada, com barcos deitados em cima e espinhas de peixe do tamanho de um braço. Seis canais secos saem das paredes, e um que ainda corre. Todos levam ao meio, onde há um anel de água preta e, dentro dele, uma ilha com quatro pilares, uma cama e um disco dourado, apagado.

      Mostre o mapa. Este era o lago de Tessaru. O canal que ainda corre é **a Avó**.

      ## O que se vê daqui
      - O caminho de pedra vai direto para a ilha. No meio há um vão de 3 m, com duas pedras para pular: Força (Atletismo) ou Destreza (Acrobacia) CD 11. Embaixo é só lama, até o joelho.
      - O **espelho do caminho** fica em cima dele. Se os três lá de cima estiverem prontos, o feixe da escada bate nele, e para.
      - Mais dois, na margem antiga: um ao norte, um ao sul. De qualquer um deles há uma linha limpa até o disco. Do caminho, não: a cama do rei está na frente.

      Então a luz vai **do caminho para uma das duas margens, e de lá para o disco**. Deixe que descubram, ou que a maga conte.

      ## Se alguma coisa lá em cima não estiver pronta
      O feixe pisca. No começo de cada rodada, role 1d6. Com um espelho faltando, há luz com 3 ou mais. Com dois faltando, com 5 ou mais. Se as portas só foram escoradas, o primeiro 1 fecha uma delas, e alguém tem que correr.

      ## A lama
      É terreno difícil, e tem memória: quem anda ali deixa pegadas que se enchem de água devagar. Debaixo dela dormem quatro [[Zumbi|zumbis]], ocultos no mapa. Um teste de Sabedoria (Percepção) CD 14 vê os dedos.

      Na ilha, alguém que estava deitado agora está sentado. Siga para [[28. A oferta do rei]].
    `,
  },
  offer: {
    chapter: KING,
    title: '28. A oferta do rei',
    text: prose`
      > Ele é magro, e alto, e está quase vivo. Há pele nas mãos dele, nova como a de uma criança, e ouro onde ainda não há pele. Apanha um pouco de água, bebe e estende a taça para vocês através do escuro. “Perdoem o estado da casa”, diz o Rei Ozmereth. “Parece que andei indisposto.”

      Ele não ataca primeiro. Tem modos, e não conversa com ninguém há novecentos anos. Enquanto ele fala, o grupo pode **andar**: cada boa resposta dá tempo de levar uma pessoa até um espelho. Se fizerem isso às claras, ele sorri e deixa. Não se lembra do que os espelhos fazem. Vai se lembrar.

      ## O que ele oferece
      - A cada um, o que mais quer, e ele adivinha bem: um poço que nunca seca, um céu com todas as estrelas, o nome de uma mãe perdida. Ele pode pagar. Seria até verdade.
      - À vila, um acordo: fica um poço, para sempre. Um. Em troca, alguém tem que descer todo ano e servir a água dele.
      - “Cavei esses canais com as minhas mãos. Eu tinha vinte anos. Contaram isso a vocês? Eles beberam por novecentos anos. Só estou pedindo de volta.”

      ## Respostas que doem
      - Os bilhetes dos presentes que ele nunca abriu. Ele pede para ouvir de novo.
      - O nome de Ilvane. “Ela gostava de mim”, ele diz, e pela primeira vez olha para o disco.
      - Uma taça da água da chuva. Ele bebe e fecha os olhos. **O primeiro turno dele na luta está perdido.**

      ## Sem acordo
      Se alguém aceitar, que os outros ouçam, e que tenham tempo de dizer alguma coisa. O rei não trapaceia. Só não sabe parar de beber, e qualquer poço que prometa estará seco em um ano.

      Quando recusarem, ou quando alguém tocar em um espelho, ele pousa a taça com cuidado. “Então vou ter que ficar com vocês também.” Siga para [[A luta contra Ozmereth]].
    `,
  },
  fight: {
    chapter: KING,
    title: 'A luta contra Ozmereth',
    text: prose`
      [[Rei Ozmereth]] na ilha dele. Dois [[Zumbi|zumbis]] se levantam da lama na segunda rodada, e mais dois na quarta. No escuro, ele recupera tudo o que perde. Não é para ser vencida só com espadas. É para ser vencida com o sol.

      ## Acender o disco
      Três coisas, em qualquer ordem:
      - **A borda.** Alguém ao lado do disco põe a [[Borda do Disco do Sol]] no lugar, com uma ação. Ela pula das mãos da pessoa e se fecha sozinha.
      - **O espelho do caminho.** Uma ação, Destreza ou Inteligência CD 13, vira o espelho para a margem norte ou para a margem sul.
      - **O espelho da margem.** O mesmo, na direção do disco. Quem resolveu [[18. O salão das horas]] tem vantagem em tudo isto.

      > A luz cruza a caverna uma vez, duas, e bate no ouro. Por um momento é meio-dia, em um lugar onde nunca tinha sido meio-dia. O disco canta. O rei cobre o rosto com as mãos novas e, pela primeira vez em novecentos anos, tem uma sombra.

      Daí em diante ele não se cura, perde as resistências e não pode sair da ilha.

      ## Como ele luta
      - Começa com Sede, em quantos puder. Depois vai em quem estiver com a borda. Não persegue ninguém na lama: manda os zumbis.
      - Entende os espelhos na segunda rodada. Daí em diante gasta as ações lendárias em Sopro de Poeira, que desvia um deles. Há duas margens. Se ele estragar uma, usem a outra. [[Sol a Pino]] pode fazer o papel de qualquer um.
      - Com menos de 40 pontos de vida, para de ser educado e bebe o anel de água em volta da ilha. No turno seguinte está seco, e qualquer um atravessa andando.

      ## Ajuda de cima
      Uma vez cada, quando a coisa ficar feia:
      - Reia e Tijolo descem a escada correndo e cuidam de dois zumbis.
      - Jonas, no alto da escada, grita para onde o rei vai olhar: vantagem em uma salvaguarda.
      - O feixe treme, quase morre, e aguenta. Lá em cima, alguém pegou no sono em pé, com uma bandeja nas mãos, exatamente no lugar certo.

      ## Vencer e perder
      Na luz, com 0 pontos de vida, ele não queima. Senta-se na beira da cama. “Já é noite?”, pergunta. Deixe alguém responder. Então ele se põe.

      Se o grupo cair, acorda na porta da pirâmide, carregado pela gente de Reia. A Avó está seca. O rei está de pé, andando para Sete Poços. Os espelhos estão do lado de fora, e o sol também. Eles têm até o anoitecer, e mais uma ideia. Siga para [[A água volta]].
    `,
  },
  home: {
    chapter: KING,
    title: 'A água volta',
    text: prose`
      > Primeiro, nada. Depois uma gota. Depois, em algum lugar atrás da parede, um barulho de multidão voltando para casa, e um a um os seis canais secos tossem, cospem novecentos anos de poeira e correm. A lama escurece. Os barcos se viram um pouco, como quem acorda. Vocês têm uns dois minutos para achar a escada.

      No jarro do rei há um [[Jarro da Água Infinita]]. Era nele que bebia quando era moço, quando cavava. No barco encalhado, um baú com 600 po, uma [[Poção de Cura]] maior e um [[Anel de Caminhar na Água]] que teria sido útil ontem.

      ## Do lado de fora
      É noitinha. Sessenta pessoas estão em pé nas dunas com panelas nos braços, e ninguém quer ser o primeiro a baixar a sua. **Cochilo** é acordado, recebe os parabéns e nunca descobre por quê.

      **Jonas Dedal** pede um copo de água. Toma um gole. Espera. Depois põe o copo no chão, ainda pela metade, e ri até ter que se sentar.

      ## Em Sete Poços
      - A Avó é a primeira a encher. A Faladeira é a última, e tem muito o que contar.
      - **Gaspar** enche um copo até a borda para cada um deles. A mão dele treme. Nunca tinha feito isso. Não vai fazer de novo.
      - **Cosmo Tonel** abre uma porta na décima segunda parede da casa. Os barris dele agora são da vila. Ele cuida das contas, e está feliz.
      - A gente de **Reia** fica. Ela risca a última linha do livro chamado “A devolver” e não sabe o que fazer com as mãos. Tália precisa de uma ajudante.

      ## O oitavo
      No meio da festa, Duquesa vai embora, anda cem passos areia adentro e se deita. Não levanta mais. Tália entende de camelos, e vai buscar uma pá. A dois metros, a areia está molhada.

      A vila dá ao grupo a [[Escritura do Oitavo Poço]] e deixa que eles escolham o nome. A vila também vai ter que trocar o seu. Ninguém está com pressa.
    `,
  },
  after: {
    chapter: KING,
    title: 'Se a campanha continuar',
    text: prose`
      O deserto é grande, e agora tem água. Alguns fios para puxar:

      - **Uma terra acorda.** Com o lago cheio, cresce capim nos telhados de Tessaru. Três vilas dizem que ela é sua. O único que tem escritura é um lojista morto há novecentos anos, se ainda não tiver fechado.
      - **Os outros fregueses.** Cosmo não era o único que encomendava de Vesk. No caderno há mais quatro nomes, mais quatro túmulos e quatro coisas que estavam penduradas em cima de alguém como uma tampa.
      - **As férias da esfinge.** Nona Hora já leu tudo duas vezes. Aparece na Última Sombra, ocupa o pátio inteiro e quer conhecer o mar. Precisa de escolta, ou melhor, o mar precisa.
      - **O professor da noite.** A lâmpada da biblioteca se mudou para a escola. As crianças nunca leram tão bem. Uma delas parece nunca estar em casa de noite.
      - **Quem ensinou.** Ozmereth aprendeu com alguém a não morrer. Atrás do disco, onde só a cama podia ver, há um nome. Não está na língua de Tessaru, e foi escrito por último.

      ## Sol e sombra
      Quem carrega [[Sol a Pino]] repara que nunca fica escuro de todo à sua volta. Quem segurava a borda quando ela se fechou às vezes sabe, sem olhar, onde está o sol. À meia-noite ele está debaixo dos pés, e indo para o lado certo.

      ## A última página
      Se este for o fim, termine junto do poço. Pergunte a cada pessoa a que o seu personagem brinda. Depois ponha um copo no meio da mesa para o rei, que o cavou, e pergunte quem bebe esse.
    `,
  },
};
