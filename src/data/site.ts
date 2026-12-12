export const SITE = {
  name: 'AI Neighbors',
  tagline: 'Friendly, plain-English help with AI, from neighbor to neighbor.',
  // Home page browser title. Shorter than the tagline so Google does not cut it off.
  homeTitle: 'AI Neighbors — Plain-English help with AI',
  url: 'https://www.aineighbors.org',
  author: 'Hemansh',
};

// Each post belongs to one topic. To add a topic, add it here.
// A topic only appears on the site once it has at least one published post.
export const TOPICS = [
  {
    slug: 'security',
    name: 'Security',
    description:
      'How scams and online tricks work now that AI is involved, and the simple habits that keep you safe.',
  },
  {
    slug: 'using-ai',
    name: 'Using AI well',
    description:
      'Simple, practical ways to get real help from AI tools like ChatGPT, and how to avoid their common mistakes.',
  },
] as const;

export type TopicSlug = (typeof TOPICS)[number]['slug'];
export const TOPIC_SLUGS = TOPICS.map((t) => t.slug) as [TopicSlug, ...TopicSlug[]];

export function getTopic(slug: string) {
  return TOPICS.find((t) => t.slug === slug);
}
