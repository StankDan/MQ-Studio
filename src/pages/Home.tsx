import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Img from '../components/Img';
import Reveal from '../components/Reveal';
import ArchLines from '../components/ArchLines';
import ContactCta from '../components/ContactCta';
import { ArrowRight } from '../components/Icons';
import { getProjectById, imageOf } from '../data/projects';
import { services } from '../data/services';
import { sectors } from '../data/sectors';
import { site } from '../data/site';
import { useT } from '../i18n';
import '../styles/pages/pages.css';

/**
 * HOME PAGE (/ and /en)
 * Hero slideshow -> intro + stats -> services list -> sectors (What we do) -> contact CTA.
 */

// Hero slideshow images: [project id, image file]
const slides = [
  { project: 'villa-koh-samui', file: '2villa-rt-cam-1' },
  { project: 'excellence-rivera-saint-tropez', file: 'exterior5' },
  { project: 'scandinavian-houses-stavanger', file: 'milutin-boligringen-1-etasje-stue2' },
  { project: 'house-type-4-matejovce', file: 'type-4-nv-cam-1' },
  { project: 'scandinavian-houses-stavanger', file: 'cabin-winter' },
].map((s) => {
  const p = getProjectById(s.project);
  return { p, image: imageOf(p, s.file) };
});

const SLIDE_MS = 6500; // time per slide

/** Full-screen hero: auto-rotating project images, headline, buttons, caption and slide dots. */
function Hero() {
  const { lang, t, to } = useT();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance; paused on hover and disabled for users who prefer reduced motion
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  const current = slides[active];

  return (
    <section className="hero" aria-label={t({ sr: 'Uvod', en: 'Introduction' })} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hero__slides">
        {slides.map((s, i) => (
          <div key={s.image.file} className={`hero__slide ${i === active ? 'is-active' : ''}`} aria-hidden={i !== active}>
            <Img {...s.image} eager={i === 0} sizes="100vw" />
          </div>
        ))}
      </div>
      <div className="hero__shade" />
      <ArchLines variant="plan" light opacity={0.14} />

      {/* Headline, lead text and buttons */}
      <div className="container container--fluid hero__content">
        <p className="eyebrow hero__eyebrow">{t({ sr: `Od ${site.since}. · Arhitektura · Enterijer · 3D vizualizacija`, en: `Since ${site.since} · Architecture · Interiors · 3D Visualization` })}</p>
        <h1 className="hero__title">
          {lang === 'sr' ? (
            <><span>Prostori projektovani</span> <span>sa preciznošću,</span> <span>predstavljeni sa emocijom.</span></>
          ) : (
            <><span>Spaces designed</span> <span>with precision,</span> <span>presented with emotion.</span></>
          )}
        </h1>
        <p className="hero__lead">
          {t({
            sr: 'MQ Studio je studio za arhitekturu i vizualizaciju iz Niša - od 2012. projektujemo i vizualizujemo stambene objekte, kuće i poslovne prostore.',
            en: 'MQ Studio is an architecture and visualization studio from Niš, Serbia - designing and visualizing residential buildings, houses and commercial spaces since 2012.',
          })}
        </p>
        <div className="btn-row">
          <Link to={to('projects')} className="btn btn--light">{t({ sr: 'Pogledajte projekte', en: 'Explore projects' })} <ArrowRight /></Link>
          <Link to={to('contact')} className="btn btn--ghost-light">{t({ sr: 'Kontaktirajte nas', en: 'Contact us' })}</Link>
        </div>
      </div>

      {/* Bottom of hero: link to the current slide's project + numbered slide buttons with progress bar */}
      <div className="container container--fluid hero__footer">
        <Link to={to('projects', current.p.slug[lang])} className="hero__caption" key={current.image.file}>
          <span className="hero__caption-kicker">{current.p.kicker[lang]}</span>
          <span>{current.p.title[lang]} - {current.p.location[lang]}, {current.p.country[lang]}</span>
        </Link>
        <div className="hero__dots" role="tablist" aria-label={t({ sr: 'Izaberite sliku', en: 'Choose slide' })}>
          {slides.map((s, i) => (
            <button
              key={s.image.file}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`${t({ sr: 'Slika', en: 'Slide' })} ${i + 1}: ${s.p.title[lang]}`}
              className={`hero__dot ${i === active ? 'is-active' : ''} ${paused ? 'is-paused' : ''}`}
              style={{ ['--dur' as string]: `${SLIDE_MS}ms` }}
              onClick={() => setActive(i)}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              <i />
            </button>
          ))}
        </div>
      </div>
      <a href="#intro" className="hero__scroll" aria-label={t({ sr: 'Pređite na sadržaj', en: 'Scroll to content' })}><span /></a>
    </section>
  );
}

export default function Home() {
  const { lang, t, to } = useT();
  // Numbers shown under the intro: [value, label]
  const stats: [string, string][] = [
    [String(site.since), t({ sr: 'Godina osnivanja', en: 'Founded' })],
    ['6', t({ sr: 'Zemalja u portfoliju', en: 'Countries in our portfolio' })],
    [String(services.length), t({ sr: 'Usluga', en: 'Services' })],
    ['95%', t({ sr: 'Klijenata koji nam se vraćaju', en: 'Client retention rate' })],
  ];

  return (
    <>
      <Seo
        title={t({ sr: 'MQ Studio - Arhitektura i 3D vizualizacija | Niš', en: 'MQ Studio - Architecture & 3D Visualization Studio | Niš, Serbia' })}
        description={t({
          sr: 'MQ Studio je studio za arhitekturu i 3D vizualizaciju iz Niša koji radi od 2012: dizajn enterijera i eksterijera, 3D vizualizacija, 360° virtuelne ture, arhitektonski planovi, konsultacije i autorski nadzor.',
          en: 'MQ Studio is an architecture and 3D visualization studio from Niš, Serbia, working since 2012: interior and exterior design, 3D visualization, 360° virtual tours, architectural plans, consulting and design supervision.',
        })}
      />
      <Hero />

      {/* ---------- Intro ---------- */}
      <section className="section intro" id="intro">
        <ArchLines variant="grid" opacity={0.05} />
        <div className="container grid-2 intro__grid">
          <div>
            <Reveal><p className="eyebrow">Studio</p></Reveal>
            <Reveal as="h2" delay={0.05}>
              {t({ sr: 'Arhitektura koju osetite pre nego što bude izgrađena.', en: 'Architecture that feels right - long before it is built.' })}
            </Reveal>
          </div>
          <div>
            <Reveal delay={0.1}>
              <p className="lead">
                {t({
                  sr: 'Od 2012. pomažemo investitorima i porodicama da svoje ideje pretoče u jasne i lepe prostore - i da im fotorealističnom preciznošću pokažemo kako će ti prostori izgledati i kakav će osećaj pružati.',
                  en: 'Since 2012 we have been helping investors, developers and families shape their ideas into clear, beautiful spaces - and to show them, with photorealistic precision, exactly how those spaces will look and feel.',
                })}
              </p>
              <p className="muted">
                {t({
                  sr: 'Od prve skice do poslednjeg renderovanog odsjaja radimo arhitekturu, enterijer i vizualizaciju - na projektima u Srbiji, Švajcarskoj, Francuskoj, Slovačkoj, Norveškoj i Tajlandu.',
                  en: 'From the first sketch to the last rendered reflection, we work across architecture, interiors and visualization, on projects in Serbia, Switzerland, France, Slovakia, Norway and Thailand.',
                })}
              </p>
              <Link to={to('about')} className="link-arrow">{t({ sr: 'O studiju', en: 'About the studio' })} <ArrowRight /></Link>
            </Reveal>
          </div>
        </div>
        <div className="container">
          <dl className="stats">
            {stats.map(([n, l], i) => (
              <Reveal key={l} className="stats__item" delay={i * 0.08}>
                <dt>{l}</dt>
                <dd>{n}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section section--dark services-home">
        <ArchLines variant="section" light opacity={0.06} />
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal><p className="eyebrow">{t({ sr: 'Usluge', en: 'Services' })}</p></Reveal>
              <Reveal as="h2" delay={0.05}>{t({ sr: 'Šta nudimo', en: 'What we offer' })}</Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="lead">
                {t({
                  sr: 'Sedam povezanih usluga koje vode projekat od ideje i projektovanja do realizacije i upečatljive prezentacije.',
                  en: 'Seven connected services that take a project from idea and design to realisation and a compelling presentation.',
                })}
              </p>
            </Reveal>
          </div>
          <div className="service-rows">
            {services.map((s, i) => (
              <Reveal key={s.id} className="service-row" delay={Math.min(i, 4) * 0.06}>
                <Link to={to('services', s.slug[lang])} className="service-row__link">
                  <span className="service-row__num">{s.number}</span>
                  <h3 className="service-row__title">{s.title[lang]}</h3>
                  <p className="service-row__text">{s.summary[lang]}</p>
                  <span className="service-row__arrow"><ArrowRight /></span>
                  <span className="service-row__img frame" aria-hidden="true">
                    <Img {...s.image} decorative sizes="320px" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="btn-row">
            <Link to={to('services')} className="btn btn--light">{t({ sr: 'Sve usluge', en: 'All services' })} <ArrowRight /></Link>
            <Link to={to('contact')} className="btn btn--ghost-light">{t({ sr: 'Kontaktirajte nas', en: 'Contact us' })}</Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- What we do ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal><p className="eyebrow">{t({ sr: 'Šta radimo', en: 'What we do' })}</p></Reveal>
              <Reveal as="h2" delay={0.05}>{t({ sr: 'Kuće, stambene i poslovne zgrade', en: 'Houses, residential and commercial buildings' })}</Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="lead">
                {t({
                  sr: 'Specijalizovani smo za stambene objekte, porodične kuće i poslovne objekte - svaki sa sopstvenom logikom, a svi sa istom pažnjom prema detaljima.',
                  en: 'We specialise in residential buildings, private houses and commercial buildings - each with its own logic, and all with the same attention to detail.',
                })}
              </p>
            </Reveal>
          </div>
          <div className="grid-3 sector-tiles">
            {sectors.map((s, i) => (
              <Reveal key={s.id} as="article" className="sector-tile" delay={i * 0.1}>
                <Link to={to('sectors', s.slug[lang])} className="sector-tile__link">
                  <div className="sector-tile__media frame frame--corner">
                    <Img {...s.image} sizes="(min-width: 1050px) 33vw, (min-width: 700px) 50vw, 100vw" />
                  </div>
                  <span className="sector-tile__num">{s.number}</span>
                  <h3>{s.title[lang]}</h3>
                  <p className="muted">{s.summary[lang]}</p>
                  <span className="link-arrow">{t({ sr: 'Saznajte više', en: 'Learn more' })} <ArrowRight /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact CTA ---------- */}
      <ContactCta />
    </>
  );
}
