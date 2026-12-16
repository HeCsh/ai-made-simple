import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.aineighbors.org',
  trailingSlash: 'ignore',
  // The old "Using AI well" topic was split. Most of those guides now live
  // with AI for senior citizens. Vercel also sends a permanent redirect.
  redirects: {
    '/topics/using-ai': '/topics/ai-for-senior-citizens',
  },
});
