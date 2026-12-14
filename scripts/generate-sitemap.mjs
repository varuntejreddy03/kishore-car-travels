import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Canonical live domain. Switch when the custom domain is connected.
const SITE_URL = "https://kishore-car-travels.vercel.app";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function slugsFrom(file) {
  const text = readFileSync(join(root, "app/data", file), "utf8");
  return [...text.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

const staticRoutes = [
  { loc: "/", priority: "1.0" },
  { loc: "/services", priority: "0.8" },
  { loc: "/fleet", priority: "0.8" },
  { loc: "/routes", priority: "0.8" },
  { loc: "/packages", priority: "0.8" },
  { loc: "/about", priority: "0.8" },
  { loc: "/contact", priority: "0.8" },
  { loc: "/privacy-policy", priority: "0.3" },
  { loc: "/terms", priority: "0.3" },
  { loc: "/cancellation-policy", priority: "0.3" },
];

const detailRoutes = [
  ...slugsFrom("services.ts").map((slug) => ({
    loc: `/services/${slug}`,
    priority: "0.7",
  })),
  ...slugsFrom("routes.ts").map((slug) => ({
    loc: `/routes/${slug}`,
    priority: "0.7",
  })),
  ...slugsFrom("packages.ts").map((slug) => ({
    loc: `/packages/${slug}`,
    priority: "0.7",
  })),
];

const lastmod = new Date().toISOString().slice(0, 10);

const urls = [...staticRoutes, ...detailRoutes]
  .map(
    ({ loc, priority }) =>
      `  <url>\n    <loc>${SITE_URL}${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

writeFileSync(join(root, "public/sitemap.xml"), xml);
console.log(`Wrote public/sitemap.xml with ${staticRoutes.length + detailRoutes.length} URLs.`);
