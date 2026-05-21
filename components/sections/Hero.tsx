import { AccessibilityNote } from '@/components/layout/AccessibilityNote';

/**
 * Scene 1: Hero
 *
 * The right column is intentionally transparent — the BibleScene Canvas
 * (mounted by PersistentCanvas in app/page.tsx) renders behind this section.
 * On desktop, the canvas pins to the right half of the viewport (md:left-1/2),
 * which aligns with the right column of this grid.
 *
 * Phase 3 deliverables here:
 *  - Editorial typography on the left
 *  - Stained-glass ambient gradient behind type (CSS, layered under canvas)
 *  - Scroll cue (the bible visible behind it invites the user to scroll)
 *  - Accessibility note (the quietly-proud detail per the brief)
 */
export function Hero() {
  return (
    <section
      id="hero"
      data-scheme="dark"
      data-scene="1"
      className="grain relative min-h-[100dvh] bg-bone text-ink flex items-center"
    >
      {/* Ambient stained-glass light (CSS gradient — under the 3D canvas) */}
      <div
        aria-hidden
        className="absolute inset-0 stained-light pointer-events-none"
      />

      <div className="relative z-20 mx-auto max-w-wide px-6 md:px-10 w-full grid md:grid-cols-12 gap-x-8 items-center">
        {/* Left: typography */}
        <div className="md:col-span-7 lg:col-span-6 py-macro-lg">
          <p className="eyebrow text-gilt mb-8">Dayton, Tennessee · Est. 1965</p>
          <h1 className="font-display text-hero text-ink leading-[0.92] tracking-[-0.045em]">
            Grace
            <br />
            <span className="italic font-light">Bible</span>
            <br />
            Church
          </h1>

          <div className="editorial-rule my-10 max-w-xs" />

          <p className="font-body text-lede text-ink-soft max-w-md leading-snug">
            Sunday School at 9:15 AM. Worship at 10:30 AM. You are welcome here.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="/visit"
              className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt px-7 py-4 rounded-sm hover:bg-gilt-deep transition-colors duration-fast"
            >
              Plan a Visit
              <span aria-hidden>→</span>
            </a>
            <a
              href="/live"
              className="font-body text-micro font-medium tracking-[0.04em] uppercase text-ink-soft hover:text-ink transition-colors"
            >
              Watch Live Sunday
            </a>
          </div>

          <div className="mt-12">
            <AccessibilityNote variant="hero" />
          </div>
        </div>

        {/* Right column: deliberately empty.
            The BibleScene Canvas (PersistentCanvas) renders here.
            On md+ the canvas is positioned to fill this column;
            on small screens the canvas is full-width behind the type. */}
        <div className="md:col-span-5 lg:col-span-6 hidden md:block aspect-square md:h-[70vh]" />
      </div>

      {/* Scroll cue — sits above the canvas at the bottom */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 pointer-events-none">
        <span className="eyebrow text-ink-mute">Scroll</span>
        <span className="block w-px h-12 bg-gradient-to-b from-ink-mute to-transparent" />
      </div>
    </section>
  );
}
