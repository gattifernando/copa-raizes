# 🧩 Task 004 — Componente de galeria

- Status: done
- Type: feat
- Assignee: fernando-gatti
- Group: fase-1-conteudo
- Difficulty: 2

## Description
Cada página de copa tem a galeria escrita à mão: miniaturas `<a href="#imgN">` e um bloco `.lightbox` por foto, com anterior/próxima apontando para âncoras. Funciona sem JS, mas polui o histórico do navegador (cada foto vira uma entrada no "voltar"), não fecha com Esc e não navega pelo teclado.

## Tasks
- [x] `src/components/Galeria.astro` recebendo a lista de imagens (`ImageMetadata` + alt)
- [x] Miniaturas com `<Image>` (largura fixa, `loading="lazy"`), grade de 3 colunas e 1 coluna no celular, como hoje
- [x] Lightbox com `<dialog>` nativo: abre na foto clicada, botões anterior/próxima com laço, fechar; Esc, ← e → no teclado; deslizar no celular se for simples
- [x] Sem JS: as miniaturas são links para a imagem grande (o site continua usável)
- [x] Foco volta para a miniatura ao fechar; botões com `aria-label`
- [x] Imagem grande com `<Picture>` (AVIF/WebP) e `sizes="90vw"`

## Notes
- Depende de: task-001
- Sem biblioteca de lightbox: um `<script>` do Astro pequeno basta.
- Uso: `<Galeria fotos={[{ imagem, alt }]} rotulo="Fotos da Copa Canelada" />` (`src/components/Galeria.astro`, exporta o tipo `Foto`).
- Miniaturas: `<Image>` com `widths={[400, 800]}` e `sizes="(max-width: 768px) 90vw, 320px"`, 150 px de altura com `object-fit: cover` (1 coluna e altura automática no celular), como hoje. A grade virou `<ul>`.
- Sem JS, cada miniatura é link para uma versão WebP de até 1600 px (`getImage`).
- Lightbox: um `<dialog>` por galeria com todas as fotos em `<figure hidden>`; só a da vez aparece e as outras não carregam (`loading="lazy"`). `<Picture>` com AVIF e WebP (800, 1200 e até 1600 px). Fecha com Esc (do próprio `<dialog>`), com o ×, ou clicando fora da foto. Setas ← → do teclado e dos botões dão a volta; deslizar no celular (> 50 px). Ao fechar, o foco volta para a miniatura. Animação de entrada com `@starting-style` (no lugar do `opacity` + `:target` de antes).
- Conferido com as 9 fotos da Copa Canelada numa página temporária (já apagada): abrir na 3ª, 7 vezes → volta à 1ª, ← vai para a 9ª, Esc fecha com o foco na 3ª miniatura, e o `history.length` não muda. 1280 px e 375 px.
- Fotos da Copa Canelada copiadas para `src/assets/eventos/copa-canelada/` (usadas na task-005).
- Biome: o formatador de `.astro` (experimental) às vezes precisa de duas passadas para estabilizar o `.map()` em JSX. Se o `pnpm lint` reclamar de formatação logo depois de um `pnpm format`, rodar o `pnpm format` de novo.
- Critério de aceite: na página da Copa Canelada (9 fotos), abrir, navegar com as setas até dar a volta, fechar com Esc; o botão "voltar" do navegador sai da página, não volta foto por foto.
