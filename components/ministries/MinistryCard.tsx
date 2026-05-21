import Link from 'next/link';
import type { MinistryEntry } from '@/content/ministries';
import { cn } from '@/lib/utils';

interface MinistryCardProps {
  ministry: MinistryEntry;
  className?: string;
}

/**
 * A single ministry card. Editorial treatment: eyebrow with meeting time, display
 * title, short description. Footer with age range and "Learn more →" link to
 * the detail page (/ministries/[slug]) where the full description and contact live.
 */
export function MinistryCard({ ministry, className }: MinistryCardProps) {
  return (
    <article
      className={cn(
        'group h-full flex flex-col p-8 bg-bone border border-ink/10 hover:border-gilt/40 rounded-sm transition-colors duration-editorial',
        className
      )}
      aria-labelledby={`ministry-${ministry.slug}-title`}
    >
      {/* Eyebrow: meeting time OR season (whichever's most useful) */}
      {(ministry.meetingTime || ministry.season) && (
        <p className="eyebrow text-gilt mb-4">
          {ministry.meetingTime}
          {ministry.season && ministry.meetingTime && ' · '}
          {ministry.season}
        </p>
      )}

      <h3
        id={`ministry-${ministry.slug}-title`}
        className="font-display text-subhead text-ink leading-snug group-hover:text-gilt-deep transition-colors"
      >
        {ministry.title}
      </h3>

      <p className="font-body text-body text-ink-soft mt-4 leading-body flex-grow">
        {ministry.shortDescription}
      </p>

      {/* Footer: age range + Learn more link */}
      <footer className="mt-6 pt-4 border-t border-ink/5 flex flex-wrap items-center justify-between gap-2">
        <div className="font-body text-micro text-ink-mute tracking-[0.02em]">
          {ministry.ageRange ?? ministry.location ?? ''}
        </div>
        <Link
          href={`/ministries/${ministry.slug}`}
          className="font-body text-micro text-gilt hover:text-gilt-deep transition-colors tracking-[0.02em]"
        >
          Learn more →
        </Link>
      </footer>
    </article>
  );
}
