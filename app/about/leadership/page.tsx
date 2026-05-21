import { PageShell } from '@/components/layout/PageShell';
import { cn } from '@/lib/utils';

export const metadata = {
  title: 'Leadership',
  description:
    'The pastoral and administrative staff serving Grace Bible Church alongside the elder board, deacons, and deaconesses.',
};

interface StaffMember {
  name: string;
  title: string;
  email: string;
  /** Optional headshot path — when not present, initials placeholder renders */
  photo?: string;
}

const staff: StaffMember[] = [
  { name: 'Jim Woychuk', title: 'Senior Pastor', email: 'jim@gbcdayton.org' },
  {
    name: 'David Hobbs',
    title: 'Pastor of Discipleship & Pastoral Care',
    email: 'dave@gbcdayton.org',
  },
  { name: 'Stephen Powell', title: 'Family Pastor', email: 'stephen@gbcdayton.org' },
  {
    name: 'Timothy Hostetler',
    title: 'Worship Leader & Ministry Assistant',
    email: 'timothy@gbcdayton.org',
  },
  { name: 'Betty Palmer', title: 'Office Administrator', email: 'betty@gbcdayton.org' },
  { name: 'Katie Terpstra', title: 'Financial Secretary', email: 'office@gbcdayton.org' },
];

function StaffPortrait({ person, className }: { person: StaffMember; className?: string }) {
  const initials = person.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <div className={cn('text-center sm:text-left', className)}>
      <div
        aria-hidden
        className="w-32 h-32 mx-auto sm:mx-0 rounded-full bg-bone-shadow border border-ink/10 mb-6 flex items-center justify-center overflow-hidden relative grain"
      >
        {/* Production: replace this initials placeholder with a circle-crop headshot */}
        <span className="font-display text-display text-ink/15 leading-none">{initials}</span>
      </div>
      <h2 className="font-display text-subhead text-ink leading-snug">{person.name}</h2>
      <p className="font-body text-body text-ink-mute mt-1">{person.title}</p>
      <a
        href={`mailto:${person.email}`}
        className="inline-block font-body text-micro text-gilt hover:text-gilt-deep transition-colors mt-3 tracking-[0.02em]"
      >
        {person.email}
      </a>
    </div>
  );
}

export default function LeadershipPage() {
  return (
    <PageShell
      eyebrow="Leadership"
      title="The people"
      italicWord="who serve."
      lede="Grace Bible Church is an elder-led congregation. Our pastoral and administrative staff serve the body alongside the elder board, deacons, and deaconesses — visible week to week, but never alone."
    >
      {/* Intro narrative */}
      <div className="mt-macro grid md:grid-cols-12 gap-x-8 gap-y-8 max-w-wide mx-auto">
        <div className="md:col-span-7">
          <p className="font-body text-lede text-ink-soft leading-snug max-w-prose">
            The Senior Pastor and the elders work together as a team to provide vision for the church. The Senior Pastor is held accountable by the elder board. Other boards include Deacons and Deaconesses. Staff serve under elder oversight, sharing the day-to-day work of teaching, care, and administration.
          </p>
        </div>
        <aside className="md:col-span-4 md:col-start-9 border-l border-ink/10 pl-8 self-start">
          <p className="eyebrow text-gilt mb-3">Get the Constitution</p>
          <p className="font-body text-body text-ink-mute leading-body mb-4">
            For our full church constitution — including governance, membership, and elder qualifications — please contact the office.
          </p>
          <a
            href="mailto:office@gbcdayton.org?subject=Constitution%20Request"
            className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink border-b border-ink hover:border-gilt hover:text-gilt transition-colors pb-1"
          >
            Email the Office →
          </a>
        </aside>
      </div>

      <div className="editorial-rule max-w-wide mx-auto my-macro-lg" />

      {/* Staff grid */}
      <section className="max-w-wide mx-auto">
        <p className="eyebrow text-ink-mute mb-8">Pastoral & Administrative Staff</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {staff.map((person) => (
            <StaffPortrait key={person.email} person={person} />
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <aside className="mt-macro-lg max-w-reading mx-auto text-center border-t border-ink/10 pt-macro">
        <h2 className="font-display text-header text-ink leading-tight">
          Want to meet <span className="italic">in person</span>?
        </h2>
        <p className="font-body text-body text-ink-soft mt-6 max-w-prose mx-auto leading-body">
          Sunday morning is the best place to start. Worship at 10:30 AM — a staff member is usually in the lobby for coffee and conversation before and after.
        </p>
        <a
          href="/visit"
          className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast mt-8"
        >
          Plan a Visit
          <span aria-hidden>→</span>
        </a>
      </aside>
    </PageShell>
  );
}
