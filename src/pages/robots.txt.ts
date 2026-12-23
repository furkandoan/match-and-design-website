import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const allow = import.meta.env.PUBLIC_ALLOW_INDEXING === 'true' && Boolean(site);
  const sitemapLine = allow && site ? `\nSitemap: ${new URL('/sitemap.xml', site).href}` : '';
  return new Response(`User-agent: *\n${allow ? 'Allow: /' : 'Disallow: /'}${sitemapLine}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
