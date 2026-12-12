import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

// Drafts are visible while developing, in Vercel preview links, or with SHOW_DRAFTS=1.
// They are never included in the live (production) site.
export const SHOW_DRAFTS =
  import.meta.env.DEV ||
  process.env.VERCEL_ENV === 'preview' ||
  process.env.SHOW_DRAFTS === '1';

export async function getVisiblePosts(): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => SHOW_DRAFTS || !p.data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

// Published guides only. The sitemap always lists these, including on preview
// links, because draft addresses are not real pages on the public site.
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

// Same topic first (newest first), then the newest guides on other topics.
export function relatedPosts(posts: Post[], current: Post, limit = 3): Post[] {
  const others = posts.filter((post) => post.id !== current.id);
  const sameTopic = others.filter((post) => post.data.topic === current.data.topic);
  const otherTopics = others.filter((post) => post.data.topic !== current.data.topic);
  return [...sameTopic, ...otherTopics].slice(0, limit);
}

export function readingMinutes(post: Post): number {
  const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
