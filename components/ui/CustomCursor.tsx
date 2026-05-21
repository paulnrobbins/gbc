'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Custom cursor — a small gilt circle that follows the mouse and expands when
 * hovering interactive elements (links, buttons, [role=button]).
 *
 * Hidden by default. Activates on first mousemove, so it doesn't appear on
 * touch devices or for users who navigate purely by keyboard.
 *
 * Honors prefers-reduced-motion — when set, the cursor is disabled entirely
 * (it's a flourish, not a function).
 *
 * Performance: uses a CSS variable on the document for position updates instead
 * of React state — avoids 60Hz re-renders. The cursor is two divs: a small
 * gilt dot (precise pointer) and a larger ring (lags for premium-feel motion).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Respect reduced-motion + touch detection
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let raf = 0;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!active) setActive(true);

      // Dot snaps directly to mouse — precise feel
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
    };

    const tick = () => {
      // Ring lags via lerp — that's the premium-feel
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;
      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor-grow]'
      );
      setHovering(!!interactive);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      {/* Small precise dot */}
      <div
        ref={dotRef}
        aria-hidden
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-gilt pointer-events-none z-[100] will-change-transform"
        style={{ transition: 'opacity 200ms ease' }}
      />
      {/* Larger lagging ring */}
      <div
        ref={ringRef}
        aria-hidden
        className="fixed top-0 left-0 rounded-full border border-gilt/60 pointer-events-none z-[99] will-change-transform"
        style={{
          width: hovering ? 56 : 32,
          height: hovering ? 56 : 32,
          marginLeft: hovering ? -12 : 0,
          marginTop: hovering ? -12 : 0,
          opacity: hovering ? 0.9 : 0.5,
          transition: 'width 280ms cubic-bezier(0.16, 1, 0.3, 1), height 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 280ms ease, margin 280ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
    </>
  );
}
