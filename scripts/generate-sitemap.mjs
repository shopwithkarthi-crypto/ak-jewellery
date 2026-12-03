/**
 * Writes public/sitemap.xml and public/robots.txt before each build.
 * Static routes are listed here; category, collection and product slugs are
 * read from the data files, so new pieces appear in the sitemap automatically.
 * When the catalogue moves to an API, fetch the slugs here instead.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const env = loadEnv(process.env.NODE_ENV === 'development' ? 'development' : 'production', root, 'VITE_');
const siteUrl = (env.VITE_SITE_URL || 'https://www.example.com').replace(/\/$/, '');

const slugsIn = (file) => {
  const source = readFileSync(join(root, 'src/data', file), 'utf8');
  return [...source.matchAll(/^\s{4}slug: '([a-z0-9-]+)'/gm)].map((m) => m[1]);
};

const today = new Date().toISOString().slice(0, 10);
const entries = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/jewellery', priority: '0.9', changefreq: 'daily' },
  { path: '/new-arrivals', priority: '0.8', changefreq: 'daily' },
  { path: '/bridal', priority: '0.9', changefreq: 'weekly' },
  { path: '/craftsmanship', priority: '0.6', changefreq: 'monthly' },
  { path: '/about', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/book-appointment', priority: '0.7', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.2', changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: '0.2', changefreq: 'yearly' },
  ...slugsIn('categories.js').map((slug) => ({ path: `/jewellery/${slug}`, priority: '0.8', changefreq: 'weekly' })),
  ...slugsIn('collections.js').map((slug) => ({ path: `/collections/${slug}`, priority: '0.7', changefreq: 'weekly' })),
  ...slugsIn('products.js').map((slug) => ({ path: `/product/${slug}`, priority: '0.6', changefreq: 'weekly' })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${siteUrl}${e.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

writeFileSync(join(root, 'public/sitemap.xml'), xml);
writeFileSync(join(root, 'public/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`sitemap.xml: ${entries.length} URLs for ${siteUrl}`);
