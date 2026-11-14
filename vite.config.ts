import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import remarkFrontmatter from "remark-frontmatter";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeJournal from "./lib/rehype-journal.mjs";

export default defineConfig({
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        // remark-frontmatter keeps the YAML block out of the rendered post.
        // The frontmatter itself is read by scripts/build-index.mjs.
        remarkPlugins: [remarkGfm, remarkFrontmatter],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypePrettyCode,
            {
              theme: { light: "github-light", dark: "github-dark-dimmed" },
              keepBackground: false,
              defaultLang: { block: "plaintext" },
            },
          ],
          rehypeJournal,
        ],
      }),
    },
    react(),
  ],
  build: { target: "es2022" },
});
