import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Img from '../components/Img';
import ContactCta from '../components/ContactCta';
import { ArrowRight, Behance, LinkedIn, Mail, Phone } from '../components/Icons';
import { getProjectById, imageOf } from '../data/projects';
import { team } from '../data/team';
import { site, SITE_URL } from '../data/site';
import { useT } from '../i18n';
import '../styles/pages/pages.css';

/**
 * ABOUT PAGE (/o-nama, /en/about)
 * Header -> large image -> our story -> founders -> values (approach) -> contact CTA.
 */

// The four studio principles shown in "What we believe in"
const values = [
  {
    title: { sr: 'Preciznost', en: 'Precision' },
    text: {
      sr: 'Svaka linija, proporcija i materijal su promišljeni. Verujemo da dobra arhitektura živi u detaljima.',
      en: 'Every line, proportion and material is considered. We believe that good architecture lives in the details.',
    },
  },
  {
    title: { sr: 'Atmosfera', en: 'Atmosphere' },
    text: {
      sr: 'Svetlost, tekstura i pogled oblikuju osećaj prostora. Sa tim osećajem na umu projektujemo - i vizualizujemo.',
      en: 'Light, texture and view shape how a space feels. We design - and visualize - with that feeling in mind.',
    },
  },
  {
    title: { sr: 'Partnerstvo', en: 'Partnership' },
    text: {
      sr: 'Blisko sarađujemo sa klijentima, arhitektama i investitorima, uz jasnu komunikaciju od zadatka do isporuke.',
      en: 'We work closely with clients, architects and developers, with clear communication from brief to delivery.',
    },
  },
  {
    title: { sr: 'Bezvremenost', en: 'Timelessness' },
    text: {
      sr: 'Smirene, iskrene forme i prirodni materijali koji će i za dvadeset godina delovati ispravno.',
      en: 'Calm, honest forms and natural materials that will still feel right in twenty years.',
    },
  },
];

export default function About() {
  const { lang, t, to } = useT();
  return (
    <>
      <Seo
        title={t({ sr: 'O nama - arhitektura i vizualizacija od 2012.', en: 'About Us - Architecture & Visualization Since 2012' })}
        description={t({
          sr: 'Upoznajte MQ Studio - studio za arhitekturu i 3D vizualizaciju iz Niša, koji su osnovali Milan Iskrenov i Milan Marković i koji radi od 2012. godine.',
          en: 'Meet MQ Studio - an architecture and 3D visualization studio from Niš, Serbia, founded by Milan Iskrenov and Milan Marković, working since 2012.',
        })}
        breadcrumbs={[{ name: t({ sr: 'O nama', en: 'About' }), path: to('about') }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: `${SITE_URL}${to('about')}`,
          inLanguage: lang,
          about: { '@id': `${SITE_URL}/#studio` },
        }}
      />
      <PageHeader
        eyebrow={t({ sr: 'O nama', en: 'About us' })}
        title={t({ sr: 'Od 2012. projektujemo i vizualizujemo prostore.', en: 'Designing and visualizing spaces since 2012.' })}
        lead={t({
          sr: 'MQ Studio je studio za arhitekturu i vizualizaciju iz Niša. Projektujemo stambene objekte, kuće i poslovne objekte - i predstavljamo ih kroz fotorealistične 3D vizualizacije, virtuelne ture i prezentacione planove.',
          en: 'MQ Studio is an architecture and visualization studio based in Niš, Serbia. We design residential buildings, houses and commercial buildings - and present them with photorealistic 3D visualizations, virtual tours and presentation plans.',
        })}
        crumbs={[{ name: t({ sr: 'O nama', en: 'About' }) }]}
      />

      {/* ---------- Large project image ---------- */}
      <section className="section section--tight">
        <div className="container">
          <Reveal variant="img-reveal" className="frame frame--corner hero-image">
            <Img {...imageOf(getProjectById('breitenacker-wallisellen'), 'exterior2')} sizes="100vw" />
          </Reveal>
        </div>
      </section>

      {/* ---------- Our story ---------- */}
      <section className="section">
        <div className="container grid-2 about-story">
          <div>
            <Reveal><p className="eyebrow">{t({ sr: 'Naša priča', en: 'Our story' })}</p></Reveal>
            <Reveal as="h2" delay={0.05}>{t({ sr: 'Od prve skice do finalne slike.', en: 'From the first sketch to the final image.' })}</Reveal>
          </div>
          <Reveal className="prose" delay={0.1}>
            {t({
              sr: [
                'Od 2012. godine osnivači MQ Studija rade na arhitektonskim projektima svih razmera - od porodičnih kuća i luksuznih vila do višeporodičnih stambenih zgrada i poslovnih prostora.',
                'Ono što nas izdvaja jeste to što arhitekturu i vizualizaciju spajamo pod istim krovom. Pošto razumemo kako se objekti projektuju i grade, naše slike su više od lepih prikaza: to su precizne, pažljivo komponovane predstave stvarnih prostora.',
                'Danas sarađujemo sa privatnim klijentima, arhitektama i investitorima iz Srbije, Švajcarske, Francuske, Slovačke, Norveške i Tajlanda - pomažemo im da donesu bolje odluke i da svoje projekte predstave sa sigurnošću.',
              ],
              en: [
                `Since ${site.since}, the founders of MQ Studio have been working on architectural projects of every scale - from family houses and luxury villas to multi-family residential buildings and commercial spaces.`,
                'What sets us apart is that we bring architecture and visualization under one roof. Because we understand how buildings are designed and built, our images are more than beautiful pictures: they are accurate, carefully composed representations of real spaces.',
                'Today we work with private clients, architects and developers from Serbia, Switzerland, France, Slovakia, Norway and Thailand - helping them make better design decisions and present their projects with confidence.',
              ],
            }).map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>
      </section>

      {/* ---------- Founders: photo, role, bio, contacts (from data/team.ts) ---------- */}
      <section className="section section--paper" id="founders">
        <div className="container">
          <div className="section-head">
            <Reveal><p className="eyebrow">{t({ sr: 'Osnivači', en: 'Founders' })}</p></Reveal>
            <Reveal as="h2" delay={0.05}>{t({ sr: 'Ljudi iza MQ Studija', en: 'The people behind MQ Studio' })}</Reveal>
          </div>
          <div className="founders">
            {team.map((m, i) => (
              <Reveal as="article" key={m.slug} className="founder" delay={i * 0.12}>
                <div className="founder__photo frame">
                  <img
                    src={`/images/team/${m.slug}-960.webp`}
                    srcSet={`/images/team/${m.slug}-480.webp 480w, /images/team/${m.slug}-960.webp 960w`}
                    sizes="(min-width: 900px) 40vw, 100vw"
                    width={960}
                    height={1344}
                    alt={`${m.name}, ${m.role[lang]} - MQ Studio`}
                    loading="lazy"
                  />
                </div>
                <div className="founder__body">
                  <p className="founder__role">{m.role[lang]}</p>
                  <h3 className="founder__name">{m.name}</h3>
                  <p className="muted">{m.bio[lang]}</p>
                  <ul className="founder__contacts">
                    <li><a href={m.phoneHref}><Phone /> {m.phone}</a></li>
                    <li><a href={`mailto:${site.email}`}><Mail /> {site.email}</a></li>
                  </ul>
                  <div className="founder__social">
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="social-pill"><LinkedIn /> LinkedIn</a>
                    <a href={m.behance} target="_blank" rel="noopener noreferrer" className="social-pill"><Behance /> Behance</a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Our approach (values) + Behance / projects buttons ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal><p className="eyebrow">{t({ sr: 'Naš pristup', en: 'Our approach' })}</p></Reveal>
              <Reveal as="h2" delay={0.05}>{t({ sr: 'U šta verujemo', en: 'What we believe in' })}</Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="lead">
                {t({
                  sr: 'Četiri principa koja nas vode u svakom projektu - bilo da je reč o jednom enterijeru ili celom stambenom kompleksu.',
                  en: 'Four principles that guide every project - whether it is a single interior or an entire residential complex.',
                })}
              </p>
            </Reveal>
          </div>
          <div className="values">
            {values.map((v, i) => (
              <Reveal key={v.title.en} className="value" delay={i * 0.08}>
                <span className="value__num">0{i + 1}</span>
                <h3>{v.title[lang]}</h3>
                <p className="muted">{v.text[lang]}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="btn-row">
            <a href={site.behance} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
              <Behance /> {t({ sr: 'MQ Studio na Behance-u', en: 'MQ Studio on Behance' })}
            </a>
            <Link to={to('projects')} className="btn">{t({ sr: 'Pogledajte projekte', en: 'Explore projects' })} <ArrowRight /></Link>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
