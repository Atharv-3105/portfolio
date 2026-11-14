# Atharva Dwivedi: portfolio and writing

A single-page site built with Vite, React and TypeScript. Posts are MDX files. The design is documented in `docs/superpowers/specs/2026-11-13-portfolio-redesign-design.md`.

## Run it

```bash
npm install
npm run dev
```

## Build and deploy

```bash
npm run build
```

This checks every post, type-checks the code, builds `dist/`, and writes a static HTML page per route so shared links show the right title and description. It also writes `rss.xml`, `sitemap.xml` and `robots.txt`.

Deploy the `dist/` folder to any static host. `vercel.json` is included. Set the `SITE_URL` environment variable to your real domain; the default is `https://atharva.vercel.app`.

## Where things live

| What | Where |
|---|---|
| Name, headline, links, about page text | `src/content/site.ts` |
| Projects and their pages | `src/content/projects.ts` |
| The "expected against measured" readings on the home page | `src/content/bench.ts` |
| Posts | `content/posts/ml/*.mdx` and `content/posts/backend/*.mdx` |
| Colours, type and depth | the tokens at the top of `src/styles.css` |

## Write a post

```bash
npm run new-post -- ml my-post-slug
```

See `CONTENT.md` for the frontmatter and the six required sections. Posts are served at `/writing/<section>/<slug>`; old `/blog/...` links redirect.

## One rule

Every number on this site must be backed by a repo or a post. Every project lists what is not done yet.
