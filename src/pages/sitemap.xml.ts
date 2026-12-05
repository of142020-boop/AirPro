import { launchReady, site } from '../../config/launch.mjs';
import guides from '../data/guides.json';
import selectionGuides from '../data/selection-guides.json';

const lastModByRoute = new Map<string, string>([
  ['/blog/how-to-install-kitchen-hood', '2026-12-05'],
  ['/blog/kitchen-hood-repairs', '2026-12-04'],
]);
for (const guide of [...guides, ...selectionGuides]) {
  if (guide.reviewedAt) lastModByRoute.set(`/blog/${guide.slug}`, guide.reviewedAt);
}

const routes = Object.keys(import.meta.glob('./**/*.astro'))
  .map(path => path.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/\/index$/, '') || '/')
  .filter(path => !['/portfolio', '/404'].includes(path))
  .sort();

export function GET() {
  const urls = launchReady && site
    ? routes.map(route => {
        const lastmod = lastModByRoute.get(route);
        return `<url><loc>${new URL(route, site).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
      }).join('')
    : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
