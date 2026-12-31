# Notes for Claude

This is "AI Buddy" (currently aineighbors.org; planned domain aibuddyedu.org), a volunteer AI-education site owned by Hemansh (16), with his father Mohit reviewing. Theme: a friendly buddy helping people of every age understand AI. Topics: Security, AI for teens, and AI for senior citizens. Audience: teenagers, non-technical adults and older people. The site was called "Security in the AI era" until 2026-12-06, then "AI Neighbors" until the AI Buddy rebrand.

## Ground rules
- Hemansh owns the post text and the About page. Write or rewrite prose only when Mohit or Hemansh explicitly asks (Mohit asked for the first post and About page on 2026-12-01). The About page discloses that AI tools help with research, writing and building; keep that line accurate.
- Explain scams well enough to recognize them, never well enough to run them.
- Every factual claim in a post links to a source, preferably official (FBI, FTC, CISA).
- Keep the design calm, warm and readable: large text, high contrast, one accent color (teal), house logo, friendly buddy tone, no "hacker" styling. Check changes at phone width as well as desktop.

## Workflow
- Never commit to `main` directly. Work on a branch, build, check screenshots, open a pull request. Mohit approves and merges.
- Push every finished change before ending a session; the workspace is temporary.
- Build check: `npm run build` (use `SHOW_DRAFTS=1 npm run build` to include drafts).
- Astro is pinned to 7.4.12 on purpose: 7.4.13 depended on a package version that wasn't installable on 2026-12-01. Upgrade only after confirming a clean install and build.

## Structure
- `src/data/site.ts`: site name, tagline, topics
- `src/content.config.ts`: post fields (title, description, pubDate, topic, oneThing, draft)
- `src/content/posts/<slug>/index.md`: one folder per post, images alongside; `docs/post-template.md` is the template
- `src/lib/posts.ts`: drafts are shown in dev, Vercel previews and with SHOW_DRAFTS=1; hidden in production
- `src/layouts/BaseLayout.astro`, `src/styles/global.css`: shared layout and design tokens
