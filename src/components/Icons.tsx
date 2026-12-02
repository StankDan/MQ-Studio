/** Inline SVG icon set (arrows, close, contact and social icons). All decorative - hidden from screen readers. */
type P = { className?: string };
const base = { width: 20, height: 20, 'aria-hidden': true, focusable: false } as const;

export const ArrowRight = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
);
export const ArrowLeft = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M21 12H4M10 6l-6 6 6 6" />
  </svg>
);
export const ArrowUp = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M12 21V4M6 10l6-6 6 6" />
  </svg>
);
export const Chevron = ({ className }: P) => (
  <svg {...base} width={12} height={12} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M6 9l6 6 6-6" />
  </svg>
);
export const Close = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);
export const Phone = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2" />
  </svg>
);
export const Mail = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <rect x="3" y="5" width="18" height="14" />
    <path d="M3 6l9 7 9-7" />
  </svg>
);
export const Pin = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const LinkedIn = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
  </svg>
);
export const Behance = ({ className }: P) => (
  <svg {...base} className={className} viewBox="0 0 24 24" fill="currentColor">
    {/* shifted down so the glyph shares its baseline (y=21) with the LinkedIn icon */}
    <path transform="translate(0 2.9)" d="M8.2 11.4c.9-.4 1.5-1.2 1.5-2.4C9.7 6.8 8.1 6 6.1 6H1v12h5.3c2.2 0 4.2-1 4.2-3.5 0-1.5-.8-2.7-2.3-3.1zM3.3 8h2.5c.9 0 1.6.3 1.6 1.3s-.6 1.4-1.5 1.4H3.3zm2.7 8H3.3v-3.3h2.8c1.1 0 1.9.5 1.9 1.7S7.2 16 6 16zM15.5 2.8h5.7v1.4h-5.7zM23 13.3c0-2.7-1.6-4.9-4.4-4.9-2.8 0-4.6 2.1-4.6 4.8 0 2.8 1.7 4.8 4.6 4.8 2.2 0 3.6-1 4.3-3.1h-2.2c-.3.8-1.2 1.2-2 1.2-1.5 0-2.3-.9-2.3-2.4H23v-.4zm-6.6-1c.1-1.2.9-2 2.1-2 1.3 0 1.9.8 2 2z" />
  </svg>
);
