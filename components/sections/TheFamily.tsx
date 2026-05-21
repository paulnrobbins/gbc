'use client';

import Image from 'next/image';
import { useScrollScope } from '@/lib/scrollContext';

/**
 * Scene 4: The Family
 *
 * Photos take center stage; the Bible is starting to recede (progress 0.42-0.57).
 * Three real GBC photos in an editorial Billboard pattern: one large hero photo
 * on the left, two stacked supporting photos on the right.
 *
 * Each photo enters with a subtle slide-up + fade as the section scrolls in,
 * staggered by 120ms for a layered reveal.
 */
export function TheFamily() {
  const scope = useScrollScope();
  const p = scope?.progress ?? 1;

  const headlineOpacity = clamp01((p - 0.39) / 0.05);
  const photosOpacity = clamp01((p - 0.42) / 0.08);

  const photos = [
    {
      src: '/photos/church/GBC-0140.jpg',
      alt: 'Sunday worship at Grace Bible Church',
      eyebrow: 'Care for each other',
      caption: 'Multi-generational. Steady in season and out.',
      gridClass: 'md:col-span-7 md:row-span-2 aspect-[4/5]',
    },
    {
      src: '/photos/church/GBC-0167.jpg',
      alt: 'Children playing in the GBC nursery',
      eyebrow: 'GraceKids',
      caption: 'A nursery, Jr. Church, and AWANA — every Sunday and every Wednesday night.',
      gridClass: 'md:col-span-5 aspect-[4/3]',
    },
    {
      src: '/photos/church/GBC-0577.jpg',
      alt: 'Worship led with banjo',
      eyebrow: 'Worship the Lord',
      caption: 'Acoustic, congregational, unhurried. Singing together is how we begin.',
      gridClass: 'md:col-span-5 aspect-[4/3]',
    },
  ];

  return (
    <section
      id="the-family"
      data-scene="4"
      className="relative bg-bone py-macro-lg min-h-[100dvh]"
    >
      <div className="mx-auto max-w-wide px-6 md:px-10">
        <div
          className="max-w-prose mb-macro transition-opacity duration-700 ease-editorial"
          style={{ opacity: headlineOpacity }}
        >
          <p className="eyebrow text-gilt mb-6">The Family</p>
          <h2 className="font-display text-display text-ink leading-tight">
            A church for <br />
            every <span className="italic">season</span>.
          </h2>
          <p className="font-body text-lede text-ink-soft mt-8 leading-snug">
            Whether you&apos;re bringing a toddler or carrying a cane, you&apos;ll find a seat saved and a person waiting.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-8">
          {photos.map((photo, i) => (
            <figure
              key={photo.src}
              className={`${photo.gridClass} transition-all duration-1000 ease-editorial`}
              style={{
                opacity: photosOpacity,
                transitionDelay: `${i * 140}ms`,
                transform: photosOpacity > 0.1 ? 'translateY(0)' : 'translateY(30px)',
              }}
            >
              <div className="relative w-full h-full bg-ink/[0.05] overflow-hidden grain rounded-sm">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.4s] ease-editorial hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4">
                <p className="eyebrow text-gilt mb-1.5">{photo.eyebrow}</p>
                <p className="font-body text-body text-ink leading-snug max-w-md">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-macro flex justify-center">
          <a
            href="/ministries"
            className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
          >
            See all ministries →
          </a>
        </div>
      </div>
    </section>
  );
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}
