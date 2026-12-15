import { SITE, getTopic } from '../data/site';
import type { Post } from './posts';

export type JsonLd = Record<string, unknown>;

export const SHARE_IMAGE_PATH = '/og-default.png';
export const LOGO_PATH = '/logo.png';
export const SHARE_IMAGE_ALT = `${SITE.name}: friendly, plain-English help with AI`;

export function absoluteUrl(path: string): string {
  const url = new URL(path, SITE.url);
  // Match the canonical URLs Astro emits for pages (a trailing slash, files left alone).
  const isFile = /\.[a-z0-9]+$/i.test(url.pathname);
  if (!isFile && !url.pathname.endsWith('/')) url.pathname += '/';
  return url.href;
}

/** Calendar date in UTC, matching the dates shown on each guide. */
export function isoDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Browser-tab title. Pages pass the short page name; the home page uses homeTitle. */
export function documentTitle(title?: string): string {
  return title ? `${title} · ${SITE.name}` : SITE.homeTitle;
}

export function organization(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.tagline,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(LOGO_PATH),
      width: 512,
      height: 512,
    },
  };
}

export function website(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.tagline,
    inLanguage: 'en',
    publisher: { '@id': `${SITE.url}/#organization` },
  };
}

export function breadcrumbList(items: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function blogPosting(post: Post): JsonLd {
  const url = absoluteUrl(`/posts/${post.id}`);
  const published = isoDate(post.data.pubDate);
  const topic = getTopic(post.data.topic);
  return {
    '@type': 'BlogPosting',
    headline: post.data.title,
    description: post.data.description,
    ...(topic ? { articleSection: topic.name } : {}),
    datePublished: published,
    dateModified: isoDate(post.data.updatedDate ?? post.data.pubDate),
    inLanguage: 'en',
    author: {
      '@type': 'Person',
      name: post.data.author,
      url: absoluteUrl('/about'),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(LOGO_PATH),
        width: 512,
        height: 512,
      },
    },
    image: {
      '@type': 'ImageObject',
      url: absoluteUrl(SHARE_IMAGE_PATH),
      width: 1200,
      height: 630,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    url,
  };
}

export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  const payload = Array.isArray(data)
    ? { '@context': 'https://schema.org', '@graph': data }
    : { '@context': 'https://schema.org', ...data };
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}
