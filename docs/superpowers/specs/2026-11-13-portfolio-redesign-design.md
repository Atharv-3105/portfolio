# Portfolio and blog redesign: design

Date: 2026-11-13. Status: awaiting Atharva's approval. Live style preview: `docs/design/style-tile.html`.

## Intent

Replace the current Next.js portfolio with a neumorphic single-page site that makes a stranger understand, in about two minutes, what Atharva is good at: he builds the systems around models, understands the models inside them, and publishes what he measured. The site is also the home for his blog, starting with the six existing posts.

Audience, in order: engineers one step behind him who arrive from a search or a shared link; hiring managers and senior engineers checking whether the work is real.

## Goals

- A design that could only be his. The idea is taken from his own notes, where every topic has a "surprise": the result he expected against the result he measured.
- Neumorphic and premium, with text that stays easy to read.
- All six existing posts carried over unchanged, in their six-part format.
- Simple to run (`npm run dev`), simple to deploy (static files, any host).
- Shared links show the right title and description for each post.
- Adding a post means adding one file.

## Non-goals

- No CMS, comments, analytics, newsletter or search in this version.
- No project pages for every repo. Seven flagship projects get a page; the rest are a list.
- No 3D scenes (the current site ships three.js; the new one does not).

## Anti-goals

- **No claim that a repo does not back.** Every number on the site links to the post or repo that produced it. The current resume PDF is not linked until it is rewritten.
- Neumorphism that costs legibility: no low-contrast text, no long-form reading inside pillowy wells, no depth on everything.
- Looking like a template: no all-caps eyebrow labels, no arrows appended to links, no monospace for labels, no identical cards for everything.

## Constraints

- Free hosting; no server.
- He maintains it himself, and knows React and TypeScript from work.
- Posts are MDX with two components (`Callout`, `Figure`), code fences with `title="..."` and line highlights such as `{3-4}`.

## Approaches considered

1. **Vite + React + TypeScript SPA, MDX posts compiled at build, plus a small post-build script that writes a static HTML shell per route with that route's title, description and Open Graph tags.** Chosen. It is a true SPA, runs with one command, deploys as a folder of static files, and shared links preview correctly. The existing posts move over without edits.
2. **A single HTML file with vanilla JS and Markdown fetched at runtime.** Simplest to run, but every shared link would show the same preview card and nothing is indexed well. For a site whose purpose is being read and shared, that defeats the point. Rejected.
3. **Astro.** The best tool for a content site and the easiest to make fast. Rejected only because he asked for an SPA and already works in React; it is the fallback if the SPA requirement is dropped.

Staying on Next.js was not considered further: he asked for something simpler, and the redesign replaces every component anyway.

## The design

### Concept: the bench

The site is a measuring instrument. Neumorphism's natural subject is a moulded physical device, and his work is measurement, so depth is used only where a real instrument would have it: raised keys and panels you press, sunken wells that display a reading. Everything else is flat.

The one bold element is the **bench readout** in the hero: a panel with an inset display showing *Expected* against *Measured* for one of his real results, a line saying why, and numbered keys to step through five results. Each links to its write-up. Everything else on the site is quiet.

### Colour

| Name | Light | Dark | Role |
|---|---|---|---|
| Stone | `#E3E6E1` | `#202623` (graphite) | The single surface colour. Grey with a slight green cast, not cream and not the usual blue-grey. |
| Lift / Drop | `#FBFCFA` / `#BCC3BA` | `#2B332F` / `#131816` | The two shadow colours that create depth. |
| Ink | `#1B231F` | `#E8ECE7` | All text. Secondary `#4F5B54`, tertiary `#78837C`. |
| Saffron | text `#B86A10`, lamp `#E0932B` | `#F0A94A` | Models and ML: posts, projects, measured values. |
| Peacock | text `#0B6F75`, lamp `#16939A` | `#4FC3C9` | Systems and backend. |

Two signal colours encode his two lanes, AI and Systems, everywhere: lamps on projects and posts, the measured value on the bench, the filter. A project in both lanes gets a split lamp. In-progress work gets a hollow lamp, so status never depends on colour alone.

### Type

- **Anek Latin** (variable width and weight, by Ek Type, an Indian foundry) for display and interface. Headlines use a narrow width at weight 600; numbers use tabular figures.
- **Source Serif 4** for the body of posts only, 19px at 1.68 line height, lines under 36em.
- **JetBrains Mono** for code only, never for labels.
- His initial in Devanagari (अ, from the matching **Anek Devanagari**) is the site mark, a nod to IndicSLM.

### Depth rules

Three levels only: raised (keys, bricks, panels), flat (the page and all running text), inset (readouts, the active state of a control, code, the tl;dr). Corner radius follows hierarchy: 30px panels, 22px bricks, 12 to 16px controls. Pressing a raised control sinks it. Text contrast never relies on a shadow.

### Layout

Left-aligned, asymmetric, 1080px maximum width.

```
[अ] Atharva Dwivedi                      Work  Writing  About  (◐)

I build the systems around      ┌ From the bench ─────────────────┐
models, and I measure           │ ╔ Expected ══ Measured ═══════╗ │
what I claim.                   │ ║  9.68         340           ║ │
                                │ ╚═════════════════════════════╝ │
Go for the services, ...        │ Loss at step 0, IndicSLM        │
[See the work]  Read the writing│ why, in two lines               │
                                │ [1][2][3][4][5]  Read write-up  │
                                └─────────────────────────────────┘

Work                                   [ Models | Both | Systems ]
┌ ◐ KnowYourRepo ┐ ┌ ● IndicSLM ────┐ ┌ ● JobBot ──────┐
│ one line       │ │ one line       │ │ one line       │
│ one number     │ │ one number     │ │ one number     │
│ Not done yet:… │ │ Not done yet:… │ │ Not done yet:… │
└────────────────┘ └────────────────┘ └────────────────┘

On the bench now       (in-progress work, hollow lamps)

Writing                (flat rows: lamp, title, date, tl;dr)
```

Every project brick carries a **"Not done yet"** line. Stating the limits is his habit and makes the claims above it believable.

### Pages

| Route | Content |
|---|---|
| `/` | Hero with the bench; selected work (6 bricks) with the lane filter; "On the bench now" (RL Autoscaler, Fly Brain, inference); latest 4 posts; a short about strip with links. |
| `/work` | All projects. Flagships as bricks, the rest as a compact list grouped by kind. Lane filter. |
| `/work/:slug` | Flagship pages: KnowYourRepo, IndicSLM, JobBot, ArXivMind, ArchiGen AI, SmartFile Manager, Semantic-Duel. What it is, how it works, measured results, what broke, what is not done, links to repo and posts. |
| `/writing` | All posts as flat rows, filter by lane and by tag. |
| `/writing/:section/:slug` | A post on a raised sheet: title, tl;dr in an inset, the six numbered sections, code with file names, the final checklist as a callout, previous and next. URLs for the six existing posts keep their section and slug; `/blog/...` redirects to `/writing/...`. |
| `/about` | Who he is, the four-phase arc, how he works (brick by brick, free tiers, a laptop), contact links. |
| `*` | Not found. |

Light and dark themes, following the system setting, with a knob to override. Motion is limited to press states and the readout changing; reduced-motion is respected. Keyboard focus is always visible. Works down to 360px.

## Build decisions (mine; correct any of them)

- Stack: Vite, React 19, TypeScript, React Router, `@mdx-js/rollup`, `rehype-pretty-code` with Shiki, plain CSS with custom properties (no Tailwind, no component library).
- Content lives in two places: `content/posts/{ml,backend}/*.mdx` (unchanged) and `src/content/projects.ts` plus `src/content/site.ts`.
- The post checker (`scripts/check-posts.mjs`) and `new-post` script are kept and adapted, so a broken post still fails the build.
- A post-build script writes `dist/<route>/index.html` for every route with the correct meta tags, plus `rss.xml`, `sitemap.xml` and `robots.txt`.
- `vercel.json` with a catch-all rewrite. The output also works on Netlify, Cloudflare Pages and GitHub Pages.
- Work happens on `main`, as he chose. The old site remains in git history.
- Job title shown as "Associate Software Engineer", as he stated it.
- No phone number anywhere. Email and public profile links only.

## Two content calls for him

1. **Inference numbers on the home page.** Three of the five bench readings come from his inference bricks, which are not public yet. My default is to show them and link to "write-up coming", because they are his best current material. The alternative is to hold them until the repo and posts are public.
2. **Resume link.** My default is to leave it off until the resume is rewritten, because the current PDF has numbers his repos do not support.

## Left to the builder

Exact spacing scale, the shape of the mobile navigation, the project page section order, the copy for the about page (drafted from the knowledge graph at `D:\Atharva\Atharva_Graph`, public facts only), and the syntax theme for code in both modes.
