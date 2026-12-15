# 🧩 Task 013 — Página da Copa Raízes 2024

- Status: done
- Type: feat
- Assignee: fernando-gatti
- Group: fase-4-evolucao
- Difficulty: 1

## Description
A Copa Raízes 2024 (22/12/2024) e o Especial de Natal 2024 (25/12/2024) estão na linha do tempo, mas sem página, e a pasta `img/2024/` está vazia. É a primeira edição com o nome oficial e merece a página com escalação, placar e fotos. Se houve edições depois (2025, 2026), entram na linha do tempo da mesma forma.

## Tasks
- [x] Reunir conteúdo: no repositório só há as duas fotos da linha do tempo (800×450); o canal não tem vídeo de 2024
- [x] Página `/copa-raizes-2024` cobrindo o dia 22 e o Especial de Natal (25), como o Desafio de Natal #1 e #2
- [x] Novas edições na linha do tempo, se houver: nenhuma informada
- [x] `pnpm lint && pnpm check && pnpm build`; conferido em 375 px e 1280 px

## Notes
- Depende de: task-005; conteúdo depende do Fernando.
- Os dois eventos apontam para `copa-raizes-2024`; o conteúdo fica no do dia 22, com `dataFim` 25/12 ("22 a 25 de dezembro de 2024"). O resumo do Especial diz que as duas equipes foram "campeãs da Copa Raízes", então é a mesma página, não uma `especial-de-natal-2024`.
- `titulo: Copa Raízes` na página: o layout junta título e ano, e "Copa Raízes 2024" virava "Copa Raízes 2024 2024".
- O topo é a foto de 800×450, ampliada no desktop (fica um pouco mole). Falta: fotos maiores, escalações, placares e vídeo. Com eles, completar `topo`, `galeria`, `escalacao`, `partidas` e `videos` no arquivo do dia 22.
