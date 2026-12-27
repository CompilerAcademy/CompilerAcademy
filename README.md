# Compiler Academy

A fast, static blog about computer science and technology, written in English for an international audience. Built with [Astro](https://astro.build), MDX, and plain CSS (no Tailwind). Part of the Meridian family — free tools live at [https://meridianparagon.com](https://meridianparagon.com).

## Run locally

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Requires Node.js 18+ (CI uses Node 22).

## Change the name, URL, or base path

Everything reads from **one file: `src/config.ts`** — `siteName` ("Compiler Academy"), `tagline`, `siteUrl`, `basePath`, and `meridianParagonUrl`. Change the name there and the header, footer, page titles, SEO/OG meta, RSS feed, and JSON-LD all update.

Production: repository https://github.com/CompilerAcademy/CompilerAcademy, live site https://compileracademy.github.io/CompilerAcademy/ (`siteUrl` + `basePath` in `src/config.ts`, sitemap line in `public/robots.txt`).

At build time you can also override without editing code:

```bash
SITE_URL=https://you.github.io BASE_PATH=/your-repo npm run build
```

## Deploy to GitHub Pages

Deployed with GitHub Actions (`.github/workflows/deploy.yml`): every push to
`main` builds the site with Astro and publishes it to GitHub Pages
(Source: GitHub Actions) at https://compileracademy.github.io/CompilerAcademy/.

Hero images in `public/images/` are stored base64-encoded as `*.jpg.b64`
(the upload path used for this repo only carries UTF-8 text); the workflow
decodes them back to real JPGs before building. When adding a post locally,
keep the JPG and also save its base64 form:

```bash
base64 -w 76 public/images/your-hero.jpg > public/images/your-hero.jpg.b64
```

## Writing a post

Add an `.mdx` file to `src/content/blog/` with frontmatter matching the schema in `src/content/config.ts`:

```mdx
---
title: "Your title"
description: "One-sentence summary for search results and cards."
pubDate: 2026-12-27
category: "Programming"
tags: ["javascript", "beginners"]
heroImage: "/images/your-hero.jpg"
heroAlt: "Describe the hero image for screen readers"
draft: false
---

import KeyTakeaways from '../../components/mdx/KeyTakeaways.astro';
import ToolLinks from '../../components/mdx/ToolLinks.astro';
import { pickTools } from '../../data/tools';

<KeyTakeaways items={["First point", "Second point"]} />

Your article here...

<ToolLinks tools={pickTools("Programming", "your-post-slug")} />
```

Put hero images in `public/images/` and reference them as `/images/<file>`.

Available MDX components (`src/components/mdx/`): `KeyTakeaways`, `Callout` (`type`: note/warning/tip), `Steps` + `Step`, `ComparisonTable`, `ProsCons`, `FAQ`, `ToolLinks`, `AuthorBox`, `Disclaimer`.

## Free-tool links

`src/data/tools.ts` holds verified [meridianparagon.com](https://meridianparagon.com) tool URLs (checked against the live sitemap — never invent a URL) plus `pickTools(category, seed, count = 5)`, which rotates related tools per post so every article ends with a different, relevant set of five.

## Project structure

```
src/
  config.ts            # site name, tagline, URL, base path (single source of truth)
  content/blog/        # MDX posts
  content/config.ts    # blog collection schema
  components/          # Header, Footer, PostCard
  components/mdx/      # components usable inside posts
  data/tools.ts        # verified Meridian Paragon tools + pickTools()
  layouts/BaseLayout.astro
  pages/               # home, blog, topics, about, contact, legal, rss, 404
  styles/global.css    # all styling (light + dark, responsive)
public/images/         # hero images
.github/workflows/deploy.yml
```
