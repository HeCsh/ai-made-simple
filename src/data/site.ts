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
    bannerAlt:
      'Pause. Check. Then decide. Simple checks before you trust a call, text or photo. A phone, a laptop, and a shield illustrate the idea.',
  },
  {
    slug: 'ai-for-teens',
    name: 'AI for teens',
    description:
      'How students can use AI for school and still do their own thinking, and what parents can watch for.',
    bannerAlt:
      'Use AI like a pro, not a shortcut. Help with homework and projects, while doing your own thinking. Three students work together with a laptop and notebooks.',
  },
  {
    slug: 'ai-for-senior-citizens',
    name: 'AI for senior citizens',
    description:
      'Everyday help from tools like ChatGPT, in plain English, for people who are just getting started.',
    bannerAlt:
      'AI, explained simply. Friendly, step-by-step help for everyday questions. An older couple looks at a tablet together at the kitchen table.',
  },
] as const;

export type TopicSlug = (typeof TOPICS)[number]['slug'];
export const TOPIC_SLUGS = TOPICS.map((t) => t.slug) as [TopicSlug, ...TopicSlug[]];

export function getTopic(slug: string) {
  return TOPICS.find((t) => t.slug === slug);
}
