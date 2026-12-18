import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const yoastSchema = z.object({
  title: z.string(),
  description: z.string().default(''),
  canonical: z.string(),
  robots: z.string().default('index, follow'),
  ogType: z.string().default('article'),
  ogTitle: z.string().default(''),
  ogDescription: z.string().default(''),
  ogImage: z.string().nullable().default(null),
  modifiedTime: z.string().nullable().default(null),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/pages' }),
  schema: z.object({
    id: z.number(),
    slug: z.string(),
    wpPath: z.string(),
    isHome: z.boolean().default(false),
    title: z.string(),
    date: z.string(),
    modified: z.string(),
    heroImage: z.string().nullable().default(null),
    excerpt: z.string().default(''),
    yoast: yoastSchema,
    html: z.string(),
  }),
});

const brigadas = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/brigadas' }),
  schema: z.object({
    slug: z.string(),
    wpPath: z.string(),
    category: z.string(),
    title: z.string(),
    heroImage: z.string().nullable().default(null),
    excerpt: z.string(),
    procedures: z.array(z.string()),
    targetAudience: z.string(),
    yoast: yoastSchema,
    html: z.string(),
  }),
});

export const collections = { pages, brigadas };
