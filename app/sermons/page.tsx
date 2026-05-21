import { PageShell } from '@/components/layout/PageShell';
import { SermonCard } from '@/components/sermons/SermonCard';
import { SermonEmbed } from '@/components/sermons/SermonEmbed';
import { getLatestSermons } from '@/lib/youtube';

export const metadata = {
  title: 'Sermons',
  description: 'Sermon archive from Grace Bible Church, Dayton, TN.',
};

/**
 * Sermon archive — pulls from the GBC YouTube channel via lib/youtube.ts.
 *
 * Page composition:
 *  - Hero featured sermon (newest, embedded inline with facade pattern)
 *  - "Recent" grid (next 11 sermons, click → opens YouTube)
 *
 * If the API key isn't set, both the featured slot and the grid degrade
 * to "Visit YouTube directly" with no error noise.
 *
 * Phase 5 can add: series grouping, search, pagination.
 */
export default async function SermonsPage() {
  const sermons = await getLatestSermons(24);
  const featured = sermons[0] ?? null;
  const archive = sermons.slice(1);

  return (
    <PageShell
      eyebrow="Sermons"
      title="The Word,"
      italicWord="every Sunday."
      lede="Every Sunday sermon lives here — searchable on YouTube, dated for context, and ready when you are. Watch the latest below, then browse the archive."
    >
      {/* Featured sermon — embedded with facade */}
      {featured ? (
        <section className="mt-macro max-w-wide mx-auto">
          <p className="eyebrow text-gilt mb-6">Most Recent</p>
          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-8 items-start">
            <div className="lg:col-span-8">
              <SermonEmbed sermon={featured} />
            </div>
            <div className="lg:col-span-4 lg:pt-6">
              <h2 className="font-display text-header text-ink leading-tight">
                {featured.title}
              </h2>
              <p className="font-body text-micro text-ink-mute tracking-[0.04em] uppercase mt-4">
                {new Date(featured.publishedAt).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
              {featured.description && (
                <p className="font-body text-body text-ink-soft mt-6 leading-body line-clamp-6">
                  {featured.description}
                </p>
              )}
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-gilt border-b border-gilt hover:border-gilt-deep hover:text-gilt-deep transition-colors pb-1 inline-block mt-8"
              >
                Open on YouTube →
              </a>
            </div>
          </div>
        </section>
      ) : (
        // Graceful fallback when API isn't configured
        <section className="mt-macro max-w-reading mx-auto bg-bone-warm/40 border border-ink/10 rounded-sm p-12 text-center">
          <p className="eyebrow text-gilt mb-3">Sermon Archive</p>
          <p className="font-display text-subhead text-ink-mute leading-snug">
            Visit the GBC YouTube channel for the full sermon archive.
          </p>
          <a
            href="https://www.youtube.com/channel/UCLtcNDdjDaSVqI-UJ9AF4KA"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-gilt border-b border-gilt hover:border-gilt-deep transition-colors pb-1 inline-block mt-6"
          >
            Visit YouTube →
          </a>
        </section>
      )}

      {/* Archive grid */}
      {archive.length > 0 && (
        <section className="mt-macro-lg max-w-wide mx-auto">
          <div className="editorial-rule mb-macro" />
          <p className="eyebrow text-gilt mb-8">Archive</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {archive.map((s) => (
              <SermonCard key={s.id} sermon={s} />
            ))}
          </div>
        </section>
      )}

      {/* Closing CTA */}
      <aside className="mt-macro-lg max-w-reading mx-auto text-center border-t border-ink/10 pt-macro">
        <h2 className="font-display text-header text-ink leading-tight">
          See the <span className="italic">full archive</span> on YouTube.
        </h2>
        <p className="font-body text-body text-ink-soft mt-6 max-w-prose mx-auto leading-body">
          Every sermon lives on the GBC YouTube channel — subscribe for new uploads each week, and tap the bell for Sunday-morning live notifications.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://www.youtube.com/channel/UCLtcNDdjDaSVqI-UJ9AF4KA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast"
          >
            Visit GBC on YouTube
            <span aria-hidden>→</span>
          </a>
          <a
            href="/live"
            className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
          >
            Watch Live Sunday →
          </a>
        </div>
      </aside>
    </PageShell>
  );
}
