# 🧩 Task 002 — Layout base, menu, rodapé e SEO

- Status: done
- Type: feat
- Assignee: fernando-gatti
- Group: fase-0-fundacao
- Difficulty: 3

## Description
Hoje cada página repete o `<head>` inteiro, carrega o menu por `fetch("menu.html")` e repete o rodapé. As meta tags de redes sociais estão erradas (imagem relativa, `twitter:card` com caminho de imagem, `og:url` e `description` iguais em todas as páginas).

Esta task cria o esqueleto comum: um layout com `<head>` montado por props, menu e rodapé como componentes, e o CSS atual migrado.

## Tasks
- [x] `src/layouts/Base.astro` com props `titulo`, `descricao`, `imagem` (opcional, com padrão) e `canonical` derivado de `Astro.url`
- [x] `src/components/Seo.astro`: `description`, `canonical`, Open Graph (`og:title`, `og:description`, `og:image` **absoluta**, `og:url` da página, `og:type`, `og:locale=pt_BR`), Twitter (`twitter:card=summary_large_image`, título, descrição, imagem), `google-site-verification` só na home
- [x] Imagem padrão de compartilhamento 1200×630 (avaliar o `img/copa_1280x640.jpg`, hoje sem uso, ou o `img/padrao.jpg`)
- [x] Favicon (`favicon.png` → `public/`; avaliar gerar `.ico`/`apple-touch-icon`)
- [x] Fontes Raleway e Rammetto One via Fontsource (sem `fonts.googleapis.com`)
- [x] `src/components/Menu.astro` (links "Página Inicial", logo → `#topo`, "Linha do Tempo" → `/#linha-do-tempo` nas páginas internas quando a linha do tempo não estiver nelas)
- [x] `src/components/Rodape.astro` com o ano gerado no build (`new Date().getFullYear()`) e link do Instagram acessível (`aria-label`, hoje o `<a>` é vazio)
- [x] Indicador de leitura no layout
- [x] CSS: variáveis e base em `src/styles/global.css`; o resto vai para o `<style>` de cada componente conforme forem criados (`css/animacoes.css` incluído)
- [x] Home provisória usando o layout, com o banner (logo animado + seta de rolagem) e a seção "O que é a Copa Raízes?"

## Notes
- Depende de: task-001
- Visual igual ao atual: comparar lado a lado com o site no ar (375 px e 1280 px).
- Arquivos: `src/layouts/Base.astro`, `src/components/{Seo,Menu,Rodape,Banner}.astro`, `src/styles/{global,animacoes}.css`. O `<head>` recebe `titulo` (título completo da aba), `descricao`, `imagem` (opcional) e `temLinhaDoTempo` (padrão `true`, porque todas as páginas atuais têm a linha do tempo).
- Canonical e `og:url`: com `build.format: 'file'`, o `Astro.url.pathname` no build vem como `/index.html` e `/pagina.html`. O `Seo.astro` tira o `.html` e o `index` antes de montar a URL. A verificação do Google só sai na home.
- Imagem de compartilhamento: `copa_1280x640.jpg`, que estava sem uso, recortada para 1200×630 pelo `getImage` (`og:image:width`/`height` informados). A `padrao.jpg` (800×450) fica de fora.
- Favicon: `public/favicon.png` (256 px) e `public/apple-touch-icon.png` (180 px, gerado com `sips`). O `.ico` não foi feito: os navegadores atuais usam o PNG.
- `googlec03d548d51d7b2e8.html` copiado para `public/`, para a verificação por arquivo continuar depois da troca do domínio.
- Fontes: `@fontsource-variable/raleway` (normal e itálico) e `@fontsource/rammetto-one`.
- CSS: no global, só variáveis, base, tipografia, `.container`, `.trofeu`, `.data` e os keyframes (`animacoes.css`). Menu, rodapé, banner, indicador e `.sobre` foram para o `<style>` de cada componente. Linha do tempo, galeria, lightbox, vídeo, `.jogo`, `.detalhes`, `.escalacao` e `.button` entram nas tasks 003–005.
- Descoberta: o minificador de CSS reescreve `animation-range: cover 0% 10%` como `cover 10%`, e o menu aparecia já no topo. Troquei por `0% 10%`, que dá o mesmo intervalo numa timeline `scroll()`. O `cover 0% cover 30%` dos títulos sai como `cover cover 30%`, que tem o mesmo sentido.
- Correções em relação ao site atual: "COPA RAÍZES" com acento no rodapé; link do Instagram e seta do banner com texto para leitor de tela (`.visualmente-oculto`); seta do banner virou link para `#o-que-e`; `<main>` em volta do conteúdo; `alt` do logo do menu "Voltar ao topo" e troféu do rodapé decorativo (`alt=""`); meta `keywords` removida (o Google ignora).
- Conferido lado a lado com o site no ar em 1280 px e 375 px: banner, menu (escondido no topo, aparece com a rolagem), "O que é" e rodapé iguais. Nos dois, "Linha do Tempo" fica cortado na borda direita em 375 px: problema que já existe, para a task-008.
- Critério de aceite: a home gerada tem menu, banner, "O que é" e rodapé no HTML estático (sem `fetch`), e o validador do Facebook/LinkedIn (ou um `curl` do HTML) mostra `og:image` com URL completa.
