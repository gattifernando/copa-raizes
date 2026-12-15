// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://coparaizes.com.br',
  output: 'static',
  // Gera desafio-de-natal.html (e não desafio-de-natal/index.html): a Cloudflare
  // serve /desafio-de-natal direto, sem redirecionar para a versão com barra.
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  // Mantém aspas retas e "..." como estão escritos (igual à linha do tempo e ao site antigo).
  markdown: {
    smartypants: false,
  },
});
