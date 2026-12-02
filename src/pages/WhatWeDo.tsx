import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Img from '../components/Img';
import ContactCta from '../components/ContactCta';
import { ArrowRight } from '../components/Icons';
import { sectors } from '../data/sectors';
import { useT } from '../i18n';
import '../styles/pages/pages.css';

/**
 * WHAT WE DO PAGE (/sta-radimo, /en/what-we-do)
 * Header -> one block per sector (residential, houses, commercial) -> contact CTA.
 */
export default function WhatWeDo() {
  const { lang, t, to } = useT();
  return (
    <>
      <Seo
        title={t({ sr: 'Šta radimo - stambeni objekti, kuće i poslovni objekti', en: 'What We Do - Residential Buildings, Houses & Commercial Buildings' })}
        description={t({
          sr: 'MQ Studio projektuje i vizualizuje stambene objekte, porodične kuće i vile i poslovne objekte - arhitektura, enterijer i fotorealistična prezentacija.',
          en: 'MQ Studio designs and visualizes residential buildings, private houses and villas, and commercial buildings - architecture, interiors and photorealistic presentation.',
        })}
        breadcrumbs={[{ name: t({ sr: 'Šta radimo', en: 'What We Do' }), path: to('sectors') }]}
      />
      <PageHeader
        eyebrow={t({ sr: 'Šta radimo', en: 'What we do' })}
        title={t({ sr: 'Stambeni objekti, kuće i poslovni prostori.', en: 'Residential buildings, houses and commercial spaces.' })}
        lead={t({
          sr: 'Svaka vrsta objekta ima svoju logiku. U sve unosimo istu pažnju prema proporcijama, svetlosti i materijalima.',
          en: 'Every type of building has its own logic. We bring the same care for proportion, light and material to all of them.',
        })}
        crumbs={[{ name: t({ sr: 'Šta radimo', en: 'What We Do' }) }]}
        lines="section"
      />

      <section className="section section--tight">
        <div className="container service-blocks">
          {sectors.map((s, i) => {
            return (
              <article key={s.id} className={`service-block ${i % 2 ? 'service-block--flip' : ''}`}>
                <Reveal variant="img-reveal" className="service-block__media frame frame--corner">
                  <Img {...s.image} sizes="(min-width: 900px) 55vw, 100vw" />
                </Reveal>
                <Reveal className="service-block__body" delay={0.1}>
                  <span className="service-block__num">{s.number}</span>
                  <h2>{s.title[lang]}</h2>
                  <p className="muted">{s.summary[lang]}</p>
                  <ul className="check-list">
                    {s.points[lang].map((d) => <li key={d}>{d}</li>)}
                  </ul>
                  <div className="btn-row">
                    <Link to={to('sectors', s.slug[lang])} className="btn btn--outline">
                      {t({ sr: 'Saznajte više', en: 'Learn more' })} <ArrowRight />
                    </Link>
                    <Link to={`${to('contact')}#contact-form`} className="btn">{t({ sr: 'Kontaktirajte nas', en: 'Contact us' })}</Link>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
