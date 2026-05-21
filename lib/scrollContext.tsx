'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MutableRefObject,
} from 'react';

interface ScrollContextValue {
  /** Reactive progress (0–1) for components that should re-render on change (text fades, etc.) */
  progress: number;
  /** High-frequency ref for 3D components — read inside useFrame, no re-renders */
  progressRef: MutableRefObject<number>;
  /** The DOM element being tracked (the persistent 3D zone) */
  zoneRef: MutableRefObject<HTMLDivElement | null>;
}

const ScrollContext = createContext<ScrollContextValue | null>(null);

/**
 * Wraps the homepage's "3D-active zone" (Hero through Welcome in Phase 3,
 * expanded through Scene 7 in Phase 4a). Tracks scroll progress through the zone
 * and exposes it to any child — DOM or 3D — via context.
 *
 * The ref-mode value is the canonical source for R3F components inside useFrame;
 * the state value triggers re-renders for DOM elements that need to react.
 */
export function ScrollScopeProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const zoneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = zoneRef.current;
    if (!el) return;

    let rafId = 0;
    let dirty = false;
    let lastFrac = -1;

    const compute = () => {
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const totalScrollable = rect.height + viewportH;
      const scrolled = viewportH - rect.top;
      const raw = Math.max(0, Math.min(1, scrolled / totalScrollable));

      progressRef.current = raw;

      // Throttle React state updates — only fire if value changed enough to matter
      const stepped = Math.round(raw * 100) / 100;
      if (stepped !== lastFrac) {
        lastFrac = stepped;
        setProgress(stepped);
      }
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
  }, []);

  return (
    <ScrollContext.Provider value={{ progress, progressRef, zoneRef }}>
      {children}
    </ScrollContext.Provider>
  );
}

/**
 * Read scroll progress. Returns null if used outside ScrollScopeProvider —
 * components should fall back to static behavior in that case.
 */
export function useScrollScope() {
  return useContext(ScrollContext);
}
