import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ArchLines from '../components/ArchLines';
import { ArrowRight } from '../components/Icons';
import { useT } from '../i18n';

/** 404 PAGE - shown for any unknown URL (noindex), with links back to home and projects. */
export default function NotFound() {
  const { t, to } = useT();
  return (
    <>
      <Seo
        title={t({ sr: 'Stranica nije pronađena', en: 'Page not found' })}
        description={t({ sr: 'Stranica koju tražite ne postoji.', en: 'The page you are looking for does not exist.' })}
        noindex
      />
      <section className="section not-found">
        <ArchLines variant="plan" opacity={0.1} />
        <div className="container">
          <p className="eyebrow">{t({ sr: 'Greška 404', en: 'Error 404' })}</p>
          <h1>{t({ sr: 'Ovaj prostor još nije izgrađen.', en: 'This space hasn’t been built yet.' })}</h1>
          <p className="lead">
            {t({ sr: 'Stranica koju tražite ne postoji ili je premeštena.', en: 'The page you are looking for doesn’t exist or has been moved.' })}
          </p>
          <div className="btn-row">
            <Link to={to('home')} className="btn">{t({ sr: 'Nazad na početnu', en: 'Back to home' })} <ArrowRight /></Link>
            <Link to={to('projects')} className="btn btn--outline">{t({ sr: 'Pogledajte projekte', en: 'View projects' })}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
