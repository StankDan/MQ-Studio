import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ArchLines from './ArchLines';
import Reveal from './Reveal';
import { useT } from '../i18n';

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: { name: string; path?: string }[];
  lines?: 'plan' | 'section' | 'grid';
  children?: ReactNode;
}

/** Top section of inner pages: breadcrumbs, small eyebrow label, H1 title, lead text. */
export default function PageHeader({ eyebrow, title, lead, crumbs, lines = 'plan', children }: PageHeaderProps) {
  const { t, to } = useT();
  return (
    <header className="page-header">
      <ArchLines variant={lines} opacity={0.1} />
      <div className="container">
        {/* Breadcrumbs: Home / ... / current page (last item has no link) */}
        <nav aria-label={t({ sr: 'Putanja', en: 'Breadcrumb' })}>
          <ol className="breadcrumbs">
            <li><Link to={to('home')}>{t({ sr: 'Početna', en: 'Home' })}</Link></li>
            {crumbs.map((c) => (
              <li key={c.name}>{c.path ? <Link to={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>
            ))}
          </ol>
        </nav>
        {/* Staggered fade-in of eyebrow, title, lead and extra content */}
        <Reveal><p className="eyebrow">{eyebrow}</p></Reveal>
        <Reveal as="h1" delay={0.08}>{title}</Reveal>
        {lead && <Reveal delay={0.16}><p className="lead">{lead}</p></Reveal>}
        {children && <Reveal delay={0.24}>{children}</Reveal>}
      </div>
    </header>
  );
}
