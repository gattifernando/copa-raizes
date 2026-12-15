# Copa Raízes

Site da [Copa Raízes](https://coparaizes.com.br), o campeonato de futebol da família em Vinhático (Montanha - ES): a história das disputas desde o Natal de 2007, a linha do tempo e as páginas das copas.

## Stack

- [Astro](https://astro.build) estático, TypeScript estrito
- Conteúdo na coleção `eventos` (`src/content/eventos/`, um arquivo Markdown por evento): a linha do tempo e as páginas das copas saem dela
- Imagens em `src/assets/`, otimizadas no build por `astro:assets` (AVIF/WebP em vários tamanhos)
- Fontes Raleway e Rammetto One pelo Fontsource (sem Google Fonts)
- [Biome](https://biomejs.dev) para lint e formatação, `astro check` para tipos
- Hospedagem: Cloudflare Workers com assets estáticos (`wrangler.jsonc` → `./dist`)

## Comandos

Node 24 e pnpm 11 (`.node-version` e `packageManager` no `package.json`).

| Comando | O que faz |
| --- | --- |
| `pnpm install` | Instala as dependências |
| `pnpm dev` | Servidor de desenvolvimento em `http://localhost:4321` |
| `pnpm build` | Gera o site em `dist/` |
| `pnpm preview` | Serve o `dist/` |
| `pnpm wrangler dev` | Serve o `dist/` como na Cloudflare (endereços sem `.html`, 404) |
| `pnpm check` | `astro check` |
| `pnpm lint` | Biome (só `src/` e configs da raiz) |
| `pnpm format` | Biome com correção |

## Novo evento

1. Criar `src/content/eventos/AAAA-MM-DD-nome.md` (o esquema está em `src/content.config.ts`).
2. Colocar as fotos em `src/assets/eventos/` (a miniatura da linha do tempo) e, se o evento tiver página, em `src/assets/eventos/<pagina>/`.
3. Para ter página própria: preencher `pagina` (o endereço, ex.: `copa-canelada`) e `conteudoPagina` (topo, escalação, galeria, vídeos); o corpo do Markdown é o texto da página.

## Deploy

Push na `main` → a Cloudflare (Workers Builds, conta Copa Raízes) roda `pnpm build` e `npx wrangler deploy`. Não há deploy pelo GitHub Actions; o workflow `CI` só confere os PRs (`lint`, `check` e `build`).

- Worker: `copa-raizes` (`https://copa-raizes.copa-ra-zes.workers.dev/`)
- Domínio: `coparaizes.com.br`

## Documentação

- [`docs/PLANO.md`](docs/PLANO.md): plano da migração e decisões
- [`TASKS/`](TASKS/README.md): tarefas
