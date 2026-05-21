'use client';

import { useEffect, useState } from 'react';

/**
 * Returns true if the user has prefers-reduced-motion set.
 * Used to disable 3D scroll choreography, page-turn animations, and other motion-heavy
 * effects in favor of static fallbacks. Required by accessibility standards and
 * by the Immersive 3D System's Performance Gate.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  return reduced;
}
