'use client';

import { useRef, useEffect, useState } from 'react';
import type { Belief } from '@/content/beliefs';

interface BeliefMomentProps {
  belief: Belief;
  /** Whether this belief is the last in the list — affects bottom margin */
  isLast?: boolean;
}

/**
 * A single belief rendered as an editorial scrollytell moment.
 *
 * Layout: huge Roman numeral on the left (or above on mobile), title + body + scripture
 * references on the right. Uses IntersectionObserver to fade in as the user scrolls
 * each belief into view — no scroll position math, just observe-and-reveal.
 */
export function BeliefMoment({ belief, isLast = false }: BeliefMomentProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            // Once revealed, stay revealed
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`grid md:grid-cols-12 gap-x-8 gap-y-8 transition-all duration-1000 ease-editorial ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${isLast ? '' : 'pb-macro-lg border-b border-ink/10'}`}
      aria-labelledby={`belief-${belief.number}-title`}
    >
      {/* Roman numeral — large editorial mark */}
      <div className="md:col-span-3">
        <p className="font-display italic text-display text-gilt leading-none">
          {belief.numeral}
        </p>
        <p className="font-body text-eyebrow text-ink-mute tracking-[0.18em] uppercase mt-3">
          Belief {belief.number} of 14
        </p>
      </div>

      {/* Title + body + scripture refs */}
      <div className="md:col-span-9">
        <h2
          id={`belief-${belief.number}-title`}
          className="font-display text-header text-ink leading-tight"
        >
          {belief.title}
        </h2>
        <p className="font-body text-lede text-ink-soft mt-6 leading-snug max-w-prose">
          {belief.body}
        </p>
        <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 items-center">
          <p className="eyebrow text-ink-mute">Scripture</p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1">
            {belief.scriptures.map((s, i) => (
              <li
                key={s}
                className="font-body text-micro text-gilt tracking-[0.02em] before:content-['·'] before:mr-3 before:text-ink-mute/50 first:before:content-none first:before:mr-0"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
