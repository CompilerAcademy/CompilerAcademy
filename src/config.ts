/**
 * Central site configuration.
 * Change the blog name, tagline, production URL, or base path HERE —
 * every page, header, footer, feed, and metadata tag reads from this file.
 */
export const siteConfig = {
  siteName: "Compiler Academy",
  tagline: "Computer science and technology, explained clearly for curious minds everywhere.",
  description:
    "Clear, in-depth guides to computer science, software, the internet, AI, and everyday technology — written for an international audience.",
  /** Production URL: GitHub Pages project site for github.com/CompilerAcademy. */
  siteUrl: "https://compileracademy.github.io",
  /**
   * Base path the site is served from.
   * "/" for a custom domain or a user/organization GitHub Pages site.
   * "/<repo-name>" for a GitHub Pages project site.
   * Can also be overridden at build time with the BASE_PATH env variable.
   */
  basePath: "/CompilerAcademy",
  meridianParagonUrl: "https://meridianparagon.com",
  authorName: "Compiler Academy Team",
  locale: "en_US",
  language: "en",
} as const;

export type SiteConfig = typeof siteConfig;
