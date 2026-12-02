import { Link, Navigate, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Img from '../components/Img';
import ProjectCard from '../components/ProjectCard';
import ContactCta from '../components/ContactCta';
import { ArrowRight } from '../components/Icons';
import { getSector, sectors } from '../data/sectors';
import { projects } from '../data/projects';
import { services } from '../data/services';
import { useT } from '../i18n';
import '../styles/pages/pages.css';

/**
 * SINGLE SECTOR PAGE (/sta-radimo/:slug, /en/what-we-do/:slug)
 * Header -> image -> text + focus points + service chips -> projects in this sector ->
 * other sectors -> contact CTA.
 */
export default function SectorDetail() {
  const { slug } = useParams();
  const { lang, t, to } = useT();
  const sector = getSector(slug, lang);
  // Unknown slug -> back to the What we do page
  if (!sector) return <Navigate to={to('sectors')} replace />;

  const list = projects.filter((p) => p.sector === sector.id); // projects of this sector
  const others = sectors.filter((s) => s.id !== sector.id);
  const title = sector.title[lang];

  return (
    <>
      <Seo
        title={t({ sr: `${title} - arhitektura i vizualizacija`, en: `${title} - Architecture & Visualization` })}
        description={sector.seoDescription[lang]}
        breadcrumbs={[
          { name: t({ sr: 'Šta radimo', en: 'What We Do' }), path: to('sectors') },
          { name: title, path: to('sectors', sector.slug[lang]) },
        ]}
      />
      <PageHeader
        eyebrow={t({ sr: 'Šta radimo', en: 'What we do' })}
        title={title}
        lead={sector.summary[lang]}
        crumbs={[{ name: t({ sr: 'Šta radimo', en: 'What We Do' }), path: to('sectors') }, { name: title }]}
        lines="section"
      />

      {/* ---------- Main image ---------- */}
      <section className="section section--tight">
        <div className="container">
          <Reveal variant="img-reveal" className="frame frame--corner hero-image">
            <Img {...sector.image} sizes="100vw" eager />
          </Reveal>
        </div>
      </section>

      {/* ---------- Text + "Our focus" list + links to all services ---------- */}
      <section className="section">
        <div className="container grid-2 service-detail">
          <Reveal className="prose">
            {sector.text[lang].map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="h-small">{t({ sr: 'Naš fokus', en: 'Our focus' })}</h2>
            <ul className="check-list">
              {sector.points[lang].map((d) => <li key={d}>{d}</li>)}
            </ul>
            <h2 className="h-small h-small--spaced">{t({ sr: 'Usluge', en: 'Services' })}</h2>
            <div className="chip-row">
              {services.map((s) => <Link key={s.id} to={to('services', s.slug[lang])} className="chip">{s.title[lang]}</Link>)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Projects in this sector (hidden if there are none) ---------- */}
      {list.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <div className="section-head">
              <Reveal><p className="eyebrow">{t({ sr: 'Projekti', en: 'Projects' })}</p></Reveal>
              <Reveal as="h2" delay={0.05}>{t({ sr: `${title} - naši projekti`, en: `${title} we have worked on` })}</Reveal>
            </div>
            <div className="grid-3">
              {list.map((p, i) => <ProjectCard key={p.id} project={p} delay={(i % 3) * 0.08} />)}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Links to the other sectors ---------- */}
      <section className="section section--tight">
        <div className="container">
          <Reveal><p className="eyebrow">{t({ sr: 'Takođe radimo', en: 'Also in our portfolio' })}</p></Reveal>
          <div className="other-links">
            {others.map((s) => (
              <Reveal key={s.id}>
                <Link to={to('sectors', s.slug[lang])} className="other-link">
                  <span className="other-link__num">{s.number}</span>
                  <span className="other-link__title">{s.title[lang]}</span>
                  <ArrowRight />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCta title={t({ sr: `Planirate ${sector.ctaNoun.sr}?`, en: `Planning a ${sector.ctaNoun.en} project?` })} />
    </>
  );
}
