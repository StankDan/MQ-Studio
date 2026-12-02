import { Link } from 'react-router-dom';
import { coverOf, Project } from '../data/projects';
import Img from './Img';
import Reveal from './Reveal';
import { ArrowRight } from './Icons';
import { useT } from '../i18n';
import '../styles/components/ProjectCard.css';

interface Props {
  project: Project;
  delay?: number;
  large?: boolean;
}

/** Project tile used in grids: cover image, kicker, title and location; links to the project page. */
export default function ProjectCard({ project, delay = 0, large }: Props) {
  const { lang, t, to } = useT();
  return (
    <Reveal as="article" className={`project-card ${large ? 'project-card--large' : ''}`} delay={delay}>
      <Link to={to('projects', project.slug[lang])} className="project-card__link">
        <div className="project-card__media frame">
          <Img {...coverOf(project)} sizes={large ? '(min-width: 900px) 60vw, 100vw' : '(min-width: 1050px) 33vw, (min-width: 700px) 50vw, 100vw'} />
          <span className="project-card__view">{t({ sr: 'Pogledaj projekat', en: 'View project' })} <ArrowRight /></span>
        </div>
        <div className="project-card__body">
          <p className="project-card__kicker">{project.kicker[lang]}</p>
          <h3 className="project-card__title">{project.title[lang]}</h3>
          <p className="project-card__place">{project.location[lang]}, {project.country[lang]}</p>
        </div>
      </Link>
    </Reveal>
  );
}
