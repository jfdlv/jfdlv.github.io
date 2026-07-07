# Fernando's Portfolio

Personal portfolio site (bio + projects), built with [Astro](https://astro.build) using the
[Astro Nano](https://github.com/markhorn-dev/astro-nano) theme, styled with Tailwind CSS.

Deployed automatically to GitHub Pages via GitHub Actions on every push to `main`
(see `.github/workflows/deploy.yml`).

## Commands

All commands are run from the root of the project, from a terminal:

| Command             | Action                                      |
| :------------------- | :------------------------------------------- |
| `npm install`         | Installs dependencies                       |
| `npm run dev`          | Starts local dev server at `localhost:4321` |
| `npm run build`        | Builds the production site to `./dist/`     |
| `npm run preview`      | Previews the build locally before deploying |
| `npm run lint`         | Runs ESLint                                 |

## Project structure

- `src/pages/index.astro` — the single page (bio + projects sections)
- `src/content/projects/*.md` — project entries (title, description, links)
- `src/consts.ts` — site name, contact info, social links
