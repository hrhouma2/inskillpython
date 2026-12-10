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
    locale: z.enum(['fr', 'ar', 'pt-BR', 'en', 'es', 'hi', 'zh-Hans', 'id', 'bn']).default('fr'),
    translationKey: z.string().optional(),
    published: z.coerce.date().optional(),
    updated: z.coerce.date(),
    related: z.array(z.string()).default([]),
    exampleInputs: z.record(z.string(), z.string()).default({}),
  }).refine((lesson) => !lesson.published || lesson.published <= lesson.updated, {
    message: 'La mise à jour doit suivre la publication.',
    path: ['updated'],
  }),
});

export const collections = { lessons };
