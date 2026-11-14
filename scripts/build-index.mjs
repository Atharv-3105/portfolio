#!/usr/bin/env node
// Reads every post's frontmatter and writes src/generated/posts.json.
// The site lists posts from this file and loads each post's body only when it is opened.
// Runs automatically before `npm run dev` and `npm run build`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { SECTIONS } from "../lib/post-rules.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const postsDir = path.join(root, "content", "posts");
const outFile = path.join(root, "src", "generated", "posts.json");

const WORDS_PER_MINUTE = 220;

export function readPosts() {
  const posts = [];
  for (const section of SECTIONS) {
    const dir = path.join(postsDir, section);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".mdx")) continue;
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      const words = content.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
      const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
      posts.push({
        section,
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        description: data.description,
        date,
        project: data.project,
        repo: data.repo ?? null,
        stack: data.stack ?? [],
        tags: data.tags ?? [],
        level: data.level,
        tldr: data.tldr,
        status: data.status ?? null,
        draft: data.draft === true,
        minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      });
    }
  }
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  return posts;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const posts = readPosts();
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(posts, null, 2) + "\n");
  console.log(`build-index: ${posts.length} post(s) written to src/generated/posts.json`);
}
