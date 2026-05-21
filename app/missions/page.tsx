'use client';

import { useState, useMemo } from 'react';
import { PageShell } from '@/components/layout/PageShell';
import { MissionaryCard } from '@/components/missions/MissionaryCard';
import {
  missionaries,
  regionMeta,
  getMissionStats,
  type MissionaryRegion,
} from '@/content/missionaries';
import { cn } from '@/lib/utils';

type RegionFilter = 'all' | MissionaryRegion;

const REGION_ORDER: RegionFilter[] = ['all', 'local', 'domestic', 'international'];

export default function MissionsPage() {
  const [region, setRegion] = useState<RegionFilter>('all');
  const stats = useMemo(() => getMissionStats(), []);

  const filtered = useMemo(() => {
    if (region === 'all') return missionaries;
    return missionaries.filter((m) => m.region === region);
  }, [region]);

  return (
    <PageShell
      eyebrow="Missions"
      title="Sent to"
      italicWord="every nation."
      lede="Grace Bible Church supports twenty-three missionaries and families — plus the Care Center, our local pregnancy-help partner — serving Christ from local Tennessee to the ends of the earth."
    >
      {/* Stats row */}
      <div className="mt-macro grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-12 border-t border-b border-ink/10 py-12">
        {[
          { number: stats.total, label: 'Total partners' },
          { number: stats.local, label: 'Local (TN)' },
          { number: stats.domestic, label: 'Domestic (US)' },
          { number: stats.international, label: 'International' },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="font-display text-display text-gilt leading-none">{stat.number}</p>
            <p className="font-body text-micro text-ink-mute mt-3 leading-snug">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Region filter chips */}
      <div className="mt-macro">
        <p className="eyebrow text-ink-mute mb-4">Filter by Region</p>
        <div className="flex flex-wrap gap-2 md:gap-3">
          {REGION_ORDER.map((value) => {
            const label = value === 'all' ? 'All' : regionMeta[value].label;
            const count =
              value === 'all'
                ? missionaries.length
                : missionaries.filter((m) => m.region === value).length;
            const isActive = region === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setRegion(value)}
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

      {/* Region description (for non-'all') */}
      {region !== 'all' && (
        <p className="mt-8 font-body text-lede text-ink-soft max-w-prose leading-snug italic">
          {regionMeta[region].description}
        </p>
      )}

      {/* Missionary grid */}
      <div className="mt-macro grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filtered.map((m) => (
          <MissionaryCard key={m.slug} missionary={m} />
        ))}
      </div>

      {/* How to support */}
      <aside className="mt-macro-lg max-w-reading mx-auto border-t border-ink/10 pt-macro">
        <p className="eyebrow text-gilt mb-6 text-center">How to support our missionaries</p>
        <h2 className="font-display text-header text-ink leading-tight text-center">
          Pray. Send. <span className="italic">Stay in touch</span>.
        </h2>
        <ul className="mt-macro grid sm:grid-cols-2 gap-x-12 gap-y-4 font-body text-body text-ink-soft leading-body max-w-prose mx-auto">
          {[
            'Offer continued prayer and monetary support',
            'Respond to newsletters and prayer updates',
            'Send encouraging notes — email, text, snail mail',
            'Try to get to know them better',
            'Send updates about Grace Bible Church',
            'Plan visits, lunches, coffee when local',
            'Mail care packages and Christmas gifts',
            'Make phone calls',
            'Go to their location and physically help when you can',
          ].map((item) => (
            <li
              key={item}
              className="pl-5 relative before:content-['·'] before:absolute before:left-0 before:text-gilt before:font-bold"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-macro flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://gracebibledayton.churchcenter.com/unproxy/giving"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast"
          >
            Give Through Church Center
            <span aria-hidden>→</span>
          </a>
          <a
            href="mailto:office@gbcdayton.org?subject=Missions%20Question"
            className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
          >
            Email the Office
          </a>
        </div>
      </aside>

      {/* Photo placeholder note */}
      <p className="mt-macro-lg text-center font-body text-micro text-ink-mute italic max-w-reading mx-auto">
        Note: Photos for each missionary are pending re-export from the source booklet for production launch.
      </p>
    </PageShell>
  );
}
