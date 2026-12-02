import { createElement, CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  delay?: number;
  /** "reveal" fades content in, "img-reveal" slowly un-zooms an image. */
  variant?: 'reveal' | 'img-reveal';
  [key: string]: unknown;
}

/** Returns `visible: true` once the element scrolls into view (fires only once). */
export function useInView<T extends Element>(rootMargin = '0px 0px -8% 0px') {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Old browsers: just show the content
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return { ref, visible };
}

/**
 * Wrapper that animates its children in on scroll (adds "is-visible" class).
 * `as` picks the HTML tag, `delay` staggers several Reveals.
 */
export default function Reveal({ children, as = 'div', className = '', delay = 0, variant = 'reveal', ...rest }: RevealProps) {
  const { ref, visible } = useInView<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      className: `${variant} ${visible ? 'is-visible' : ''} ${className}`.trim(),
      style: { '--delay': `${delay}s` } as CSSProperties,
      ...rest,
    },
    children,
  );
}
