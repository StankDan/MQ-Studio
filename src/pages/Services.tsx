import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Img from '../components/Img';
import ContactCta from '../components/ContactCta';
import { ArrowRight } from '../components/Icons';
import { services } from '../data/services';
import { SITE_URL } from '../data/site';
import { useT } from '../i18n';
import '../styles/pages/pages.css';

/**
 * SERVICES PAGE (/usluge, /en/services)
 * Header -> one block per service (image + text, alternating sides) -> contact CTA.
 */
export default function Services() {
  const { lang, t, to } = useT();
  return (
    <>
      <Seo
        title={t({
          sr: 'Usluge - dizajn enterijera i eksterijera, 3D vizualizacija, konsultacije',
          en: 'Services - Interior & Exterior Design, 3D Visualization, Consulting',
        })}
        description={t({
          sr: 'Usluge MQ Studija: dizajn enterijera, dizajn eksterijera, 3D vizualizacija, 360° virtuelne ture, arhitektonski planovi, konsultacije i autorski nadzor.',
          en: 'MQ Studio services: interior design, exterior design, 3D visualization, 360° virtual tours, architectural plans, consulting and design supervision.',
        })}
        breadcrumbs={[{ name: t({ sr: 'Usluge', en: 'Services' }), path: to('services') }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: services.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE_URL}${to('services', s.slug[lang])}`,
            name: s.title[lang],
          })),
        }}
      />
      <PageHeader
        eyebrow={t({ sr: 'Usluge', en: 'Services' })}
        title={t({ sr: 'Od ideje do realizacije.', en: 'From idea to realisation.' })}
        lead={t({
          sr: 'Sedam usluga koje se međusobno dopunjuju - od projektovanja enterijera i eksterijera, preko vizualizacije, do autorskog nadzora na gradilištu.',
          en: 'Seven services that work together - from interior and exterior design, through visualization, to design supervision on site.',
        })}
        crumbs={[{ name: t({ sr: 'Usluge', en: 'Services' }) }]}
        lines="grid"
      />

      <section className="section section--tight">
        <div className="container service-blocks">
          {services.map((s, i) => (
            // Every second block is flipped (image on the right); id allows #anchor links
            <article key={s.id} className={`service-block ${i % 2 ? 'service-block--flip' : ''}`} id={s.slug[lang]}>
              <Reveal variant="img-reveal" className="service-block__media frame frame--corner">
                <Img {...s.image} sizes="(min-width: 900px) 55vw, 100vw" />
              </Reveal>
              <Reveal className="service-block__body" delay={0.1}>
                <span className="service-block__num">{s.number}</span>
                <h2>{s.title[lang]}</h2>
                <p className="service-block__tag">{s.tagline[lang]}</p>
                <p className="muted">{s.summary[lang]}</p>
                {/* First 4 deliverables only - the full list is on the service page */}
                <ul className="check-list">
                  {s.deliverables[lang].slice(0, 4).map((d) => <li key={d}>{d}</li>)}
                </ul>
                <div className="btn-row">
                  <Link to={to('services', s.slug[lang])} className="btn btn--outline">{t({ sr: 'Saznajte više', en: 'Learn more' })} <ArrowRight /></Link>
                  <Link to={`${to('contact')}?service=${s.id}#contact-form`} className="btn">{t({ sr: 'Kontaktirajte nas', en: 'Contact us' })}</Link>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
