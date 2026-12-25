# alessandro-rubin.github.io

Personal site built with Astro and published on GitHub Pages:
<https://alessandro-rubin.github.io/>

## Commands

```bash
npm install
npm run dev            # local site at http://localhost:4321, drafts included
npm run build          # production build, drafts left out
npm run build:drafts   # production build with drafts, for a full rehearsal
npm run preview        # serve the last build
```

Node 22.23.4 or later is required.

## Editing

- Name, pitch and contact links: `src/lib/site.ts`
- About text: `src/pages/index.astro`
- Projects: one Markdown file each in `src/content/projects/`

Projects are drafts by default. Add `isDraft: false` to the front matter to
publish one. Drafts are never part of the public build.

## Publishing

1. Push to `main` in the repository `alessandro-rubin.github.io`.
2. In Settings > Pages, set Source to "GitHub Actions" (once).
