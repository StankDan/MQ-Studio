/**
 * Prerendering (runs automatically after `react-scripts build`).
 *
 * Renders every page of the site - in both languages - to static HTML with React's server renderer,
 * so search engines and social networks get the full content, title, description and hreflang tags
 * without running JavaScript. In the browser React hydrates the existing HTML.
 *
 * Output for each page: build/<path>/index.html and build/<path>.html (works on any static host),
 * plus build/404.html for unknown addresses.
 */
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');
const bundleFile = path.join(root, 'node_modules', '.cache', 'prerender', 'prerender.js');

function readSiteUrl() {
  let url = process.env.REACT_APP_SITE_URL;
  const envFile = path.join(root, '.env');
  if (!url && fs.existsSync(envFile)) {
    const m = fs.readFileSync(envFile, 'utf8').match(/^REACT_APP_SITE_URL=(.+)$/m);
    if (m) url = m[1].trim();
  }
  return (url || 'https://www.mqstudio.co').replace(/\/$/, '');
}

// Without JavaScript the scroll animations never start - show the content immediately.
const NOSCRIPT = '<noscript><style>.reveal,.img-reveal img{opacity:1!important;transform:none!important}</style></noscript>';

function writePage(urlPath, html) {
  if (urlPath === '/') {
    fs.writeFileSync(path.join(buildDir, 'index.html'), html);
    return;
  }
  const rel = urlPath.replace(/^\//, '');
  fs.mkdirSync(path.join(buildDir, rel), { recursive: true });
  fs.writeFileSync(path.join(buildDir, rel, 'index.html'), html);
  fs.writeFileSync(path.join(buildDir, `${rel}.html`), html);
}

async function main() {
  const templatePath = path.join(buildDir, 'index.html');
  if (!fs.existsSync(templatePath)) throw new Error('build/index.html not found - run react-scripts build first.');

  await esbuild.build({
    entryPoints: [path.join(root, 'src', 'prerender.tsx')],
    outfile: bundleFile,
    bundle: true,
    platform: 'node',
    format: 'cjs',
    target: 'node18',
    jsx: 'automatic',
    loader: { '.css': 'empty' },
    define: {
      'process.env.NODE_ENV': '"production"',
      'process.env.REACT_APP_SITE_URL': JSON.stringify(readSiteUrl()),
    },
    logLevel: 'warning',
  });
  delete require.cache[bundleFile];
  const { render, paths } = require(bundleFile);

  // Remove the static tags that every page now gets from react-helmet-async.
  const template = fs
    .readFileSync(templatePath, 'utf8')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<meta name="robots"[^>]*>/, '')
    .replace(/<meta property="og:(type|image|image:width|image:height|locale|locale:alternate)"[^>]*>/g, '');
  if (!template.includes('<div id="root"></div>')) throw new Error('Unexpected template: <div id="root"></div> not found.');

  const toHtml = ({ html, helmet }) =>
    template
      .replace(/<html[^>]*>/, `<html ${helmet.htmlAttributes.toString()}>`)
      .replace(
        '</head>',
        `${helmet.title.toString()}${helmet.meta.toString()}${helmet.link.toString()}${helmet.script.toString()}${NOSCRIPT}</head>`,
      )
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  const list = paths();
  for (const p of list) writePage(p, toHtml(render(p)));
  fs.writeFileSync(path.join(buildDir, '404.html'), toHtml(render('/404')));

  console.log(`Prerendered ${list.length} pages + 404.html`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
