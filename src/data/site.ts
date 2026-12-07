import type { L } from '../i18n';

export const SITE_URL = (process.env.REACT_APP_SITE_URL || 'https://mqstudio.co').replace(/\/$/, '');

export const site = {
  name: 'MQ Studio',
  /** Year the studio started working. */
  since: 2012,
  behance: 'https://www.behance.net/mqstudio1',
  address: {
    street: 'Sremska 5A',
    city: 'Niš',
    postalCode: '18000',
    country: { sr: 'Srbija', en: 'Serbia' } as L,
    full: { sr: 'Sremska 5A, 18000 Niš, Srbija', en: 'Sremska 5A, 18000 Niš, Serbia' } as L,
  },
  /** Exact location of the office building (Sremska 5A, Niš). */
  geo: { lat: 43.3163921, lng: 21.91726 },
  /** Opens Google Maps with a pin on the office. */
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=43.3163921%2C21.91726',
  /** Opens Google Maps directions with the office as the destination. */
  directionsLink: 'https://www.google.com/maps/dir/?api=1&destination=43.3163921%2C21.91726',
  /** Embedded map with a pin on the office. */
  mapsEmbed: {
    sr: 'https://maps.google.com/maps?q=43.3163921,21.91726&z=17&hl=sr&output=embed',
    en: 'https://maps.google.com/maps?q=43.3163921,21.91726&z=17&hl=en&output=embed',
  } as L,
  /**
   * Netlify Forms form name. Submissions are stored in Netlify and forwarded by an email
   * notification set up in the Netlify UI (Forms > Form notifications). The studio has no
   * shared address: the site shows each founder's own email (src/data/team.ts).
   */
  formName: 'contact',
  /** reCAPTCHA v2 public key (the env variable overrides it, e.g. Google's test key for local dev). The secret key lives only in Netlify (SITE_RECAPTCHA_SECRET). */
  recaptchaSiteKey: process.env.REACT_APP_RECAPTCHA_SITE_KEY || '6LdiijsuAAAAAOzPY56IPL-DjaK9qA33uoJTnu1-',
};
