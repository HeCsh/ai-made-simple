import { SITE_URL } from '../config';

export const SITE = {
  name: 'AI Buddy',
  // Main tagline and supporting line live here so they are easy to swap.
  // Keep them in site data for SEO. Do not repeat them in the header, hero, and footer.
  tagline: 'Smart with AI. Safe from scams.',
  supportingLine: 'Your friendly guide to AI, for every age.',
  // Home page browser title. Kept under 60 characters so Google does not cut it off.
  homeTitle: 'AI Buddy: Smart with AI. Safe from scams.',
  url: SITE_URL,
  author: 'Hemansh',
  // Optional photo of Hemansh. Set a path such as '/hemansh.jpg' after the file
  // is in public/. Leave unset to show no photo and no placeholder.
  photo: undefined as string | undefined,
  photoAlt: 'Hemansh',
};

// Each post belongs to one topic. To add a topic, add it here.
// A topic only appears on the site once it has at least one published post.
export const TOPICS = [
  {
    slug: 'security',
    name: 'Security',
    description:
      'How scams work now that AI is involved, and the habits that keep you safer.',
    headerTone: 'ink',
  },
  {
    slug: 'ai-for-teens',
    name: 'AI for teens',
    description:
      'Using AI for school without handing in work you did not do.',
    headerTone: 'teal',
  },
  {
    slug: 'ai-for-senior-citizens',
    name: 'AI for senior citizens',
    description:
      'Everyday help from tools like ChatGPT, in plain English.',
    headerTone: 'warm',
  },
] as const;

export type TopicSlug = (typeof TOPICS)[number]['slug'];
export const TOPIC_SLUGS = TOPICS.map((t) => t.slug) as [TopicSlug, ...TopicSlug[]];

export function getTopic(slug: string) {
  return TOPICS.find((t) => t.slug === slug);
}
