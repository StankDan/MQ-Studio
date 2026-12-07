import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import TeamEmails from './TeamEmails';
import { useT } from '../i18n';

interface Grecaptcha {
  render: (el: HTMLElement, params: Record<string, unknown>) => number;
}
declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    onRecaptchaLoad?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

/** Loads the reCAPTCHA v2 API once, on demand - only the page with the form contacts Google. */
function loadApi(): Promise<void> {
  if (typeof window.grecaptcha?.render === 'function') return Promise.resolve();
  if (!apiPromise) {
    apiPromise = new Promise<void>((resolve, reject) => {
      window.onRecaptchaLoad = () => resolve();
      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit';
      script.async = true;
      script.onerror = () => {
        apiPromise = null;
        script.remove();
        reject(new Error('reCAPTCHA failed to load'));
      };
      document.head.appendChild(script);
    });
  }
  return apiPromise;
}

/**
 * reCAPTCHA v2 checkbox in the page language. Reports the token (null once it expires) through
 * onChange, which must be stable. Tokens are single-use: change resetKey to get a fresh widget.
 * Netlify verifies the token with SITE_RECAPTCHA_SECRET, set only in the Netlify UI.
 */
export default function Recaptcha({ resetKey, onChange }: { resetKey: number; onChange: (token: string | null) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const { lang, t } = useT();

  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    onChange(null);

    // A widget can't be re-rendered in place, so every render gets a new element
    const render = () => {
      const box = host.current;
      if (cancelled || !box || !window.grecaptcha) return;
      const el = document.createElement('div');
      box.replaceChildren(el);
      window.grecaptcha.render(el, {
        sitekey: site.recaptchaSiteKey,
        theme: 'light',
        hl: lang,
        callback: (token: string) => !cancelled && onChange(token),
        'expired-callback': () => !cancelled && onChange(null),
        'error-callback': () => !cancelled && onChange(null),
      });
    };

    loadApi().then(render, () => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [resetKey, lang, onChange]);

  return (
    <div className="recaptcha">
      <div ref={host} className="recaptcha__box" />
      {failed && (
        <p className="field__error" role="alert">
          {t({
            sr: 'Zaštita od spama nije učitana. Isključite blokator za ovu stranicu i osvežite je, ili nam pišite na ',
            en: 'The spam check could not load. Disable any blocker for this page and reload it, or email us at ',
          })}
          <TeamEmails />.
        </p>
      )}
    </div>
  );
}
