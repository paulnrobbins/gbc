import type { CalendarEvent } from '@/types';
import { formatEventWhen } from '@/lib/planningCenter';
import { cn } from '@/lib/utils';

interface EventCardProps {
  event: CalendarEvent;
  className?: string;
}

/**
 * A single event card — editorial style with eyebrow date, display title, body detail.
 * Used in TheWeek scene and (later, Phase 4c) on the full /calendar page.
 *
 * The eyebrow uses formatEventWhen for relative display ("Today · 6:30 PM",
 * "Wed Oct 14 · 6:30 PM"). Recurring events get a small ↻ glyph appended.
 */
export function EventCard({ event, className }: EventCardProps) {
  const when = formatEventWhen(event);

  return (
    <article
      className={cn(
        'bg-bone border border-ink/10 rounded-sm p-8 hover:border-gilt/40 transition-colors duration-editorial group h-full flex flex-col',
        className
      )}
    >
      <header className="mb-6">
        <p className="eyebrow text-gilt flex items-center gap-2">
          {when}
          {event.isRecurring && (
            <span
              aria-label="Recurring event"
              title="Recurring"
              className="text-ink-mute text-[0.6rem] opacity-60"
            >
              ↻
            </span>
          )}
        </p>
      </header>
      <h3 className="font-display text-subhead text-ink leading-snug mb-3">
        {event.title}
      </h3>
      {event.description && (
        <p className="font-body text-body text-ink-soft leading-body line-clamp-3 mb-4">
          {event.description}
        </p>
      )}
      {event.location && (
        <p className="font-body text-micro text-ink-mute tracking-[0.04em] mt-auto pt-4 border-t border-ink/5">
          {event.location}
        </p>
      )}
    </article>
  );
}
