import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons';
import Reveal from './Reveal';
import ArchLines from './ArchLines';
import { useT } from '../i18n';

interface Props {
  title?: string;
  text?: string;
  /** Service id to pre-select in the contact form. */
  service?: string;
}

/**
 * "Start a project" band shown at the bottom of most pages.
 * The button links to the contact form, optionally pre-selecting a service.
 */
export default function ContactCta({ title, text, service }: Props) {
  const { t, to } = useT();
  // e.g. /kontakt?service=interior#contact-form
  const href = `${to('contact')}${service ? `?service=${encodeURIComponent(service)}` : ''}#contact-form`;
  return (
    <section className="section section--sand section--tight contact-cta">
      <ArchLines variant="section" opacity={0.08} />
      <div className="container">
        <Reveal className="contact-cta__inner">
          <div>
            <p className="eyebrow">{t({ sr: 'Započnite projekat', en: 'Start a project' })}</p>
            <h2>{title ?? t({ sr: 'Oživimo zajedno vaš projekat.', en: 'Let’s bring your project to life.' })}</h2>
            <p className="muted">
              {text ??
                t({
                  sr: 'Pošaljite nam kratak opis ideje i javićemo vam se sa predlogom.',
                  en: 'Send us a short description of your idea and we will get back to you with a proposal.',
                })}
            </p>
          </div>
          <Link to={href} className="btn">
            {t({ sr: 'Kontaktirajte nas', en: 'Contact us' })} <ArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
