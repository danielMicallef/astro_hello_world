import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    summary: z.string().optional(),
    order: z.number().default(0),
  }),
});

const site = defineCollection({
  loader: glob({ pattern: 'site.json', base: './src/content/site' }),
  schema: z.object({
    name: z.string(),
    brand: z.string(),
    tagline: z.string(),
    title: z.string(),
    email: z.string().email(),
    copyright: z.string(),
    theme: z.string().default('starter'),
  }),
});

export const collections = { services, site };
