'use client';

import { useState, useMemo } from 'react';
import { PageShell } from '@/components/layout/PageShell';
import { MinistryCard } from '@/components/ministries/MinistryCard';
import {
  ministries,
  categoryMeta,
  type MinistryCategoryExtended,
} from '@/content/ministries';
import { cn } from '@/lib/utils';

type FilterValue = 'all' | MinistryCategoryExtended;

const FILTER_ORDER: FilterValue[] = ['all', 'kids', 'youth', 'young-adults', 'adults', 'care'];

/**
 * Ministries — filterable directory.
 *
 * 17 ministries grouped into 5 categories (kids, youth, young-adults, adults, care).
 * Filter chips at the top let the user narrow by audience. Each card links to a
 * detail page in Phase 4c; for now they're informational.
 *
 * Static data from `content/ministries.ts` — Paul edits the file and pushes.
 */
export default function MinistriesPage() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return ministries;
    return ministries.filter((m) => m.category === filter);
  }, [filter]);

  return (
    <PageShell
      eyebrow="Ministries"
      title="A place"
      italicWord="for everyone."
      lede="Ministries at Grace Bible Church gather around shared seasons of life — kids, youth, young adults, adults, and life-stage care. Find your people, then take your next step."
    >
      {/* Filter chips */}
      <div className="mt-macro">
        <p className="eyebrow text-ink-mute mb-4">Filter</p>
        <div className="flex flex-wrap gap-2 md:gap-3">
          {FILTER_ORDER.map((value) => {
            const label = value === 'all' ? 'All' : categoryMeta[value].label;
            const count =
              value === 'all'
                ? ministries.length
                : ministries.filter((m) => m.category === value).length;
            const isActive = filter === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                aria-pressed={isActive}
                className={cn(
                  'inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-micro font-medium tracking-[0.04em] transition-colors duration-fast',
                  isActive
                    ? 'bg-ink text-bone'
                    : 'bg-bone-warm/50 text-ink-soft border border-ink/10 hover:border-gilt/40 hover:text-ink'
                )}
              >
                {label}
                <span
                  className={cn(
                    'text-[0.65rem] font-semibold',
                    isActive ? 'text-gilt' : 'text-ink-mute'
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active category description (for non-'all' filter) */}
      {filter !== 'all' && (
        <p className="mt-8 font-body text-lede text-ink-soft max-w-prose leading-snug">
          {categoryMeta[filter].description}
        </p>
      )}

      {/* Ministry grid */}
      <div className="mt-macro grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filtered.map((m) => (
          <MinistryCard key={m.slug} ministry={m} />
        ))}
      </div>

      {/* Empty state — shouldn't normally trigger but defensive */}
      {filtered.length === 0 && (
        <p className="mt-macro text-center font-body text-body text-ink-mute italic">
          No ministries in this category yet. Try another filter, or{' '}
          <a
            href="mailto:office@gbcdayton.org"
            className="text-gilt hover:text-gilt-deep transition-colors"
          >
            reach out to the office
          </a>
          .
        </p>
      )}

      {/* Closing CTA */}
      <aside className="mt-macro-lg max-w-reading mx-auto text-center border-t border-ink/10 pt-macro">
        <p className="eyebrow text-gilt mb-4">Not sure where to plug in?</p>
        <h2 className="font-display text-header text-ink leading-tight">
          Start with a <span className="italic">conversation</span>.
        </h2>
        <p className="font-body text-body text-ink-soft mt-6 max-w-prose mx-auto leading-body">
          The church office will connect you with the ministry leader for whatever season you&apos;re in — first visit, deeper involvement, or active service.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:office@gbcdayton.org?subject=Ministry%20Question"
            className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast"
          >
            Email the Office
            <span aria-hidden>→</span>
          </a>
          <a
            href="/next-steps"
            className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
          >
            Take a Next Step
          </a>
        </div>
      </aside>
    </PageShell>
  );
}
