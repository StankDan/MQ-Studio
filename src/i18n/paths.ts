import { L, Lang, langFromPath, Page, SEGMENTS, to } from './index';
import { services } from '../data/services';
import { sectors } from '../data/sectors';
import { projects } from '../data/projects';

const collections: Partial<Record<Page, { slug: L }[]>> = { services, sectors, projects };

/** Returns the same page in the other language, e.g. /usluge/konsultacije -> /en/services/consulting. */
export function translatePath(pathname: string, target: Lang): string {
  const lang = langFromPath(pathname);
  const rest = lang === 'en' ? pathname.replace(/^\/en/, '') : pathname;
  const [section, slug] = rest.split('/').filter(Boolean);
  if (!section) return to(target, 'home');
  const page = (Object.keys(SEGMENTS) as Exclude<Page, 'home'>[]).find((p) => SEGMENTS[p][lang] === section);
  if (!page) return to(target, 'home');
  if (!slug) return to(target, page);
  const item = collections[page]?.find((i) => i.slug[lang] === slug);
  return item ? to(target, page, item.slug[target]) : to(target, page);
}
