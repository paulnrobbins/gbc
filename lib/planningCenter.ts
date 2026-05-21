/**
 * Planning Center iCal feed parser.
 * Server-side only — uses node-ical which has Node-specific dependencies.
 *
 * The feed URL is in PLANNING_CENTER_ICAL_URL (.env). It's a `webcal://` link
 * that we convert to `https://` for fetching.
 *
 * Recurring events: the iCal feed uses RRULE entries that we expand into
 * concrete occurrences for the upcoming window. node-ical's `rrule` returns
 * RRule instances we can call `between()` on.
 *
 * Caching: 30 minutes. The church updates events through Planning Center;
 * 30 minutes is a fair balance between freshness and server load.
 */

import type { CalendarEvent } from '@/types';

/**
 * Fetch upcoming events from the Planning Center calendar.
 *
 * @param maxCount   Maximum events to return (default 12)
 * @param daysAhead  How far into the future to look (default 60)
 * @returns          Sorted array of events, soonest first. Empty on failure.
 */
export async function getUpcomingEvents(
  maxCount = 12,
  daysAhead = 60
): Promise<CalendarEvent[]> {
  const rawUrl = process.env.PLANNING_CENTER_ICAL_URL;
  if (!rawUrl) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[planningCenter] PLANNING_CENTER_ICAL_URL not set — returning []');
    }
    return [];
  }

  const url = rawUrl.replace(/^webcal:\/\//i, 'https://');

  try {
    const res = await fetch(url, {
      next: { revalidate: 1800 },
      headers: { 'User-Agent': 'GBC-Website/1.0 (calendar fetcher)' },
    });
    if (!res.ok) {
      console.error('[planningCenter] iCal fetch failed:', res.status);
      return [];
    }

    const text = await res.text();
    return parseICalText(text, maxCount, daysAhead);
  } catch (err) {
    console.error('[planningCenter] fetch error:', err);
    return [];
  }
}

/**
 * Parse iCal text into events. Separated so it's testable without a network call.
 * node-ical is imported dynamically to keep it out of any client bundle that
 * might accidentally try to import this module.
 */
async function parseICalText(
  text: string,
  maxCount: number,
  daysAhead: number
): Promise<CalendarEvent[]> {
  const ical = await import('node-ical');
  const parsed = ical.sync.parseICS(text);

  const now = new Date();
  const future = new Date();
  future.setDate(future.getDate() + daysAhead);

  const events: CalendarEvent[] = [];

  for (const key in parsed) {
    const item = parsed[key];
    if (item.type !== 'VEVENT') continue;

    const baseTitle = (item.summary as unknown as string) || 'Event';
    const baseDescription = (item.description as unknown as string) || undefined;
    const baseLocation = (item.location as unknown as string) || undefined;
    const baseUrl = (item.url as unknown as string) || undefined;

    // Recurring event — expand occurrences in the active window
    if (item.rrule) {
      try {
        const occurrences = item.rrule.between(now, future, true);

        // Some iCal feeds have EXDATE exclusions for cancelled instances
        const excluded = new Set<number>();
        if (item.exdate) {
          for (const k in item.exdate) {
            const d = item.exdate[k];
            if (d instanceof Date) excluded.add(d.getTime());
          }
        }

        for (const occ of occurrences) {
          if (excluded.has(occ.getTime())) continue;
          events.push({
            id: `${key}_${occ.toISOString()}`,
            title: baseTitle,
            description: baseDescription,
            start: occ.toISOString(),
            location: baseLocation,
            url: baseUrl,
            isRecurring: true,
          });
        }
      } catch (err) {
        console.warn('[planningCenter] rrule expansion failed for event:', baseTitle, err);
      }
      continue;
    }

    // Non-recurring event
    const startDate = new Date(item.start as unknown as Date);
    if (isNaN(startDate.getTime())) continue;
    if (startDate < now || startDate > future) continue;

    const endDate = item.end ? new Date(item.end as unknown as Date) : undefined;

    events.push({
      id: key,
      title: baseTitle,
      description: baseDescription,
      start: startDate.toISOString(),
      end: endDate && !isNaN(endDate.getTime()) ? endDate.toISOString() : undefined,
      location: baseLocation,
      url: baseUrl,
      isRecurring: false,
    });
  }

  return events
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
    .slice(0, maxCount);
}

/**
 * Format an event's date for compact display.
 * "Today · 6:30 PM" / "Tomorrow · 9:15 AM" / "Wed Oct 14 · 6:30 PM"
 */
export function formatEventWhen(event: CalendarEvent): string {
  const start = new Date(event.start);
  const now = new Date();
  const dayMs = 24 * 60 * 60 * 1000;

  // Strip to date-only for "today/tomorrow" comparison
  const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((startDay.getTime() - today.getTime()) / dayMs);

  const time = start.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  if (diffDays === 0) return `Today · ${time}`;
  if (diffDays === 1) return `Tomorrow · ${time}`;
  if (diffDays < 7) {
    return `${start.toLocaleDateString('en-US', { weekday: 'long' })} · ${time}`;
  }
  return `${start.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} · ${time}`;
}
