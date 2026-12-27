import { siteConfig } from "../config";

/** Prefix an internal path with the configured base path. */
export function withBase(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("mailto:") || path.startsWith("#")) return path;
  const base = (import.meta.env.BASE_URL || siteConfig.basePath || "/").replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}` || "/";
}

/** Resolve a heroImage value ("/images/x.webp" or a full URL) for use in <img src>. */
export function assetUrl(path: string): string {
  return withBase(path);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function readingTime(body: string): number {
  const words = body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function absoluteUrl(path: string): string {
  const site = (import.meta.env.SITE || siteConfig.siteUrl).replace(/\/$/, "");
  return `${site}${withBase(path)}`;
}
