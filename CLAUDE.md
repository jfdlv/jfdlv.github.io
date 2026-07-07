# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Fernando's personal portfolio site, built with [Astro](https://astro.build) (Astro Nano theme)
and Tailwind CSS. Deployed to GitHub Pages at `jfdlv.github.io` via GitHub Actions on push to `main`.

## Commands

| Command           | Action                                       |
| ------------------ | --------------------------------------------- |
| `npm install`       | Install dependencies                          |
| `npm run dev`       | Start local dev server at `localhost:4321`    |
| `npm run build`     | Type-check (`astro check`) and build to `dist/` |
| `npm run preview`   | Preview the production build locally          |
| `npm run lint`      | Run ESLint                                    |

## Structure

- `src/pages/index.astro` — the entire site is one page, with `#bio` and `#projects` sections.
  No top nav / no site-name link — everything lives on this one page, so there's nothing to
  navigate to.
- `src/content/projects/*.md` — one file per portfolio project. Frontmatter: `title`,
  `description`, `order` (controls display order), `repoURL`, `demoURL` (optional). To add a
  project, drop a new `.md` file here — no code changes needed.
- `src/content/config.ts` — the `projects` collection schema.
- `src/consts.ts` — site name, email, phone, and social links (`SITE`, `HOME`, `SOCIALS`).
- `src/components/` — Astro Nano's shared components (`Header`, `Footer`, `Head`, `Link`,
  `Container`, `PageLayout`, `BackToTop`). `Header.astro` is now just an empty shell (title/nav
  links removed). `Footer.astro` holds the light/dark/system theme toggle markup (logic lives in
  the inline script in `Head.astro`).
- `public/` — static assets served as-is, including `profilePicture.jpeg` (profile photo) and
  favicons.
- `.github/workflows/deploy.yml` — builds with `withastro/action` and deploys `dist/` to GitHub
  Pages on push to `main`.

## History

This was previously a no-build React app: `index.html` loaded React, ReactDOM, React Router,
React Bootstrap, and Axios from CDN `<script>` tags, with Babel-standalone transforming
`.js` component files (`App.js`, `components/*.js`) in-browser via `type="text/babel"`. That
setup broke when opened via `file://` — the CORS policy blocks the XHR calls Babel used to fetch
those scripts — and was never meant for production anyway.

It was migrated (2026-07) to Astro using the free, MIT-licensed **Astro Nano** template as a
starting point (`npm create astro@latest -- --template markhorn-dev/astro-nano`), then:

- Bootstrap and react-bootstrap were dropped in favor of Tailwind (the template's default).
- The template's blog and work-experience sections/collections were removed — this site only
  needs bio + projects.
- The original Bio content (photo, skills, contact info) was ported directly into `index.astro`;
  the original hardcoded `projects` array became the `projects` content collection.
- Hash-based client routing (`react-router` `HashRouter`, `#/bio` / `#/projects`) was replaced
  with a single static page. The top nav/header was removed entirely afterward, since with
  everything on one page there was nothing for it to link to.

If you're asked to add a new project to the portfolio, add a `.md` file to
`src/content/projects/` — do not edit `index.astro` for that. If asked to change contact info,
name, or social links, edit `src/consts.ts` only.
