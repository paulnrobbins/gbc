'use client';

import { useScrollScope } from '@/lib/scrollContext';

/**
 * Scene 6: The Mission
 *
 * The Bible is receded to the right (progress 0.71-0.85), giving room for
 * Scripture #2 (Matt 28:19) to float prominently in 3D space. The DOM content
 * here is the contextual layer: stats, narrative, and CTA into /missions.
 *
 * The world-map ambient is a CSS radial gradient (subtle, low-opacity).
 * Phase 5 may upgrade this to a procedural 3D globe.
 */
export function TheMission() {
  const scope = useScrollScope();
  const p = scope?.progress ?? 1;

  const headlineOpacity = clamp01((p - 0.66) / 0.05);
  const statsOpacity = clamp01((p - 0.74) / 0.06);

  return (
    <section
      id="the-mission"
      data-scene="6"
      data-scheme="dark"
      className="grain relative bg-bone text-ink py-macro-lg overflow-hidden min-h-[100dvh] flex items-center"
    >
      {/* Ambient world-map shape — subtle gilt-toned radial gradient */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div
          className="aspect-square w-[140%] md:w-[80%] rounded-full opacity-[0.06]"
          style={{
            background:
              'radial-gradient(circle at 30% 40%, rgb(var(--gilt)) 0%, transparent 35%), radial-gradient(circle at 70% 60%, rgb(var(--gilt)) 0%, transparent 35%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-wide px-6 md:px-10 w-full">
        <div
          className="grid md:grid-cols-12 gap-x-8 gap-y-12 items-end transition-opacity duration-700 ease-editorial"
          style={{ opacity: headlineOpacity }}
        >
          <div className="md:col-span-7">
            <p className="eyebrow text-gilt mb-6">Share the Gospel</p>
            <h2 className="font-display text-display text-ink leading-tight">
              We send <br />
              <span className="italic">people</span>. <br />
              Here&apos;s where they are.
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="font-body text-body text-ink-soft leading-body">
              Grace Bible Church supports{' '}
              <span className="text-gilt font-medium">twenty-three missionaries and families</span>{' '}
              across local Tennessee, the United States, and five continents — from Tennessee to Albania, Mozambique to Peru, Thailand to Uganda.
            </p>
          </div>
        </div>

        {/* Stats — fade in as the Bible recedes and Scripture #2 emerges */}
        <div
          className="mt-macro grid grid-cols-3 gap-6 md:gap-12 border-t border-ink/10 pt-12 transition-opacity duration-1000 ease-editorial"
          style={{ opacity: statsOpacity }}
        >
          {[
            { number: '23', label: 'Missionaries supported' },
            { number: '5', label: 'Continents reached' },
            { number: '70+', label: 'Years of AWANA partnership' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="transition-all duration-700 ease-editorial"
              style={{
                transitionDelay: `${i * 150}ms`,
                transform: statsOpacity > 0.1 ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              <p className="font-display text-display text-gilt leading-none">
                {stat.number}
              </p>
              <p className="font-body text-micro text-ink-mute mt-3 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div
          className="mt-macro flex justify-center transition-opacity duration-1000 ease-editorial"
          style={{ opacity: statsOpacity }}
        >
          <a
            href="/missions"
            className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast"
          >
            Meet Our Missionaries
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}
