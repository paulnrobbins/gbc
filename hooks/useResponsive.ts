'use client';

import { useEffect, useState } from 'react';

export type Breakpoint = 'mobile' | 'tablet' | 'desktop';

/**
 * Returns the current breakpoint. Used to scale 3D quality down on mobile
 * (lower poly count, fewer lights, simpler shaders) per the system doc.
 *
 * Breakpoints:
 *  - mobile:  < 768px
 *  - tablet:  768–1024px
 *  - desktop: > 1024px
 */
export function useResponsive(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>('desktop');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const update = () => {
      const w = window.innerWidth;
      if (w < 768) setBp('mobile');
      else if (w < 1024) setBp('tablet');
      else setBp('desktop');
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return bp;
}

/** Convenience: returns true if viewport is mobile. */
export function useIsMobile(): boolean {
  return useResponsive() === 'mobile';
}
