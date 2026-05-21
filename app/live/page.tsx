import { PageShell } from '@/components/layout/PageShell';
import { Countdown } from '@/components/live/Countdown';
import { SermonEmbed } from '@/components/sermons/SermonEmbed';
import { getLiveStatus, getLatestSermon, getEmbedUrl } from '@/lib/youtube';

export const metadata = {
  title: 'Watch Live',
  description: 'Live Sunday worship from Grace Bible Church, streamed via YouTube every Sunday at 10:30 AM Eastern.',
};

// Always check live status fresh
export const revalidate = 60;

/**
 * /live — auto-detect live state.
 *
 *   If isLive:  embed live stream prominently, link to participate
 *   If not:     "Next service" header + countdown + latest sermon as fallback
 *
 * Both states share the same editorial chrome — only the focal content changes.
 */
export default async function LivePage() {
  const [liveStatus, latestSermon] = await Promise.all([
    getLiveStatus(),
    getLatestSermon(),
  ]);

  if (liveStatus.isLive && liveStatus.videoId) {
    return (
      <PageShell
        eyebrow="Live Now"
        title="We're"
        italicWord="worshiping."
        lede={liveStatus.title ?? "Sunday worship is streaming live right now. Join us."}
      >
        <section className="mt-macro max-w-wide mx-auto">
          {/* Live indicator */}
          <div className="mb-6 flex items-center gap-3">
            <span className="relative flex h-3 w-3" aria-hidden>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gilt opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-gilt" />
            </span>
            <p className="eyebrow text-gilt">Live Now · Streaming</p>
          </div>

          <div className="aspect-video bg-ink rounded-sm overflow-hidden grain">
            <iframe
              src={getEmbedUrl(liveStatus.videoId, true)}
              title={liveStatus.title ?? 'Live worship at Grace Bible Church'}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>

          <p className="mt-6 font-body text-body text-ink-mute leading-body max-w-prose">
            Worship together. Sing along, hear the Word, and join in prayer. The stream auto-closes when the service ends.
          </p>
        </section>
      </PageShell>
    );
  }

  // Not live — countdown + latest sermon
  return (
    <PageShell
      eyebrow="Live"
      title="Worship,"
      italicWord="wherever you are."
      lede="Sunday worship is live-cast at 10:30 AM Eastern. When we're live, you'll see it here. In the meantime — here's how long until we start, and the latest sermon to listen to now."
    >
      {/* Countdown */}
      <section className="mt-macro max-w-reading mx-auto text-center">
        <p className="eyebrow text-gilt mb-8">Next Service</p>
        <h2 className="font-display text-header text-ink leading-tight">
          Sunday, <span className="italic">10:30 AM Eastern</span>.
        </h2>
        <div className="mt-macro">
          <Countdown />
        </div>
        <p className="mt-12 font-body text-body text-ink-mute leading-body max-w-prose mx-auto">
          When we go live, this page will automatically show the worship service. Just come back Sunday morning a few minutes before 10:30 — or visit{' '}
          <a
            href="https://www.youtube.com/channel/UCLtcNDdjDaSVqI-UJ9AF4KA/live"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gilt hover:text-gilt-deep transition-colors"
          >
            YouTube directly
          </a>
          .
        </p>
      </section>

      {/* Latest sermon as alternative */}
      {latestSermon && (
        <section className="mt-macro-lg max-w-wide mx-auto border-t border-ink/10 pt-macro">
          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-8 items-start">
            <div className="lg:col-span-4 lg:pt-6">
              <p className="eyebrow text-gilt mb-6">In the Meantime</p>
              <h2 className="font-display text-header text-ink leading-tight">
                Listen to <span className="italic">last Sunday</span>.
              </h2>
              <p className="font-body text-body text-ink-soft mt-6 leading-body">
                The most recent sermon from Grace Bible Church. Play it here, or visit the full archive.
              </p>
              <a
                href="/sermons"
                className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1 inline-block mt-8"
              >
                Sermon Archive →
              </a>
            </div>
            <div className="lg:col-span-8">
              <SermonEmbed sermon={latestSermon} />
              <p className="mt-4 font-body text-micro text-ink-mute">
                {new Date(latestSermon.publishedAt).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>
          </div>
        </section>
      )}
    </PageShell>
  );
}
