import { PageShell } from '@/components/layout/PageShell';

export const metadata = { title: 'Our Mission' };

/**
 * Our Mission — the church's vision statement and governance structure.
 * Per Paul's direction: no individual elder, deacon, or deaconess names —
 * the page describes the elder-led structure narratively.
 */
export default function MissionPage() {
  return (
    <PageShell
      eyebrow="Our Mission"
      title="LOVE God."
      italicWord="LOVE People. IMPACT the World."
      lede="Grace Bible Church exists to make Christ known in Dayton, in Tennessee, and around the world — through Scripture taught, lives shared, and the Gospel sent."
    >
      {/* Mission statement triptych */}
      <div className="mt-macro max-w-wide mx-auto">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {[
            {
              eyebrow: 'I',
              title: 'LOVE God',
              body: 'Through Scripture taught carefully, worship offered honestly, prayer lifted continually, and lives steadily reoriented toward Christ.',
            },
            {
              eyebrow: 'II',
              title: 'LOVE People',
              body: 'Across generations, across seasons of life, in homes through Grace Groups, in classrooms through Sunday School, and in the quiet care that holds a body together over time.',
            },
            {
              eyebrow: 'III',
              title: 'IMPACT the World',
              body: 'Through twenty-three missionaries on five continents, through children reached by AWANA each week, and through a congregation that knows the Gospel is meant to be carried.',
            },
          ].map((item) => (
            <div key={item.title}>
              <p className="font-display text-display text-gilt italic leading-none mb-6">
                {item.eyebrow}
              </p>
              <h2 className="font-display text-subhead text-ink leading-snug">
                {item.title}
              </h2>
              <p className="font-body text-body text-ink-soft mt-4 leading-body">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial rule */}
      <div className="editorial-rule max-w-wide mx-auto my-macro-lg" />

      {/* Governance — elder-led, no names per brief */}
      <div className="grid md:grid-cols-12 gap-x-8 gap-y-12 max-w-wide mx-auto">
        <div className="md:col-span-7 space-y-8">
          <p className="eyebrow text-gilt">Governance</p>
          <h2 className="font-display text-header text-ink leading-tight">
            How we&apos;re <span className="italic">organized</span>.
          </h2>
          <p className="font-body text-body text-ink-soft leading-body max-w-prose">
            Grace Bible Church is an elder-led congregation. The Senior Pastor and the elders work together as a team to provide vision for the church. The Senior Pastor is a member of the elder board and is held accountable by it. The elder board is responsible for the spiritual health of the body and for oversight of the total church ministry.
          </p>
          <p className="font-body text-body text-ink-soft leading-body max-w-prose">
            Other boards at Grace include the Deacons and the Deaconesses. Pastoral staff and administrative staff serve under elder oversight.
          </p>
          <p className="font-body text-body text-ink-mute leading-body max-w-prose italic">
            If you&apos;d like a copy of the constitution or more information about how each board functions and the roles they hold, contact the church office.
          </p>
        </div>

        <aside className="md:col-span-4 md:col-start-9 border-l border-ink/10 pl-8">
          <p className="eyebrow text-gilt mb-3">Get the Constitution</p>
          <p className="font-body text-body text-ink-soft mb-4 leading-body">
            Our complete church constitution is available on request.
          </p>
          <a
            href="mailto:office@gbcdayton.org?subject=Constitution%20Request"
            className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
          >
            Email the Office →
          </a>

          <p className="eyebrow text-gilt mb-3 mt-10">Meet our Leadership</p>
          <p className="font-body text-body text-ink-soft mb-4 leading-body">
            The pastoral and administrative staff who serve the body week to week.
          </p>
          <a
            href="/about/leadership"
            className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
          >
            See Our Leadership →
          </a>
        </aside>
      </div>
    </PageShell>
  );
}
