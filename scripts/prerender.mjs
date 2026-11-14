#!/usr/bin/env node
// Runs after `vite build`.
//
// The site is a single-page app, so every URL is served by the same index.html.
// That is a problem for link previews: LinkedIn, X and search engines read the HTML
// without running JavaScript, and would show the same title for every page.
//
// This script writes dist/<route>/index.html for each route with that route's own
// title, description and Open Graph tags. It also writes rss.xml, sitemap.xml,
// robots.txt and a 404.html fallback.
//
// Set SITE_URL to your real domain when deploying (for example in Vercel's settings).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readPosts } from "./build-index.mjs";
import { projects } from "../src/content/projects.ts";
import { site } from "../src/content/site.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const SITE_URL = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "https://atharva.vercel.app"
).replace(/\/+$/, "");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const META = /<!--meta:start-->[\s\S]*?<!--meta:end-->/;
if (!META.test(template)) {
  console.error("prerender: could not find the <!--meta:start--> block in dist/index.html");
  process.exit(1);
}

function page({ route, title, description, type = "website" }) {
  const fullTitle = title ? `${title} | ${site.name}` : site.name;
  const url = `${SITE_URL}${route === "/" ? "" : route}`;
  const meta = [
    `<title>${esc(fullTitle)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url || SITE_URL)}" />`,
    `<meta property="og:title" content="${esc(title || site.name)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:url" content="${esc(url || SITE_URL)}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ].join("\n    ");
  const html = template.replace(META, meta);
  const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, route, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const posts = readPosts().filter((p) => !p.draft);
const flagships = projects.filter((p) => p.page);

const routes = [
  { route: "/", title: "", description: site.description },
  { route: "/work", title: "Work", description: "Projects by Atharva Dwivedi: systems with a model inside, each with what is not done yet." },
  { route: "/writing", title: "Writing", description: "What broke, why it broke, and what to check first next time." },
  { route: "/about", title: "About", description: "Who Atharva Dwivedi is, how he got here and how he works." },
  ...flagships.map((p) => ({ route: `/work/${p.slug}`, title: p.name, description: p.line })),
  ...posts.map((p) => ({
    route: `/writing/${p.section}/${p.slug}`,
    title: p.title,
    description: p.description,
    type: "article",
  })),
];

routes.forEach(page);

// Hosts without rewrite rules (GitHub Pages) serve 404.html for unknown paths; the app then routes it.
fs.writeFileSync(path.join(dist, "404.html"), template);

const rssItems = posts
  .map(
    (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE_URL}/writing/${p.section}/${p.slug}</link>
      <guid>${SITE_URL}/writing/${p.section}/${p.slug}</guid>
      <pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`,
  )
  .join("\n");

fs.writeFileSync(
  path.join(dist, "rss.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(site.name)}: writing</title>
    <link>${SITE_URL}/writing</link>
    <description>${esc(site.description)}</description>
    <language>en</language>
${rssItems}
  </channel>
</rss>
`,
);

fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE_URL}${r.route === "/" ? "/" : r.route}</loc></url>`).join("\n")}
</urlset>
`,
);

fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`prerender: ${routes.length} pages, rss.xml (${posts.length} posts), sitemap.xml, robots.txt, 404.html`);
console.log(`prerender: site URL is ${SITE_URL}`);
