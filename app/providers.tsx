'use client';

import { useEffect, type ReactNode } from 'react';
import { initLenis, destroyLenis } from '@/lib/lenis';
import { registerGSAP, syncScrollTriggerWithLenis } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Mounts Lenis + GSAP + ScrollTrigger at the root and syncs them.
 * Respects prefers-reduced-motion — if reduced, skips Lenis entirely
 * (browser-native scroll is used instead).
 */
export function Providers({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = initLenis();
    registerGSAP();
    syncScrollTriggerWithLenis(lenis as any);

    return () => {
      destroyLenis();
    };
  }, [reduced]);

  return <>{children}</>;
}
