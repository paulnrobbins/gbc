import { PageShell } from '@/components/layout/PageShell';
import { AccessibilityNote } from '@/components/layout/AccessibilityNote';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="We'd love"
      italicWord="to hear from you."
      lede="The church office answers questions, takes prayer requests, and connects you with the right ministry leader. Reach out any way that works for you."
    >
      <div className="mt-macro grid md:grid-cols-12 gap-x-8 gap-y-12">
        <div className="md:col-span-5 space-y-10">
          <section>
            <p className="eyebrow text-gilt mb-3">Address</p>
            <address className="not-italic font-display text-subhead text-ink leading-snug">
              2809 Old Washington Hwy
              <br />
              Dayton, TN 37321
            </address>
          </section>

          <section>
            <p className="eyebrow text-gilt mb-3">Phone</p>
            <p className="font-body text-lede text-ink">
              <a href="tel:+14237755460" className="hover:text-gilt transition-colors">
                423-775-5460
              </a>
            </p>
          </section>

          <section>
            <p className="eyebrow text-gilt mb-3">Email</p>
            <p className="font-body text-lede text-ink">
              <a href="mailto:office@gbcdayton.org" className="hover:text-gilt transition-colors">
                office@gbcdayton.org
              </a>
            </p>
          </section>

          <section>
            <p className="eyebrow text-gilt mb-3">Sunday Schedule</p>
            <p className="font-body text-body text-ink-soft leading-body">
              9:15 AM — Sunday School for all ages
              <br />
              10:30 AM — Worship Service
            </p>
          </section>
        </div>

        <aside className="md:col-span-7 space-y-8">
          {/* Map embed — Google Maps iframe; the address is public */}
          <div className="aspect-[4/3] bg-ink/[0.05] rounded-sm overflow-hidden">
            <iframe
              title="Map to Grace Bible Church, Dayton TN"
              src="https://www.google.com/maps?q=2809+Old+Washington+Hwy,+Dayton,+TN+37321&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <AccessibilityNote variant="inline" />
        </aside>
      </div>
    </PageShell>
  );
}
