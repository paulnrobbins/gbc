import { cn } from '@/lib/utils';

interface StaticBibleFallbackProps {
  className?: string;
}

/**
 * Static SVG fallback rendered when prefers-reduced-motion is active.
 *
 * Honors the same Editorial Reverence palette (bone/ink/gilt) and aesthetic
 * as the 3D scene — a quiet, dimensional illustration of a Bible at rest,
 * with the same "In the beginning was the Word" scripture quote that emerges
 * in 3D space. No animation, no interactivity, just a held image.
 *
 * Sized via parent — fills its container while preserving 3:4 portrait aspect.
 */
export function StaticBibleFallback({ className }: StaticBibleFallbackProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center', className)}>
      <svg
        viewBox="0 0 320 420"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-sm h-auto"
        role="img"
        aria-label="Illustration of a Bible at rest"
      >
        {/* Halo / stained-glass ambient */}
        <defs>
          <radialGradient id="halo" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="rgb(200, 150, 74)" stopOpacity="0.16" />
            <stop offset="55%" stopColor="rgb(200, 150, 74)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="rgb(200, 150, 74)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cover" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4A2F1B" />
            <stop offset="50%" stopColor="#3D2817" />
            <stop offset="100%" stopColor="#2F1F11" />
          </linearGradient>
          <linearGradient id="gilt" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A77933" />
            <stop offset="50%" stopColor="#D4A85C" />
            <stop offset="100%" stopColor="#A77933" />
          </linearGradient>
        </defs>

        {/* Ambient halo */}
        <rect width="320" height="420" fill="url(#halo)" />

        {/* Bible — slight 3/4 perspective via skew + offset */}
        <g transform="translate(50, 80)">
          {/* Back cover shadow */}
          <rect
            x="6"
            y="6"
            width="220"
            height="280"
            rx="6"
            fill="rgb(20, 14, 10)"
            opacity="0.35"
          />
          {/* Pages — cream block */}
          <rect
            x="8"
            y="4"
            width="218"
            height="276"
            rx="2"
            fill="#F0E6CC"
          />
          {/* Gilt fore-edge */}
          <rect x="222" y="6" width="4" height="272" fill="url(#gilt)" />
          {/* Front cover */}
          <rect
            x="0"
            y="0"
            width="220"
            height="280"
            rx="6"
            fill="url(#cover)"
          />
          {/* Embossed cross */}
          <rect x="106" y="100" width="8" height="56" rx="1" fill="#C8964A" />
          <rect x="92" y="118" width="36" height="8" rx="1" fill="#C8964A" />

          {/* Spine emboss bands */}
          <rect x="6" y="50" width="3" height="180" fill="#5A3F22" opacity="0.6" />
          <rect x="14" y="50" width="3" height="180" fill="#5A3F22" opacity="0.6" />

          {/* Bookmark ribbon hanging out the bottom */}
          <path
            d="M 80 280 L 80 348 L 76 340 L 72 348 L 72 280 Z"
            fill="#8B2C1F"
            opacity="0.9"
          />
        </g>
      </svg>

      {/* Scripture beneath — same first verse that appears in the 3D scene */}
      <figure className="mt-10 text-center max-w-md">
        <blockquote className="scripture text-[clamp(1.25rem,2.2vw,1.85rem)] leading-snug text-ink">
          &ldquo;In the beginning was the Word, and the Word was with God.&rdquo;
        </blockquote>
        <figcaption className="eyebrow text-gilt mt-5">John 1:1</figcaption>
      </figure>
    </div>
  );
}
