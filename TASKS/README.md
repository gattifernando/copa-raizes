# Tarefas

Uma tarefa por arquivo, no mesmo formato do Jujuba e do jm_crm (formato do [taskin](https://github.com/sidartaveloso/taskin)). O plano está em [`docs/PLANO.md`](../docs/PLANO.md).

## Arquivo

`task-NNN-titulo-em-kebab-case.md`, numeração sequencial. Tarefa nova usa o próximo número livre.

```markdown
# 🧩 Task NNN — Título

- Status: pending
- Type: feat
- Assignee: fernando-gatti
- Group: fase-1-conteudo
- Difficulty: 2

## Description
O porquê e o contexto.

## Tasks
- [ ] Passo 1

## Notes
- Depende de: task-XXX
- Critério de aceite: ...
```

## Metadados

| Campo | Valores |
| --- | --- |
| Status | `pending`, `in-progress`, `done`, `cancelled` (com o motivo em `## Notes`) |
| Type | `feat`, `fix`, `refactor`, `docs`, `test`, `chore` (prefixo do commit: `feat(task-003): ...`) |
| Assignee | id da pessoa (ex.: `fernando-gatti`) |
| Group | fase do plano |
| Difficulty | 1 (algumas horas) a 5 (uma semana ou mais) |

## Grupos (fases)

| Group | Fase | Tarefas |
| --- | --- | --- |
| `fase-0-fundacao` | 0. Fundação | 001–002 |
| `fase-1-conteudo` | 1. Conteúdo e páginas | 003–006 |
| `fase-2-qualidade` | 2. Qualidade | 007–008 |
| `fase-3-implantacao` | 3. Implantação | 009–010 |
| `fase-4-evolucao` | 4. Evolução | 011–014 |

## Lista

| Task | Título | Group | Diff. | Depende de |
| --- | --- | --- | --- | --- |
| [001](task-001-scaffold-astro.md) | Scaffold do projeto Astro | fase-0-fundacao | 2 | — |
| [002](task-002-layout-base-e-seo.md) | Layout base, menu, rodapé e SEO | fase-0-fundacao | 3 | 001 |
| [003](task-003-colecao-de-eventos-e-linha-do-tempo.md) | Coleção de eventos e linha do tempo | fase-1-conteudo | 2 | 002 |
| [004](task-004-componente-de-galeria.md) | Componente de galeria | fase-1-conteudo | 2 | 001 |
| [005](task-005-paginas-das-copas.md) | Páginas das copas | fase-1-conteudo | 2 | 003, 004 |
| [006](task-006-imagens-otimizadas.md) | Imagens otimizadas | fase-1-conteudo | 2 | 001 |
| [007](task-007-sitemap-404-e-dados-estruturados.md) | Sitemap, robots, 404 e dados estruturados | fase-2-qualidade | 1 | 005 |
| [008](task-008-acessibilidade-e-desempenho.md) | Acessibilidade e desempenho | fase-2-qualidade | 2 | 005, 006 |
| [009](task-009-publicar-na-cloudflare.md) | Publicar na Cloudflare | fase-3-implantacao | 1 | 007, 008 |
| [010](task-010-dominio-na-cloudflare.md) | Domínio na Cloudflare e saída da Locaweb | fase-3-implantacao | 1 | 009 |
| [011](task-011-placar-historico.md) | Placar histórico Casados × Solteiros | fase-4-evolucao | 1 | 005 |
| [012](task-012-paginas-dos-amistosos.md) | Páginas dos amistosos | fase-4-evolucao | 2 | 005 |
| [013](task-013-pagina-da-copa-raizes-2024.md) | Página da Copa Raízes 2024 | fase-4-evolucao | 1 | 005 |
| [014](task-014-videos-no-canal-e-pagina-do-ressacabol.md) | Vídeos no canal, página do RessacaBol e partidas da Copa Canelada | fase-4-evolucao | 1 | 005 |
