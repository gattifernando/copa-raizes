# 🧩 Task 005 — Páginas das copas

- Status: done
- Type: feat
- Assignee: fernando-gatti
- Group: fase-1-conteudo
- Difficulty: 2

## Description
As três páginas (`desafio-de-natal.html`, `taca-buscape.html`, `copa-canelada.html`) têm a mesma estrutura: foto de topo, título com troféu, data, texto, escalação, galeria, vídeo opcional e a linha do tempo. Passam a ser uma rota dinâmica alimentada pela coleção `eventos`.

## Tasks
- [x] `src/pages/[slug].astro` com `getStaticPaths` dos eventos com `pagina: true`
- [x] Seções: topo, "sobre" (título com troféu, data, corpo Markdown, escalação), "O jogo / Os jogos" com `Galeria` e vídeo do YouTube (`lite-youtube` ou `iframe` com `loading="lazy"` e `title` descritivo), linha do tempo
- [x] SEO por página: título, descrição própria (escrever uma para cada) e imagem de compartilhamento do evento
- [x] Migrar o conteúdo das três páginas para os arquivos da coleção (texto, escalação, fotos, vídeo da Canelada `KT1GqjgTIeU`)
- [x] Corrigir de passagem: "tamém" → "também"; `</div>` que faltam; hierarquia de títulos (a data deixa de ser `<h3>`)
- [x] Conferir os endereços: `/desafio-de-natal`, `/taca-buscape`, `/copa-canelada`

## Notes
- Depende de: task-003, task-004
- Decisão de dados: os campos da página saíram da raiz do evento e foram para um objeto `conteudoPagina` (título e `dataFim` opcionais, `descricao`, `topo`/`topoAlt`, `escalacao`, `tituloJogos`, `galeria`, `videos` com id e título, `imagemCompartilhamento`). O corpo Markdown do arquivo é o texto da página. No Desafio de Natal, o conteúdo fica no #1 (título "Desafio de Natal", `dataFim` 26/12). O `getStaticPaths` falha o build se dois eventos tiverem conteúdo para a mesma página ou se um `pagina` apontar para uma página sem conteúdo.
- O `dataFim` da raiz do evento (da task-003) foi removido; agora só existe dentro de `conteudoPagina`.
- Data por extenso em `formatarDataLonga` (`src/utils/datas.ts`): "25 de dezembro de 2015", "25 e 26 de dezembro de 2008".
- Vídeos: eram dois no Desafio (`ZP-btDg2He4` e `bTc3p0Mkupk`), um na Buscapé (`G3GiKnfWWxk`) e um na Canelada (`KT1GqjgTIeU`). `iframe` com `loading="lazy"`, `title` com evento e data e domínio `youtube-nocookie.com` (o YouTube só grava cookie quando a pessoa dá play).
- Imagem de compartilhamento: foto dos times (Desafio: `04.jpg`; Buscapé e Canelada: a 1ª da galeria). Antes eram as miniaturas de 400 px da linha do tempo.
- `markdown.smartypants: false` no `astro.config.mjs`: o Astro trocava aspas retas por curvas e "..." por "…" no corpo das páginas, o que deixava o texto diferente do site atual e da linha do tempo.
- Hierarquia: data em `<p class="data"><time>`; "O jogo / Os jogos" virou `<h2>` com o mesmo visual do `<h1>` antigo. Ainda há dois `<h1>` por página (o do evento e o "Linha do tempo"), como na home: fica para a task-008.
- Fotos copiadas para `src/assets/eventos/{desafio-de-natal,taca-buscape,copa-canelada}/`, com `alt` escrito para cada uma (antes "Imagem 1"...) e para o topo (antes "Abertura").
- Conferido com o site no ar (1280 px e 375 px): o texto da seção "sobre" é igual nas três (só "também" corrigido), mesmo número de fotos (6, 6, 9) e de vídeos (2, 1, 1), e os 13 itens da linha do tempo. No `wrangler dev`: `/desafio-de-natal`, `/taca-buscape` e `/copa-canelada` respondem 200, `/copa-canelada.html` redireciona e `/nao-existe` dá 404.
- Critério de aceite: as três páginas geradas têm o mesmo conteúdo das atuais (comparar texto e fotos lado a lado) e cada uma tem `og:title`, `og:description` e `og:image` próprios.
