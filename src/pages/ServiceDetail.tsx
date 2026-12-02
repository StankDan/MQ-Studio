import { Link, Navigate, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Img from '../components/Img';
import ProjectCard from '../components/ProjectCard';
import ContactCta from '../components/ContactCta';
import { ArrowRight } from '../components/Icons';
import { getService, services } from '../data/services';
import { getProjectById, imageInfo } from '../data/projects';
import { SITE_URL } from '../data/site';
import { useT } from '../i18n';
import '../styles/pages/pages.css';

/**
 * SINGLE SERVICE PAGE (/usluge/:slug, /en/services/:slug)
 * Header -> image -> intro + "What you get" -> use cases -> 4-step process ->
 * related projects -> other services -> contact CTA (with this service preselected).
 */

// Work process steps - the same for every service
const process = [
  {
    title: { sr: 'Zadatak', en: 'Brief' },
    text: {
      sr: 'Opišete nam projekat i svoje želje. Zajedno definišemo obim posla, rezultate i rokove.',
      en: 'You describe your project and what you need. Together we define the scope, deliverables and timeline.',
    },
  },
  {
    title: { sr: 'Ponuda', en: 'Proposal' },
    text: {
      sr: 'Pripremamo jasnu ponudu sa opisom posla, rezultatima i datumom isporuke.',
      en: 'We prepare a clear proposal describing the work, the deliverables and the delivery date.',
    },
  },
  {
    title: { sr: 'Izrada', en: 'Development' },
    text: {
      sr: 'Radimo na projektu i redovno vam šaljemo međurezultate, kako biste rano mogli da date svoje sugestije.',
      en: 'We develop the work and share progress regularly, so you can give feedback early.',
    },
  },
  {
    title: { sr: 'Isporuka', en: 'Delivery' },
    text: {
      sr: 'Finalni rezultati u formatima koji su vam potrebni - spremni za izvođenje, štampu, web ili prodaju.',
      en: 'Final results in the formats you need - ready for construction, print, web or sales.',
    },
  },
];

export default function ServiceDetail() {
  const { slug } = useParams();
  const { lang, t, to } = useT();
  const service = getService(slug, lang);
  // Unknown slug -> back to the services list
  if (!service) return <Navigate to={to('services')} replace />;

  const others = services.filter((s) => s.id !== service.id);
  const related = service.relatedProjects.map(getProjectById);
  const contactLink = `${to('contact')}?service=${service.id}#contact-form`;
  const title = service.title[lang];

  return (
    <>
      <Seo
        title={`${title} - ${service.tagline[lang].replace(/\.$/, '')}`}
        description={service.seoDescription[lang]}
        image={imageInfo(service.image.project, service.image.file).url(1600)}
        breadcrumbs={[
          { name: t({ sr: 'Usluge', en: 'Services' }), path: to('services') },
          { name: title, path: to('services', service.slug[lang]) },
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: title,
          serviceType: title,
          description: service.seoDescription[lang],
          url: `${SITE_URL}${to('services', service.slug[lang])}`,
          inLanguage: lang,
          provider: { '@id': `${SITE_URL}/#studio` },
          areaServed: 'Worldwide',
        }}
      />
      <PageHeader
        eyebrow={`${t({ sr: 'Usluga', en: 'Service' })} ${service.number}`}
        title={title}
        lead={service.tagline[lang]}
        crumbs={[{ name: t({ sr: 'Usluge', en: 'Services' }), path: to('services') }, { name: title }]}
      />

      {/* ---------- Main image ---------- */}
      <section className="section section--tight">
        <div className="container">
          <Reveal variant="img-reveal" className="frame frame--corner hero-image">
            <Img {...service.image} sizes="100vw" eager />
          </Reveal>
        </div>
      </section>

      {/* ---------- Intro text + full deliverables list ---------- */}
      <section className="section">
        <div className="container grid-2 service-detail">
          <Reveal className="prose">
            {service.intro[lang].map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="h-small">{t({ sr: 'Šta dobijate', en: 'What you get' })}</h2>
            <ul className="check-list">
              {service.deliverables[lang].map((d) => <li key={d}>{d}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- Use cases ---------- */}
      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <Reveal><p className="eyebrow">{t({ sr: 'Primena', en: 'Use cases' })}</p></Reveal>
            <Reveal as="h2" delay={0.05}>{t({ sr: 'Gde pravi razliku', en: 'Where it makes a difference' })}</Reveal>
          </div>
          <div className="usecases">
            {service.useCases[lang].map((u, i) => (
              <Reveal key={u.title} className="usecase" delay={i * 0.1}>
                <span className="value__num">0{i + 1}</span>
                <h3>{u.title}</h3>
                <p className="muted">{u.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How we work (process steps) ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal><p className="eyebrow">{t({ sr: 'Kako radimo', en: 'How we work' })}</p></Reveal>
              <Reveal as="h2" delay={0.05}>{t({ sr: 'Jasan proces', en: 'A clear process' })}</Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link to={contactLink} className="btn">
                {t({ sr: 'Kontaktirajte nas', en: `Contact us about ${title}` })} <ArrowRight />
              </Link>
            </Reveal>
          </div>
          <ol className="process">
            {process.map((p, i) => (
              <Reveal as="li" key={p.title.en} className="process__step" delay={i * 0.08}>
                <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title[lang]}</h3>
                <p className="muted">{p.text[lang]}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Related projects (from service.relatedProjects) ---------- */}
      <section className="section section--paper">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal><p className="eyebrow">{t({ sr: 'Povezani projekti', en: 'Related projects' })}</p></Reveal>
              <Reveal as="h2" delay={0.05}>{t({ sr: 'Pogledajte u praksi', en: 'See it in practice' })}</Reveal>
            </div>
            <Reveal delay={0.1} className="section-head__aside">
              <Link to={to('projects')} className="link-arrow">{t({ sr: 'Svi projekti', en: 'All projects' })} <ArrowRight /></Link>
            </Reveal>
          </div>
          <div className="grid-3">
            {related.map((p, i) => <ProjectCard key={p.id} project={p} delay={i * 0.08} />)}
          </div>
        </div>
      </section>

      {/* ---------- Links to the other services ---------- */}
      <section className="section section--tight">
        <div className="container">
          <Reveal><p className="eyebrow">{t({ sr: 'Ostale usluge', en: 'Other services' })}</p></Reveal>
          <div className="other-links">
            {others.map((s) => (
              <Reveal key={s.id}>
                <Link to={to('services', s.slug[lang])} className="other-link">
                  <span className="other-link__num">{s.number}</span>
                  <span className="other-link__title">{s.title[lang]}</span>
                  <ArrowRight />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCta
        title={t({ sr: `Zainteresovani ste za uslugu „${title}“?`, en: `Interested in ${title}?` })}
        service={service.id}
      />
    </>
  );
}
