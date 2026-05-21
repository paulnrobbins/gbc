'use client';

import { AccessibilityNote } from '@/components/layout/AccessibilityNote';
import { useScrollScope } from '@/lib/scrollContext';

/**
 * Scene 7: The Invitation
 *
 * The closing beat. Bible returns to center and the cover closes (progress 0.85→1.00).
 * Scripture #3 (John 1:39 — "Come and see") emerges and dissolves as the cover closes.
 *
 * DOM content reveals progressively:
 *  - Headline "Come and see" appears as Bible returns (0.82-0.87)
 *  - Service times + address (0.86-0.90)
 *  - CTAs (0.88-0.92)
 *  - Accessibility note (0.90-0.94)
 *
 * Final scene before the global Footer.
 */
export function TheInvitation() {
  const scope = useScrollScope();
  const p = scope?.progress ?? 1;

  const headlineOpacity = clamp01((p - 0.79) / 0.05);
  const detailsOpacity = clamp01((p - 0.83) / 0.05);
  const ctasOpacity = clamp01((p - 0.86) / 0.05);
  const accessibilityOpacity = clamp01((p - 0.88) / 0.05);

  return (
    <section
      id="the-invitation"
      data-scene="7"
      className="relative bg-bone py-macro-lg min-h-[100dvh] flex items-center"
    >
      <div className="mx-auto max-w-wide px-6 md:px-10 w-full">
        <div className="max-w-reading mx-auto text-center">
          <div
            className="transition-opacity duration-700 ease-editorial"
            style={{ opacity: headlineOpacity }}
          >
            <p className="eyebrow text-gilt mb-8">The Invitation</p>
            <h2 className="font-display text-hero text-ink leading-[0.95] tracking-[-0.04em]">
              Come and <br />
              <span className="italic">see</span>.
            </h2>
          </div>

          <div className="editorial-rule mx-auto my-macro max-w-[6rem]" />

          <div
            className="grid sm:grid-cols-2 gap-12 sm:gap-16 max-w-md mx-auto text-left sm:text-center transition-opacity duration-1000 ease-editorial"
            style={{ opacity: detailsOpacity }}
          >
            <div>
              <p className="eyebrow text-ink-mute mb-3">Sunday</p>
              <p className="font-display text-subhead text-ink leading-snug">
                9:15 AM Sunday School
                <br />
                10:30 AM Worship
              </p>
            </div>
            <div>
              <p className="eyebrow text-ink-mute mb-3">Find Us</p>
              <p className="font-display text-subhead text-ink leading-snug">
                2809 Old <br className="hidden sm:block" />
                Washington Hwy
                <br />
                Dayton, TN 37321
              </p>
            </div>
          </div>

          <div
            className="mt-macro flex flex-wrap items-center justify-center gap-4 transition-opacity duration-1000 ease-editorial"
            style={{ opacity: ctasOpacity }}
          >
            <a
              href="/visit"
              className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast"
            >
              Plan a Visit
              <span aria-hidden>→</span>
            </a>
            <a
              href="/next-steps"
              className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border border-ink hover:bg-ink hover:text-bone px-7 py-4 rounded-sm transition-colors duration-fast"
            >
              Take a Next Step
            </a>
          </div>

          <div
            className="mt-macro flex justify-center transition-opacity duration-1000 ease-editorial"
            style={{ opacity: accessibilityOpacity }}
          >
            <AccessibilityNote variant="inline" />
          </div>
        </div>
      </div>
    </section>
  );
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}
