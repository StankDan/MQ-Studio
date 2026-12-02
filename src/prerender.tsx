/**
 * Server-side entry used ONLY at build time by scripts/prerender.js.
 * It renders every page to static HTML (prerendering for SEO); the browser then hydrates it.
 */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, HelmetServerState } from 'react-helmet-async';
import App from './App';
import { LANGS, Page, to } from './i18n';
import { services } from './data/services';
import { sectors } from './data/sectors';
import { projects } from './data/projects';

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  return { html, helmet: helmetContext.helmet! };
}

/** Every public URL of the site, in both languages. */
export function paths(): string[] {
  const simple: Page[] = ['home', 'about', 'services', 'sectors', 'projects', 'contact', 'privacy'];
  return LANGS.flatMap((lang) => [
    ...simple.map((p) => to(lang, p)),
    ...services.map((s) => to(lang, 'services', s.slug[lang])),
    ...sectors.map((s) => to(lang, 'sectors', s.slug[lang])),
    ...projects.map((p) => to(lang, 'projects', p.slug[lang])),
  ]);
}
