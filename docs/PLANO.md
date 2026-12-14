# Plano da Copa Raízes

Migração do site [coparaizes.com.br](https://coparaizes.com.br) de HTML/CSS puro (com deploy por FTP na Locaweb) para **Astro**, publicado na **Cloudflare**, no mesmo modelo do `jhulia-site` (`~/projetos/DEV/jhulia/jhulia-site`). As tarefas estão em [`TASKS/`](../TASKS/README.md), uma por arquivo.

## 1. Objetivo

- Mesmo conteúdo e visual de hoje, sem regressão: página inicial, linha do tempo e as páginas das copas (Desafio de Natal, Taça Buscapé, Copa Canelada).
- **Mesmos endereços**: `/`, `/desafio-de-natal`, `/taca-buscape`, `/copa-canelada` (links já compartilhados continuam funcionando).
- HTML completo gerado no build: menu e linha do tempo deixam de ser carregados por `fetch()`.
- Código sem repetição: layout, menu, rodapé, galeria e cabeçalho de SEO como componentes; eventos como dados.
- Imagens otimizadas no build (hoje são ~12 MB de JPG/WebP sem tratamento).
- Hospedagem na Cloudflare, com build disparado pelo push na `main`; sair do FTP da Locaweb.

## 2. Situação atual (dezembro de 2026)

| Item | Hoje |
| --- | --- |
| Código | HTML + CSS puro; `menu.html` e `timeline.html` injetados por `fetch()` |
| Páginas | `index`, `desafio-de-natal`, `taca-buscape`, `copa-canelada` |
| Deploy | GitHub Actions → FTP (`SamKirkland/FTP-Deploy-Action`) para `/public_html/` na Locaweb; envia o repositório inteiro |
| URLs sem `.html` | `.htaccess` (com bug: o redirecionamento http→https acrescenta `.html` a qualquer caminho) |
| DNS | Nameservers da Locaweb (`ns1..3.locaweb.com.br`), A → `191.252.83.248` |
| E-mail | MX na Locaweb (`mx.core.locaweb.com.br` e outros); **não é usado e será descartado** (decisão de 14/12/2026) |
| Google | Verificação por meta tag (no `index.html`) e por arquivo (`googlec03d548d51d7b2e8.html`) |

### Problemas encontrados

1. Menu e linha do tempo via `fetch()`: conteúdo invisível para buscadores e prévias de link, e "pisca" ao carregar. As duas funções inline têm o mesmo nome (`carregarAnteriores`).
2. Open Graph quebrado: `og:image` relativo (`./img/padrao.jpg`), `twitter:card` com caminho de imagem em vez de `summary_large_image`, `og:url` igual em todas as páginas, `description` igual em todas.
3. Galerias escritas à mão (miniatura + lightbox + anterior/próxima para cada foto), repetidas em cada página.
4. Imagens pesadas e sem tamanhos responsivos; 8 imagens no repositório que nenhuma página usa (`img/2007/2007.webp`, `img/2017-2/ressacabol.webp`, `img/2017-3/tiodudabol.webp`, `img/2017-4/futebol_na_roca.webp`, `img/2018-1/thereza85.webp`, `img/2018-2/gabrielbol.webp`, `img/2022/bodas_de_prata.webp`, `img/copa_1280x640.jpg`); pasta `img/2024/` vazia.
5. Conteúdo: "© 2025" fixo no rodapé; alt "Imagem da disputa de 2017" no item de 2007; "tamém" em `copa-canelada`; galerias com alt genérico ("Imagem 1"); `<h3>` usado como data logo após `<h1>`; seções sem fechar `</div>` em `desafio-de-natal` e `taca-buscape`.
6. Animações sem `prefers-reduced-motion`; animações por `animation-timeline` sem alternativa onde o navegador não suporta (Firefox/Safari antigos ficam com o elemento no estado final, o que é aceitável, mas precisa ser conferido).
7. Deploy: `actions/checkout@v2`, envia `.github`, `README.md` etc. para o servidor.

## 3. Decisões

| Tema | Decisão |
| --- | --- |
| Framework | Astro (versão atual, como no `jhulia-site`), site 100% estático (`output: 'static'`), sem framework de componentes de UI (Vue só se aparecer necessidade real) |
| Ferramentas | pnpm 11, Node 24 (`.tool-versions` fora do Git, como no `jhulia-site`), TypeScript estrito, Biome para lint/format, `astro check` |
| Conteúdo | Content collection `eventos` (um arquivo por evento: título, data, resumo, imagem, se é copa oficial, escalação, galeria, vídeo); a linha do tempo e as páginas saem dela |
| Rotas | `src/pages/index.astro` e `src/pages/[slug].astro` só para eventos com página; `build.format: 'file'` ou `'directory'` decidido na task-001 de forma que os endereços atuais funcionem sem barra/sem `.html` |
| Estilo | CSS atual migrado quase como está (variáveis `--principal`, `--secundaria`), dividido por componente com `<style>` do Astro; CSS global só para base e tipografia |
| Fontes | Raleway e Rammetto One via Fontsource (sem Google Fonts, como o `jhulia-site`) |
| Imagens | Originais em `src/assets/`, servidas com `astro:assets` (`<Image>`/`<Picture>`, WebP/AVIF, `widths`/`sizes`) |
| Galeria | Componente único; lightbox com `<dialog>` nativo e pouco JS (teclado: Esc e setas), sem biblioteca |
| Hospedagem | Cloudflare Workers com assets estáticos (`wrangler.jsonc` → `./dist`), build pela integração Git da Cloudflare (Workers Builds), como no `jhulia-site`. Sem GitHub Actions de deploy |
| DNS | Zona do `coparaizes.com.br` passa para a Cloudflare (troca de nameservers no Registro.br), sem os registros de e-mail da Locaweb |
| E-mail | O e-mail `@coparaizes.com.br` da Locaweb não é usado e é descartado: os MX não vão para a Cloudflare e a Locaweb pode ser cancelada inteira depois da troca |

## 4. Fases

| Fase | Group | Tarefas |
| --- | --- | --- |
| 0. Fundação | `fase-0-fundacao` | 001–002 |
| 1. Conteúdo e páginas | `fase-1-conteudo` | 003–006 |
| 2. Qualidade | `fase-2-qualidade` | 007–008 |
| 3. Implantação | `fase-3-implantacao` | 009–010 |
| 4. Evolução | `fase-4-evolucao` | 011–013 |

A fase 0 vem antes de tudo. Na fase 1, a 003 (dados) vem antes da 005; a 004 (galeria) e a 006 (imagens) podem andar em paralelo com a 003. A fase 3 só depois da 1 e da 2. A fase 4 depende de conteúdo novo (fotos e textos) e pode esperar.

## 5. Pendências de conteúdo (com o Fernando)

- As imagens `.webp` que nenhuma página usa eram para páginas futuras (RessacaBol, Tio DudaBol, Futebol na Roça, Thereza 85, GabrielBol, Bodas de Prata)? (task-006 e task-012)
- Fotos da Copa Raízes 2024 (a pasta `img/2024/` está vazia) e se houve edição em 2025/2026 (task-013).
