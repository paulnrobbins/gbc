/**
 * Pure event-formatting helpers — zero dependencies, no Node.js APIs.
 *
 * Lives in its own file (rather than alongside the iCal parser) so that client
 * components can import the formatters without dragging node-ical into the
 * browser bundle. The iCal parser stays in lib/planningCenter.ts and is
 * never imported from client code.
 */

import type { CalendarEvent } from '@/types';

/**
 * Format an event's date for compact display relative to now.
 *
 *   "Today · 6:30 PM"
 *   "Tomorrow · 9:15 AM"
 *   "Wednesday · 6:30 PM"  (this week)
 *   "Wed Oct 14 · 6:30 PM" (further out)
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
