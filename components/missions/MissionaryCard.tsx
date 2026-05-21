'use client';

import { useState } from 'react';
import type { Missionary } from '@/content/missionaries';
import { cn } from '@/lib/utils';

interface MissionaryCardProps {
  missionary: Missionary;
  className?: string;
}

/**
 * A single missionary entry, editorial style.
 *
 * Card collapses to a summary view by default. Click "more" to expand and show
 * the full description, full prayer-request list, and mailing address.
 *
 * Privacy: per the brief, every entry was sanitized at the data layer — no
 * personal home addresses, no children's names, no personal phones, no birthdays.
 * The agency or PO-Box address is what appears here.
 */
export function MissionaryCard({ missionary: m, className }: MissionaryCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={cn(
        'group flex flex-col h-full p-8 bg-bone border border-ink/10 hover:border-gilt/40 rounded-sm transition-colors duration-editorial',
        className
      )}
      aria-labelledby={`missionary-${m.slug}-name`}
    >
      {/* Location eyebrow */}
      <p className="eyebrow text-gilt mb-4">{m.location}</p>

      {/* Name */}
      <h3
        id={`missionary-${m.slug}-name`}
        className="font-display text-subhead text-ink leading-snug"
      >
        {m.name}
      </h3>

      {/* Agency */}
      <p className="font-body text-micro text-ink-mute tracking-[0.02em] mt-2">
        {m.agency}
      </p>

      {/* Role summary */}
      <p className="font-body text-body text-ink-soft mt-4 leading-body">{m.role}</p>

      {/* Family note (if present) */}
      {m.family && (
        <p className="font-body text-micro text-ink-mute mt-3 italic">{m.family}</p>
      )}

      {/* Focus tags */}
      {m.focus.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {m.focus.map((f) => (
            <li
              key={f}
              className="inline-block font-body text-[0.65rem] tracking-[0.08em] uppercase font-semibold text-ink-mute bg-bone-warm/60 border border-ink/8 rounded-full px-2.5 py-1"
            >
              {f}
            </li>
          ))}
        </ul>
      )}

      {/* Expanded content */}
      {expanded && (
        <div className="mt-6 pt-6 border-t border-ink/10 space-y-4">
          {m.fullDescription && (
            <p className="font-body text-body text-ink-soft leading-body">
              {m.fullDescription}
            </p>
          )}
          {m.prayerRequests.length > 0 && (
            <div>
              <p className="eyebrow text-gilt mb-2">Prayer Requests</p>
              <ul className="space-y-1.5 list-none">
                {m.prayerRequests.map((req, i) => (
                  <li
                    key={i}
                    className="font-body text-body text-ink-soft leading-snug pl-4 relative before:content-['·'] before:absolute before:left-0 before:text-gilt before:font-bold"
                  >
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {m.publicAddress && (
            <p className="font-body text-micro text-ink-mute leading-snug">
              <span className="text-ink">Mail: </span>
              {m.publicAddress}
            </p>
          )}
        </div>
      )}

      {/* Footer: contact + toggle */}
      <footer className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-2">
        {m.email ? (
          <a
            href={`mailto:${m.email}`}
            className="font-body text-micro text-gilt hover:text-gilt-deep transition-colors tracking-[0.02em]"
            onClick={(e) => e.stopPropagation()}
          >
            Email →
          </a>
        ) : (
          <span className="font-body text-micro text-ink-mute tracking-[0.02em]">
            Contact through office
          </span>
        )}
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="font-body text-micro font-medium text-ink-soft hover:text-ink transition-colors tracking-[0.04em] uppercase"
          aria-expanded={expanded}
        >
          {expanded ? 'Less ↑' : 'More ↓'}
        </button>
      </footer>
    </article>
  );
}
