import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Img from '../components/Img';
import Lightbox from '../components/Lightbox';
import ContactCta from '../components/ContactCta';
import { ArrowLeft, ArrowRight } from '../components/Icons';
import { coverOf, getProject, imageInfo, projects } from '../data/projects';
import { getSectorById } from '../data/sectors';
import { SITE_URL } from '../data/site';
import { useT } from '../i18n';
import '../styles/pages/pages.css';

/**
 * SINGLE PROJECT PAGE (/projekti/:slug, /en/projects/:slug)
 * Header with meta (location, type, scope, year) -> cover image -> description ->
 * image gallery (opens Lightbox) -> previous/next project -> contact CTA.
 */
export default function ProjectDetail() {
  const { slug } = useParams();
  const { lang, t, to } = useT();
  const project = getProject(slug, lang);
  const [lightbox, setLightbox] = useState<number | null>(null); // index of the image open in the lightbox
  // Unknown slug -> back to the projects list
  if (!project) return <Navigate to={to('projects')} replace />;

  // Previous / next project (wraps around)
  const idx = projects.indexOf(project);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const sector = getSectorById(project.sector);
  const cover = coverOf(project);
  // Gallery = all images except the cover; galleryIndex maps a file to its lightbox position
  const gallery = project.images.filter((i) => i.file !== project.cover);
  const galleryIndex = (file: string) => project.images.findIndex((i) => i.file === file);
  const title = project.title[lang];
  const place = `${project.location[lang]}, ${project.country[lang]}`;
  const open = t({ sr: 'Otvori sliku', en: 'Open image' });

  return (
    <>
      <Seo
        title={`${title}, ${project.location[lang]} - ${project.kicker[lang]}`}
        description={`${project.kicker[lang]}, ${place} - MQ Studio. ${project.description[lang][0].slice(0, 110)}…`}
        image={imageInfo(project.id, project.cover).url(1600)}
        type="article"
        breadcrumbs={[
          { name: t({ sr: 'Projekti', en: 'Projects' }), path: to('projects') },
          { name: title, path: to('projects', project.slug[lang]) },
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: `${title}, ${project.location[lang]}`,
          about: project.kicker[lang],
          description: project.description[lang].join(' '),
          inLanguage: lang,
          locationCreated: { '@type': 'Place', name: place },
          creator: { '@id': `${SITE_URL}/#studio` },
          image: project.images.map((i) => `${SITE_URL}${imageInfo(project.id, i.file).url(1600)}`),
          ...(project.year ? { dateCreated: project.year } : {}),
        }}
      />
      <PageHeader
        eyebrow={project.kicker[lang]}
        title={title}
        crumbs={[{ name: t({ sr: 'Projekti', en: 'Projects' }), path: to('projects') }, { name: title }]}
      >
        <dl className="page-header__meta">
          <div><dt>{t({ sr: 'Lokacija', en: 'Location' })}</dt><dd>{place}</dd></div>
          <div><dt>{t({ sr: 'Tip', en: 'Type' })}</dt><dd><Link className="text-link" to={to('sectors', sector.slug[lang])}>{sector.title[lang]}</Link></dd></div>
          <div><dt>{t({ sr: 'Obim', en: 'Scope' })}</dt><dd>{project.scope[lang].join(' · ')}</dd></div>
          {project.year && <div><dt>{t({ sr: 'Godina', en: 'Year' })}</dt><dd>{project.year}</dd></div>}
        </dl>
      </PageHeader>

      {/* ---------- Cover image (click to open in lightbox) ---------- */}
      <section className="section section--tight">
        <div className="container">
          <Reveal variant="img-reveal" className="frame hero-image project-cover">
            <button type="button" className="gallery__btn" onClick={() => setLightbox(galleryIndex(cover.file))} aria-label={`${open}: ${cover.alt[lang]}`}>
              <Img {...cover} sizes="100vw" eager />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ---------- Project description ---------- */}
      <section className="section">
        <div className="container grid-2 project-text">
          <div>
            <Reveal><p className="eyebrow">{t({ sr: 'O projektu', en: 'About the project' })}</p></Reveal>
            <Reveal as="h2" delay={0.05}>{place}</Reveal>
          </div>
          <Reveal className="prose" delay={0.1}>
            {project.description[lang].map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>
      </section>

      {/* ---------- Gallery: 5-step repeating layout (gallery__item--1..5) ---------- */}
      <section className="section section--tight project-gallery-section" aria-label={t({ sr: 'Galerija', en: 'Gallery' })}>
        <div className="container gallery">
          {gallery.map((img, i) => (
            <Reveal key={img.file} variant="img-reveal" className={`gallery__item frame gallery__item--${(i % 5) + 1}`}>
              <button type="button" className="gallery__btn" onClick={() => setLightbox(galleryIndex(img.file))} aria-label={`${open}: ${img.alt[lang]}`}>
                <Img project={project.id} file={img.file} alt={img.alt} sizes="(min-width: 900px) 50vw, 100vw" />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Previous / All / Next project ---------- */}
      <nav className="section section--tight project-nav" aria-label={t({ sr: 'Ostali projekti', en: 'More projects' })}>
        <div className="container project-nav__inner">
          <Link to={to('projects', prev.slug[lang])} className="project-nav__link">
            <span className="project-nav__dir"><ArrowLeft /> {t({ sr: 'Prethodni projekat', en: 'Previous project' })}</span>
            <span className="project-nav__title">{prev.title[lang]}</span>
          </Link>
          <Link to={to('projects')} className="project-nav__all">{t({ sr: 'Svi projekti', en: 'All projects' })}</Link>
          <Link to={to('projects', next.slug[lang])} className="project-nav__link project-nav__link--next">
            <span className="project-nav__dir">{t({ sr: 'Sledeći projekat', en: 'Next project' })} <ArrowRight /></span>
            <span className="project-nav__title">{next.title[lang]}</span>
          </Link>
        </div>
      </nav>

      <ContactCta title={t({ sr: 'Imate sličan projekat na umu?', en: 'Have a similar project in mind?' })} />

      {/* Full-screen gallery, rendered only while an image is open */}
      <Lightbox project={project.id} images={project.images} index={lightbox} onChange={setLightbox} />
    </>
  );
}
