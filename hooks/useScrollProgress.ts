'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';

interface ScrollProgressOptions {
  /** Start tracking when this fraction of the target enters the viewport. Default 0. */
  startOffset?: number;
  /** Stop tracking when this fraction has been scrolled past. Default 1. */
  endOffset?: number;
  /** If true, returns the value via ref instead of setState for high-frequency 3D updates. */
  useRefMode?: boolean;
}

/**
 * Returns a 0–1 progress value as the user scrolls through a given element.
 * 0 = element top hits viewport bottom; 1 = element bottom hits viewport top.
 *
 * Two modes:
 *  - State mode (default): triggers re-renders on every scroll — fine for DOM elements
 *  - Ref mode: writes to a ref for high-frequency 3D consumption without re-rendering
 *
 * Use ref mode inside R3F components and read via useFrame.
 */
export function useScrollProgress(
  targetRef: RefObject<HTMLElement>,
  { startOffset = 0, endOffset = 1, useRefMode = false }: ScrollProgressOptions = {}
): { progress: number; progressRef: RefObject<number> } {
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = targetRef.current;
    if (!el) return;

    let rafId = 0;
    let dirty = false;

    const compute = () => {
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const elementH = rect.height;

      // Scroll range: from element-top hitting viewport-bottom to element-bottom hitting viewport-top
      const totalScrollable = elementH + viewportH;
      const scrolled = viewportH - rect.top;
      let raw = scrolled / totalScrollable;

      // Apply offsets so caller can scope the active progress window
      raw = (raw - startOffset) / Math.max(0.0001, endOffset - startOffset);
      raw = Math.max(0, Math.min(1, raw));

      progressRef.current = raw;
      if (!useRefMode) setProgress(raw);
    };

    const onScroll = () => {
      if (dirty) return;
      dirty = true;
      rafId = requestAnimationFrame(() => {
        compute();
        dirty = false;
      });
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetRef, startOffset, endOffset, useRefMode]);

  return { progress, progressRef };
}
