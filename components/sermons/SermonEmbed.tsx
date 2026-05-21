'use client';

import { useState } from 'react';
import Image from 'next/image';
import { getEmbedUrl } from '@/lib/youtube';
import type { Sermon } from '@/types';
import { cn } from '@/lib/utils';

interface SermonEmbedProps {
  sermon: Sermon;
  className?: string;
  /** When true, show the thumbnail with a play button overlay and only load the iframe on click.
   *  Saves bandwidth + improves CLS. Default true. */
  facade?: boolean;
}

/**
 * YouTube sermon embed with a facade pattern — the thumbnail loads first and
 * the iframe only mounts when the user clicks play. This pattern is recommended
 * by Lighthouse and saves ~500KB of JS on initial load.
 *
 * Aspect ratio is 16:9. Custom play overlay matches the Editorial Reverence
 * aesthetic — no YouTube-red branding, just gilt accent.
 */
export function SermonEmbed({ sermon, className, facade = true }: SermonEmbedProps) {
  const [playing, setPlaying] = useState(!facade);

  if (playing) {
    return (
      <div className={cn('aspect-video bg-ink rounded-sm overflow-hidden grain relative', className)}>
        <iframe
          src={getEmbedUrl(sermon.videoId, true)}
          title={sermon.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play sermon: ${sermon.title}`}
      className={cn(
        'group relative aspect-video w-full bg-ink rounded-sm overflow-hidden grain block',
        className
      )}
    >
      {/* Thumbnail */}
      {sermon.thumbnail && (
        <Image
          src={sermon.thumbnail}
          alt={sermon.title}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover transition-transform duration-editorial ease-editorial group-hover:scale-105"
          unoptimized
        />
      )}

      {/* Tint */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-gilt text-ink transition-all duration-editorial ease-editorial group-hover:scale-110 group-hover:bg-gilt-deep"
          aria-hidden
        >
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 md:w-8 md:h-8 translate-x-0.5"
            fill="currentColor"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </div>

      {/* Title overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
        <p className="font-display text-subhead text-bone leading-snug line-clamp-2">
          {sermon.title}
        </p>
      </div>
    </button>
  );
}
