# 🧩 Task 008 — Acessibilidade e desempenho

- Status: pending
- Type: fix
- Assignee: fernando-gatti
- Group: fase-2-qualidade
- Difficulty: 2

## Description
Revisão final antes de publicar: o site usa muitas animações por rolagem (`animation-timeline: scroll()/view()`), que precisam respeitar quem prefere menos movimento e não esconder conteúdo nos navegadores sem suporte.

## Tasks
- [ ] `@media (prefers-reduced-motion: reduce)`: desligar animações de entrada, `bounce` da seta e `scroll-behavior: smooth`
- [ ] Animações de rolagem dentro de `@supports (animation-timeline: view())`; sem suporte, o conteúdo aparece direto
- [ ] Contraste do texto sobre `--principal` (#eeb701) e dos botões "Ver mais"
- [ ] Foco visível em links e botões; `alt` revisados; `lang="pt-BR"`
- [ ] `body { overflow: hidden; overflow-y: scroll }` e larguras com `100vw` (barra de rolagem horizontal no desktop): revisar
- [ ] Lighthouse (celular) na home e numa página de copa: meta ≥ 95 em desempenho, acessibilidade, boas práticas e SEO; anotar os números em Notes
- [ ] Conferir em 375 px, 768 px e 1280 px, no Chrome e no Safari

## Notes
- Depende de: task-005, task-006
- Critério de aceite: Lighthouse dentro da meta e nenhuma regressão visual em relação ao site atual.
