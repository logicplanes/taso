import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { headingLinks } from "./scripts/heading-links.mjs";
import { localizedHeadingIds } from "./scripts/localized-heading-ids.mjs";
import { folderIndexes } from "./scripts/folder-indexes.mjs";
import { sitemap } from "./scripts/sitemap.mjs";
import { contentSecurityPolicy } from "./scripts/content-security-policy.mjs";

// Demos format dates in the build's own zone; in one zone everywhere, a page reads the same on every machine, which its
// date in lastmod.json depends on.
process.env.TZ = "UTC";

const ui = fileURLToPath(new URL("../../packages/ui/src", import.meta.url));

export default defineConfig({
  site: "https://taso-ui.com",
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react(), mdx(), folderIndexes(), sitemap(), contentSecurityPolicy()],
  markdown: {
    syntaxHighlight: false,
    processor: unified({ rehypePlugins: [localizedHeadingIds, rehypeHeadingIds, headingLinks] }),
  },
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: (file) => (/[\\/]brands[\\/]/.test(file) ? false : undefined) },
    resolve: {
      alias: [
        { find: /^@logicplanes\/taso$/, replacement: `${ui}/index.ts` },
        { find: /^@logicplanes\/taso\/format$/, replacement: `${ui}/format/index.ts` },
        { find: /^@logicplanes\/taso\/i18n$/, replacement: `${ui}/i18n/index.tsx` },
        { find: /^@logicplanes\/taso\/parts$/, replacement: `${ui}/parts.ts` },
        { find: /^@logicplanes\/taso\/styles\/(.*)$/, replacement: `${ui}/styles/$1` },
        { find: /^@taso-src\/(.*)$/, replacement: `${ui}/$1` },
        { find: /^~\/(.*)$/, replacement: fileURLToPath(new URL("./src/$1", import.meta.url)) },
      ],
    },
  },
});
