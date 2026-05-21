'use client';

import { SermonEmbed } from '@/components/sermons/SermonEmbed';
import { useScrollScope } from '@/lib/scrollContext';
import { formatDate } from '@/lib/utils';
import type { Sermon } from '@/types';

interface TheWordProps {
  /** Latest sermon from YouTube. Null if API unavailable. */
  sermon: Sermon | null;
}

/**
 * Scene 3: The Word
 *
 * Inside the active 3D zone. Scripture #1 (John 1:1) emerges from the open Bible
 * in 3D space during progress 0.30 → 0.42 (this scene). The DOM content here
 * supports that — it doesn't compete with it.
 *
 * Layout: text on left (fades in early), sermon embed on right (fades in late
 * so the scripture-text moment in 3D space has the stage first).
 *
 * Right column is OFFSET RIGHT to clear the 3D bible position, but the bible
 * is starting to recede during this scene, so the embed can sit prominently
 * by progress 0.40.
 */
export function TheWord({ sermon }: TheWordProps) {
  const scope = useScrollScope();
  const p = scope?.progress ?? 1;

  // Left typography reveals as the Bible cover finishes opening (0.27-0.34)
  const headlineOpacity = clamp01((p - 0.27) / 0.08);
  // Sermon embed fades in after the 3D scripture moment peaks (0.36 onward)
  const embedOpacity = clamp01((p - 0.36) / 0.08);

  return (
    <section
      id="the-word"
      data-scene="3"
      className="relative bg-bone-warm py-macro-lg min-h-[100dvh] flex items-center"
    >
      <div className="mx-auto max-w-wide px-6 md:px-10 w-full">
        <div className="grid md:grid-cols-12 gap-x-8 gap-y-12 items-start">
          <div
            className="md:col-span-5 transition-opacity duration-700 ease-editorial"
            style={{ opacity: headlineOpacity }}
          >
            <p className="eyebrow text-gilt mb-6">The Word</p>
            <h2 className="font-display text-display text-ink leading-tight">
              Scripture, <br />
              taught with <br />
              <span className="italic">care</span>.
            </h2>
            <p className="font-body text-lede text-ink-soft mt-8 max-w-md leading-snug">
              Every Sunday we open the Word together. Sermons live here for the week and rest in the archive for any time after.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              <a
                href="/sermons"
                className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
              >
                Browse the Archive →
              </a>
              <a
                href="/live"
                className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-gilt border-b border-gilt hover:border-ink hover:text-ink transition-colors pb-1"
              >
                Watch Live Sunday →
              </a>
            </div>
          </div>

          {/* Latest sermon — live from YouTube, fades in after the 3D moment */}
          <div
            className="md:col-span-7 transition-opacity duration-1000 ease-editorial"
            style={{ opacity: embedOpacity }}
          >
            {sermon ? (
              <>
                <SermonEmbed sermon={sermon} />
                <p className="mt-4 font-body text-micro text-ink-mute">
                  <span className="text-ink">{formatDate(sermon.publishedAt)}</span>
                  {' · '}
                  <a
                    href={sermon.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gilt transition-colors"
                  >
                    Watch on YouTube →
                  </a>
                </p>
              </>
            ) : (
              // Graceful fallback when API isn't configured / down
              <div className="aspect-video bg-ink/[0.06] rounded-sm overflow-hidden grain flex flex-col items-center justify-center text-center p-8">
                <p className="font-display italic text-subhead text-ink-mute mb-3">
                  Latest sermon
                </p>
                <a
                  href="https://www.youtube.com/channel/UCLtcNDdjDaSVqI-UJ9AF4KA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-gilt border-b border-gilt hover:border-gilt-deep hover:text-gilt-deep transition-colors pb-1"
                >
                  Watch on YouTube →
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}
