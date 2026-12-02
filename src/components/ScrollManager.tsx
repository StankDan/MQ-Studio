import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls to the top of the page (smoothly when staying on the same page). */
export function scrollToTop(smooth = false) {
  window.scrollTo({ top: 0, left: 0, behavior: smooth ? 'smooth' : 'instant' });
}

/** Scrolls to the top on page change, or to the #hash target when present. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Small delay so the new page has rendered before scrolling to the anchor
    if (hash) {
      const t = window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => window.clearTimeout(t);
    }
    // "instant" - otherwise the CSS `scroll-behavior: smooth` would animate the jump on every page change
    scrollToTop();
  }, [pathname, hash]);
  return null;
}
