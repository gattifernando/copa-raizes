import { getImage } from 'astro:assets';

/**
 * Versão otimizada (WebP) de uma imagem usada em CSS, como `url("...")`.
 * `url()` no CSS faz o Vite copiar o original sem tratamento; com isto, o
 * componente passa a imagem redimensionada numa variável CSS (`style="--x: ..."`).
 */
export async function urlCss(src: ImageMetadata, largura: number): Promise<string> {
  const imagem = await getImage({ src, width: largura, format: 'webp' });
  return `url("${imagem.src}")`;
}
