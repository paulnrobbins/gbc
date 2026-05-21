import { PageShell } from '@/components/layout/PageShell';
import { AccessibilityNote } from '@/components/layout/AccessibilityNote';

export const metadata = { title: 'Visit' };

export default function VisitPage() {
  return (
    <PageShell
      eyebrow="Plan a Visit"
      title="Come and"
      italicWord="see."
      lede="A first-time visit at Grace Bible Church. Here's what to expect — and how to find us — so you can step in with confidence."
    >
      <div className="grid md:grid-cols-12 gap-x-8 gap-y-12 mt-macro">
        <div className="md:col-span-7 space-y-10">
          <section>
            <p className="eyebrow text-gilt mb-3">Sundays</p>
            <h2 className="font-display text-header text-ink leading-tight">
              9:15 AM Sunday School. 10:30 AM Worship.
            </h2>
            <p className="font-body text-body text-ink-soft mt-4 leading-body max-w-prose">
              Sunday School classes meet for all ages from 9:15 to 10:15 AM. Worship begins at 10:30 in the Worship Center. Plan to arrive a few minutes early — there&apos;s coffee in the lobby and a greeter at the door.
            </p>
          </section>

          <section>
            <p className="eyebrow text-gilt mb-3">For your kids</p>
            <p className="font-body text-body text-ink-soft leading-body max-w-prose">
              We have a nursery for newborns through age 2. Jr. Church for ages 3–Pre-K meets in Room 7 during the entire service. GraceKids Church for K through 5th grade is dismissed to Room 14 midway through worship. Your kids are safe and your time is yours.
            </p>
          </section>

          <section>
            <p className="eyebrow text-gilt mb-3">What to wear</p>
            <p className="font-body text-body text-ink-soft leading-body max-w-prose">
              Whatever feels right. You&apos;ll see suits and you&apos;ll see jeans. The seat is saved either way.
            </p>
          </section>
        </div>

        <aside className="md:col-span-4 md:col-start-9 space-y-8">
          <AccessibilityNote variant="inline" />
          <div className="border border-ink/10 rounded-sm p-6 bg-bone-warm/40">
            <p className="eyebrow text-ink-mute mb-2">Address</p>
            <p className="font-body text-body text-ink leading-snug">
              2809 Old Washington Hwy<br />
              Dayton, TN 37321
            </p>
            <p className="mt-4 font-body text-body text-ink-mute">
              <a href="tel:+14237755460" className="hover:text-gilt transition-colors">
                423-775-5460
              </a>
            </p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
