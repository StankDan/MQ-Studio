import { useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import ContactCta from '../components/ContactCta';
import { projects } from '../data/projects';
import { sectors } from '../data/sectors';
import { SITE_URL } from '../data/site';
import { useT } from '../i18n';
import { useMounted } from '../hooks/useMounted';
import '../styles/pages/pages.css';

/**
 * PROJECTS PAGE (/projekti, /en/projects)
 * Header with sector filter buttons -> grid of project cards -> contact CTA.
 */
export default function Projects() {
  const { lang, t, to } = useT();
  const [params, setParams] = useSearchParams();
  const mounted = useMounted();
  // Active filter comes from ?type=<sector id> (read after mount to match prerendered HTML)
  const filter = (mounted && params.get('type')) || 'all';
  // "All" + only the sectors that actually have projects
  const filters = [
    { id: 'all', title: t({ sr: 'Svi projekti', en: 'All projects' }) },
    ...sectors.filter((s) => projects.some((p) => p.sector === s.id)).map((s) => ({ id: s.id, title: s.title[lang] })),
  ];
  const list = filter === 'all' ? projects : projects.filter((p) => p.sector === filter);

  return (
    <>
      <Seo
        title={t({ sr: 'Projekti - kuće, vile, stambeni i poslovni objekti', en: 'Projects - Houses, Villas, Residential & Commercial Buildings' })}
        description={t({
          sr: 'Izabrani projekti arhitekture, dizajna enterijera i 3D vizualizacije MQ Studija u Švajcarskoj, Francuskoj, Slovačkoj, Tajlandu, Srbiji i Norveškoj.',
          en: 'Selected architecture, interior design and 3D visualization projects by MQ Studio in Switzerland, France, Slovakia, Thailand, Serbia and Norway.',
        })}
        breadcrumbs={[{ name: t({ sr: 'Projekti', en: 'Projects' }), path: to('projects') }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: t({ sr: 'Projekti MQ Studija', en: 'MQ Studio projects' }),
          url: `${SITE_URL}${to('projects')}`,
          inLanguage: lang,
          hasPart: projects.map((p) => ({ '@type': 'CreativeWork', name: p.title[lang], url: `${SITE_URL}${to('projects', p.slug[lang])}` })),
        }}
      />
      <PageHeader
        eyebrow={t({ sr: 'Projekti', en: 'Projects' })}
        title={t({ sr: 'Izabrani radovi.', en: 'Selected work.' })}
        lead={t({
          sr: 'Kuće, vile, stambene zgrade i poslovni prostori - projektovani, opremljeni i vizualizovani za klijente širom Evrope i Azije.',
          en: 'Houses, villas, residential buildings and commercial spaces - designed, furnished and visualized by MQ Studio for clients across Europe and Asia.',
        })}
        crumbs={[{ name: t({ sr: 'Projekti', en: 'Projects' }) }]}
        lines="grid"
      >
        <div className="filters" role="group" aria-label={t({ sr: 'Filtriraj projekte', en: 'Filter projects' })}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter ${filter === f.id ? 'is-active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setParams(f.id === 'all' ? {} : { type: f.id }, { replace: true })}
            >
              {f.title}
            </button>
          ))}
        </div>
      </PageHeader>

      {/* Project grid - key={filter} replays the reveal animation when the filter changes */}
      <section className="section section--tight">
        <div className="container grid-3 projects-grid" key={filter}>
          {list.map((p, i) => <ProjectCard key={p.id} project={p} delay={(i % 3) * 0.08} />)}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
