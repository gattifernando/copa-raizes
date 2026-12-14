# 🧩 Task 002 — Layout base, menu, rodapé e SEO

- Status: pending
- Type: feat
- Assignee: fernando-gatti
- Group: fase-0-fundacao
- Difficulty: 3

## Description
Hoje cada página repete o `<head>` inteiro, carrega o menu por `fetch("menu.html")` e repete o rodapé. As meta tags de redes sociais estão erradas (imagem relativa, `twitter:card` com caminho de imagem, `og:url` e `description` iguais em todas as páginas).

Esta task cria o esqueleto comum: um layout com `<head>` montado por props, menu e rodapé como componentes, e o CSS atual migrado.

## Tasks
- [ ] `src/layouts/Base.astro` com props `titulo`, `descricao`, `imagem` (opcional, com padrão) e `canonical` derivado de `Astro.url`
- [ ] `src/components/Seo.astro`: `description`, `canonical`, Open Graph (`og:title`, `og:description`, `og:image` **absoluta**, `og:url` da página, `og:type`, `og:locale=pt_BR`), Twitter (`twitter:card=summary_large_image`, título, descrição, imagem), `google-site-verification` só na home
- [ ] Imagem padrão de compartilhamento 1200×630 (avaliar o `img/copa_1280x640.jpg`, hoje sem uso, ou o `img/padrao.jpg`)
- [ ] Favicon (`favicon.png` → `public/`; avaliar gerar `.ico`/`apple-touch-icon`)
- [ ] Fontes Raleway e Rammetto One via Fontsource (sem `fonts.googleapis.com`)
- [ ] `src/components/Menu.astro` (links "Página Inicial", logo → `#topo`, "Linha do Tempo" → `/#linha-do-tempo` nas páginas internas quando a linha do tempo não estiver nelas)
- [ ] `src/components/Rodape.astro` com o ano gerado no build (`new Date().getFullYear()`) e link do Instagram acessível (`aria-label`, hoje o `<a>` é vazio)
- [ ] Indicador de leitura no layout
- [ ] CSS: variáveis e base em `src/styles/global.css`; o resto vai para o `<style>` de cada componente conforme forem criados (`css/animacoes.css` incluído)
- [ ] Home provisória usando o layout, com o banner (logo animado + seta de rolagem) e a seção "O que é a Copa Raízes?"

## Notes
- Depende de: task-001
- Visual igual ao atual: comparar lado a lado com o site no ar (375 px e 1280 px).
- Critério de aceite: a home gerada tem menu, banner, "O que é" e rodapé no HTML estático (sem `fetch`), e o validador do Facebook/LinkedIn (ou um `curl` do HTML) mostra `og:image` com URL completa.
