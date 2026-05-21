import { PageShell } from '@/components/layout/PageShell';
import { BeliefMoment } from '@/components/beliefs/BeliefMoment';
import { beliefs } from '@/content/beliefs';

export const metadata = {
  title: 'Statement of Faith',
  description:
    'What we believe at Grace Bible Church — 14 core convictions, drawn from Scripture, with full references for each.',
};

/**
 * Statement of Faith — editorial scrollytell of the 14 beliefs.
 *
 * Each belief renders as a distinct scroll moment with a large Roman numeral,
 * the belief title, the body in lede type, and the scripture references in gilt.
 * IntersectionObserver fades each one in as it scrolls into view.
 *
 * The 14 beliefs are sourced from `content/beliefs.ts` — Paul can edit any
 * belief by opening the file, pushing to Git, and Vercel re-deploys.
 */
export default function BeliefsPage() {
  return (
    <PageShell
      eyebrow="What We Believe"
      title="Scripture, the"
      italicWord="foundation."
      lede="Fourteen convictions, drawn from Scripture, that shape every word taught and every life served at Grace Bible Church. These are not opinions — they are the floor we stand on."
    >
      {/* Intro context */}
      <div className="mt-macro max-w-reading mx-auto text-center">
        <p className="font-body text-body text-ink-mute italic leading-body">
          Each statement below is followed by the Scripture references that anchor it. The Bible — not the statement — is the final authority.
        </p>
        <div className="editorial-rule mx-auto mt-macro max-w-[6rem]" />
      </div>

      {/* The 14 beliefs */}
      <div className="mt-macro-lg space-y-macro-lg max-w-wide mx-auto">
        {beliefs.map((belief, i) => (
          <BeliefMoment
            key={belief.number}
            belief={belief}
            isLast={i === beliefs.length - 1}
          />
        ))}
      </div>

      {/* Closing note + constitution link */}
      <aside className="mt-macro-lg max-w-reading mx-auto text-center border-t border-ink/10 pt-macro">
        <p className="eyebrow text-gilt mb-4">For Deeper Study</p>
        <p className="font-display text-header text-ink leading-tight">
          The full <span className="italic">Church Constitution</span> is available on request.
        </p>
        <p className="font-body text-body text-ink-soft mt-4 max-w-prose mx-auto leading-body">
          For our complete church constitution — including governance, membership, ordinances, and elder qualifications — please email the church office and we&apos;ll send you a copy.
        </p>
        <a
          href="mailto:office@gbcdayton.org?subject=Constitution%20Request"
          className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast mt-8"
        >
          Email the Office
          <span aria-hidden>→</span>
        </a>
      </aside>
    </PageShell>
  );
}
