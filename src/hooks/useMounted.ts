import { useEffect, useState } from 'react';

/**
 * false during prerendering and the first (hydration) render, true right after.
 * Use it for anything that depends on the browser (query string, storage...),
 * so the prerendered HTML and the first client render are identical.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
