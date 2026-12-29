import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { PageId } from './pages.en.js';

const BEFORE = 'Antes de jogar';
const VILLAGE = 'A vila';
const MILL = 'O moinho';
const BELOW = 'Debaixo do moinho';
const ENDING = 'O fim';

export const PAGES: Readonly<Record<PageId, PageText>> = {
  happening: {
    chapter: BEFORE,
    title: 'O que está acontecendo',
    text: prose`
      Há duzentos anos, uma coisa sem nome bebeu o rio Manso até o fundo. Três famílias de Pedra-d’Água a prenderam atrás de uma porta de pedra e ergueram um moinho em cima, para ninguém cavar ali. Chamaram a coisa de **Sede**.

      A família do moleiro guardou uma regra, sem lembrar o motivo: a roda pequena do porão nunca pode encostar na roda grande.

      **Irmã Miriam** cresceu na vila. Quando ela tinha doze anos, o irmão Davy se afogou no Manso, e a família foi embora antes de o corpo aparecer. No mês passado ela voltou, dormiu no moinho e ouviu a voz de Davy atrás da porta, pedindo para sair. Não é Davy. É a Sede, que só sabe pedir com a voz de quem falta.

      Miriam prendeu dois mephits da poeira ao eixo com um anel de cobre. São eles que giram as pás sem vento. A roda grande agora raspa a porta, e a corrente de canecas leva o pó da pedra para cima, junto com o grão. Por isso a farinha é cinzenta, e **quem come dela sonha com a porta**: comeu um pedaço da fechadura.

      Quem come por três noites passa a andar dormindo. Uns cavam a beira do rio com as mãos. Outros, os **Despertos**, obedecem a Miriam sem saber que ainda dormem.

      O moleiro, **Thomas Rudd**, descobriu tudo e tentou separar as rodas. Miriam o trancou lá embaixo. Ela não quer ferir ninguém. Só não vai parar.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Como conduzir a noite',
    text: prose`
      A aventura cabe em uma sessão de três a quatro horas, com três a cinco personagens de 1º nível.

      ## Preparar
      - Em **Fichas** há quatro personagens prontos. Para entregar um, abra a ficha, toque em editar e escolha a pessoa em “De quem é”. O token vai junto.
      - Em **Mapas** estão o moinho e as câmaras. Os monstros e os tesouros já estão no lugar; o que a névoa cobre os jogadores não veem. Quem estiver ao lado de algo pode pegar, com as moedas que houver. O grupo abre os baús que alcançar e vê de uma vez o que há dentro. O do quarto está trancado, então é você quem o abre. O que está enterrado está oculto: revele quando acharem.
      - Os pinos numerados do mapa abrem estas páginas. Só você vê os pinos.

      ## Ritmo
      - Vila: 30 minutos. Uma conversa com Leah e uma ou duas perguntas por aí.
      - Moinho: 1 hora. A beira do rio, a casa e o térreo.
      - Debaixo do moinho: 1 hora e meia. Se o tempo apertar, pule a armadura da galeria.
      - A porta: 45 minutos, com o final.

      ## Os Despertos são gente da vila
      Eles não têm culpa. Reduzidos a 0 pontos de vida por um golpe corpo a corpo, podem só desmaiar, se quem atacou quiser. **Água fria no rosto** acorda um deles na hora: é uma ação, e o Desperto faz uma salvaguarda de Constituição CD 10. Se falhar, acorda confuso e sai da luta. Deixe pistas disso cedo.
    `,
  },
  arrival: {
    chapter: VILLAGE,
    title: 'A chegada',
    text: prose`
      > Vocês chegam a Pedra-d’Água no fim da tarde. Não há um sopro de vento: a fumaça das chaminés sobe reta, a roupa pende imóvel nos varais. E no alto da colina, junto ao rio, as pás do moinho giram. Devagar, sem parar, sem barulho nenhum.

      > Uma moça de avental sujo de farinha está parada no meio da rua, de braços cruzados, olhando para lá. Ela não se vira quando vocês se aproximam. “Três noites”, diz. “Vocês estão vendo também, não estão?”

      É **Leah Rudd**, dezenove anos, neta do moleiro. O avô subiu na primeira noite para travar as pás e não voltou. Ela subiu na segunda, ouviu gente andando debaixo do chão e desceu correndo. Tem vergonha disso.

      ## O que ela pede
      Que encontrem Thomas e parem o moinho. Ela oferece **40 po** guardadas para um telhado novo e pão de graça enquanto o moinho existir.

      ## O que ela sabe
      - A farinha dos últimos dias saiu cinza. Metade da vila comeu mesmo assim, porque era a que havia.
      - Quem comeu sonha com uma porta redonda, embaixo da água. Todos descrevem a mesma porta.
      - O avô repetia uma regra de família: “a pequena não encosta na grande”. Ela sempre achou que falava de galinhas.
      - Uma religiosa, Irmã Miriam, dormiu no moinho no mês passado. Era educada e fazia muitas perguntas sobre o porão.

      Quando o grupo estiver pronto, mostre o mapa do moinho.
    `,
  },
  people: {
    chapter: VILLAGE,
    title: 'Quem é quem',
    text: prose`
      **Leah Rudd**, neta do moleiro. Fala rápido, conta nos dedos, não chora na frente dos outros. Quer o avô de volta e quer deixar de ter medo daquela casa.

      **Thomas Rudd**, moleiro, setenta anos. Teimoso e engraçado mesmo trancado. Foi ele quem tirou o corpo de Davy do rio, trinta anos atrás, e o enterrou no alto do cemitério, numa cova sem nome, porque a família já tinha partido. Escreveu cartas que nunca tiveram resposta.

      **Irmã Miriam**, quarenta e dois anos. Voz baixa, mãos feridas de trabalhar na engrenagem. Chama todo mundo pelo nome. Acredita que está salvando uma criança.

      **Davy**, o irmão. Tinha oito anos e um apito de lata que não tirava da boca.

      **Flint e Slate**, os mephits. Reclamam em coro. Querem voltar para uma estrada bem seca e bem poeirenta.

      **A Sede**. Não tem rosto. Fala com a voz de quem você perdeu, sempre baixinho e sempre com sede.
    `,
  },
  asking: {
    chapter: VILLAGE,
    title: 'Perguntar pela vila',
    text: prose`
      Cada personagem pode procurar uma pessoa antes de subir. Escolha o que combinar com a cena.

      - **O padeiro, com olheiras.** Tentou assar o pão cinza. “Não cresce. Fica com gosto de moeda.” Ele sonhou com a porta duas vezes. Um teste de Sabedoria (Medicina) CD 12 mostra que ele não tem febre nem veneno: está exausto, como quem trabalhou a noite toda. As unhas dele estão cheias de barro.
      - **A mulher de um pescador.** O marido saiu dormindo ontem e ela o acordou com um balde de água. “Voltou na hora, xingando.” Entregue esta pista de graça: vale para os Despertos.
      - **A coveira.** Lembra da cova sem nome no alto do cemitério e do dia em que Thomas cavou sozinho. “Criança. Afogada. Ele nunca disse de quem.” Ela não ligou o fato a Miriam.
      - **As crianças da praça.** Cantam uma roda antiga: “Três mãos fecharam, três mãos vão abrir, a que tem sede não pode sair”. É a chave da [[5. A galeria das três mãos|galeria]].

      Uma prova da farinha, com [[detectar magia]] ou Inteligência (Arcanismo) CD 13: há pó de pedra encantada nela, de uma magia de aprisionamento.
    `,
  },
  river: {
    chapter: MILL,
    title: '1. A beira do rio',
    text: prose`
      > Três pessoas de camisola cavam a margem com as mãos. Estão de olhos abertos e não piscam. A mais próxima é uma senhora de uns sessenta anos, com terra até os cotovelos. Ela conta baixinho, a cada punhado: “mais perto… mais perto…”

      Os três são moradores [[Plebeu|sonâmbulos]]. Não atacam. Se alguém os segurar, continuam mexendo os braços no ar. Água no rosto os acorda, e há um rio inteiro ao lado.

      Acordados, têm frio, vergonha e uma lembrança: “tinha um menino chamando”.

      ## Nas covas
      Sabedoria (Percepção) CD 10, ou qualquer um que ajude a senhora a se levantar: ela aperta na mão um **[[Apito de Lata Amassado|apito de lata]]** amassado, preto de tão velho, com um D riscado. Estava enterrado na margem.

      Guarde esta pista com cuidado. O apito é de Davy, e é a melhor chance de acabar a noite sem luta. Thomas o reconhece. Miriam também.
    `,
  },
  house: {
    chapter: MILL,
    title: '2. A casa do moleiro',
    text: prose`
      > A lareira ainda está acesa. Sobre a mesa há dois pratos: um limpo, outro com um pão cinza partido ao meio. Em toda a casa há uma camada fina de pó, e nela só um par de pegadas, que sai e não volta.

      Não há perigo aqui. É um bom lugar para respirar e achar pistas.

      - **Na estante**: um [[Caderno de Contas do Moleiro|caderno de contas]] de cinco gerações. Na primeira página, em letra antiga: “Rudd guarda a roda. Palmer guarda a chave. Layton guarda o nome. A pequena não encosta na grande.”
      - **No baú do quarto** (trancado, Destreza com ferramentas de ladrão CD 12): 12 po, uma **[[poção de cura]]** (recupera 2d4 + 2 pontos de vida) e um maço de [[Cartas Devolvidas|cartas devolvidas]], todas para “família Layton, onde estiver”. Falam de um menino chamado Davy, encontrado três dias depois, e de onde está enterrado.
      - **Nos barris**: farinha boa, do mês passado. E um rato muito gordo que foge.

      **Layton** é o sobrenome de Miriam. Leah sabe disso, se alguém perguntar.
    `,
  },
  mill: {
    chapter: MILL,
    title: '3. O moinho por dentro',
    text: prose`
      > A mó gira sem ninguém por perto e o chão vibra nos pés de vocês. A farinha cai cinza, fina como cinza de verdade, e se junta em ondas pelo chão. Duas pessoas de roupa de dormir carregam sacos de um lado para o outro. Uma delas para, vira a cabeça e pergunta, sem mexer os olhos: “Vocês também ouviram?”

      Dois [[Cultista|Despertos]], o ferreiro e a filha do padeiro. Usam foices de colheita como cimitarras. Se alguém responder que sim, que ouviu, deixam o grupo passar. Se tentarem parar a mó ou abrir o alçapão sem isso, atacam.

      ## O lugar
      - A escada em espiral sobe até o eixo das pás. Ele está quente e o ar em volta cheira a estrada seca. Quem encostar o ouvido escuta alguém resmungar em Terran: “pra esquerda, Slate, pra ESQUERDA”.
      - Os sacos pendurados numa talha podem cair. Quem cortar a corda acerta uma área de 1,5 m: Destreza CD 12 ou 3 (1d6) de dano de concussão e a pessoa cai.
      - Tentar segurar a mó: Força (Atletismo) CD 20. Ela para por uma rodada e volta com um tranco.
      - A nuvem de farinha pega fogo. Uma chama aberta perto do chão, sem cuidado: cada criatura no térreo faz uma salvaguarda de Destreza CD 12 e sofre 7 (2d6) de dano de fogo, metade se passar. Avise antes.

      O alçapão está aberto. A escada leva ao [[4. O porão]]. Troque para o mapa das câmaras.
    `,
  },
  cellar: {
    chapter: BELOW,
    title: '4. O porão',
    text: prose`
      > O porão é mais velho que o moinho. As pedras aqui não foram cortadas pela mesma mão. No meio, uma roda de madeira do tamanho de uma carroça gira na altura do peito de vocês, e uma roda menor, nova, encosta nela dente com dente. Algo se mexe entre os sacos.

      Três [[Rato gigante|ratos gigantes]], redondos de tanta farinha, defendem os sacos. Estão ocultos: revele os tokens quando atacarem. Eles também andam dormindo e lutam até cair.

      ## As rodas
      A roda pequena está presa por um **pino de ferro**. Tirá-lo com a roda girando pede Força CD 17 e, se falhar, 3 (1d6) de dano. Se der certo, as pás param, mas a porta continua ligada aos mephits lá embaixo: Miriam percebe, e a surpresa se perde.

      ## Saídas
      - A leste, uma porta larga dá para o corredor da [[5. A galeria das três mãos|galeria]].
      - Ao sul, uma porta estreita dá para o [[7. O dormitório|dormitório]]. Quem escutar ouve roncos.
    `,
  },
  gallery: {
    chapter: BELOW,
    title: '5. A galeria das três mãos',
    text: prose`
      > Duas velas iluminam um painel de pedra com três cavidades redondas, cada uma com a forma de uma mão aberta. Acima delas, três frases gastas. Diante do painel há uma armadura de pé, coberta de limo seco, com as manoplas apoiadas no punho da espada.

      As frases dizem: **“Quem guarda a roda. Quem guarda a chave. Quem guarda o nome.”**

      A [[Armadura animada|armadura]] é o último guarda das três famílias. Ela só ataca quem atravessar a sala para o sul ou para o leste **sem pôr a mão no painel**. Miriam sabia o jeito: é uma Layton.

      ## Passar em paz
      - Três pessoas põem a mão ao mesmo tempo. A roda das crianças da vila dá essa pista.
      - Ou uma só pessoa das famílias. O apito de Davy na cavidade do nome também serve.
      - Inteligência (Investigação) CD 12: só há poeira remexida em volta do painel. O resto da sala ninguém pisa.

      Quem encostar a mão sente, por um segundo, muita sede. E depois o alívio de alguém que fechou uma porta.

      ## Saídas
      - A leste, a [[6. A cela|cela]], trancada.
      - Ao sul, uma fenda natural desce até [[8. A porta]]. Quem chega por ela tem vantagem para passar despercebido.
    `,
  },
  cell: {
    chapter: BELOW,
    title: '6. A cela',
    text: prose`
      > “Se é sopa, põe no chão. Se é sermão, pode voltar.” A voz é rouca, mas firme. Um velho magro está sentado na cama, de costas para a porta, remendando a própria bota com um fiapo de cobertor.

      É **Thomas Rudd**. A porta de ferro abre com ferramentas de ladrão (Destreza CD 13), com Força CD 16 ou com a chave que está no [[7. O dormitório|dormitório]].

      Ele não come há dois dias, porque reconheceu a farinha. Está fraco e não luta, mas quer ir junto.

      ## O que ele conta
      - A roda grande está raspando a porta. Quando o último risco de luz se apagar, ela abre.
      - **“Tem um pino na roda pequena, lá na sala da porta. Puxa para baixo, não para fora.”** Quem souber disso trava a engrenagem com uma ação, sem teste.
      - Miriam o tratou bem. Falou do irmão a noite inteira. Thomas não teve coragem de dizer que foi ele quem enterrou o menino.

      Se virem o apito com ele, Thomas fica quieto um bom tempo. “Estava na boca dele. Eu achei que tinha enterrado junto.”

      Levar Thomas até Miriam, com o apito, encerra a história sem luta: veja [[8. A porta]].
    `,
  },
  dormitory: {
    chapter: BELOW,
    title: '7. O dormitório',
    text: prose`
      > Três camas, uma mesa, restos de pão cinza. Dois homens dormem de olhos abertos. Um terceiro, de hábito marrom, está sentado diante de uma vela e copia, com letra de escola, sempre a mesma frase: “não falta muito”.

      O homem de hábito é **Irmão Caldwell**, um [[Acólito]] que veio com Miriam e provou a farinha “para dar o exemplo”. Os outros dois são [[Cultista|Despertos]].

      - Passar em silêncio: Destreza (Furtividade) CD 11 de cada um. Caldwell não olha para trás por vontade própria.
      - Se houver luta, Caldwell usa bênção nos outros e recua. Com metade dos pontos de vida, pede desculpas e se rende.
      - Acordado com água, ele chora e conta que Miriam não dorme há nove dias.

      ## Achados
      - No baú: 18 po, um frasco de óleo, **duas poções de cura** (2d4 + 2 cada) e a [[Chave da Cela|chave da cela]].
      - Na mesa: um [[Desenho da Porta|desenho da porta]] com 24 riscos. Dezoito estão pintados de preto.

      A porta larga a leste dá para um corredor que termina em [[8. A porta]]. O barulho da engrenagem cobre os passos.
    `,
  },
  door: {
    chapter: BELOW,
    title: '8. A porta',
    text: prose`
      > A sala é redonda e o teto pinga. No chão, cercado por um canal de água, há um disco de pedra largo como uma casa, com três mãos entalhadas no centro. Riscos de luz verde brilham na borda. Uma roda de madeira raspa a pedra, e a cada volta um risco treme. Duas criaturinhas de poeira, presas ao eixo por um anel de cobre, empurram e xingam.

      > De joelhos sobre o disco, uma mulher de hábito cinza encosta a orelha no chão. “Já vai, Davy”, ela diz. “Já vai.”

      [[Irmã Miriam]], dois [[Cultista|Despertos]] e dois [[Mephit da poeira|mephits]] presos.

      ## O relógio
      Restam **6 riscos acesos**. No fim de cada rodada em que a roda gira, apague um. Diga em voz alta: “cinco”. Se chegar a zero, veja [[Se a porta abrir]].

      ## Parar a roda
      - **Pelo pino**: uma ação na roda pequena, sem teste, para quem falou com Thomas. Sem essa dica, Força CD 15.
      - **Pelos mephits**: abrir o anel de cobre pede Destreza CD 12 com ferramentas de ladrão, ou 8 de dano num objeto de CA 15. Soltos, Flint e Slate agradecem com um espirro e vão embora voando. Se alguém os ferir antes, entram na luta do lado de Miriam.
      - **Pela roda**: CA 13, 20 pontos de vida, vulnerável a fogo. Um banco enfiado entre os dentes a trava por 1d4 rodadas.

      ## Falar com Miriam
      Ela para tudo para ouvir falar de Davy.
      - Mostrar o apito: Carisma (Persuasão) CD 12. Com Thomas presente, ou com as cartas da casa, **não precisa de teste**.
      - Sem provas: CD 17, e um risco se apaga a cada tentativa.
      - Convencida, ela pergunta para o chão: “Do que você tinha medo, Davy?” A voz não sabe responder. Miriam se levanta sozinha.

      ## Se houver luta
      Miriam fica sobre o disco, usa santuário em si mesma e o Fôlego do Rio em quem chegar perto da roda. Os Despertos bloqueiam as pontes de pedra. Quem cair no canal gasta metade do deslocamento para sair. Ela se rende com 7 pontos de vida ou menos.
    `,
  },
  open: {
    chapter: ENDING,
    title: 'Se a porta abrir',
    text: prose`
      > O último risco se apaga. Por um instante não acontece nada. Então a água do canal começa a correr para dentro do disco, sem fazer barulho, e a voz de um menino diz, bem perto do ouvido de cada um de vocês: “Que sede.”

      A pedra se levanta um palmo. Um braço da Sede sai pela fresta: use uma [[Sombra]], que aparece no centro do disco. Ela não quer matar, quer beber. Descreva a secura na boca e os lábios rachando.

      Miriam entende na mesma hora. Se estiver de pé, passa para o lado do grupo.

      ## Fechar
      - Três pessoas põem a mão nas três marcas, com uma ação cada, na mesma rodada. A porta desce.
      - Ou alguém a empurra: Força CD 18, com vantagem se houver ajuda.
      - Enquanto a porta estiver aberta, cada criatura viva na sala sofre 2 (1d4) de dano necrótico no fim da rodada.

      Se o grupo fugir, a Sede bebe o canal, depois o poço, depois o rio. De manhã, Pedra-d’Água acorda com um leito de lama e peixes pulando. É um final, e um ótimo começo para outra aventura.
    `,
  },
  rewards: {
    chapter: ENDING,
    title: 'Desfechos e recompensas',
    text: prose`
      > As pás dão mais uma volta, meia volta, e param. O silêncio que vem depois tem grilos, o rio e, lá longe, alguém rindo sem saber por quê. Então, pela primeira vez em quatro dias, venta.

      ## Miriam
      - **Convencida**: pede para ver a cova. Thomas vai com ela. No outro dia há um nome na pedra.
      - **Derrotada**: a vila quer expulsá-la. Leah quer que ela conserte o que quebrou. Deixe o grupo decidir.
      - **Morta**: Thomas a enterra ao lado do irmão.

      ## Recompensas
      - As 40 po de Leah, se aceitarem. Ela respeita mais quem negocia que quem recusa.
      - Pão de graça, que vale para sempre.
      - O **[[Apito de Davy]]**, se Miriam o der a alguém. Quem o sopra faz com que todos os que dormem a até 18 m acordem. Uma vez por dia.
      - Todos chegam ao 2º nível, se forem continuar.
    `,
  },
  after: {
    chapter: ENDING,
    title: 'Se a campanha continuar',
    text: prose`
      Alguns fios ficaram soltos de propósito.

      - **A família Palmer** guardava a chave. Ninguém em Pedra-d’Água se chama Palmer há três gerações. Onde está a chave, e o que ela abre?
      - **A farinha viajou.** Dois sacos cinzentos foram vendidos na semana passada a um mercador que seguia para o litoral.
      - **A Sede aprendeu nomes.** Meses depois, alguém do grupo ouve uma voz conhecida saindo de um poço.
      - **A estrada.** A uma semana de viagem fica Três Carvalhos, onde goblins andam roubando as carroças. É o começo de “O Dragão do Monte Cinza”, outra campanha pronta, que também começa no 1º nível: quem já está no 2º pode pular o primeiro capítulo.
    `,
  },
};
