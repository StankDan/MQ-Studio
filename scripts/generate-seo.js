/**
 * Generates public/sitemap.xml (both languages, with hreflang alternates) and
 * public/robots.txt before every build. The site URL comes from REACT_APP_SITE_URL (.env).
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const envFile = path.join(root, '.env');
let siteUrl = process.env.REACT_APP_SITE_URL;
if (!siteUrl && fs.existsSync(envFile)) {
  const m = fs.readFileSync(envFile, 'utf8').match(/^REACT_APP_SITE_URL=(.+)$/m);
  if (m) siteUrl = m[1].trim();
}
siteUrl = (siteUrl || 'https://mqstudio.co').replace(/\/$/, '');

// Keep in sync with SEGMENTS in src/i18n/index.ts
const SEG = {
  about: { sr: 'o-nama', en: 'about' },
  services: { sr: 'usluge', en: 'services' },
  sectors: { sr: 'sta-radimo', en: 'what-we-do' },
  projects: { sr: 'projekti', en: 'projects' },
  contact: { sr: 'kontakt', en: 'contact' },
  privacy: { sr: 'politika-privatnosti', en: 'privacy-policy' },
};
const prefix = { sr: '', en: '/en' };
const url = (lang, page, slug) =>
  page === 'home' ? (lang === 'en' ? '/en' : '/') : `${prefix[lang]}/${SEG[page][lang]}${slug ? `/${slug[lang]}` : ''}`;

/** Reads { sr, en } slugs of top-level items from a data file. */
const slugs = (file) =>
  [...fs.readFileSync(path.join(root, 'src/data', file), 'utf8').matchAll(/^\s{4}slug: \{ sr: '([^']+)', en: '([^']+)' \}/gm)].map(
    (m) => ({ sr: m[1], en: m[2] }),
  );

const pages = [
  ['home', null, '1.0', 'weekly'],
  ['about', null, '0.8', 'monthly'],
  ['services', null, '0.9', 'monthly'],
  ...slugs('services.ts').map((s) => ['services', s, '0.8', 'monthly']),
  ['sectors', null, '0.8', 'monthly'],
  ...slugs('sectors.ts').map((s) => ['sectors', s, '0.7', 'monthly']),
  ['projects', null, '0.9', 'weekly'],
  ...slugs('projects.ts').map((s) => ['projects', s, '0.7', 'monthly']),
  ['contact', null, '0.8', 'yearly'],
  ['privacy', null, '0.3', 'yearly'],
];

const today = new Date().toISOString().slice(0, 10);
const entries = [];
for (const [page, slug, prio, freq] of pages) {
  const alt = { sr: siteUrl + url('sr', page, slug), en: siteUrl + url('en', page, slug) };
  for (const lang of ['sr', 'en']) {
    entries.push(
      `  <url>\n    <loc>${alt[lang]}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n` +
        `    <xhtml:link rel="alternate" hreflang="sr" href="${alt.sr}"/>\n` +
        `    <xhtml:link rel="alternate" hreflang="en" href="${alt.en}"/>\n` +
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${alt.sr}"/>\n  </url>`,
    );
  }
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(root, 'public/sitemap.xml'), xml);
fs.writeFileSync(path.join(root, 'public/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`sitemap.xml: ${entries.length} URLs (${pages.length} pages x 2 languages) for ${siteUrl}`);
