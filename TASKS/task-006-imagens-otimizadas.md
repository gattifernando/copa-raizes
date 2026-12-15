# 🧩 Task 006 — Imagens otimizadas

- Status: done
- Type: refactor
- Assignee: fernando-gatti
- Group: fase-1-conteudo
- Difficulty: 2

## Description
São ~12 MB de imagens servidas como estão (fotos de galeria de 200–380 KB cada, `trofeu.png` de 244 KB usado com 80 px de largura). O Astro gera versões redimensionadas em WebP/AVIF no build, desde que as imagens estejam em `src/assets/`.

## Tasks
- [x] Mover `img/` para `src/assets/` (organizado por evento: `src/assets/eventos/<slug>/`); o que precisa de URL fixa (favicon, imagem de compartilhamento, `seta.png`/`instagram.jpg` usados em CSS) vai para `public/` ou vira import
- [x] Banner, logo, troféu, ícones do menu/rodapé com `<Image>` e tamanhos reais (`trofeu.png` → largura de exibição)
- [x] Fundo `bg.jpg` (banner e rodapé): manter em CSS com uma versão otimizada, ou trocar por `<Picture>` posicionada
- [x] `widths`/`sizes` nas miniaturas da linha do tempo
- [x] Imagens sem uso (`img/2007/2007.webp`, `img/2017-2/ressacabol.webp`, `img/2017-3/tiodudabol.webp`, `img/2017-4/futebol_na_roca.webp`, `img/2018-1/thereza85.webp`, `img/2018-2/gabrielbol.webp`, `img/2022/bodas_de_prata.webp`, `img/copa_1280x640.jpg`): confirmar com o Fernando; se forem para a task-012, guardar em `src/assets/` mesmo sem uso
- [x] Remover a pasta vazia `img/2024/` e os `.DS_Store`
- [x] Medir: peso total de imagens da home e da Copa Canelada antes e depois (anotar em Notes)

## Notes
- Depende de: task-001 (pode andar junto com a 003 e a 004; a 005 usa o resultado)
- Critério de aceite: nenhuma `<img>` do `dist/` aponta para o original sem tratamento (exceto as de `public/` justificadas), e a home transfere bem menos imagem que hoje.
- `img/` foi **copiada** (não movida) para `src/assets/` nas tasks 003–005: o site antigo continua usando `img/` até a task-009 (regra 5 do CLAUDE.md). Organização: `src/assets/eventos/<pagina>/` para as fotos das páginas e `src/assets/eventos/*_mini.jpg` para as miniaturas da linha do tempo.
- Banner (`copa.webp`), troféu do menu (`trofeu-vetor.png`), troféu do rodapé (`trofeu.png`, 238 KB → 24 KB), miniaturas da linha do tempo (`widths` 400 e original, `sizes="(max-width: 768px) 90vw, 360px"`), topo e galeria das páginas: já com `<Image>`/`<Picture>` desde as tasks 002–005.
- Imagens de CSS: `url()` no `<style>` faz o Vite copiar o original. Agora `src/utils/imagens.ts` (`urlCss`) gera uma versão WebP no build e o componente passa numa variável CSS pelo atributo `style`: `--fundo` (`bg.jpg` no banner e no rodapé, 62 KB → 25 KB, mantido em CSS por causa do `background-attachment: fixed`), `--instagram` (300 px → 40 px, 8 KB → 0,5 KB) e `--icone-trofeu` no `<html>` (usado pelo `.trofeu` do `global.css`, 400 px → 160 px, 22 KB → 5 KB). `seta.png` (2,7 KB) continua em `url()`: o Vite já embute em base64.
- `public/` só com `favicon.png` (256 px, 64 KB), `apple-touch-icon.png` e o arquivo de verificação do Google: precisam de URL fixa. O favicon pode encolher na task-008.
- Conferido no `dist/`: nenhum arquivo de imagem original (sem o sufixo de transformação do Astro) e nenhuma `<img>`/`srcset`/`og:image` apontando para original, fora o favicon e o apple-touch-icon.
- `.DS_Store` e a pasta vazia `img/2024/` removidos (nenhum dos dois estava no Git).
- `.claude/launch.json` ganhou `copa-raizes-preview` (`pnpm preview` na porta 4322), para medir o build sem disputar a 4321 do `pnpm dev`.
- Medição (1280 px, tela 2x, rolando a página inteira; soma do `encodedBodySize` das imagens no Resource Timing):

  | Página | Site no ar | Astro (`pnpm preview`) |
  | --- | --- | --- |
  | Home | 1.056 KB (19 imagens) | 535 KB (17) |
  | Copa Canelada | 3.206 KB (27) | 1.372 KB (27) |

  Numa tela 1x o Astro escolhe as larguras menores do `srcset`, então a diferença é maior. As fotos grandes da galeria só carregam quando o lightbox abre.
- `copa_1280x640.jpg` deixou de estar sem uso: virou a imagem de compartilhamento padrão (`Seo.astro`, task-002).
- Imagens sem uso (decisão do Fernando, 14/12/2026): são para as páginas futuras (task-012). Copiadas com o nome original para `src/assets/eventos/{a-raiz-de-tudo,ressacabol,tio-dudabol,futebol-na-roca,thereza-85,gabrielbol,bodas-de-prata}/`. Quase todas têm 1920 px de largura, com cara de foto de topo. Enquanto nenhuma página importa, não vão para o `dist/`.

