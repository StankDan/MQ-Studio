import { useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import ContactForm from '../components/ContactForm';
import MapEmbed from '../components/MapEmbed';
import { Behance, LinkedIn, Mail, Phone, Pin } from '../components/Icons';
import { getServiceById } from '../data/services';
import { team } from '../data/team';
import { site, SITE_URL } from '../data/site';
import { useT } from '../i18n';
import { useMounted } from '../hooks/useMounted';
import '../styles/pages/pages.css';

/**
 * CONTACT PAGE (/kontakt, /en/contact)
 * Header -> contact form + contact details sidebar -> Google map.
 */
export default function Contact() {
  const { lang, t, to } = useT();
  const [params] = useSearchParams();
  const mounted = useMounted();
  // ?service=<id> in the URL pre-selects that service in the form (read after mount to match prerendered HTML)
  const preselected = (mounted && getServiceById(params.get('service'))?.id) || '';

  return (
    <>
      <Seo
        title={t({ sr: 'Kontakt - započnite svoj projekat', en: 'Contact Us - Start Your Project' })}
        description={t({
          sr: 'Kontaktirajte MQ Studio u Nišu (Sremska 5A) za dizajn enterijera i eksterijera, 3D vizualizaciju, virtuelne ture, planove, konsultacije ili autorski nadzor.',
          en: 'Contact MQ Studio in Niš, Serbia (Sremska 5A) about interior and exterior design, 3D visualization, virtual tours, plans, consulting or design supervision.',
        })}
        breadcrumbs={[{ name: t({ sr: 'Kontakt', en: 'Contact' }), path: to('contact') }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          url: `${SITE_URL}${to('contact')}`,
          inLanguage: lang,
          about: { '@id': `${SITE_URL}/#studio` },
        }}
      />
      <PageHeader
        eyebrow={t({ sr: 'Kontakt', en: 'Contact us' })}
        title={t({ sr: 'Razgovarajmo o vašem projektu.', en: 'Let’s talk about your project.' })}
        lead={t({
          sr: 'Opišite nam svoju ideju ili jednostavno postavite pitanje. Javićemo vam se u najkraćem roku.',
          en: 'Tell us about your idea or simply ask a question. We will get back to you as soon as possible.',
        })}
        crumbs={[{ name: t({ sr: 'Kontakt', en: 'Contact' }) }]}
      />

      <section className="section section--tight contact-section">
        <div className="container contact-layout">
          {/* Left: contact form (key resets it when the preselected service changes) */}
          <Reveal className="contact-form-wrap" id="contact-form">
            <h2 className="h-small">{t({ sr: 'Pošaljite nam poruku', en: 'Send us a message' })}</h2>
            <ContactForm defaultService={preselected} key={preselected} />
          </Reveal>

          {/* Right: studio address, email and Behance + phone/socials of each founder */}
          <Reveal as="aside" className="contact-info" delay={0.1}>
            <div className="contact-info__block">
              <h2 className="h-small">Studio</h2>
              <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="contact-info__row">
                <Pin /> <span>{site.address.street}<br />{site.address.postalCode} {site.address.city}, {t(site.address.country)}</span>
              </a>
              <a href={`mailto:${site.email}`} className="contact-info__row"><Mail /> <span>{site.email}</span></a>
              <a href={site.behance} target="_blank" rel="noopener noreferrer" className="contact-info__row">
                <Behance /> <span>behance.net/mqstudio1</span>
              </a>
            </div>
            {team.map((m) => (
              <div className="contact-info__block" key={m.slug}>
                <h2 className="h-small">{m.name}</h2>
                <a href={m.phoneHref} className="contact-info__row"><Phone /> <span>{m.phone}</span></a>
                <div className="contact-info__social">
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} - LinkedIn`}><LinkedIn /></a>
                  <a href={m.behance} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} - Behance`}><Behance /></a>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Google map with directions card */}
      <section aria-label={t({ sr: 'Mapa', en: 'Map' })}>
        <MapEmbed />
      </section>
    </>
  );
}
