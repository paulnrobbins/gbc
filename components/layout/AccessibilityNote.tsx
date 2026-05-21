import { cn } from '@/lib/utils';

type Variant = 'footer' | 'inline' | 'hero';

/**
 * The accessibility detail — appears in the footer, on /visit, and on /contact.
 * Per the brief: this is a *moment*, not a footnote. It's a visual manifestation
 * of "Care for each other" and a real differentiator in the church-site category.
 */
export function AccessibilityNote({
  variant = 'inline',
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  if (variant === 'hero') {
    return (
      <p
        className={cn(
          'font-body text-micro tracking-[0.04em] text-ink-mute',
          className
        )}
      >
        <span className="text-gilt">✦</span> Assisted listening devices and ASL interpretation available every Sunday.
      </p>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={cn('space-y-2', className)}>
        <p className="eyebrow text-gilt">Care for each other</p>
        <p className="font-body text-body text-ink leading-snug max-w-sm">
          Assisted listening devices and an ASL interpreter are available at every Sunday service.
        </p>
        <p className="font-body text-micro text-ink-mute leading-snug max-w-sm">
          Listening devices are in the lobby as you enter the Worship Center. Let an usher know if you need any other accommodation.
        </p>
      </div>
    );
  }

  // inline (default)
  return (
    <div
      className={cn(
        'rounded-sm border border-ink/10 bg-bone-warm/40 p-6 max-w-prose',
        className
      )}
    >
      <p className="eyebrow text-gilt mb-2">Accessibility</p>
      <p className="font-display text-subhead text-ink leading-snug mb-3">
        You belong here.
      </p>
      <p className="font-body text-body text-ink-soft leading-body">
        Assisted listening devices are available in the lobby as you enter the Worship Center.
        An ASL interpreter signs every Sunday service. If you need any other accommodation,
        please reach out — we&apos;ll meet you where you are.
      </p>
    </div>
  );
}
