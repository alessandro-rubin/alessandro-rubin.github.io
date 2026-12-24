# CLAUDE.md

Personal portfolio site of Alessandro Rubin, data scientist and AI engineer
(Python, Databricks, predictive maintenance, time series).
Static site built with Astro, published on GitHub Pages.

- GitHub user: `alessandro-rubin`
- Repository: `alessandro-rubin.github.io` (user site, served at the root)
- Public URL: https://alessandro-rubin.github.io/
- Do not set `base` in the Astro config. It is only for project sites.

## Commands

```bash
npm install
npm run dev            # http://localhost:4321, drafts included
npm run check          # type and template checks
npm run build          # checks, then production build without drafts
npm run build:drafts   # same build with drafts, for a full rehearsal
npm run preview        # serve the last build
```

Node 22.23.4 or later is required (see `engines` in `package.json`).
Development happens on Windows, so keep npm scripts cross-platform: no inline
environment variables, no Unix-only commands.

## Stack

- Astro 7, TypeScript in strict mode
- Content collections with Zod schemas. Import `z` from `astro/zod`.
- Plain CSS: scoped styles in components, shared tokens in
  `src/styles/global.css`. Do not add Tailwind or any CSS framework.
- Jost, self-hosted through `@fontsource-variable/jost`. No font CDN.
- `@astrojs/sitemap`
- No client-side JavaScript unless there is no other way.

Ask before adding a dependency.

## Structure

```
.github/workflows/deploy.yml   build and deploy on push to main
public/favicon.svg
src/
  content.config.ts            schema for the projects collection
  content/projects/*.md        one file per project
  lib/site.ts                  name, role, pitch, contact links
  lib/projects.ts              loads projects, filters drafts, sorts and groups them
  layouts/Base.astro           html shell, meta tags, navigation, contact footer
  components/
    Hero.astro                 name, role, pitch
    SignalBand.astro           generated SVG in the hero
    ProjectCard.astro          one row in the project list
    Cover.astro                generated SVG cover for each project
    Tags.astro                 "Exercise" and "Draft" labels
  pages/
    index.astro                hero, projects, about
    projects/[slug].astro      one page per project
    404.astro
  styles/global.css
```

Every project has its own page at `/projects/<slug>/`. Do not use modals.

## Projects

Front matter fields, validated in `src/content.config.ts`:

| Field        | Meaning                                                  |
| ------------ | -------------------------------------------------------- |
| `title`      | Plain statement of the topic                             |
| `summary`    | One or two sentences, shown in the list                  |
| `category`   | `work` or `personal`; decides the group in the list      |
| `skills`     | List of tools and methods                                |
| `cover`      | `fleet`, `window`, `steps` or `network`; add new ones in `Cover.astro` and in the schema |
| `repoUrl`    | Optional link to public source code                      |
| `isExercise` | `true` for learning projects; shows an "Exercise" label  |
| `isDraft`    | Defaults to `true`; set `false` to publish               |
| `order`      | Position within its category, ascending                  |

The home page lists work projects first, then personal ones. A category with
no visible projects is left out. Never file a personal project under `work`.

The body follows Problem, Approach, Outcome.

Drafts never reach the public build. Do not set `isDraft: false` unless
Alessandro asks for it.

## Content rules

- This repository becomes public, including drafts and the full git history.
  Nothing confidential may be committed, not even temporarily.
- Describe professional work by the shape of the problem and the architecture
  only: no client names, no real signal or variable names, no real data, no
  screenshots of internal tools. Redrawn diagrams are fine.
- Never invent results, numbers, employers, credentials or testimonials. If a
  fact is missing, leave a line starting with "To write:" and ask.
- Alessandro reviewed the About section and the two texts about professional
  work (fleet, constrained hardware) in December 2026. Do not add claims to
  them without asking. Any other text written by Claude is a draft until
  Alessandro confirms it.
- Site text is in English: short sentences, plain verbs, sentence case.

## Design

Bauhaus poster, with one idea behind it: regular signals and the fault that
breaks the pattern. In the hero, three sensor channels are drawn as half
circles, and all of them jump at the same moment.

- One accent color, yellow `#ffc400`, plus black, white and the grey panel.
  Use the CSS variables, not literal values.
- Yellow is for surfaces and shapes, never for text on white (poor contrast).
- Large type, thick black rules, wide margins, 5/7 column grid on desktop.
- Artwork is geometric SVG generated in components, in the same vocabulary of
  circles, half circles and bars. No stock images, no icon sets.
- Avoid rounded cards, shadows, gradients and entrance animations.
- Light theme only.
- Raster images, if any, go through the Astro `<Image />` component.

## Code conventions

- Code, comments, identifiers and commit messages in English.
- No emoji and no non-ASCII characters in code or content files.
- Semantic HTML with a correct heading order.
- Accessible by default: text alternatives, sufficient contrast, visible focus,
  reduced motion respected.
- Small commits, one purpose each.

## Before calling a change done

1. `npm run build` passes with no errors or warnings.
2. The page works at 390 px and 1280 px wide, with no horizontal scrolling.
3. Changed pages have been looked at in the browser, not only built.

## Publishing

- Every push to `main` goes live. Work on a branch for anything unfinished.
- Do not push, merge into `main` or change repository settings unless
  Alessandro asks for it.
- In the repository settings, the Pages source must be "GitHub Actions".
- `dist/` is build output. Never commit it.
