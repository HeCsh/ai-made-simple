import type { APIRoute } from 'astro';
import { TOPICS } from '../data/site';
import { getPublishedPosts } from '../lib/posts';
import { absoluteUrl, isoDate } from '../lib/seo';

export const prerender = true;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const newest = posts[0]?.data.pubDate;

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: absoluteUrl('/'), lastmod: newest ? isoDate(newest) : undefined },
    { loc: absoluteUrl('/guides'), lastmod: newest ? isoDate(newest) : undefined },
    { loc: absoluteUrl('/about') },
    { loc: absoluteUrl('/sessions') },
    { loc: absoluteUrl('/contact') },
  ];

  for (const topic of TOPICS) {
    const inTopic = posts.filter((post) => post.data.topic === topic.slug);
    if (inTopic.length === 0) continue;
    urls.push({
      loc: absoluteUrl(`/topics/${topic.slug}`),
      lastmod: isoDate(inTopic[0].data.pubDate),
    });
  }

  for (const post of posts) {
    urls.push({
      loc: absoluteUrl(`/posts/${post.id}`),
      lastmod: isoDate(post.data.updatedDate ?? post.data.pubDate),
    });
  }

  const entries = urls
    .map((url) => {
      const lastmod = url.lastmod ? `\n    <lastmod>${url.lastmod}</lastmod>` : '';
      return `  <url>\n    <loc>${escapeXml(url.loc)}</loc>${lastmod}\n  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
