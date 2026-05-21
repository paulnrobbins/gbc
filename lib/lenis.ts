'use client';

import Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

/**
 * Initialize Lenis smooth scroll. Idempotent — safe to call multiple times.
 * The instance is reused across hot reloads in development.
 */
export function initLenis(): Lenis {
  if (lenisInstance) return lenisInstance;

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    infinite: false,
  });

  // Drive the Lenis tick from rAF
  function raf(time: number) {
    lenisInstance?.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  return lenisInstance;
}

/**
 * Get the active Lenis instance (or null if not initialized).
 * Use this if you need to programmatically scroll, pause/resume, etc.
 */
export function getLenis(): Lenis | null {
  return lenisInstance;
}

/**
 * Destroy the Lenis instance — called on unmount in dev to avoid leaks.
 */
export function destroyLenis() {
  lenisInstance?.destroy();
  lenisInstance = null;
}
