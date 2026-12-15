# 🧩 Task 009 — Publicar na Cloudflare

- Status: done
- Type: chore
- Assignee: fernando-gatti
- Group: fase-3-implantacao
- Difficulty: 1

## Description
Publicar o site novo na Cloudflare no mesmo modelo do `jhulia-site`: Worker com assets estáticos, build pela integração Git (Workers Builds) a cada push na `main`. Primeiro no endereço `*.workers.dev`, para conferir antes de trocar o domínio (task-010). Junto, aposentar o site antigo do repositório e o deploy por FTP.

## Tasks
- [x] Remover do repositório o site antigo: `*.html` da raiz, `menu.html`, `timeline.html`, `css/`, `img/` (já migrados), `.htaccess`
- [x] Remover `.github/workflows/deploy.yml` (FTP) **no mesmo commit**, para o push não apagar/quebrar o site na Locaweb; apagar os secrets `FTP_*` do GitHub
- [x] Opcional: workflow de CI só com `pnpm lint && pnpm check && pnpm build` nos PRs
- [x] No painel da Cloudflare: Workers & Pages → criar a partir do repositório `gattifernando/copa-raizes`, build `pnpm build`, deploy `npx wrangler deploy`; versão do Node/pnpm conforme o `jhulia-site` (lá o `.tool-versions` precisou sair do Git)
- [x] Conferir no `copa-raizes.<conta>.workers.dev`: as 4 páginas, endereços sem `.html`, 404, imagens, galeria, vídeo
- [x] README atualizado (stack, comandos, deploy)

## Notes
- Depende de: task-007, task-008
- O site na Locaweb continua no ar, intocado, até a task-010.
- 14/12/2026: o Worker foi criado no painel, na conta Copa Raízes (Account ID `8e928007ad6c7993f5fbad679314b92d`), antes da task-001. Nesta task falta conferir as configurações de build (comando, Node, branch de produção) e o site no `workers.dev`.
- Critério de aceite: push na `main` gera deploy na Cloudflare sozinho, e o `workers.dev` mostra o site completo.
- 15/12/2026: removidos do repositório `index.html`, `copa-canelada.html`, `desafio-de-natal.html`, `taca-buscape.html`, `menu.html`, `timeline.html`, `googlec03d548d51d7b2e8.html` e `favicon.png` da raiz (os dois últimos são iguais aos de `public/`), `.htaccess`, `css/` e `img/`. Antes de apagar, conferido por hash: toda imagem de `img/` tem cópia idêntica em `src/assets/`, menos `img/padrao.jpg` (era o `og:image` antigo, trocado pela `copa_1280x640.jpg` na task-002). Tudo continua no histórico do Git.
- `.github/workflows/deploy.yml` (FTP) removido junto. Como o workflow sai no mesmo commit, o push/merge na `main` não dispara o FTP: o site da Locaweb fica intocado até a task-010.
- `.github/workflows/ci.yml`: em PR, `pnpm install --frozen-lockfile`, `lint`, `check` e `build` (Node pelo `.node-version`, pnpm pelo `packageManager`). O deploy continua só pela Cloudflare.
- README reescrito (stack, comandos, como criar evento, deploy). `CLAUDE.md`: a regra 5 agora diz que o site antigo saiu na task-009.
- Situação do `workers.dev` hoje: serve o **site antigo** (HTML com `fetch()`), publicado a partir da `main` atual; o `robots.txt` que aparece lá é o gerado pela Cloudflare. O site novo só entra quando a `redesign` chegar à `main`.
- O `wrangler` desta máquina não está logado, então as configurações de build do painel não foram conferidas daqui.
- Passos que ficam com o Fernando: commit e push da `redesign`; no painel do Worker (Settings → Build): branch de produção `main`, build `pnpm build`, deploy `npx wrangler deploy`, diretório raiz `/` (Node e pnpm saem do `.node-version` e do `packageManager`); merge da `redesign` na `main`; apagar os secrets `FTP_SERVER`, `FTP_USERNAME` e `FTP_PASSWORD` no GitHub.
- 15/12/2026: o primeiro push na `main` (merge da `redesign`) não gerou build: o painel mostrava "Este projeto está desconectado da sua conta Git" e a última implantação era uma versão antiga (`fa0f700d`, ID de versão da Cloudflare, não commit), sem nenhuma verificação da Cloudflare nos commits do GitHub. O Fernando religou o app da Cloudflare no GitHub e o build passou a rodar. Para testar, `a9aae78` acrescentou `<meta name="generator">` no `Base.astro`.
- Conferido no `workers.dev` depois do build: `/`, `/desafio-de-natal`, `/taca-buscape` e `/copa-canelada` dão 200 com o HTML novo; `/copa-canelada.html` redireciona (307); `robots.txt` e `sitemap-index.xml` dão 200; `/nao-existe` e `/menu.html` dão 404 com a página nova; imagens de `/_astro/` dão 200.
- Os secrets `FTP_*` do GitHub ficaram de ser apagados pelo Fernando.

