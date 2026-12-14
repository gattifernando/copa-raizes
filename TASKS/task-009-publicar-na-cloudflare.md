# 🧩 Task 009 — Publicar na Cloudflare

- Status: pending
- Type: chore
- Assignee: fernando-gatti
- Group: fase-3-implantacao
- Difficulty: 1

## Description
Publicar o site novo na Cloudflare no mesmo modelo do `jhulia-site`: Worker com assets estáticos, build pela integração Git (Workers Builds) a cada push na `main`. Primeiro no endereço `*.workers.dev`, para conferir antes de trocar o domínio (task-010). Junto, aposentar o site antigo do repositório e o deploy por FTP.

## Tasks
- [ ] Remover do repositório o site antigo: `*.html` da raiz, `menu.html`, `timeline.html`, `css/`, `img/` (já migrados), `.htaccess`
- [ ] Remover `.github/workflows/deploy.yml` (FTP) **no mesmo commit**, para o push não apagar/quebrar o site na Locaweb; apagar os secrets `FTP_*` do GitHub
- [ ] Opcional: workflow de CI só com `pnpm lint && pnpm check && pnpm build` nos PRs
- [x] No painel da Cloudflare: Workers & Pages → criar a partir do repositório `gattifernando/copa-raizes`, build `pnpm build`, deploy `npx wrangler deploy`; versão do Node/pnpm conforme o `jhulia-site` (lá o `.tool-versions` precisou sair do Git)
- [ ] Conferir no `copa-raizes.<conta>.workers.dev`: as 4 páginas, endereços sem `.html`, 404, imagens, galeria, vídeo
- [ ] README atualizado (stack, comandos, deploy)

## Notes
- Depende de: task-007, task-008
- O site na Locaweb continua no ar, intocado, até a task-010.
- 14/12/2026: o Worker foi criado no painel, na conta Copa Raízes (Account ID `8e928007ad6c7993f5fbad679314b92d`), antes da task-001. Nesta task falta conferir as configurações de build (comando, Node, branch de produção) e o site no `workers.dev`.
- Critério de aceite: push na `main` gera deploy na Cloudflare sozinho, e o `workers.dev` mostra o site completo.
