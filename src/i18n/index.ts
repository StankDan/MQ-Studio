import { useLocation } from 'react-router-dom';

export type Lang = 'sr' | 'en';
export const LANGS: Lang[] = ['sr', 'en'];
/** Serbian is the primary language (served at the root), English lives under /en. */
export const DEFAULT_LANG: Lang = 'sr';

/** A value in both languages. */
export type L<T = string> = Record<Lang, T>;

export const langFromPath = (pathname: string): Lang =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'sr';

export type Page = 'home' | 'about' | 'services' | 'sectors' | 'projects' | 'contact' | 'privacy';

/** Translated URL segment of every section. */
export const SEGMENTS: Record<Exclude<Page, 'home'>, L> = {
  about: { sr: 'o-nama', en: 'about' },
  services: { sr: 'usluge', en: 'services' },
  sectors: { sr: 'sta-radimo', en: 'what-we-do' },
  projects: { sr: 'projekti', en: 'projects' },
  contact: { sr: 'kontakt', en: 'contact' },
  privacy: { sr: 'politika-privatnosti', en: 'privacy-policy' },
};

export const prefix = (lang: Lang) => (lang === 'en' ? '/en' : '');

/** Builds a localized URL, e.g. to('sr', 'services', 'dizajn-enterijera'). */
export function to(lang: Lang, page: Page, slug?: string): string {
  if (page === 'home') return lang === 'en' ? '/en' : '/';
  return `${prefix(lang)}/${SEGMENTS[page][lang]}${slug ? `/${slug}` : ''}`;
}

export function useLang(): Lang {
  return langFromPath(useLocation().pathname);
}

/** Translation helpers bound to the current language. */
export function useT() {
  const lang = useLang();
  return {
    lang,
    t: <T,>(value: L<T>): T => value[lang],
    to: (page: Page, slug?: string) => to(lang, page, slug),
  };
}
