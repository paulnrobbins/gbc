'use client';

import { useEffect, useRef, useState } from 'react';
import { BibleScene } from './BibleScene';
import { StaticBibleFallback } from './StaticBibleFallback';
import { useScrollScope } from '@/lib/scrollContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

/**
 * The 3D-active zone wrapper.
 *
 * Wraps the homepage's scroll-driven sections so the Bible Canvas can be:
 *  - Fixed-position (so it persists while DOM sections scroll past)
 *  - Mounted only while the user is in the active zone (IntersectionObserver)
 *  - Pinned to the right column on desktop, full-width on mobile
 *
 * Reduced-motion behavior (Phase 5):
 *  - When prefers-reduced-motion is active, the WebGL canvas does NOT mount.
 *  - Instead, a static SVG fallback is rendered in the same position with
 *    the same scripture verse — preserving the visual rhythm without animation.
 */
export function PersistentCanvas({ children }: { children: React.ReactNode }) {
  const scope = useScrollScope();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // Wire the scope's zoneRef to our wrapper so progress is computed correctly
  useEffect(() => {
    if (scope?.zoneRef) {
      scope.zoneRef.current = wrapperRef.current;
    }
  }, [scope]);

  // Activate canvas only while the active zone is in or near the viewport.
  // Saves WebGL context when user is deep in non-3D content.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setActive(entry.isIntersecting));
      },
      { rootMargin: '20% 0px 20% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      {/* Reduced-motion path: static SVG fallback, fixed to the same area
          where the canvas would have lived. No WebGL, no animation. */}
      {reduced && active && (
        <div
          className={cn(
            'fixed inset-0 z-10 pointer-events-none flex items-center justify-center',
            'md:left-1/2 md:justify-center'
          )}
          aria-hidden
        >
          <StaticBibleFallback className="px-6 md:px-10" />
        </div>
      )}

      {/* Full-motion path: WebGL canvas with the animated Bible. */}
      {!reduced && active && (
        <div
          className={cn(
            'fixed inset-0 z-10 pointer-events-none',
            'md:left-1/2'
          )}
          aria-hidden
        >
          <BibleScene />
        </div>
      )}

      {children}
    </div>
  );
}
