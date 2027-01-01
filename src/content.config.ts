import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { TOPIC_SLUGS } from './data/site';

// Each post is a folder in src/content/posts/ with an index.md inside.
// Images and diagrams for that post go in the same folder.
const posts = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/posts', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    title: z.string(),
    // Optional shorter title for the browser tab and Google (about 45 characters).
    // The on-page heading stays `title`.
    seoTitle: z.string().optional(),
    // One or two sentences shown on cards and in search results.
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    topic: z.enum(TOPIC_SLUGS),
    // Optional single action, shown in a box at the top of the post when it helps.
    oneThing: z.string().optional(),
    author: z.string().default('Hemansh'),
    // Drafts show up in previews but never on the live site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
