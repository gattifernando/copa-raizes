import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Data no formato AAAA-MM-DD, guardada como meia-noite UTC (ver src/utils/datas.ts). */
const data = z.coerce.date();

const eventos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/eventos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      data,
      dataFim: data.optional(),
      /** Substitui a data na linha do tempo (ex.: "Natal de 2007 e anteriores"). */
      dataTexto: z.string().optional(),
      /** Texto da linha do tempo. Aceita *ênfase*. */
      resumo: z.string(),
      imagem: image(),
      imagemAlt: z.string(),
      /** Disputa oficial (copa ou desafio): mostra o troféu ao lado do título. */
      oficial: z.boolean().default(false),
      /**
       * Endereço da página do evento (sem barra), ex.: "desafio-de-natal".
       * Mais de um evento pode apontar para a mesma página (Desafio de Natal #1 e #2).
       */
      pagina: z.string().optional(),

      // Conteúdo da página (task-005). Fica só no evento que "é dono" da página.
      topo: image().optional(),
      escalacao: z.array(z.object({ time: z.string(), jogadores: z.string() })).optional(),
      galeria: z.array(z.object({ imagem: image(), alt: z.string() })).optional(),
      /** Id do vídeo no YouTube. */
      video: z.string().optional(),
    }),
});

export const collections = { eventos };
