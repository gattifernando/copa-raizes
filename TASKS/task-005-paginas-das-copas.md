# 🧩 Task 005 — Páginas das copas

- Status: pending
- Type: feat
- Assignee: fernando-gatti
- Group: fase-1-conteudo
- Difficulty: 2

## Description
As três páginas (`desafio-de-natal.html`, `taca-buscape.html`, `copa-canelada.html`) têm a mesma estrutura: foto de topo, título com troféu, data, texto, escalação, galeria, vídeo opcional e a linha do tempo. Passam a ser uma rota dinâmica alimentada pela coleção `eventos`.

## Tasks
- [ ] `src/pages/[slug].astro` com `getStaticPaths` dos eventos com `pagina: true`
- [ ] Seções: topo, "sobre" (título com troféu, data, corpo Markdown, escalação), "O jogo / Os jogos" com `Galeria` e vídeo do YouTube (`lite-youtube` ou `iframe` com `loading="lazy"` e `title` descritivo), linha do tempo
- [ ] SEO por página: título, descrição própria (escrever uma para cada) e imagem de compartilhamento do evento
- [ ] Migrar o conteúdo das três páginas para os arquivos da coleção (texto, escalação, fotos, vídeo da Canelada `KT1GqjgTIeU`)
- [ ] Corrigir de passagem: "tamém" → "também"; `</div>` que faltam; hierarquia de títulos (a data deixa de ser `<h3>`)
- [ ] Conferir os endereços: `/desafio-de-natal`, `/taca-buscape`, `/copa-canelada`

## Notes
- Depende de: task-003, task-004
- Critério de aceite: as três páginas geradas têm o mesmo conteúdo das atuais (comparar texto e fotos lado a lado) e cada uma tem `og:title`, `og:description` e `og:image` próprios.
