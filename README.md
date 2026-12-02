# MQ Studio - website

React + TypeScript (Create React App / react-scripts).

```bash
npm install
npm start        # development server at http://localhost:3000
npm run build    # production build in /build: sitemap.xml + robots.txt, react-scripts build, then prerendering
npm run images   # regenerates the optimized images from ../Materials (only needed when the images change)
```

## Prerendering (SEO)

After `react-scripts build`, `scripts/prerender.js` renders every page (both languages) to static HTML with React's
server renderer (`src/prerender.tsx`): full text, title, description, canonical, hreflang and structured data are in the
HTML before any JavaScript runs. In the browser, `src/index.tsx` hydrates that HTML.

Each page is written as `build/<path>/index.html` and `build/<path>.html`, plus `build/404.html`, so a refresh or a
direct link works on any static host without rewrite rules. New pages are picked up automatically from `src/data/`.

Anything that depends on the browser (localStorage, query string) must be read after mount - see `src/hooks/useMounted.ts` -
so the prerendered HTML and the first client render stay identical.

## Structure

- `src/App.tsx` - routes
- `src/pages/` - pages (Home, About, Services, ServiceDetail, WhatWeDo, SectorDetail, Projects, ProjectDetail, Contact, Privacy, NotFound)
- `src/i18n/` - languages (sr/en), localized URLs and the language switch logic
- `src/consent/` - cookie banner and consent settings
- `src/components/` - Header (with dropdowns), Footer, ContactForm, MapEmbed, Lightbox, Seo…
- `src/data/` - **all content**: projects, services, sectors, team, contact details (`site.ts`)
- `public/images/` - optimized WebP images (generated with `npm run images`)
- `scripts/` - image optimization and sitemap generation

## Languages

Serbian (primary) is served at the root, English under `/en` - e.g. `/usluge/dizajn-enterijera` and
`/en/services/interior-design`. All texts live in `src/data/` as `{ sr: '...', en: '...' }` pairs; URL segments are in
`src/i18n/index.ts`. The SR/EN switch in the header opens the same page in the other language.

## Cookies

`src/consent/` holds the cookie banner and settings. The only third-party content is the Google map on the contact page,
which loads only after consent. The choice is stored in `localStorage` (key `mq-consent`); the footer link
"Podešavanja kolačića" reopens the settings. If analytics or other services are added later, add a category there and
update the privacy policy (`src/pages/Privacy.tsx`).

## Before going live

1. In `.env`, set `REACT_APP_SITE_URL` to the real domain (used for canonical tags, Open Graph and the sitemap).
2. **Contact form** - submitted in the background to **Netlify Forms** (form `contact`; a hidden copy in
   `public/index.html` lets Netlify detect its fields at deploy time). The site only shows `site.email`
   (office@mqstudio.co). Where submissions are delivered is set in the Netlify UI, not in code:
   *Site configuration > Forms*: enable form detection, then *Form notifications > Add notification > Email notification*.
   The form only works on Netlify (on `npm start` the request fails and the error message is shown).
3. Hosting: upload the `build` folder to any static host. `public/_redirects` (Netlify) and `public/.htaccess` (Apache) map clean URLs to the prerendered files and serve `404.html` for unknown addresses.
