# 🧩 Task 007 — Sitemap, robots, 404 e dados estruturados

- Status: done
- Type: feat
- Assignee: fernando-gatti
- Group: fase-2-qualidade
- Difficulty: 1

## Description
Completar o básico de SEO que hoje não existe e preservar a verificação do Google Search Console.

## Tasks
- [x] `@astrojs/sitemap` (gera `sitemap-index.xml`)
- [x] `public/robots.txt` apontando para o sitemap
- [x] `src/pages/404.astro` no visual do site, com link para a home e a linha do tempo (a Cloudflare serve o `404.html` com `not_found_handling: "404-page"` no `wrangler.jsonc`)
- [x] Manter a verificação do Google: meta tag na home e `googlec03d548d51d7b2e8.html` em `public/`
- [x] JSON-LD: `SportsEvent` nas páginas das copas (nome, data, local "Vinhático, Montanha - ES") e `WebSite`/`Organization` na home
- [x] Remover `meta keywords` (ignorada pelos buscadores) e `X-UA-Compatible`

## Notes
- Depende de: task-005
- Depois da task-010: reenviar o sitemap no Search Console.
- Critério de aceite: `dist/` tem `sitemap-index.xml`, `robots.txt`, `404.html` e o arquivo de verificação; o teste de pesquisa aprimorada do Google aceita o JSON-LD de uma página de copa.
- Sitemap: `@astrojs/sitemap` com `filter` que tira a 404. Saem `sitemap-index.xml` e `sitemap-0.xml` com as 4 páginas, sem barra no fim e sem `.html` (respeita `trailingSlash: 'never'` e `build.format: 'file'`).
- `public/robots.txt`: libera tudo e aponta para `https://coparaizes.com.br/sitemap-index.xml`.
- 404: `src/pages/404.astro` ("Bola fora!", links para a página inicial e a linha do tempo, botões no estilo do "Ver mais"). `Base` ganhou `indexar` (o `Seo` troca o canonical por `noindex`) e `<slot name="head" />`. `wrangler.jsonc` com `not_found_handling: "404-page"`.
- JSON-LD: `src/components/DadosEstruturados.astro` (escapa `<`) e `src/utils/dadosEstruturados.ts` (organização e local). Home: `@graph` com `WebSite` e `SportsOrganization` (logo PNG de 512 px, Instagram em `sameAs`, local). Páginas das copas: `SportsEvent` com nome e ano, descrição, URL, imagem do topo (1200 px), `startDate`/`endDate`, local "Vinhático, Montanha - ES", organizador e os times da escalação como `competitor` (`SportsTeam`). O `eventStatus` é `EventScheduled` (é o valor certo para evento que aconteceu na data marcada).
- `meta keywords` e `X-UA-Compatible` já não existiam na base Astro (só no `index.html` antigo, que fica até a task-009).
- Verificação do Google: a meta tag continua na home (`Seo.astro`) e o arquivo em `public/`. **Atenção**: na Cloudflare, `/googlec03d548d51d7b2e8.html` responde 307 para `/googlec03d548d51d7b2e8` (o `html_handling` padrão tira o `.html` de todo arquivo, como no `/copa-canelada.html`). O conteúdo continua acessível e a meta tag na home basta para manter a propriedade verificada; se o Search Console reclamar do arquivo depois da task-010, usar só a meta tag.
- Conferido no `wrangler dev` (`.claude/launch.json` ganhou `copa-raizes-wrangler`, porta 8787): `/`, as 3 copas, `robots.txt`, `sitemap-index.xml` e `sitemap-0.xml` dão 200; `/nao-existe` dá 404 com a página nova; `/copa-canelada.html` dá 307. 404 conferida em 1280 px e 375 px.
- Falta: o teste de pesquisa aprimorada do Google precisa do site público (ou colar o código); fazer depois da task-009, junto com o reenvio do sitemap depois da task-010.
- Visto de passagem (para a task-008): no celular, o menu da 404 quebra "Página Inicial" em duas linhas; na home, "Linha do Tempo" encosta na borda direita.

