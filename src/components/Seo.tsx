import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { SITE_URL } from '../data/site';
import { to, useLang } from '../i18n';
import { translatePath } from '../i18n/paths';

interface Crumb { name: string; path: string }

interface SeoProps {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  breadcrumbs?: Crumb[];
  jsonLd?: Record<string, unknown>;
  noindex?: boolean;
}

/** Turns a site path into a full URL (needed for canonical, og:url, og:image). */
const abs = (path: string) => `${SITE_URL}${path}`;

/**
 * Per-page <head> tags: title, description, canonical, sr/en hreflang alternates,
 * Open Graph / Twitter preview tags and JSON-LD structured data.
 */
export default function Seo({ title, description, image = '/images/og-image.jpg', type = 'website', breadcrumbs, jsonLd, noindex }: SeoProps) {
  const { pathname } = useLocation();
  const lang = useLang();
  const fullTitle = title.includes('MQ Studio') ? title : `${title} | MQ Studio`;
  const img = image.startsWith('http') ? image : abs(image);
  // Same page in the other language (for hreflang links)
  const srPath = translatePath(pathname, 'sr');
  const enPath = translatePath(pathname, 'en');

  // Breadcrumb structured data for Google search results
  const crumbsLd = breadcrumbs && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: lang === 'sr' ? 'Početna' : 'Home', path: to(lang, 'home') }, ...breadcrumbs].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };

  return (
    <Helmet>
      <html lang={lang === 'sr' ? 'sr-Latn' : 'en'} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={abs(pathname)} />
      {!noindex && <link rel="alternate" hrefLang="sr" href={abs(srPath)} />}
      {!noindex && <link rel="alternate" hrefLang="en" href={abs(enPath)} />}
      {!noindex && <link rel="alternate" hrefLang="x-default" href={abs(srPath)} />}
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <meta property="og:locale" content={lang === 'sr' ? 'sr_RS' : 'en_US'} />
      <meta property="og:locale:alternate" content={lang === 'sr' ? 'en_US' : 'sr_RS'} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={abs(pathname)} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {crumbsLd && <script type="application/ld+json">{JSON.stringify(crumbsLd)}</script>}
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
