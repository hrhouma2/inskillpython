import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['cours', 'tutoriels', 'exercices', 'guides']),
    label: z.string(),
    minutes: z.number().positive(),
    order: z.number(),
    updated: z.coerce.date(),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { lessons };
