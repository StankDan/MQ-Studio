import { useInView } from './Reveal';
import { site } from '../data/site';
import { ArrowRight } from './Icons';
import { useT } from '../i18n';
import '../styles/components/MapEmbed.css';

/** Google Map of the studio - loaded when scrolled into view. */
export default function MapEmbed() {
  const { ref, visible } = useInView<HTMLDivElement>('200px');
  const { t } = useT();

  return (
    <div className="map" ref={ref}>
      {/* Grey placeholder until the map is near the viewport, then the Google Maps iframe */}
      {visible ? (
        <iframe
          title={`MQ Studio - ${t(site.address.full)}`}
          src={t(site.mapsEmbed)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="map__placeholder" />
      )}
      {/* Address card over the map - opens Google Maps directions */}
      <a className="map__card" href={site.directionsLink} target="_blank" rel="noopener noreferrer">
        <span className="map__label">MQ Studio</span>
        <span>{site.address.street}<br />{site.address.postalCode} {site.address.city}, {t(site.address.country)}</span>
        <span className="link-arrow">{t({ sr: 'Uputstva za dolazak', en: 'Get directions' })} <ArrowRight /></span>
      </a>
    </div>
  );
}
