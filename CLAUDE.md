# Copa Raízes — instruções para o Claude

## O projeto

Site do [coparaizes.com.br](https://coparaizes.com.br): campeonato de futebol da família, em Vinhático (Montanha - ES). Migrado de HTML/CSS puro (FTP na Locaweb) para Astro na Cloudflare, no modelo do `jhulia-site` (`~/projetos/DEV/jhulia/jhulia-site`).

Leia antes de trabalhar:
- [`docs/PLANO.md`](docs/PLANO.md): objetivo, situação atual, decisões e fases
- [`TASKS/`](TASKS/README.md): tarefas, uma por arquivo

O processo de tarefas é o mesmo do Jujuba (`~/projetos/DEV/jhulia/jujuba`).

## Stack (alvo)

- Astro estático, TypeScript estrito, content collection `eventos` (`src/content/eventos/`)
- pnpm 11, Node 24, Biome, `astro check`
- Cloudflare Workers com assets estáticos (`wrangler.jsonc` → `./dist`), build pela integração Git da Cloudflare

## Regras

1. **Endereços atuais não mudam**: `/`, `/desafio-de-natal`, `/taca-buscape`, `/copa-canelada`.
2. **Nada de `fetch` para montar página**: todo conteúdo sai no HTML do build.
3. **Eventos são dados**: linha do tempo e páginas das copas saem da coleção; não escrever evento à mão em componente.
4. **Imagens por `astro:assets`** (originais em `src/assets/`); `public/` só para o que precisa de URL fixa.
5. O site antigo (HTML na raiz, `css/`, `img/`) e o deploy por FTP saíram do repositório na task-009; estão no histórico do Git. O deploy é só pela Cloudflare.
6. Visual igual ao atual, salvo correções registradas na task.

## Convenções

- Código, nomes de arquivos, variáveis e commits em **português**.
- Sem branch por tarefa. Uma tarefa por vez (só juntar tarefas correlatas). Ao terminar cada tarefa, o Claude passa um texto curto de commit (`feat(task-003): ...`) e o Fernando faz o commit; o Claude não commita.
- Ao trabalhar numa tarefa: mudar o `Status`, marcar os itens de `## Tasks` conforme forem feitos e registrar decisões e descobertas em `## Notes`.
- Antes de concluir: `pnpm lint && pnpm check && pnpm build`, e conferir no navegador (375 px e 1280 px).

## Comandos

Node 24 e pnpm 11 (`.tool-versions` local, fora do Git; `.node-version` para a Cloudflare).

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # gera dist/
pnpm preview
pnpm check      # astro check
pnpm lint       # biome check (só src/ e configs da raiz)
pnpm format     # biome check --write
pnpm wrangler dev   # serve o dist/ como na Cloudflare (testar rotas)
```

Cloudflare: conta **Copa Raízes**, Worker `copa-raizes` (`https://copa-raizes.copa-ra-zes.workers.dev/`), build pela integração Git.
