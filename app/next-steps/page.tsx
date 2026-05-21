import { PageShell } from '@/components/layout/PageShell';
import Link from 'next/link';

export const metadata = { title: 'Next Steps' };

interface Step {
  href: string;
  external?: boolean;
  eyebrow: string;
  title: string;
  body: string;
}

const steps: Step[] = [
  {
    href: '/visit',
    eyebrow: '01',
    title: 'Plan a Visit',
    body: "First time? Here's what to expect on Sunday morning.",
  },
  {
    href: '/grace-groups',
    eyebrow: '02',
    title: 'Join a Grace Group',
    body: 'Find a community of friends to walk through life with.',
  },
  {
    href: 'mailto:office@gbcdayton.org?subject=Connection%20Card',
    external: true,
    eyebrow: '03',
    title: 'Fill Out a Connection Card',
    body: "Let us know you're here. We'll follow up with care.",
  },
  {
    href: 'mailto:office@gbcdayton.org?subject=Volunteer',
    external: true,
    eyebrow: '04',
    title: 'Volunteer',
    body: 'Use your gifts to serve the body and the community.',
  },
  {
    href: 'mailto:office@gbcdayton.org?subject=Membership',
    external: true,
    eyebrow: '05',
    title: 'Become a Member',
    body: 'Make Grace Bible Church your church home.',
  },
  {
    href: 'https://gracebibledayton.churchcenter.com/unproxy/giving',
    external: true,
    eyebrow: '06',
    title: 'Give',
    body: 'Support the ministry of Grace Bible Church.',
  },
];

const cardClassName =
  'group block bg-bone-warm/40 hover:bg-bone-warm border border-ink/10 hover:border-gilt/40 rounded-sm p-8 transition-colors duration-editorial';

/**
 * Inner content of a step card — extracted so both the <Link> and <a> render
 * branches use the same JSX without code duplication. Splitting the wrapper
 * into explicit branches (rather than a dynamic Wrapper component) keeps the
 * TypeScript types clean — no @ts-expect-error directives needed.
 */
function StepCardContent({ step }: { step: Step }) {
  return (
    <>
      <p className="font-display text-display text-gilt italic leading-none mb-6">
        {step.eyebrow}
      </p>
      <h2 className="font-display text-subhead text-ink leading-snug">{step.title}</h2>
      <p className="mt-3 font-body text-body text-ink-soft leading-body">{step.body}</p>
      <p className="mt-6 font-body text-micro text-ink-mute tracking-[0.04em] uppercase group-hover:text-gilt transition-colors">
        {step.external ? 'Open →' : 'Begin →'}
      </p>
    </>
  );
}

export default function NextStepsPage() {
  return (
    <PageShell
      eyebrow="Next Steps"
      title="Whatever's next,"
      italicWord="we'll walk it together."
      lede="Six concrete next steps. Pick the one that fits where you are — first visit, deeper connection, or active service — and we'll meet you there."
    >
      <div className="mt-macro grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {steps.map((step) =>
          step.external ? (
            <a
              key={step.eyebrow}
              href={step.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cardClassName}
            >
              <StepCardContent step={step} />
            </a>
          ) : (
            <Link key={step.eyebrow} href={step.href} className={cardClassName}>
              <StepCardContent step={step} />
            </Link>
          )
        )}
      </div>

      {/* Closing CTA */}
      <aside className="mt-macro-lg max-w-reading mx-auto text-center border-t border-ink/10 pt-macro">
        <p className="eyebrow text-gilt mb-4">Not sure where to start?</p>
        <h2 className="font-display text-header text-ink leading-tight">
          Just <span className="italic">come on Sunday</span>.
        </h2>
        <p className="font-body text-body text-ink-soft mt-6 max-w-prose mx-auto leading-body">
          Worship at 10:30 AM. Nothing to sign up for. Nothing to bring. A staff member is usually in the lobby before and after for coffee and conversation.
        </p>
        <a
          href="/visit"
          className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast mt-8"
        >
          Plan Your Visit
          <span aria-hidden>→</span>
        </a>
      </aside>
    </PageShell>
  );
}
