// sitemap.xml: add a path here when you add a page.
import type { APIRoute } from 'astro';
import { site } from '../content/site';
import { t } from '../content/copy';

export const GET: APIRoute = () => {
  const paths = ['/', '/work', ...t.work.items.map((w) => `/work/${w.slug}`), '/about', '/contact', '/privacy'];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
