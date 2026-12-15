# 🧩 Task 001 — Scaffold do projeto Astro

- Status: done
- Type: chore
- Assignee: fernando-gatti
- Group: fase-0-fundacao
- Difficulty: 2

## Description
Criar a base Astro no próprio repositório, no mesmo modelo do `jhulia-site` (Astro + pnpm + `wrangler.jsonc` apontando para `./dist`). O site antigo continua na raiz até a task-009, para que nada quebre enquanto a migração anda; o Astro só lê `src/` e `public/`.

## Tasks
- [x] `package.json` com `packageManager: pnpm@11`, `engines.node >= 24`, scripts `dev`, `build`, `preview`, `check` (`astro check`), `lint`, `format`
- [x] Astro (versão atual) com `site: 'https://coparaizes.com.br'` e `output: 'static'`
- [x] Decidir `build.format` e `trailingSlash` para que `/desafio-de-natal`, `/taca-buscape` e `/copa-canelada` respondam sem `.html` e sem redirecionamento na Cloudflare (registrar a escolha em Notes)
- [x] `tsconfig.json` estrito (`astro/tsconfigs/strict`)
- [x] Biome configurado (lint + format) para `.ts`, `.astro`, `.css`, `.json`
- [x] `wrangler.jsonc` (`name: copa-raizes`, igual ao Worker já criado no painel, `account_id: 8e928007ad6c7993f5fbad679314b92d`, `compatibility_date` atual, `assets.directory: ./dist`)
- [x] `.gitignore` como o do `jhulia-site` (`dist/`, `.astro/`, `node_modules/`, `.tool-versions`, `.env*`, `.DS_Store`) mantendo o que já existe
- [x] `src/pages/index.astro` provisório só para validar `pnpm build` e `pnpm dev`
- [x] `CLAUDE.md` com os comandos reais (ajustar o rascunho)

## Notes
- Depende de: —
- Referência: `~/projetos/DEV/jhulia/jhulia-site` (`package.json`, `astro.config.mjs`, `wrangler.jsonc`, `.gitignore`).
- Os arquivos antigos (`*.html`, `css/`, `img/`, `.htaccess`, `.github/workflows/deploy.yml`) só saem na task-009. Até lá, o deploy por FTP continua: **não** fazer push que mude o site de produção sem querer (o workflow envia a raiz inteira; os arquivos novos sobem junto, mas não afetam as páginas atuais).
- 14/12/2026: a conta **Copa Raízes** foi criada na Cloudflare (Account ID `8e928007ad6c7993f5fbad679314b92d`) e o Worker já foi ligado ao repositório pelo painel, antes desta task. O Worker se chama `copa-raizes` (`https://copa-raizes.copa-ra-zes.workers.dev/`). Sem `wrangler.jsonc` no repositório, o build gerou um automaticamente e publicou o site antigo como estático (inclusive `README.md`, `.github/workflows/deploy.yml` e o `wrangler.jsonc` gerado). Quando o `wrangler.jsonc` desta task entrar, o deploy passa a publicar só o `dist/`.
- Versões: Astro 7.5, Biome 2.6, wrangler 4 (devDependency, para o `$schema` do `wrangler.jsonc` e o `pnpm wrangler` local). TypeScript fixado em 6: o 7 ainda não é aceito pelo `@astrojs/check` nem pelo Volar.
- `pnpm-workspace.yaml` com `allowBuilds` (`esbuild`, `workerd`): sem isso o pnpm 11 encerra o `pnpm install` com erro (`ERR_PNPM_IGNORED_BUILDS`), inclusive no build da Cloudflare.
- Node: `.tool-versions` local (fora do Git, como no `jhulia-site`) e `.node-version` com `24` no Git, para o build da Cloudflare usar o Node 24.
- Decisão de rotas: `build.format: 'file'` + `trailingSlash: 'never'`. O build gera `desafio-de-natal.html`, e os assets da Cloudflare (`html_handling` padrão, `auto-trailing-slash`) servem `/desafio-de-natal` com 200 e redirecionam `/desafio-de-natal.html` e `/desafio-de-natal/` para ele (307). Conferido com `wrangler dev` numa página de teste. Com `format: 'directory'`, `/desafio-de-natal` seria redirecionado para a versão com barra.
- Biome só olha `src/**` e os arquivos de configuração da raiz, para não mexer no site antigo (regra 5). O suporte a `.astro` usa `html.experimentalFullSupportEnabled`.
- Quando isto chegar à branch de produção do Worker, o `workers.dev` passa a mostrar a página provisória no lugar do site antigo. O site na Locaweb não muda (o FTP sobe os arquivos novos, mas `dist/` e `node_modules/` ficam fora do Git).
- Critério de aceite: `pnpm install && pnpm build && pnpm check && pnpm lint` passam e o `dist/` tem o `index.html` provisório.
