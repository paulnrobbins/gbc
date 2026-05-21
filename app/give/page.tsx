import { PageShell } from '@/components/layout/PageShell';

export const metadata = {
  title: 'Give',
  description: 'Support the ministry of Grace Bible Church through online giving via Planning Center Church Center.',
};

const GIVING_URL = 'https://gracebibledayton.churchcenter.com/unproxy/giving';

export default function GivePage() {
  return (
    <PageShell
      eyebrow="Give"
      title="Generosity"
      italicWord="is worship."
      lede="Online giving for Grace Bible Church is handled securely through Planning Center Church Center. One click takes you there."
    >
      <div className="mt-macro max-w-reading mx-auto text-center">
        <a
          href={GIVING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-10 py-5 rounded-sm transition-colors duration-fast"
        >
          Give Through Church Center
          <span aria-hidden>→</span>
        </a>
        <p className="font-body text-body text-ink-mute mt-12 leading-body max-w-prose mx-auto">
          You can give one-time or set up recurring gifts. All giving is secure, tax-deductible, and managed directly by the church. Records are available through your Church Center account.
        </p>

        <div className="editorial-rule my-macro max-w-[6rem] mx-auto" />

        <p className="eyebrow text-ink-mute mb-4">Other Ways to Give</p>
        <p className="font-body text-body text-ink-soft leading-body max-w-prose mx-auto">
          Checks can be mailed to or dropped off at the church office at 2809 Old Washington Hwy, Dayton, TN 37321. Make checks payable to Grace Bible Church.
        </p>
      </div>
    </PageShell>
  );
}
