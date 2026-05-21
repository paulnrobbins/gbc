import { PageShell } from '@/components/layout/PageShell';

export const metadata = { title: 'Accessibility' };

export default function AccessibilityPage() {
  return (
    <PageShell
      eyebrow="Accessibility"
      title="You belong"
      italicWord="here."
      lede="Grace Bible Church wants every person to be able to worship, hear the Word, and be cared for. Here's what's available — and how to ask for what you need."
    >
      <div className="mt-macro max-w-reading mx-auto space-y-12">
        <section>
          <p className="eyebrow text-gilt mb-3">Assisted Listening Devices</p>
          <p className="font-body text-body text-ink-soft leading-body">
            Assisted listening devices are available in the lobby as you enter the Worship Center. Ask any greeter or usher — they&apos;ll bring one to your seat if that&apos;s easier.
          </p>
        </section>

        <section>
          <p className="eyebrow text-gilt mb-3">ASL Interpretation</p>
          <p className="font-body text-body text-ink-soft leading-body">
            An American Sign Language interpreter signs every Sunday service. Seating is reserved near the front for clear sight lines.
          </p>
        </section>

        <section>
          <p className="eyebrow text-gilt mb-3">Physical Access</p>
          <p className="font-body text-body text-ink-soft leading-body">
            The building is accessible by ramp; restrooms are accessible; and a covered drop-off is at the main entrance. If mobility help is useful on arrival, an usher will meet your car.
          </p>
        </section>

        <section>
          <p className="eyebrow text-gilt mb-3">Sensory Needs & Quiet Space</p>
          <p className="font-body text-body text-ink-soft leading-body">
            We&apos;re glad to point you to a quiet room if the worship service is overstimulating. Service audio is available there. Just ask any greeter.
          </p>
        </section>

        <section>
          <p className="eyebrow text-gilt mb-3">Other Accommodations</p>
          <p className="font-body text-body text-ink-soft leading-body">
            If there&apos;s an accommodation that would make Sunday morning work for you, please reach out before or after. We&apos;ll figure it out together.
          </p>
          <p className="mt-6">
            <a
              href="mailto:office@gbcdayton.org?subject=Accessibility"
              className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
            >
              Email the Church Office →
            </a>
          </p>
        </section>
      </div>
    </PageShell>
  );
}
