import { existsSync, unlinkSync, writeFileSync } from "node:fs";
import { loadEnv } from "vite";

const fileEnv = loadEnv("production", process.cwd(), "VITE_");
const configuredUrl =
  process.env.VITE_SITE_URL?.trim() || fileEnv.VITE_SITE_URL?.trim();

const robotsPath = new URL("../public/robots.txt", import.meta.url);
const sitemapPath = new URL("../public/sitemap.xml", import.meta.url);

if (!configuredUrl) {
  if (existsSync(sitemapPath)) unlinkSync(sitemapPath);
  writeFileSync(robotsPath, "User-agent: *\nAllow: /\n");
  console.warn(
    "[SEO] VITE_SITE_URL is not set. Sitemap generation skipped. Set the production domain before deployment.",
  );
  process.exit(0);
}

let siteUrl;

try {
  siteUrl = new URL(configuredUrl);
  if (!["http:", "https:"].includes(siteUrl.protocol)) {
    throw new Error("Only HTTP and HTTPS URLs are supported.");
  }
} catch {
  console.error("[SEO] VITE_SITE_URL must be a valid absolute HTTP(S) URL.");
  process.exit(1);
}

const origin = siteUrl.origin;
const publicPaths = ["/", "/about", "/locations", "/contact"];

const xmlEntries = publicPaths
  .map(
    (path) => `  <url>\n    <loc>${origin}${path}</loc>\n  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlEntries}\n</urlset>\n`;

writeFileSync(sitemapPath, sitemap);
writeFileSync(
  robotsPath,
  `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
);

console.info(`[SEO] Generated sitemap for ${origin}`);
