/**
 * Absolute origin for canonical URLs, sitemap `<loc>`, and robots `Sitemap:`.
 *
 * Production: set `VITE_SITE_ORIGIN` to your public site URL with **no trailing slash**
 * (see `.env.example` in the repo root). Configure the same variable in your host
 * (e.g. Cloudflare Workers/Pages dashboard) so SSR and static builds emit correct URLs.
 *
 * If unset, a safe default origin is used for local development only — always set
 * `VITE_SITE_ORIGIN` for production deploys.
 */
export function getSiteOrigin(): string {
  const raw =
    typeof process !== "undefined" && process.env?.VITE_SITE_ORIGIN
      ? String(process.env.VITE_SITE_ORIGIN).trim()
      : "";
  if (raw) return raw.replace(/\/$/, "");
  return "https://allaroundmobilehome.com";
}

export function absoluteUrl(path: string): string {
  const origin = getSiteOrigin();
  if (!path || path === "/") return origin;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalized}`;
}
