# Compiler Academy

Clear, research-based guides to computer science and technology for an international audience.
Live: https://compileracademy.github.io/CompilerAcademy/
Repository: https://github.com/CompilerAcademy/CompilerAcademy

A Next.js + TypeScript + MDX blog, statically exported for GitHub Pages.
The design is the original project design and must not be changed — only content, names and links change.

## Run and build

```bash
pnpm install
pnpm lint
pnpm build
```

Static output goes to `out/`. `.env.production` sets
`NEXT_PUBLIC_SITE_URL=https://compileracademy.github.io/CompilerAcademy`, which also sets the base path.

## Publish

Push to `main` on GitHub; the GitHub Pages workflow builds and deploys the site.
(Alternative from the original project: `pnpm ship` publishes `out/` to a `gh-pages` branch.)

## Add a post

1. Create `content/posts/<slug>.mdx` (Markdown + the existing `Callout` component).
2. Put the generated hero image in `public/images/<slug>.jpg` (plus a `<slug>.jpg.b64` copy for the upload path; the workflow decodes it before building).
3. Import the MDX in `content/posts.ts` and add its metadata entry.
4. End every post with exactly five related free-tool links from https://meridianparagon.com.
5. Update `CONTENT-LEDGER.md`.

Target: 1,000 posts. Progress and the next topics are tracked in `CONTENT-LEDGER.md`.
