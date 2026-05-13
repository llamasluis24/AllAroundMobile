import { absoluteUrl } from "@/lib/siteOrigin";
import { getFullSeoUrlInventory, type SeoUrlInventoryEntry } from "@/data/seo/seoUrlInventory";

export type SitemapUrlRow = SeoUrlInventoryEntry & {
  loc: string;
  changefreq: string;
  priority: string;
};

function priorityFor(entry: SeoUrlInventoryEntry): string {
  if (entry.type === "static" && entry.url === "/") return "1.0";
  if (entry.type === "static") return "0.7";
  if (entry.type === "main_service") return "0.85";
  if (entry.type === "city_hub") return "0.8";
  return "0.75";
}

function changefreqFor(entry: SeoUrlInventoryEntry): string {
  if (entry.type === "city_service") return "monthly";
  if (entry.type === "city_hub") return "monthly";
  if (entry.type === "main_service") return "monthly";
  return "weekly";
}

export function getSitemapRows(): SitemapUrlRow[] {
  return getFullSeoUrlInventory().map((entry) => ({
    ...entry,
    loc: absoluteUrl(entry.url),
    changefreq: changefreqFor(entry),
    priority: priorityFor(entry),
  }));
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildSitemapXml(): string {
  const rows = getSitemapRows();
  const body = rows
    .map(
      (r) => `  <url>
    <loc>${escapeXml(r.loc)}</loc>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}
