'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

/**
 * Register GSAP plugins. Must be called inside useEffect (not at module level)
 * to avoid SSR errors. Idempotent.
 */
export function registerGSAP() {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/**
 * Sync ScrollTrigger to Lenis — required when both are used together.
 * Pass the Lenis instance.
 */
export function syncScrollTriggerWithLenis(lenis: { on: Function; raf?: Function }) {
  if (typeof window === 'undefined') return;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.lagSmoothing(0);
}

export { gsap, ScrollTrigger };
