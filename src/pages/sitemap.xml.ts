import type { APIRoute } from 'astro';
import { publicRoutes } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? publicRoutes.map(route => `  <url><loc>${new URL(route, site).href}</loc></url>`).join('\n')
    : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}${urls ? '\n' : ''}</urlset>\n`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
