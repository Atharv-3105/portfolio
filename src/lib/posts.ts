import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import index from "../generated/posts.json";
import type { Lane } from "../content/projects.ts";

export type Section = "ml" | "backend";

export type Post = {
  section: Section;
  slug: string;
  title: string;
  description: string;
  date: string;
  project: string;
  repo: string | null;
  stack: string[];
  tags: string[];
  level: string;
  tldr: string;
  status: string | null;
  draft: boolean;
  minutes: number;
};

type PostBody = ComponentType<{ components?: Record<string, unknown> }>;

/** Drafts show while developing and are left out of a production build. */
export const posts: Post[] = (index as Post[]).filter((p) => import.meta.env.DEV || !p.draft);

export const sectionLane = (section: Section): Lane => (section === "ml" ? "ml" : "sys");
export const postPath = (p: Pick<Post, "section" | "slug">) => `/writing/${p.section}/${p.slug}`;
export const findPost = (section: string, slug: string) =>
  posts.find((p) => p.section === section && p.slug === slug);

/** Post bodies are separate chunks, loaded when a post is opened. */
const modules = import.meta.glob<{ default: PostBody }>("/content/posts/*/*.mdx");
const cache = new Map<string, LazyExoticComponent<PostBody>>();

export function postBody(p: Pick<Post, "section" | "slug">) {
  const key = `/content/posts/${p.section}/${p.slug}.mdx`;
  const load = modules[key];
  if (!load) return null;
  let body = cache.get(key);
  if (!body) {
    body = lazy(load);
    cache.set(key, body);
  }
  return body;
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const formatDate = (iso: string) => dateFormat.format(new Date(`${iso}T00:00:00Z`));

/** `text with \`code\`` becomes text and <code> parts, for the tl;dr line. */
export function splitCode(text: string): { code: boolean; text: string }[] {
  return text
    .split(/(`[^`]+`)/g)
    .filter(Boolean)
    .map((part) => (part.startsWith("`") && part.endsWith("`") ? { code: true, text: part.slice(1, -1) } : { code: false, text: part }));
}
