# 🧩 Task 001 — Scaffold do projeto Astro

- Status: pending
- Type: chore
- Assignee: fernando-gatti
- Group: fase-0-fundacao
- Difficulty: 2

## Description
Criar a base Astro no próprio repositório, no mesmo modelo do `jhulia-site` (Astro + pnpm + `wrangler.jsonc` apontando para `./dist`). O site antigo continua na raiz até a task-009, para que nada quebre enquanto a migração anda; o Astro só lê `src/` e `public/`.

## Tasks
- [ ] `package.json` com `packageManager: pnpm@11`, `engines.node >= 24`, scripts `dev`, `build`, `preview`, `check` (`astro check`), `lint`, `format`
- [ ] Astro (versão atual) com `site: 'https://coparaizes.com.br'` e `output: 'static'`
- [ ] Decidir `build.format` e `trailingSlash` para que `/desafio-de-natal`, `/taca-buscape` e `/copa-canelada` respondam sem `.html` e sem redirecionamento na Cloudflare (registrar a escolha em Notes)
- [ ] `tsconfig.json` estrito (`astro/tsconfigs/strict`)
- [ ] Biome configurado (lint + format) para `.ts`, `.astro`, `.css`, `.json`
- [ ] `wrangler.jsonc` (`name: copa-raizes`, igual ao Worker já criado no painel, `account_id: 8e928007ad6c7993f5fbad679314b92d`, `compatibility_date` atual, `assets.directory: ./dist`)
- [ ] `.gitignore` como o do `jhulia-site` (`dist/`, `.astro/`, `node_modules/`, `.tool-versions`, `.env*`, `.DS_Store`) mantendo o que já existe
- [ ] `src/pages/index.astro` provisório só para validar `pnpm build` e `pnpm dev`
- [ ] `CLAUDE.md` com os comandos reais (ajustar o rascunho)

## Notes
- Depende de: —
- Referência: `~/projetos/DEV/jhulia/jhulia-site` (`package.json`, `astro.config.mjs`, `wrangler.jsonc`, `.gitignore`).
- Os arquivos antigos (`*.html`, `css/`, `img/`, `.htaccess`, `.github/workflows/deploy.yml`) só saem na task-009. Até lá, o deploy por FTP continua: **não** fazer push que mude o site de produção sem querer (o workflow envia a raiz inteira; os arquivos novos sobem junto, mas não afetam as páginas atuais).
- 14/12/2026: a conta **Copa Raízes** foi criada na Cloudflare (Account ID `8e928007ad6c7993f5fbad679314b92d`) e o Worker já foi ligado ao repositório pelo painel, antes desta task. O Worker se chama `copa-raizes` (`https://copa-raizes.copa-ra-zes.workers.dev/`). Sem `wrangler.jsonc` no repositório, o build gerou um automaticamente e publicou o site antigo como estático (inclusive `README.md`, `.github/workflows/deploy.yml` e o `wrangler.jsonc` gerado). Quando o `wrangler.jsonc` desta task entrar, o deploy passa a publicar só o `dist/`.
- Critério de aceite: `pnpm install && pnpm build && pnpm check && pnpm lint` passam e o `dist/` tem o `index.html` provisório.
