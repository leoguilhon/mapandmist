# Mesas, campanhas e inscrições

Definição de 28/12/2026. **Feita por inteiro:** as três etapas do fim deste documento estão prontas.

## Os dois conceitos

- **Mesa** é o grupo: quem joga, quantas vagas há, quem pode entrar e quem mestra.
- **Campanha** é o que se joga nela: história, mapas, criaturas, itens, fichas e conversa.

Uma mesa joga uma campanha por vez. Ao trocar, a anterior fica guardada na mesa, com tudo o que tinha, e pode ser retomada. O grupo continua o mesmo.

## As duas telas da mesa

| Tela        | Endereço               | Para quê                                                                                                                                          |
| ----------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Lobby**   | `/tables/:id`          | Antes e depois de jogar: grupo, quem está online, convite e campanha. O mestre escolhe, troca e retoma campanhas; o criador edita e exclui a mesa |
| **In game** | `/campaigns/:id/table` | O jogo, em tela cheia: mapa, fichas, dados e conversa. Abre pelo botão “Jogar” do lobby, e a seta volta para ele                                  |

- “Online” conta quem está em qualquer uma das duas.
- Quando o mestre troca a campanha, quem estava no jogo como jogador volta sozinho para o lobby, que já mostra a nova.
- Sem campanha, o lobby funciona igual, com convite e grupo, mas sem “Jogar” e sem mostrar quem está online.
- O mestre também abre a tela do jogo sozinho, a partir de “Minhas campanhas”, para preparar uma campanha que não está em jogo.

- No endereço do lobby, quem é de fora de uma mesa pública vê a página dela, com o botão para entrar. Assim o mesmo link serve para divulgar a mesa.

## A lista de mesas públicas

Fica em “Procurar” (`/find`), só para quem tem conta.

- A busca olha o nome, a descrição e o nome da campanha, sem diferenciar acentos nem maiúsculas. Todas as palavras precisam aparecer.
- Os filtros são o idioma da mesa, como se entra (na hora ou por pedido) e “Só com vaga”.
- As mais novas vêm primeiro, 24 por vez. A lista não se atualiza sozinha.
- O idioma da mesa é o que o grupo fala. Uma mesa nova começa com o idioma da conta de quem a cria.

## Regras da troca de campanha

- Uma campanha está em uma mesa só. Para levá-la a outra, o mestre primeiro a tira da atual, e ela volta para “Minhas campanhas”.
- Só o mestre vê as guardadas. Os jogadores perdem o acesso a elas até serem retomadas, mas os personagens continuam deles e podem ser guardados no perfil.
- Ao chegar a outra mesa, os personagens de quem não está nela ficam sem dono, com o mestre.
- Excluir a mesa desfaz o grupo e deixa as campanhas com quem mestra no momento. Excluir a campanha não desfaz a mesa.

## O que uma conta permite

| A pessoa pode                    | Como                                                                        |
| -------------------------------- | --------------------------------------------------------------------------- |
| Ver as mesas públicas            | Uma lista com busca e filtros: com vaga, tipo de inscrição e idioma         |
| Entrar em uma mesa               | Na hora, por pedido ou por link de convite                                  |
| Criar uma mesa                   | Com uma campanha pronta, uma sua, uma nova ou nenhuma, para escolher depois |
| Preparar campanhas sem mesa      | Ficam em “Minhas campanhas” até serem levadas a uma mesa                    |
| Acompanhar as mesas e os pedidos | Na página inicial: onde mestra, onde joga e o que espera resposta           |

## Quem pode entrar

| Mesa             | Aparece na lista | Como se entra                                             |
| ---------------- | ---------------- | --------------------------------------------------------- |
| Privada          | Não              | Só pelo link de convite                                   |
| Pública, aberta  | Sim              | Na hora, por ordem de chegada, até lotar                  |
| Pública, fechada | Sim              | A pessoa pede, com uma mensagem opcional, e alguém aceita |

- O número de vagas é de jogadores, de 1 a 20; o mestre não ocupa vaga. O padrão é 5, e uma campanha pronta traz o máximo de jogadores dela.
- Diminuir as vagas não remove ninguém: a mesa só fica lotada.
- O link de convite entra direto em qualquer mesa, mas também respeita as vagas.
- Quem decide a última vaga é o servidor, para duas pessoas não entrarem nela ao mesmo tempo.
- Lotada, a mesa continua na lista, sem aceitar entradas nem pedidos novos. Os pedidos feitos antes ficam esperando.
- A pessoa pode desistir do pedido. Quem foi recusado ou removido só volta por um convite; quem saiu por conta própria pode entrar de novo.
- Tornar a mesa privada tira-a da lista e não remove ninguém. Os pedidos que já esperavam continuam, e ainda podem ser respondidos.
- Cada pessoa pode esperar por até 20 respostas ao mesmo tempo.

## Avisos

Ficam na página inicial. Não há e-mail nem notificação do navegador.

- Quem é criador ou mestre vê em quais mesas há pedidos sem resposta, e responde no lobby.
- Quem pediu vê se ainda espera, se foi aceito ou se foi recusado. A resposta fica ali até ser dispensada; dispensar uma recusa não permite pedir de novo.

## O que quem é de fora vê

Em uma mesa pública: nome, descrição, idioma, nome e capa da campanha, nome e imagem do mestre, vagas e se o grupo está online agora, isto é, o mestre e pelo menos um jogador, no lobby ou no jogo. Mapas, conversa, fichas, história e os nomes dos jogadores ficam só para o grupo. Não dá para assistir.

Quem responde a um pedido vê o nome, a imagem e a mensagem da pessoa, e o perfil dela, se ela o compartilha. O e-mail nunca aparece. O perfil só fica visível por esse caminho enquanto o pedido espera. Os jogadores não veem os pedidos.

## Papéis

Quem cria a mesa começa como **criador e mestre**. Depois pode passar um dos papéis, ou os dois, para alguém do grupo. Toda mesa tem sempre um criador e um mestre.

| Ação                                                | Criador | Mestre | Jogador |
| --------------------------------------------------- | ------- | ------ | ------- |
| Mudar nome, vagas, visibilidade e tipo de inscrição | Sim     |        |         |
| Passar a posse da mesa ou o papel de mestre         | Sim     |        |         |
| Excluir a mesa                                      | Sim     |        |         |
| Aceitar ou recusar pedidos, convidar e remover      | Sim     | Sim    |         |
| Escolher, trocar e preparar a campanha              |         | Sim    |         |
| Ver a história e o que é secreto                    |         | Sim    |         |
| Sair da mesa                                        | (1)     | (2)    | Sim     |

1. O criador precisa passar a posse antes de sair.
2. Se o mestre sai, o papel volta para o criador.

- O primeiro que responde a um pedido, criador ou mestre, decide.
- O criador não remove o mestre: tira dele o papel, e aí a pessoa é um jogador.
- Um criador que não mestra é um jogador, ocupa uma vaga e não recebe os segredos.
- A campanha em jogo fica na mesa quando o mestre muda, para o grupo não perder nada. O mestre anterior pode levar uma cópia do que preparou, sem a conversa nem as fichas dos outros.

### Quando o mestre muda

- Todas as campanhas da mesa, a que está em jogo e as guardadas, passam a ser do novo mestre. Assim, ninguém fora dele guarda acesso aos segredos do grupo.
- Quem está no lobby ou no jogo é reconectado na hora com o novo papel, e o mestre anterior deixa de receber o que é secreto.
- O novo mestre vê também as mensagens privadas que os jogadores já tinham mandado ao mestre. A tela avisa disso antes de passar o papel.
- Os personagens que o novo mestre tinha como jogador continuam dele.
- A cópia é só das campanhas que a pessoa trouxe para a mesa. Ela escolhe se quer a cópia quando passa o papel ou sai; quando é o criador que tira o papel dela, a cópia é feita sempre.
- A cópia vai para “Minhas campanhas”, com mapas, criaturas, itens, história e personagens sem dono, e não muda mais junto com a original.

## O que acontece com o que já existe

Cada campanha que existia virou uma mesa privada com essa campanha, o mesmo grupo e o mesmo mestre, que passou a ser também o criador. Os links de convite continuaram valendo. Com as vagas, cada mesa ficou com 5, ou com uma por jogador se já tinha mais, até 20.

## Etapas

1. **Separar mesa e campanha** (feita): migração, criar mesa com ou sem campanha, trocar de campanha, “Minhas campanhas” e a divisão em lobby e in game.
2. **Mesas públicas** (feita): visibilidade, vagas, lista com busca e entrada livre.
3. **Inscrições e papéis** (feita): mesas fechadas, pedidos, avisos na página inicial, passar a posse e o papel de mestre.

## Depois

Assistir a uma mesa, fila de espera, agenda das sessões, e denunciar ou bloquear pessoas. O último precisa existir antes de o site ser aberto ao público.
