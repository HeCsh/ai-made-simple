# AI Buddy

*Smart with AI. Safe from scams.*
*Your friendly guide to AI, for every age.*

Live at **https://www.aibuddyedu.org**. A volunteer project started by Hemansh: a friendly buddy helping people of every age understand AI. Each guide explains one thing, from spotting AI-powered scams to using tools like ChatGPT well, for people who aren't tech experts: teenagers, parents and grandparents.

Built with [Astro](https://astro.build) and hosted on [Vercel](https://vercel.com).

## Writing a new post

1. Create a new folder in `src/content/posts/`. The folder name becomes the web address, so use short lowercase words with hyphens, e.g. `voice-clone-calls` → `/posts/voice-clone-calls`.
2. Copy `docs/post-template.md` into the new folder as `index.md` and edit it. `src/content/posts/voice-clone-calls/` is a finished example. Fill in the settings at the top:
   - `title`: the headline on the page
   - `seoTitle`: optional shorter title for Google and the browser tab, about 45 characters, so the full title stays under about 60. Leave it out when `title` is already short. The headline on the page stays `title`.
   - `description`: one or two sentences for cards and search results
   - `pubDate`: the publish date, e.g. `2026-12-08`
   - `topic`: must match a topic in `src/data/site.ts`: `security`, `ai-for-teens`, or `ai-for-senior-citizens`
   - `oneThing`: the single action readers should remember
   - `draft: true` while you're working on it
3. Put diagrams (SVG or PNG) in the same folder and add them with `![description of the picture](./diagram.svg)`. Always describe the picture; screen readers read it aloud.
4. Open a pull request. Vercel posts a preview link, where drafts are visible.
5. When the post is approved, change `draft: true` to `draft: false` and merge. It goes live in about a minute.

## Adding a topic

Add an entry to `TOPICS` in `src/data/site.ts`. The topic gets its own page and menu link as soon as it has one published post. To give that page a banner, add the image under `src/assets/banners/` and register it in `src/pages/topics/[topic].astro`.

## Running it on your computer

```bash
npm install
npm run dev      # opens a live preview at http://localhost:4321 (drafts shown)
npm run build    # builds the final site into dist/
```

## How publishing works

- `main` is the live site. Every merge to `main` deploys to production.
- Every pull request gets its own Vercel preview link. Drafts appear there, never in production.
