# 🧩 Task 007 — Sitemap, robots, 404 e dados estruturados

- Status: pending
- Type: feat
- Assignee: fernando-gatti
- Group: fase-2-qualidade
- Difficulty: 1

## Description
Completar o básico de SEO que hoje não existe e preservar a verificação do Google Search Console.

## Tasks
- [ ] `@astrojs/sitemap` (gera `sitemap-index.xml`)
- [ ] `public/robots.txt` apontando para o sitemap
- [ ] `src/pages/404.astro` no visual do site, com link para a home e a linha do tempo (a Cloudflare serve o `404.html` com `not_found_handling: "404-page"` no `wrangler.jsonc`)
- [ ] Manter a verificação do Google: meta tag na home e `googlec03d548d51d7b2e8.html` em `public/`
- [ ] JSON-LD: `SportsEvent` nas páginas das copas (nome, data, local "Vinhático, Montanha - ES") e `WebSite`/`Organization` na home
- [ ] Remover `meta keywords` (ignorada pelos buscadores) e `X-UA-Compatible`

## Notes
- Depende de: task-005
- Depois da task-010: reenviar o sitemap no Search Console.
- Critério de aceite: `dist/` tem `sitemap-index.xml`, `robots.txt`, `404.html` e o arquivo de verificação; o teste de pesquisa aprimorada do Google aceita o JSON-LD de uma página de copa.
