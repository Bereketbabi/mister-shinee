import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const siteUrl = (process.env.VITE_SITE_URL || 'https://mister-shinee.vercel.app').replace(/\/+$/, '');

const routes = [
  {
    route: '/',
    title: 'Mister Shine - Car Detailing & Car Wash in Addis Ababa, Ethiopia',
    description:
      'Mister Shine offers expert door-to-door car detailing and auto cleaning services in Addis Ababa, Ethiopia. Basic & Advanced external cleaning, corporate fleet care, weekly/monthly packages, and custom exterior services.',
    priority: '1.0',
    changefreq: 'daily',
  },
  {
    route: '/services',
    title: 'Services & Pricing | Mister Shine - Car Detailing in Addis Ababa',
    description:
      'Explore Mister Shine exterior car detailing packages in Addis Ababa: Basic External Cleaning (1500 BIRR), Advanced External Cleaning (2,200 BIRR), Corporate Level fleet care, Monthly & Weekly packages, and Custom External Services.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    route: '/about',
    title: 'About Us | Mister Shine - Door-to-Door Car Detailing in Ethiopia',
    description:
      'Founded in 2024 in Addis Ababa, Mister Shine delivers 24-hour door-to-door automotive detailing with mastery care, free assessment, and eco-friendly vehicle protection.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    route: '/contact',
    title: 'Contact & Booking | Mister Shine - Addis Ababa, Ethiopia',
    description:
      'Book door-to-door car detailing with Mister Shine in Addis Ababa. Call 0972517373 or follow @mr_shine_carwash on TikTok. Open Monday to Sunday, 8:00 AM - 12:00 AM.',
    priority: '0.8',
    changefreq: 'monthly',
  },
];

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteHead(html, { route, title, description }) {
  const canonicalUrl = `${siteUrl}${route === '/' ? '/' : route}`;
  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
}

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const routeMeta of routes) {
    const appHtml = render(routeMeta.route);
    let pageHtml = template.replace('<!--ssr-outlet-->', appHtml);
    pageHtml = applyRouteHead(pageHtml, routeMeta);

    const outPath =
      routeMeta.route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, routeMeta.route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`Pre-rendered ${routeMeta.route} -> ${path.relative(rootDir, outPath)}`);
  }

  const lastmod = new Date().toISOString();
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${siteUrl}${r.route === '/' ? '/' : r.route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  console.log(`Generated sitemap.xml (${routes.length} routes) and robots.txt for ${siteUrl}`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
