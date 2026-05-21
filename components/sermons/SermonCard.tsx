import Image from 'next/image';
import type { Sermon } from '@/types';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface SermonCardProps {
  sermon: Sermon;
  className?: string;
}

/**
 * A single sermon card for the archive grid. Click → opens YouTube watch URL.
 * 16:9 thumbnail above editorial title + date.
 *
 * Phase 5 may add inline play modal; for Phase 4c, the card is a simple link.
 */
export function SermonCard({ sermon, className }: SermonCardProps) {
  return (
    <a
      href={sermon.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group block bg-bone border border-ink/10 hover:border-gilt/40 rounded-sm overflow-hidden transition-colors duration-editorial',
        className
      )}
    >
      <div className="relative aspect-video w-full bg-ink/[0.05] overflow-hidden grain">
        {sermon.thumbnail && (
          <Image
            src={sermon.thumbnail}
            alt={sermon.title}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-editorial ease-editorial group-hover:scale-[1.03]"
            unoptimized
          />
        )}
        {/* Play overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-editorial flex items-end justify-end p-4">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gilt text-ink">
            <svg viewBox="0 0 24 24" className="w-4 h-4 translate-x-px" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </div>
      </div>
      <div className="p-6">
        <p className="eyebrow text-gilt mb-2">{formatDate(sermon.publishedAt)}</p>
        <h3 className="font-display text-subhead text-ink leading-snug line-clamp-2 group-hover:text-gilt-deep transition-colors">
          {sermon.title}
        </h3>
      </div>
    </a>
  );
}
