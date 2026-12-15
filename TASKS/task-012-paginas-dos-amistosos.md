# 🧩 Task 012 — Páginas dos amistosos

- Status: done
- Type: feat
- Assignee: fernando-gatti
- Group: fase-4-evolucao
- Difficulty: 2

## Description
Há imagens no repositório que nenhuma página usa (`2007.webp`, `ressacabol.webp`, `tiodudabol.webp`, `futebol_na_roca.webp`, `thereza85.webp`, `gabrielbol.webp`, `bodas_de_prata.webp`), uma para cada evento da linha do tempo sem página. Parecem preparadas para páginas que não chegaram a ser feitas. Com a rota dinâmica da task-005, uma página nova é só um arquivo na coleção.

## Tasks
- [x] Eventos que ganham página: Tio DudaBol, Futebol na Roça, Thereza 85, GabrielBol e Bodas de Prata (A raiz de tudo fica sem)
- [x] Preencher os arquivos da coleção e apontar `pagina` para o endereço de cada um
- [x] Conferir o "Ver mais" na linha do tempo
- [x] `pnpm lint && pnpm check && pnpm build`; conferido em 375 px e 1280 px

## Notes
- Depende de: task-005; conteúdo depende do Fernando.
- O RessacaBol ganhou página na task-014 (`partidas` na coleção serve para outros eventos com times que mudam a cada jogo).
- Novos endereços: `/tio-dudabol`, `/futebol-na-roca`, `/thereza-85`, `/gabrielbol`, `/bodas-de-prata`.
- O canal [@coparaizes](https://www.youtube.com/@coparaizes) só tem os cinco vídeos já usados; não há fotos, escalações nem placares desses amistosos no repositório. Cada página tem a única foto (topo e galeria, como o RessacaBol) e o texto da linha do tempo, sem fatos novos. Quando houver mais conteúdo, é só completar `escalacao`, `partidas`, `galeria` e `videos` no arquivo do evento.
- "A raiz de tudo" (2007) ficou sem página: não é um evento com data ("Natal de 2007 e anteriores") e a página mostraria "25 de dezembro de 2007" e um SportsEvent que não existiu. A imagem `a-raiz-de-tudo/2007.webp` segue sem uso.
- Amistosos não são `oficial` (sem troféu no título), como antes na linha do tempo.
- A galeria gerava PNGs de até 5 MB como fallback do `<Picture>` quando o original é WebP (já acontecia no RessacaBol). `Galeria.astro` passou a usar `fallbackFormat="jpg"`; o build não gera mais PNG de foto.
