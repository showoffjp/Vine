// Single source of truth for the site's public base URL.
//
// Set NEXT_PUBLIC_SITE_URL in Vercel (Project -> Settings -> Environment
// Variables) to your real domain, e.g. https://thevine.app -- then canonical
// URLs, Open Graph tags, the sitemap, and robots.txt all follow automatically.
// Falls back to VERCEL_PROJECT_PRODUCTION_URL (the auto-assigned production
// domain) so the metadata is never pointed at a dead domain, and finally to the
// legacy value only if nothing else is available.
//
// The site is served under a sub-path: https://pharrgo.com/work/vine (the
// pharrgo.com project proxies /work/vine/* here). BASE_PATH matches basePath in
// next.config.ts. Next prefixes it on <Link>, router calls, redirects and
// metadata files automatically; plain <a href>, fetch() and window.location
// need withBase().
export const BASE_PATH = "/work/vine";
export const withBase = (path: string): string =>
  path.startsWith("/") && path !== BASE_PATH && !path.startsWith(`${BASE_PATH}/`) ? `${BASE_PATH}${path}` : path;

function resolveOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit && !/\.vercel\.app\/?$/.test(explicit)) return explicit.replace(/\/$/, "");
  if (process.env.VERCEL_ENV === "production") return "https://pharrgo.com";
  const vercel = process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;
  return "https://pharrgo.com";
}

function resolveSiteUrl(): string {
  const origin = resolveOrigin();
  return origin.endsWith(BASE_PATH) ? origin : `${origin}${BASE_PATH}`;
}

export const SITE_URL = resolveSiteUrl();
