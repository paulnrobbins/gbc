import { PageShell } from '@/components/layout/PageShell';
import Link from 'next/link';

export const metadata = { title: 'Next Steps' };

const steps = [
  { href: '/visit', eyebrow: '01', title: 'Plan a Visit', body: 'First time? Here\'s what to expect on Sunday morning.' },
  { href: '/grace-groups', eyebrow: '02', title: 'Join a Grace Group', body: 'Find a community of friends to walk through life with.' },
  { href: 'mailto:office@gbcdayton.org?subject=Connection%20Card', eyebrow: '03', title: 'Fill Out a Connection Card', body: 'Let us know you\'re here. We\'ll follow up with care.' },
  { href: 'mailto:office@gbcdayton.org?subject=Volunteer', eyebrow: '04', title: 'Volunteer', body: 'Use your gifts to serve the body and the community.' },
  { href: 'mailto:office@gbcdayton.org?subject=Membership', eyebrow: '05', title: 'Become a Member', body: 'Make Grace Bible Church your church home.' },
  { href: 'https://gracebibledayton.churchcenter.com/unproxy/giving', external: true, eyebrow: '06', title: 'Give', body: 'Support the ministry of Grace Bible Church.' },
];

export default function NextStepsPage() {
  return (
    <PageShell
      eyebrow="Next Steps"
      title="Whatever's next,"
      italicWord="we'll walk it together."
      lede="Six concrete next steps. Pick the one that fits where you are — first visit, deeper connection, or active service — and we'll meet you there."
    >
      <div className="mt-macro grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {steps.map((step) => {
          const Wrapper = step.external ? 'a' : Link;
          const props = step.external
            ? { href: step.href, target: '_blank', rel: 'noopener noreferrer' }
            : { href: step.href };
          return (
            // @ts-expect-error — union of Link and 'a' props
            <Wrapper
              key={step.eyebrow}
              {...props}
              className="group block bg-bone-warm/40 hover:bg-bone-warm border border-ink/10 hover:border-gilt/40 rounded-sm p-8 transition-colors duration-editorial"
            >
              <p className="font-display text-display text-gilt italic leading-none mb-6">
                {step.eyebrow}
              </p>
              <h2 className="font-display text-subhead text-ink leading-snug">
                {step.title}
              </h2>
              <p className="mt-3 font-body text-body text-ink-soft leading-body">
                {step.body}
              </p>
              <p className="mt-6 font-body text-micro text-ink-mute tracking-[0.04em] uppercase group-hover:text-gilt transition-colors">
                {step.external ? 'Open →' : 'Begin →'}
              </p>
            </Wrapper>
          );
        })}
      </div>
    </PageShell>
  );
}
