import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const t = z.object({ es: z.string(), en: z.string() });
const tList = z.object({ es: z.array(z.string()), en: z.array(z.string()) });

const projects = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: t,
      /** Una línea para la tarjeta */
      tagline: t,
      summary: t,
      challenge: t,
      solution: t,
      highlights: tList,
      role: t,
      year: z.string(),
      order: z.number().default(100),
      featured: z.boolean().default(false),
      category: z.enum(['saas', 'web', 'platform', 'desktop', 'ai', 'games', 'mobile']),
      kind: z.enum(['client', 'own', 'partners']),
      status: z.enum(['production', 'mvp', 'demo', 'wip']),
      stack: z.array(z.string()),
      /** Color de acento de la tarjeta */
      accent: z.string().default('#ff5b2e'),
      /** Ruta dentro de /public/demos (iframe), si hay demo estática */
      demo: z.string().optional(),
      /** Sitio público en vivo (solo si no expone al cliente) */
      live: z.url().optional(),
      repo: z.url().optional(),
      cover: image().optional(),
      gallery: z.array(image()).default([]),
    }),
});

export const collections = { projects };
