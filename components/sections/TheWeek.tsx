'use client';

import { useScrollScope } from '@/lib/scrollContext';
import { EventCard } from '@/components/calendar/EventCard';
import type { CalendarEvent } from '@/types';

interface TheWeekProps {
  /** Upcoming events from Planning Center iCal feed. Empty array if feed unavailable. */
  events: CalendarEvent[];
}

/**
 * Scene 5: The Week
 *
 * The Bible is receded by this point (progress ~0.57-0.71) — content takes center stage.
 * Real events pulled from Planning Center; if the feed isn't reachable, a graceful
 * empty state with a direct link to Church Center renders.
 *
 * Cards stagger their reveal as the section scrolls into view.
 */
export function TheWeek({ events }: TheWeekProps) {
  const scope = useScrollScope();
  const p = scope?.progress ?? 1;

  // Reveal as TheWeek scene enters (around progress 0.55+)
  const headlineOpacity = clamp01((p - 0.52) / 0.06);
  const cardsOpacity = clamp01((p - 0.56) / 0.08);

  // Display the first 3 events (the rest live on /calendar)
  const displayEvents = events.slice(0, 3);
  const hasEvents = displayEvents.length > 0;

  return (
    <section
      id="the-week"
      data-scene="5"
      className="relative bg-bone-warm py-macro-lg min-h-[100dvh] flex items-center"
    >
      <div className="mx-auto max-w-wide px-6 md:px-10 w-full">
        <div
          className="grid md:grid-cols-12 gap-x-8 gap-y-12 items-end mb-macro transition-opacity duration-700 ease-editorial"
          style={{ opacity: headlineOpacity }}
        >
          <div className="md:col-span-7">
            <p className="eyebrow text-gilt mb-6">The Week</p>
            <h2 className="font-display text-display text-ink leading-tight">
              The work <br />
              is <span className="italic">always</span> moving.
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="font-body text-body text-ink-mute leading-body">
              Programs, classes, and gatherings change with the season. Here&apos;s what&apos;s on this week — the full calendar lives at{' '}
              <a href="/calendar" className="text-gilt hover:text-gilt-deep transition-colors">
                /calendar
              </a>
              .
            </p>
          </div>
        </div>

        {/* Event cards — live from Planning Center */}
        <div
          className="transition-opacity duration-1000 ease-editorial"
          style={{ opacity: cardsOpacity }}
        >
          {hasEvents ? (
            <ul className="grid md:grid-cols-3 gap-6 md:gap-8">
              {displayEvents.map((event, i) => (
                <li
                  key={event.id}
                  className="transition-all duration-700 ease-editorial"
                  style={{
                    transitionDelay: `${i * 120}ms`,
                    transform: cardsOpacity > 0.1 ? 'translateY(0)' : 'translateY(20px)',
                  }}
                >
                  <EventCard event={event} />
                </li>
              ))}
            </ul>
          ) : (
            // Graceful fallback when iCal feed isn't reachable
            <div className="bg-bone border border-ink/10 rounded-sm p-12 text-center max-w-reading mx-auto">
              <p className="font-display italic text-subhead text-ink-mute mb-3">
                Upcoming events
              </p>
              <p className="font-body text-body text-ink-mute mb-6">
                See the full calendar in Church Center.
              </p>
              <a
                href="https://gracebibledayton.churchcenter.com/calendar"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-gilt border-b border-gilt hover:border-gilt-deep hover:text-gilt-deep transition-colors pb-1"
              >
                Open Church Center →
              </a>
            </div>
          )}
        </div>

        <div className="mt-macro flex justify-center">
          <a
            href="/calendar"
            className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-bone border border-ink hover:bg-ink hover:text-bone px-7 py-4 rounded-sm transition-colors duration-fast"
          >
            Full Calendar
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
