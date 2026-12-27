import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { siteConfig } from "./src/config";

// Site URL and base path come from src/config.ts and can be overridden
// at build time (e.g. in GitHub Actions) without touching code:
//   SITE_URL=https://you.github.io BASE_PATH=/your-repo npm run build
const site = process.env.SITE_URL || siteConfig.siteUrl;
const base = process.env.BASE_PATH || siteConfig.basePath;

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      wrap: true,
    },
  },
});
