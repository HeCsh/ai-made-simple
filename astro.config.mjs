import { defineConfig } from 'astro/config';
import { SITE_URL } from './src/config.ts';

export default defineConfig({
  // Canonical origin for the live site.
  site: SITE_URL,
  trailingSlash: 'ignore',
  // The old "Using AI well" topic was split. Most of those guides now live
  // with AI for senior citizens. Vercel also sends a permanent redirect.
  redirects: {
    '/topics/using-ai': '/topics/ai-for-senior-citizens',
  },
});
