# 🧩 Task 006 — Imagens otimizadas

- Status: pending
- Type: refactor
- Assignee: fernando-gatti
- Group: fase-1-conteudo
- Difficulty: 2

## Description
São ~12 MB de imagens servidas como estão (fotos de galeria de 200–380 KB cada, `trofeu.png` de 244 KB usado com 80 px de largura). O Astro gera versões redimensionadas em WebP/AVIF no build, desde que as imagens estejam em `src/assets/`.

## Tasks
- [ ] Mover `img/` para `src/assets/` (organizado por evento: `src/assets/eventos/<slug>/`); o que precisa de URL fixa (favicon, imagem de compartilhamento, `seta.png`/`instagram.jpg` usados em CSS) vai para `public/` ou vira import
- [ ] Banner, logo, troféu, ícones do menu/rodapé com `<Image>` e tamanhos reais (`trofeu.png` → largura de exibição)
- [ ] Fundo `bg.jpg` (banner e rodapé): manter em CSS com uma versão otimizada, ou trocar por `<Picture>` posicionada
- [ ] `widths`/`sizes` nas miniaturas da linha do tempo
- [ ] Imagens sem uso (`img/2007/2007.webp`, `img/2017-2/ressacabol.webp`, `img/2017-3/tiodudabol.webp`, `img/2017-4/futebol_na_roca.webp`, `img/2018-1/thereza85.webp`, `img/2018-2/gabrielbol.webp`, `img/2022/bodas_de_prata.webp`, `img/copa_1280x640.jpg`): confirmar com o Fernando; se forem para a task-012, guardar em `src/assets/` mesmo sem uso
- [ ] Remover a pasta vazia `img/2024/` e os `.DS_Store`
- [ ] Medir: peso total de imagens da home e da Copa Canelada antes e depois (anotar em Notes)

## Notes
- Depende de: task-001 (pode andar junto com a 003 e a 004; a 005 usa o resultado)
- Critério de aceite: nenhuma `<img>` do `dist/` aponta para o original sem tratamento (exceto as de `public/` justificadas), e a home transfere bem menos imagem que hoje.
