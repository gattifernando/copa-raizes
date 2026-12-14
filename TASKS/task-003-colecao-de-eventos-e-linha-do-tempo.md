# 🧩 Task 003 — Coleção de eventos e linha do tempo

- Status: pending
- Type: feat
- Assignee: fernando-gatti
- Group: fase-1-conteudo
- Difficulty: 2

## Description
A linha do tempo (`timeline.html`) é HTML escrito à mão e injetado por `fetch` em todas as páginas. Cada evento vira um arquivo de dados numa content collection, e a linha do tempo é gerada a partir dela. A mesma coleção alimenta as páginas das copas (task-005).

## Tasks
- [ ] `src/content.config.ts` com a coleção `eventos` (loader `glob` em `src/content/eventos/`), schema Zod:
  - `titulo`, `data` (início) e `dataFim` opcional, `dataTexto` opcional (ex.: "Natal de 2007 e anteriores")
  - `resumo` (texto da linha do tempo), `imagem` (`image()`), `imagemAlt`
  - `oficial` (bool: mostra o troféu; são as copas citadas no "O que é")
  - `pagina` (bool: tem página própria) e `slug` igual ao endereço atual
  - opcionais para a task-005: `topo`, `escalacao` (times com nome e jogadores), `galeria` (imagens com alt), `video` (id do YouTube)
  - corpo em Markdown para o texto da página
- [ ] Um arquivo por evento (13 itens hoje: de "A raiz de tudo..." até "Especial de Natal 2024"), com o texto atual
- [ ] `src/components/LinhaDoTempo.astro`: ordena por data, alterna esquerda/direita, troféu nos oficiais, "Ver mais" só quando `pagina`
- [ ] Linha do tempo na home e nas páginas internas (como hoje)
- [ ] Corrigir de passagem: alt do item de 2007 ("disputa de 2017"), alts genéricos

## Notes
- Depende de: task-002
- Datas como `Date` no fuso `America/Sao_Paulo`; formatação em pt-BR num helper (`src/utils/datas.ts`), para não aparecer 24/12 no lugar de 25/12 por causa do UTC.
- Critério de aceite: a linha do tempo gerada tem os 13 itens, na mesma ordem e com os mesmos textos do site atual, e sem nenhum `fetch` na página.
