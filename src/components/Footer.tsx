import { Link } from 'react-router-dom';
import Logo from './Logo';
import { scrollToTop } from './ScrollManager';
import ArchLines from './ArchLines';
import { ArrowRight, ArrowUp, Behance, LinkedIn, Mail, Phone, Pin } from './Icons';
import { services } from '../data/services';
import { sectors } from '../data/sectors';
import { team } from '../data/team';
import { site } from '../data/site';
import { useT } from '../i18n';
import { useConsent } from '../consent/Consent';
import '../styles/components/Footer.css';

/** Site footer: brand blurb, link columns, contact details per co-founder, legal links. */
export default function Footer() {
  const { lang, t, to } = useT();
  const { openSettings } = useConsent();
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <ArchLines variant="grid" light opacity={0.05} />

      <div className="container footer-grid">
        {/* Column 1: logo, short description, CTA, Behance link */}
        <div className="footer-brand">
          <Link to={to('home')} onClick={() => scrollToTop(true)} aria-label={t({ sr: 'MQ Studio - početna', en: 'MQ Studio - home' })}><Logo /></Link>
          <p>
            {t({
              sr: 'Studio za arhitekturu i vizualizaciju iz Niša. Od 2012. projektujemo i vizualizujemo stambene objekte, kuće i poslovne prostore za klijente širom Evrope i sveta.',
              en: 'Architecture and visualization studio from Niš, Serbia. Since 2012 we have been designing and visualizing residential buildings, houses and commercial spaces for clients across Europe and beyond.',
            })}
          </p>
          <Link to={to('contact')} className="btn btn--light footer-brand__cta">
            {t({ sr: 'Kontaktirajte nas', en: 'Contact us' })} <ArrowRight />
          </Link>
          <a className="footer-social" href={site.behance} target="_blank" rel="noopener noreferrer">
            <Behance /> {t({ sr: 'Studio na Behance-u', en: 'Studio on Behance' })}
          </a>
        </div>

        {/* Column 2: main pages + sector (expertise) pages */}
        <nav className="footer-col" aria-label="Studio">
          <h3>Studio</h3>
          <ul>
            <li><Link to={to('about')}>{t({ sr: 'O nama', en: 'About us' })}</Link></li>
            <li><Link to={to('projects')}>{t({ sr: 'Projekti', en: 'Projects' })}</Link></li>
            <li><Link to={to('sectors')}>{t({ sr: 'Šta radimo', en: 'What we do' })}</Link></li>
            <li><Link to={to('contact')}>{t({ sr: 'Kontakt', en: 'Contact' })}</Link></li>
          </ul>
          <h3 className="footer-col__second">{t({ sr: 'Oblasti', en: 'Expertise' })}</h3>
          <ul>
            {sectors.map((s) => (
              <li key={s.id}><Link to={to('sectors', s.slug[lang])}>{s.title[lang]}</Link></li>
            ))}
          </ul>
        </nav>

        {/* Column 3: all services */}
        <nav className="footer-col" aria-label={t({ sr: 'Usluge', en: 'Services' })}>
          <h3>{t({ sr: 'Usluge', en: 'Services' })}</h3>
          <ul>
            {services.map((s) => (
              <li key={s.id}><Link to={to('services', s.slug[lang])}>{s.title[lang]}</Link></li>
            ))}
          </ul>
        </nav>

        {/* Column 4: address (opens Google Maps), studio email, and phone/socials of each team member */}
        <div className="footer-col footer-contact">
          <h3>{t({ sr: 'Kontakt', en: 'Contact' })}</h3>
          <address>
            <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="footer-contact__row">
              <Pin /> <span>{site.address.street}<br />{site.address.postalCode} {site.address.city}, {t(site.address.country)}</span>
            </a>
            <a href={`mailto:${site.email}`} className="footer-contact__row"><Mail /> {site.email}</a>
            {team.map((m) => (
              <div key={m.slug} className="footer-person">
                <strong>{m.name}</strong>
                <a href={m.phoneHref} className="footer-contact__row"><Phone /> {m.phone}</a>
                <span className="footer-person__social">
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} - LinkedIn`}><LinkedIn /></a>
                  <a href={m.behance} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} - Behance`}><Behance /></a>
                </span>
              </div>
            ))}
          </address>
        </div>
      </div>

      {/* Bottom bar: copyright, privacy policy, cookie settings, back-to-top */}
      <div className="container footer-bottom">
        <p>© {year} MQ Studio · {t({ sr: `Od ${site.since}.`, en: `Since ${site.since}.` })} {t({ sr: 'Sva prava zadržana.', en: 'All rights reserved.' })}</p>
        <p className="footer-bottom__links">
          <Link to={to('privacy')}>{t({ sr: 'Politika privatnosti', en: 'Privacy Policy' })}</Link>
          <button type="button" onClick={openSettings}>{t({ sr: 'Podešavanja kolačića', en: 'Cookie settings' })}</button>
        </p>
        <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {t({ sr: 'Na vrh', en: 'Back to top' })} <ArrowUp />
        </button>
      </div>
    </footer>
  );
}
