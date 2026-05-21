import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/layout/PageShell';
import { MinistryCard } from '@/components/ministries/MinistryCard';
import { ministries, categoryMeta } from '@/content/ministries';
import type { Metadata } from 'next';

interface PageProps {
  params: { slug: string };
}

/**
 * Generate static params for every ministry — pre-rendered at build time.
 * This is what makes /ministries/awana, /ministries/grace-groups, etc. work as
 * statically generated routes (no runtime data layer needed).
 */
export function generateStaticParams() {
  return ministries.map((m) => ({ slug: m.slug }));
}

/**
 * Per-page metadata from the ministry data.
 */
export function generateMetadata({ params }: PageProps): Metadata {
  const ministry = ministries.find((m) => m.slug === params.slug);
  if (!ministry) return { title: 'Ministry' };
  return {
    title: ministry.title,
    description: ministry.shortDescription,
  };
}

/**
 * Individual ministry detail page.
 *
 * Layout:
 *  - Editorial header (PageShell) with the ministry title + tagline
 *  - Detail body: meeting info sidebar + full description + contact CTA
 *  - "Related" section: other ministries in the same category
 */
export default function MinistryDetailPage({ params }: PageProps) {
  const ministry = ministries.find((m) => m.slug === params.slug);
  if (!ministry) notFound();

  const categoryInfo = categoryMeta[ministry.category];
  const related = ministries
    .filter((m) => m.category === ministry.category && m.slug !== ministry.slug)
    .slice(0, 3);

  return (
    <PageShell
      eyebrow={categoryInfo.label}
      title={ministry.title}
      lede={ministry.shortDescription}
    >
      {/* Detail body */}
      <div className="mt-macro grid md:grid-cols-12 gap-x-8 gap-y-12 max-w-wide mx-auto">
        {/* Main content */}
        <div className="md:col-span-8 space-y-8">
          <p className="eyebrow text-gilt">About this ministry</p>
          {/* Body — split on \n\n for paragraph breaks */}
          {ministry.fullDescription.split('\n\n').map((para, i) => (
            <p
              key={i}
              className="font-body text-lede text-ink-soft leading-snug max-w-prose whitespace-pre-line"
            >
              {para}
            </p>
          ))}
        </div>

        {/* Meta sidebar */}
        <aside className="md:col-span-4 md:col-start-9 border-l border-ink/10 pl-8 self-start space-y-6">
          {ministry.meetingTime && (
            <div>
              <p className="eyebrow text-ink-mute mb-2">When</p>
              <p className="font-body text-body text-ink leading-snug">
                {ministry.meetingTime}
              </p>
              {ministry.season && (
                <p className="font-body text-micro text-ink-mute mt-1">
                  {ministry.season}
                </p>
              )}
            </div>
          )}
          {ministry.location && (
            <div>
              <p className="eyebrow text-ink-mute mb-2">Where</p>
              <p className="font-body text-body text-ink leading-snug">
                {ministry.location}
              </p>
            </div>
          )}
          {ministry.ageRange && (
            <div>
              <p className="eyebrow text-ink-mute mb-2">For</p>
              <p className="font-body text-body text-ink leading-snug">
                {ministry.ageRange}
              </p>
            </div>
          )}
          {ministry.contact && (
            <div>
              <p className="eyebrow text-ink-mute mb-2">Contact</p>
              {ministry.contact.name && (
                <p className="font-body text-body text-ink leading-snug">
                  {ministry.contact.name}
                </p>
              )}
              {ministry.contact.email && (
                <p className="mt-1">
                  <a
                    href={`mailto:${ministry.contact.email}`}
                    className="font-body text-micro text-gilt hover:text-gilt-deep transition-colors tracking-[0.02em]"
                  >
                    {ministry.contact.email}
                  </a>
                </p>
              )}
              {ministry.contact.phone && (
                <p className="font-body text-micro text-ink-mute mt-1 tracking-[0.02em]">
                  {ministry.contact.phone}
                </p>
              )}
            </div>
          )}

          {/* Generic fallback CTA */}
          {!ministry.contact?.email && (
            <a
              href="mailto:office@gbcdayton.org?subject=Ministry%20Question"
              className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1 inline-block"
            >
              Email the Office →
            </a>
          )}
        </aside>
      </div>

      {/* Related ministries in same category */}
      {related.length > 0 && (
        <section className="mt-macro-lg max-w-wide mx-auto border-t border-ink/10 pt-macro">
          <p className="eyebrow text-gilt mb-3">More in {categoryInfo.label}</p>
          <h2 className="font-display text-header text-ink leading-tight mb-macro">
            Other ministries <span className="italic">like this</span>.
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {related.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/ministries/${m.slug}`}
                  className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gilt rounded-sm"
                >
                  <MinistryCard ministry={m} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Back to directory */}
      <div className="mt-macro flex justify-center">
        <Link
          href="/ministries"
          className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
        >
          ← All Ministries
        </Link>
      </div>
    </PageShell>
  );
}
