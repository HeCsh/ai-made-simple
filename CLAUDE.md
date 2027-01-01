# Notes for Claude

This is "AI Buddy" (aibuddyedu.org), a volunteer AI-education site owned by Hemansh (16), with his father Mohit reviewing. Theme: a friendly buddy helping people of every age understand AI. Topics: Security, AI for teens, and AI for senior citizens. Audience: teenagers, non-technical adults and older people. The site was called "Security in the AI era" until 2026-12-06, then "AI Neighbors" until the AI Buddy rebrand.

## Ground rules
- Hemansh owns the post text and the About page. Write or rewrite prose only when Mohit or Hemansh explicitly asks (Mohit asked for the first post and About page on 2026-12-01). The About page discloses that AI tools help with research, writing and building; keep that line accurate.
- Explain scams well enough to recognize them, never well enough to run them.
- Every factual claim in a post links to a source, preferably official (FBI, FTC, CISA).
- Keep the design calm, warm and readable: large text, high contrast, one accent color (teal), house logo, friendly buddy tone, no "hacker" styling. Check changes at phone width as well as desktop.

## Style
- Write like Hemansh: first person on Home and About, casual, short sentences, a bit informal. Skip marketing slogans and balanced "whether X or Y" lines.
- Avoid em dashes. Avoid words like empower, navigate, seamless, unlock, delve, and journey.
- Keep the tagline in `src/data/site.ts`. Do not repeat it in the header, hero, and footer.
- Guides should vary. Do not give every post the same opening, the same "one thing to do" box, or the same "how it works" diagram. Use those extras only when they help.
- Never use AI-generated images or stock illustration banners. Headers are type and color. A photo of Hemansh can be added later through the optional `photo` field in `src/data/site.ts`; do not show a placeholder.
- Do not invent personal anecdotes, stats, testimonials, events, family stories, or a school name.

## Workflow
- Never commit to `main` directly. Work on a branch, build, check screenshots, open a pull request. Mohit approves and merges.
- Push every finished change before ending a session; the workspace is temporary.
- Build check: `npm run build` (use `SHOW_DRAFTS=1 npm run build` to include drafts).
- Astro is pinned to 7.4.12 on purpose: 7.4.13 depended on a package version that wasn't installable on 2026-12-01. Upgrade only after confirming a clean install and build.

## Structure
- `src/data/site.ts`: site name, tagline, topics, optional photo
- `src/content.config.ts`: post fields (title, description, pubDate, topic, optional oneThing, draft)
- `src/content/posts/<slug>/index.md`: one folder per post, images alongside; `docs/post-template.md` is a starting template, not a required layout
- `src/lib/posts.ts`: drafts are shown in dev, Vercel previews and with SHOW_DRAFTS=1; hidden in production
- `src/layouts/BaseLayout.astro`, `src/styles/global.css`: shared layout and design tokens
