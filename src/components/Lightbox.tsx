import { useCallback, useEffect, useRef } from 'react';
import { imageInfo } from '../data/projects';
import { L, useT } from '../i18n';
import { ArrowLeft, ArrowRight, Close } from './Icons';
import '../styles/components/Lightbox.css';

interface LightboxProps {
  project: string;
  images: { file: string; alt: L }[];
  index: number | null;
  onChange: (i: number | null) => void;
}

/**
 * Full-screen image gallery for project pages.
 * `index` = open image (null = closed). Supports arrow keys, Esc, swipe and click-outside to close.
 */
export default function Lightbox({ project, images, index, onChange }: LightboxProps) {
  const { lang, t } = useT();
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  // Next/previous image, wrapping around at the ends
  const go = useCallback(
    (d: number) => index !== null && onChange((index + d + images.length) % images.length),
    [index, images.length, onChange],
  );

  // While open: lock page scroll, focus the close button, listen for keys.
  // On close: restore scroll and return focus to the clicked thumbnail.
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus();
    };
  }, [open, go, onChange]);

  if (index === null) return null;
  const img = images[index];
  const info = imageInfo(project, img.file);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={t({ sr: 'Galerija slika', en: 'Image gallery' })}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      // Swipe left/right (>50px) on touch screens changes the image
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <button ref={closeRef} type="button" className="lightbox__close" onClick={() => onChange(null)} aria-label={t({ sr: 'Zatvori galeriju', en: 'Close gallery' })}>
        <Close />
      </button>
      <figure className="lightbox__figure" key={img.file}>
        <img src={info.url(2400)} srcSet={info.srcSet} sizes="100vw" alt={img.alt[lang]} width={info.width} height={info.height} />
        <figcaption>
          <span>{img.alt[lang]}</span>
          <span className="lightbox__count">{String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
        </figcaption>
      </figure>
      <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label={t({ sr: 'Prethodna slika', en: 'Previous image' })}><ArrowLeft /></button>
      <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label={t({ sr: 'Sledeća slika', en: 'Next image' })}><ArrowRight /></button>
    </div>
  );
}
