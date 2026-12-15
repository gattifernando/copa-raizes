// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://coparaizes.com.br',
  output: 'static',
  // A 404 não entra no sitemap.
  integrations: [sitemap({ filter: (pagina) => !/\/404(\.html)?$/.test(pagina) })],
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
