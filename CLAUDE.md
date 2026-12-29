# Instruções do projeto

Leia o `README.md` (como rodar) e o `docs/ROADMAP.md` (decisões e etapas) antes de mudar algo.

## Regras

- **Idioma do projeto:** código, identificadores, comentários, commits e o `README.md` em inglês; o resto da documentação em português.
- **Idiomas da plataforma:** inglês, o padrão, e português. Todo texto da interface fica em `apps/web/src/copy/en.ts` e `copy/pt.ts`; todo conteúdo (SRD e campanhas prontas) existe nos dois. O servidor não manda texto pronto para a tela: manda códigos, e cada pessoa lê no seu idioma. Os dados ficam em pés e quilos; `apps/web/src/characters/format.ts` mostra pés e libras em inglês e metros e quilos em português.
- **Nome do produto:** Map & Mist. No código, ele só aparece em `packages/shared/src/brand.ts`; na documentação, onde for preciso. Pacotes, banco e cookie usam nomes neutros (`@app/*`, `tabletop`). A exceção é o Docker e o endereço local, que usam `mapandmist`.
- **O servidor decide:** valide toda entrada com os esquemas de `packages/shared` e confira o papel da pessoa na campanha. O que é só do mestre nunca é enviado aos jogadores, nem escondido no cliente.
- **Regras de D&D 5e** ficam em `packages/dnd5e`, sem depender de mapa, chat ou sessão; a notação de dados, em `packages/dice`. Cada campanha guarda o seu sistema (`Campaign.system`).
- **Referências:** ao projetar algo, veja antes como outras mesas virtuais resolvem (Foundry VTT, Roll20, Owlbear Rodeo, PlanarAlly) e registre em `docs/ROADMAP.md` o que foi adotado. O fablepaws não é referência de estrutura.
- **Conteúdo:** só o SRD (CC-BY 4.0, com o texto exato de `packages/dnd5e/src/srd.ts`) ou conteúdo original. Nada de textos, artes ou aventuras dos livros, e nada de código ou arte de outras plataformas.
- **Símbolos** de criaturas, itens e magias são desenhados por nós em `apps/web/src/symbols/shapes.ts`. O símbolo de um token vai para os jogadores: não o deduza no cliente a partir da criatura, que só o mestre conhece.
- **Visual:** meio-termo entre fantasia noturna e os mapas pintados: cores suaves, luz de lanterna e brilho só em detalhes. O usuário achou o neon exagerado; não o traga de volta. As cores são as variáveis do começo de `apps/web/src/styles.css`.
- **Imagens que vêm com a plataforma** ficam em `packages/artwork` (`creatures`, `heroes`, `items`, `open`, os itens abertos, e `story`, os itens que só uma campanha pronta tem; o índice desses é só do servidor), com os índices em `src`. São feitas por `pnpm --filter @app/artwork draw`, pelo Codex, com a conta do usuário: para refazer uma, mude a descrição e rode com o nome dela; não edite a imagem nem o índice à mão. As do próprio site ficam em `site` e são feitas por `draw:site`. O código das de criatura vai para os jogadores: nunca use o nome no endereço, e carregue o índice delas só para o mestre. O usuário recusou o gerador local, e ele saiu do projeto: não o traga de volta. Nunca mande a descrição de um personagem para um serviço de fora sem o usuário decidir isso.
- **Nomes de personagens** são sempre em inglês e sérios, e os mesmos nos dois idiomas; em português, só o título é traduzido (“Irmã Helen”).
- **Campanhas prontas** ficam em `packages/adventures`. A capa de cada uma é uma cena de `site-descriptions.ts`, com o código dela, e não pode entregar a história. Os mapas são gerados por `pnpm --filter @app/adventures draw`: mude o desenho em `drawing`, não a imagem, e confira as posições dos tokens, tesouros e pinos.
- **Migrações** já aplicadas não são editadas; crie outra.

## Antes de dar algo por pronto

Rode `pnpm check` com o Docker aberto e confira telas novas no navegador, em tamanho de computador e de celular.
