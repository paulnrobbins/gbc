import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-bone px-6 grain">
      <div className="text-center max-w-reading">
        <p className="eyebrow text-gilt mb-6">404</p>
        <h1 className="font-display text-hero text-ink leading-[0.92] tracking-[-0.04em]">
          A page that <br />
          <span className="italic">wasn&apos;t.</span>
        </h1>
        <p className="font-body text-lede text-ink-soft mt-10 max-w-prose mx-auto leading-snug">
          That link didn&apos;t lead anywhere. Try the homepage, or pick a path below.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {[
            ['/', 'Home'],
            ['/visit', 'Plan a Visit'],
            ['/sermons', 'Sermons'],
            ['/calendar', 'Calendar'],
            ['/contact', 'Contact'],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink hover:text-gilt transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
