import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface PageShellProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  lede?: string;
  children?: ReactNode;
  scheme?: 'light' | 'dark';
  className?: string;
}

/**
 * Editorial page header used by every route shell.
 * Establishes consistent typography, spacing, and tonal treatment across the site.
 *
 * The italicWord is split out so the display headline can have a single italic word
 * for tonal contrast — matches the homepage scene treatment.
 */
export function PageShell({
  eyebrow,
  title,
  italicWord,
  lede,
  children,
  scheme = 'light',
  className,
}: PageShellProps) {
  return (
    <article
      data-scheme={scheme}
      className={cn('bg-bone text-ink min-h-[60vh]', className)}
    >
      {/* Header */}
      <header className="pt-[calc(var(--nav-height)+4rem)] pb-macro">
        <div className="mx-auto max-w-wide px-6 md:px-10">
          <p className="eyebrow text-gilt mb-8">{eyebrow}</p>
          <h1 className="font-display text-hero text-ink leading-[0.92] tracking-[-0.04em] max-w-[12ch]">
            {title}
            {italicWord && (
              <>
                <br />
                <span className="italic font-light">{italicWord}</span>
              </>
            )}
          </h1>
          {lede && (
            <p className="font-body text-lede text-ink-soft mt-12 max-w-prose leading-snug">
              {lede}
            </p>
          )}
        </div>
      </header>

      {/* Page body */}
      {children && (
        <div className="pb-macro-lg">
          <div className="mx-auto max-w-wide px-6 md:px-10">{children}</div>
        </div>
      )}
    </article>
  );
}
