# 🧩 Task 004 — Componente de galeria

- Status: pending
- Type: feat
- Assignee: fernando-gatti
- Group: fase-1-conteudo
- Difficulty: 2

## Description
Cada página de copa tem a galeria escrita à mão: miniaturas `<a href="#imgN">` e um bloco `.lightbox` por foto, com anterior/próxima apontando para âncoras. Funciona sem JS, mas polui o histórico do navegador (cada foto vira uma entrada no "voltar"), não fecha com Esc e não navega pelo teclado.

## Tasks
- [ ] `src/components/Galeria.astro` recebendo a lista de imagens (`ImageMetadata` + alt)
- [ ] Miniaturas com `<Image>` (largura fixa, `loading="lazy"`), grade de 3 colunas e 1 coluna no celular, como hoje
- [ ] Lightbox com `<dialog>` nativo: abre na foto clicada, botões anterior/próxima com laço, fechar; Esc, ← e → no teclado; deslizar no celular se for simples
- [ ] Sem JS: as miniaturas são links para a imagem grande (o site continua usável)
- [ ] Foco volta para a miniatura ao fechar; botões com `aria-label`
- [ ] Imagem grande com `<Picture>` (AVIF/WebP) e `sizes="90vw"`

## Notes
- Depende de: task-001
- Sem biblioteca de lightbox: um `<script>` do Astro pequeno basta.
- Critério de aceite: na página da Copa Canelada (9 fotos), abrir, navegar com as setas até dar a volta, fechar com Esc; o botão "voltar" do navegador sai da página, não volta foto por foto.
