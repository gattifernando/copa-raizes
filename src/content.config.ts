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

      /**
       * Conteúdo da página. Fica em um só dos eventos que apontam para ela
       * (no Desafio de Natal, no #1); o corpo em Markdown do arquivo é o texto da página.
       */
      conteudoPagina: z
        .object({
          /** Título da página, se for diferente do título do evento. */
          titulo: z.string().optional(),
          /** Último dia, quando a página cobre mais de um (ex.: 25 e 26 de dezembro). */
          dataFim: data.optional(),
          /** Descrição para buscadores e prévias de link. */
          descricao: z.string(),
          topo: image(),
          topoAlt: z.string(),
          escalacao: z.array(z.object({ time: z.string(), jogadores: z.string() })),
          /** Título da seção de fotos e vídeos. */
          tituloJogos: z.string().default('O jogo'),
          galeria: z.array(z.object({ imagem: image(), alt: z.string() })),
          /** Ids de vídeos do YouTube. */
          videos: z.array(z.object({ id: z.string(), titulo: z.string() })).default([]),
          /** Imagem para redes sociais; sem ela, usa a primeira da galeria. */
          imagemCompartilhamento: image().optional(),
        })
        .optional(),
    }),
});

export const collections = { eventos };
