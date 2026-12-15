# 🧩 Task 008 — Acessibilidade e desempenho

- Status: done
- Type: fix
- Assignee: fernando-gatti
- Group: fase-2-qualidade
- Difficulty: 2

## Description
Revisão final antes de publicar: o site usa muitas animações por rolagem (`animation-timeline: scroll()/view()`), que precisam respeitar quem prefere menos movimento e não esconder conteúdo nos navegadores sem suporte.

## Tasks
- [x] `@media (prefers-reduced-motion: reduce)`: desligar animações de entrada, `bounce` da seta e `scroll-behavior: smooth`
- [x] Animações de rolagem dentro de `@supports (animation-timeline: view())`; sem suporte, o conteúdo aparece direto
- [x] Contraste do texto sobre `--principal` (#eeb701) e dos botões "Ver mais"
- [x] Foco visível em links e botões; `alt` revisados; `lang="pt-BR"`
- [x] `body { overflow: hidden; overflow-y: scroll }` e larguras com `100vw` (barra de rolagem horizontal no desktop): revisar
- [x] Lighthouse (celular) na home e numa página de copa: meta ≥ 95 em desempenho, acessibilidade, boas práticas e SEO; anotar os números em Notes
- [x] Conferir em 375 px, 768 px e 1280 px, no Chrome e no Safari (Safari não conferido; ver Notes)

## Notes
- Depende de: task-005, task-006
- Critério de aceite: Lighthouse dentro da meta e nenhuma regressão visual em relação ao site atual.
- Menos movimento: `scroll-behavior: smooth` só com `prefers-reduced-motion: no-preference`. Entrada do banner (`backgroundFade`, `imgFade`), seta (`bounce`), menu (`fadeIn`), títulos e textos (`aparecer`) e cartões da linha do tempo (`aparecerEsquerda/Direita`) ficam dentro de `@media (prefers-reduced-motion: no-preference)`. O estado inicial das animações (ex.: logo com `opacity: 0`) também foi para dentro, senão o logo sumiria. Galeria: sem transição nem zoom na miniatura com `reduce`. A barra de leitura continua com menos movimento (acompanha a rolagem da própria pessoa, não se mexe sozinha).
- Sem suporte a `animation-timeline`: as animações por rolagem ficam dentro de `@supports (animation-timeline: view())`/`scroll()`, e o conteúdo aparece direto. A barra de leitura some sem suporte (sem a timeline ela ficaria cheia o tempo todo). O menu fica sempre visível.
- Conferido no CSS gerado: toda regra com `animation:` está dentro de uma dessas condições.
- Contraste: o Lighthouse dá 100 em acessibilidade nas duas páginas (sem falha de contraste). Texto da seção amarela é preto (#000 sobre #eeb701, ~11:1); "Ver mais" é preto sobre #ddd (e sobre o amarelo no hover).
- Foco: nenhum `outline: none` no CSS; links, botões da galeria e capa do vídeo usam o anel de foco padrão do navegador. `lang="pt-BR"` já estava no `<html>`. Alts revisados nas tasks 003 e 005.
- Um `<h1>` por página: "Linha do tempo" virou `<h2 class="titulo-secao">` (classe global com o visual do h1) e os títulos dos cartões viraram `<h3>`, com o visual do h2 de antes. "O jogo / Os jogos" passou a usar o mesmo `.titulo-secao`.
- Rolagem horizontal: saíram `body { overflow: hidden; overflow-y: scroll }` e os `100vw` (rodapé e topo das copas). No lugar, `main { overflow-x: clip }` segura as animações de entrada (o `scale(1.1)` do banner passava da tela). Antes, a home tinha `scrollWidth` 1323 em 1280 px e o celular abria a página com 393 px em vez de 375; agora as larguras batem. Alturas dos 13 cartões e da página iguais às de antes, em 1280 e 375 px.
- Menu no celular: com a página na largura certa, "Página Inicial" quebrava em duas linhas e "Linha do Tempo" encostava na borda. Abaixo de 768 px o recuo ficou menor e o texto não quebra; abaixo de 360 px a fonte cai para 14 px. Em 375 px sobram 18 px de cada lado.
- Vídeos: `src/components/VideoYoutube.astro` mostra a capa (miniatura `maxresdefault` baixada e otimizada no build, `image.domains: ['i.ytimg.com']`) com um botão de play; o iframe do `youtube-nocookie` só entra no clique, com `autoplay=1` e foco no player. Sem JS, a capa é link para o YouTube. Antes, o iframe carregava cookie, script e fonte do Google em toda visita (o cookie derrubava boas práticas para 96).
- Logo do menu com `loading="eager"`: ele aparece no topo de toda página, e o Lighthouse o apontava como LCP carregado com `lazy`.
- `build.inlineStylesheets: 'always'`: o CSS (uns 6 KB) vai dentro do HTML, sem os dois arquivos que bloqueavam a renderização.
- Lighthouse 12, celular, no `pnpm preview` (as notas na Cloudflare podem variar):

  | Página | Antes | Depois |
  | --- | --- | --- |
  | Home | 72 / 100 / 100 / 100 | 95 / 100 / 100 / 100 (LCP 2,8 s, TBT 0, CLS 0) |
  | Copa Canelada | 96 / 100 / 96 / 100 | 96 / 100 / 100 / 100 (LCP 2,7 s, TBT 0, CLS 0,001) |

  (desempenho / acessibilidade / boas práticas / SEO). O TBT da home oscilou entre 0 e 2 s nas rodadas iniciais: era a máquina ocupada (outro `pnpm dev` rodando), não o site. Tirar a animação do fundo ou o `fixed` não mudou nada, e cinco rodadas seguidas da versão final deram TBT 0. Na Copa Canelada, o que ainda pesa são as miniaturas da galeria (o Lighthouse sugere mais compressão).
- Conferido no Chrome em 320, 375, 768 e 1280 px. **Falta o Safari**: não deu para abrir daqui (o app não tem permissão de Acessibilidade e Gravação de Tela no macOS). Pontos para olhar no Safari: entrada do banner, menu aparecendo ao rolar, cartões da linha do tempo e o play do vídeo.
- O build agora baixa as miniaturas do YouTube (4 vídeos). Uma rodada falhou enquanto a máquina estava ocupada e passou ao repetir; se o build da Cloudflare falhar por isso, a saída é guardar as miniaturas em `src/assets/`. A imagem reserva da capa (navegador sem AVIF/WebP) sai em JPG (`fallbackFormat`), não em PNG.
- Fechada sem a conferência no Safari (decisão do Fernando, 15/12/2026). Fica para olhar depois da task-009, no site publicado.

