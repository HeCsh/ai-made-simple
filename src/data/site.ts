import { SITE_URL } from '../config';

export const SITE = {
  name: 'AI Buddy',
  // Main tagline and supporting line live here so they are easy to swap.
  tagline: 'Smart with AI. Safe from scams.',
  supportingLine: 'Your friendly guide to AI, for every age.',
  // Home page browser title. Kept under 60 characters so Google does not cut it off.
  homeTitle: 'AI Buddy — Smart with AI. Safe from scams.',
  url: SITE_URL,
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
