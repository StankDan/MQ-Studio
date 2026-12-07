import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useConsent } from './Consent';
import { useT } from '../i18n';
import { Close } from '../components/Icons';
import '../styles/components/CookieBanner.css';

function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

/** "Cookie settings" modal: explains necessary vs external (Google Maps, reCAPTCHA) cookies. Esc / click outside closes it. */
function Settings() {
  const { consent, save, acceptAll, closeSettings } = useConsent();
  const { t } = useT();
  const external = consent?.external ?? false;
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeSettings();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prev?.focus();
    };
  }, [closeSettings]);

  return (
    <div className="cookie-modal" onClick={(e) => e.target === e.currentTarget && closeSettings()}>
      <div className="cookie-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="cookie-settings-title" tabIndex={-1} ref={dialogRef}>
        <button type="button" className="cookie-close" onClick={closeSettings} aria-label={t({ sr: 'Zatvori', en: 'Close' })}>
          <Close />
        </button>
        <h2 id="cookie-settings-title" className="cookie-title">{t({ sr: 'Podešavanja kolačića', en: 'Cookie settings' })}</h2>
        <p className="cookie-text">
          {t({
            sr: 'Izaberite šta dozvoljavate. Svoj izbor možete da promenite u bilo kom trenutku preko linka „Podešavanja kolačića“ u podnožju sajta.',
            en: 'Choose what you allow. You can change your choice at any time via the “Cookie settings” link in the footer.',
          })}
        </p>

        <div className="cookie-cat">
          <div className="cookie-cat__head">
            <h3>{t({ sr: 'Neophodni', en: 'Necessary' })}</h3>
            <span className="cookie-cat__always">{t({ sr: 'Uvek aktivni', en: 'Always active' })}</span>
          </div>
          <p>
            {t({
              sr: 'Omogućavaju osnovne funkcije sajta i pamte vaš izbor u vezi sa kolačićima. Ne mogu se isključiti.',
              en: 'They enable basic site functions and remember your cookie choice. They cannot be switched off.',
            })}
          </p>
        </div>

        <div className="cookie-cat">
          <div className="cookie-cat__head">
            <h3>{t({ sr: 'Eksterni sadržaj', en: 'External content' })}</h3>
          </div>
          <p>
            {t({
              sr: 'Google mapa i reCAPTCHA zaštita forme na stranici Kontakt učitavaju se sa Google servera. Google može da postavi sopstvene kolačiće i obrađuje podatke u skladu sa svojom politikom privatnosti.',
              en: 'The Google map and the reCAPTCHA form protection on the Contact page are loaded from Google. Google may set its own cookies and process data according to its own privacy policy.',
            })}
          </p>
        </div>

        <p className="cookie-note">
          {t({ sr: 'Ne koristimo kolačiće za analitiku ni marketing.', en: 'We do not use analytics or marketing cookies.' })}
        </p>

        <div className="cookie-actions">
          <button type="button" className="btn btn--outline" onClick={() => save({ external })}>
            {t({ sr: 'Sačuvaj izbor', en: 'Save choices' })}
          </button>
          <button type="button" className="btn" onClick={acceptAll}>
            {t({ sr: 'Prihvati sve', en: 'Accept all' })}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Cookie bar at the bottom of the screen, shown until the visitor chooses.
 * Closing it (X) counts as "Reject all". Also renders the settings modal when opened.
 */
export default function CookieBanner() {
  const { bannerOpen, settingsOpen, acceptAll, rejectAll, openSettings } = useConsent();
  const { t, to } = useT();

  return (
    <>
      {bannerOpen && !settingsOpen && (
        <section className="cookie-banner" aria-label={t({ sr: 'Upravljanje kolačićima', en: 'Managing cookies' })}>
          <div className="cookie-banner__inner">
            <div className="cookie-banner__copy">
              <h2 className="cookie-title">{t({ sr: 'Upravljanje kolačićima', en: 'Managing cookies' })}</h2>
              <p className="cookie-text">
                {t({
                  sr: 'Koristimo samo kolačiće neophodne za rad sajta. Google mapa i reCAPTCHA na stranici Kontakt mogu da postave sopstvene kolačiće. Pogledajte našu ',
                  en: 'We only use cookies that are necessary for the website to work. The Google map and reCAPTCHA on the Contact page may set their own cookies. See our ',
                })}
                <Link to={to('privacy')} className="cookie-link">{t({ sr: 'Politiku privatnosti', en: 'Privacy Policy' })}</Link>
                {t({ sr: ' za više informacija.', en: ' for more information.' })}
              </p>
            </div>
            <div className="cookie-banner__actions">
              <button type="button" className="cookie-settings-link" onClick={openSettings}>
                {t({ sr: 'Podešavanja', en: 'Settings' })} <Chevron />
              </button>
              <button type="button" className="btn" onClick={acceptAll}>{t({ sr: 'Prihvati sve', en: 'Accept all' })}</button>
              <button type="button" className="btn btn--outline" onClick={rejectAll}>{t({ sr: 'Odbij sve', en: 'Reject all' })}</button>
              <button type="button" className="cookie-close" onClick={rejectAll} aria-label={t({ sr: 'Zatvori i odbij sve', en: 'Close and reject all' })}>
                <Close />
              </button>
            </div>
          </div>
        </section>
      )}
      {settingsOpen && <Settings />}
    </>
  );
}
