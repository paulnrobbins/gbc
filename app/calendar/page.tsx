import { PageShell } from '@/components/layout/PageShell';
import { EventCard } from '@/components/calendar/EventCard';
import { getUpcomingEvents } from '@/lib/planningCenter';
import type { CalendarEvent } from '@/types';

export const metadata = {
  title: 'Calendar',
  description:
    "Upcoming events at Grace Bible Church — programs, classes, and gatherings pulled live from the church's Planning Center calendar.",
};

// Refresh hourly — calendar isn't typically edited mid-day
export const revalidate = 3600;

/**
 * /calendar — full Planning Center event view.
 *
 * Events are grouped into chronological buckets:
 *  - This week (today through next 7 days)
 *  - Next week (8–14 days out)
 *  - Following weeks (grouped by week-of)
 *
 * If the feed isn't reachable, a graceful empty state appears with a direct
 * link to Church Center.
 */
export default async function CalendarPage() {
  const events = await getUpcomingEvents(50, 90);
  const groups = groupEventsByWeek(events);

  return (
    <PageShell
      eyebrow="Calendar"
      title="What's happening"
      italicWord="next."
      lede="Every program, class, and gathering scheduled at Grace Bible Church — pulled directly from Planning Center. What you see here is what's on."
    >
      {events.length > 0 ? (
        <div className="mt-macro space-y-macro-lg max-w-wide mx-auto">
          {groups.map((group) => (
            <section key={group.label} aria-labelledby={`group-${group.id}`}>
              <header className="mb-8 flex items-baseline justify-between flex-wrap gap-2">
                <h2
                  id={`group-${group.id}`}
                  className="font-display text-header text-ink leading-tight"
                >
                  {group.label}
                </h2>
                <p className="font-body text-micro text-ink-mute tracking-[0.04em] uppercase">
                  {group.events.length} {group.events.length === 1 ? 'event' : 'events'}
                </p>
              </header>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {group.events.map((event) => (
                  <li key={event.id}>
                    <EventCard event={event} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        // Graceful fallback
        <div className="mt-macro max-w-reading mx-auto bg-bone-warm/40 border border-ink/10 rounded-sm p-12 text-center">
          <p className="eyebrow text-gilt mb-3">Calendar</p>
          <p className="font-display text-subhead text-ink-mute leading-snug mb-6">
            No upcoming events to display right now. Check Church Center for the latest.
          </p>
          <a
            href="https://gracebibledayton.churchcenter.com/calendar"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-gilt border-b border-gilt hover:border-gilt-deep hover:text-gilt-deep transition-colors pb-1 inline-block"
          >
            Open Church Center →
          </a>
        </div>
      )}

      {/* Closing CTA */}
      <aside className="mt-macro-lg max-w-reading mx-auto text-center border-t border-ink/10 pt-macro">
        <p className="eyebrow text-gilt mb-4">Add to Your Calendar</p>
        <p className="font-display text-header text-ink leading-tight">
          Subscribe to our <span className="italic">iCal feed</span>.
        </p>
        <p className="font-body text-body text-ink-soft mt-6 max-w-prose mx-auto leading-body">
          Want church events to show up in your phone or computer calendar? Subscribe to our Planning Center iCal feed and updates appear automatically.
        </p>
        <a
          href="https://gracebibledayton.churchcenter.com/calendar"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast mt-8"
        >
          Open Church Center
          <span aria-hidden>→</span>
        </a>
      </aside>
    </PageShell>
  );
}

interface EventGroup {
  id: string;
  label: string;
  events: CalendarEvent[];
}

/**
 * Group events into chronological buckets for editorial display.
 * Buckets: "This Week", "Next Week", then "Week of {Mon Date}" for each subsequent.
 */
function groupEventsByWeek(events: CalendarEvent[]): EventGroup[] {
  const now = new Date();
  const startOfThisWeek = startOfWeek(now);
  const startOfNextWeek = addDays(startOfThisWeek, 7);
  const startOfWeekAfter = addDays(startOfNextWeek, 7);

  const buckets: Record<string, EventGroup> = {};

  for (const event of events) {
    const eventDate = new Date(event.start);
    let key: string;
    let label: string;
    let id: string;

    if (eventDate < startOfNextWeek) {
      key = 'this';
      label = 'This Week';
      id = 'this-week';
    } else if (eventDate < startOfWeekAfter) {
      key = 'next';
      label = 'Next Week';
      id = 'next-week';
    } else {
      const weekStart = startOfWeek(eventDate);
      key = weekStart.toISOString();
      const formatted = weekStart.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      label = `Week of ${formatted}`;
      id = `week-of-${weekStart.toISOString().slice(0, 10)}`;
    }

    if (!buckets[key]) {
      buckets[key] = { id, label, events: [] };
    }
    buckets[key].events.push(event);
  }

  // Sort buckets by their first event's start time
  return Object.values(buckets).sort(
    (a, b) => Date.parse(a.events[0].start) - Date.parse(b.events[0].start)
  );
}

function startOfWeek(d: Date): Date {
  const result = new Date(d);
  result.setHours(0, 0, 0, 0);
  const day = result.getDay(); // 0 = Sunday
  result.setDate(result.getDate() - day);
  return result;
}

function addDays(d: Date, days: number): Date {
  const result = new Date(d);
  result.setDate(result.getDate() + days);
  return result;
}
