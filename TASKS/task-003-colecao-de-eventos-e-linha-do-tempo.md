# 🧩 Task 003 — Coleção de eventos e linha do tempo

- Status: done
- Type: feat
- Assignee: fernando-gatti
- Group: fase-1-conteudo
- Difficulty: 2

## Description
A linha do tempo (`timeline.html`) é HTML escrito à mão e injetado por `fetch` em todas as páginas. Cada evento vira um arquivo de dados numa content collection, e a linha do tempo é gerada a partir dela. A mesma coleção alimenta as páginas das copas (task-005).

## Tasks
- [x] `src/content.config.ts` com a coleção `eventos` (loader `glob` em `src/content/eventos/`), schema Zod:
  - `titulo`, `data` (início) e `dataFim` opcional, `dataTexto` opcional (ex.: "Natal de 2007 e anteriores")
  - `resumo` (texto da linha do tempo), `imagem` (`image()`), `imagemAlt`
  - `oficial` (bool: mostra o troféu; são as copas citadas no "O que é")
  - `pagina` (bool: tem página própria) e `slug` igual ao endereço atual
  - opcionais para a task-005: `topo`, `escalacao` (times com nome e jogadores), `galeria` (imagens com alt), `video` (id do YouTube)
  - corpo em Markdown para o texto da página
- [x] Um arquivo por evento (13 itens hoje: de "A raiz de tudo..." até "Especial de Natal 2024"), com o texto atual
- [x] `src/components/LinhaDoTempo.astro`: ordena por data, alterna esquerda/direita, troféu nos oficiais, "Ver mais" só quando `pagina`
- [x] Linha do tempo na home (nas páginas internas entra com a task-005, que cria essas páginas)
- [x] Corrigir de passagem: alt do item de 2007 ("disputa de 2017"), alts genéricos

## Notes
- Depende de: task-002
- Datas como `Date` no fuso `America/Sao_Paulo`; formatação em pt-BR num helper (`src/utils/datas.ts`), para não aparecer 24/12 no lugar de 25/12 por causa do UTC.
- Decisão: `pagina` virou texto (o endereço, ex.: `desafio-de-natal`) em vez de bool + `slug`, porque o Desafio de Natal #1 e o #2 apontam para a mesma página. O "Ver mais" aparece quando `pagina` existe. Os campos da página (`topo`, `escalacao`, `galeria`, `video`, corpo) ficam opcionais; na task-005, decidir qual dos dois Desafios guarda o conteúdo da página (ou se a página ganha título e data próprios).
- Datas: o arquivo guarda `AAAA-MM-DD`, que vira meia-noite UTC. O `src/utils/datas.ts` formata com `timeZone: 'UTC'`, o que devolve exatamente o dia escrito (com `America/Sao_Paulo` o 25/12 viraria 24/12). Conferido: as 13 datas saem iguais às do site atual.
- `resumo` aceita `*ênfase*` (só o Futebol na Roça usa), convertido por `src/utils/texto.ts`, que escapa o HTML antes.
- A data passou de `<h3 class="data">` para `<p class="data"><time datetime>`, com a mesma aparência (margem 0, altura de linha normal). A lista virou `<ol>`. O "Ver mais" ganhou "sobre <título>" para leitor de tela.
- Alts escritos olhando cada foto (o do item de 2007 dizia "disputa de 2017"; o do Thereza 85 dizia "futebol na Roça").
- Biome: arquivos `.md` ficam fora (`!**/*.md`). O formatador de Markdown do Biome quebrava o frontmatter (tirava a indentação dos blocos `>-` e trocava `*` por `_`).
- Imagens das miniaturas copiadas para `src/assets/eventos/` (originais em `img/` ficam até a task-009).
- Conferido com o site no ar em 1280 px e 375 px: mesmos 13 itens, mesma ordem, mesmos textos (comparação do `innerText` de cada item) e mesma altura dos cartões.
- Critério de aceite: a linha do tempo gerada tem os 13 itens, na mesma ordem e com os mesmos textos do site atual, e sem nenhum `fetch` na página.
