# 🧩 Task 014 — Vídeos no canal da Copa Raízes, página do RessacaBol e partidas da Copa Canelada

- Status: done
- Type: feat
- Assignee: fernando-gatti
- Group: fase-4-evolucao
- Difficulty: 1

## Description
Os vídeos foram republicados no canal oficial ([@coparaizes](https://www.youtube.com/@coparaizes)), então os ids nas páginas mudam. O RessacaBol (06/08/2017) ganhou vídeo e o Fernando passou as escalações e resultados das seis partidas: o evento passa a ter página. Depois, a Copa Canelada ganhou as oito partidas, a classificação e o artilheiro.

## Tasks
- [x] Trocar os ids: Desafio de Natal #1 `JsQDR9OphmY`, #2 `wNEpePObYMk`, Taça Buscapé `mQsJeMDQQmM`, Copa Canelada `wrCqK32LNjY`
- [x] Campo `partidas` na coleção (times mudam a cada jogo) e seção "Partidas" na página, um card por partida (`Partidas.astro`)
- [x] Página `/ressacabol` com texto, partidas, foto e vídeo `e3ufgtRiubY`
- [x] Copa Canelada: oito partidas em cards, tabela de classificação calculada, escalação revisada (Felipe também no David FC; "Luiz") e artilheiro
- [x] Capa do vídeo quando o YouTube não tem `maxresdefault`
- [x] `pnpm lint && pnpm check && pnpm build`; conferido em 375 px e 1280 px

## Notes
- Depende de: task-005.
- `escalacao` passou a ter `[]` como padrão; a seção "Escalação" só aparece quando há times. Os `competitor` do SportsEvent juntam os times da escalação e das partidas, sem repetir.
- Os quatro vídeos antigos não têm a capa `maxresdefault` no canal novo (o build quebrava). O `VideoYoutube` consulta no build (HEAD) se ela existe; se não, usa a `sddefault` (640×480, 16:9 com faixas pretas) recortada em 640×360 com `fit="cover"`.
- O RessacaBol só tem uma foto (`ressacabol/ressacabol.webp`): é o topo e a única da galeria. O topo fica mais alto que nas outras páginas (a foto não é uma faixa 1920×360).
- Resumo da linha do tempo atualizado: em vez de "teve campeão, mas nem lembro mais qual", cita a artilharia (Moita e Zezinho, 3 gols cada).
- Cada partida é um par de times com `time` (sem ":"), `jogadores` (lista) e `gols`. O resultado ("Vitória do X", "Empate") e o destaque do vencedor saem dos gols. Cards em grade: duas colunas no desktop, uma no celular. Para leitor de tela, cada card tem uma frase com o placar e o resultado.
- Jogadores na partida são opcionais: com times fixos (Canelada) ficam só na escalação, e o card mostra placar e resultado. Partida pode ter `observacao` (na 04 da Canelada, Renatinho no lugar de Felipe no David FC).
- `classificacao: true` mostra a tabela (`Classificacao.astro`), calculada em `utils/partidas.ts`: ordena por vitórias, empates e saldo, sem pontos (a regra da Canelada era "mais vitórias levanta o troféu"). Fica desligada no RessacaBol, onde o mesmo nome de time teve jogadores diferentes. No celular a tabela cabe em 375 px; se um dia não couber, rola de lado sem alargar a página.
- Números conferidos com o texto da página: Walter FC 5V 1E 1D, Márcio Araújo FC 1V 1E 3D, David FC 1V 3D.
- Os ids antigos continuam citados na task-005, como registro.
