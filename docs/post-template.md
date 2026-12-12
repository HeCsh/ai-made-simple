---
title: "Sample post: how every guide is laid out"
# seoTitle: "Optional shorter title for Google, about 45 characters. The heading on the page stays title."
description: "A placeholder that shows the shape of a guide. Copy this folder to start a new post, then replace everything."
pubDate: 2026-12-01
topic: security
oneThing: "This box holds the single action you want readers to remember, in one plain sentence."
draft: true
---

This is the template for a new guide. Copy it into a new folder in `src/content/posts/` as `index.md`, then replace the text. Keep `draft: true` until the post is approved.

Every guide follows the same four parts, so readers always know where they are.

## 1. A real case

*Start with something that actually happened, in two or three sentences. Say who it happened to (no names needed), what they saw or heard, and what it cost them. Link to the source, such as a news report or an official warning from the FBI or FTC.*

## 2. How the trick works

*Explain the trick step by step, as if to a grandparent. Then show it as a diagram. Save the diagram as an SVG file in this post's folder and add it like this:*

![Example diagram: a scammer sends an urgent message, the reader pauses, then checks with the real person or company directly.](./diagram.svg)

## 3. What AI changed

*Name the old advice that no longer works, and why. For example, what used to give a scam away, and why AI has removed that clue.*

## 4. What to do

*List no more than three habits. Each one should be something a reader can do today without buying anything or installing anything.*

- First habit
- Second habit
- Third habit

## Video

*If the post has a video, upload it to YouTube and paste its embed link inside a video box like this:*

```html
<div class="video">
  <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Video title" allowfullscreen></iframe>
</div>
```

## Sources

*List every source you used, with links. Prefer official ones (FBI, FTC, CISA) over news articles.*
