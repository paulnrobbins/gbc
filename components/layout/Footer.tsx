import Link from 'next/link';
import { AccessibilityNote } from './AccessibilityNote';

export function Footer() {
  return (
    <footer
      data-scheme="dark"
      className="grain bg-bone text-ink relative overflow-hidden"
    >
      <div className="mx-auto max-w-wide px-6 md:px-10 py-macro-lg relative z-10">
        {/* Top: tagline */}
        <div className="grid md:grid-cols-12 gap-x-8 gap-y-12">
          <div className="md:col-span-7 lg:col-span-6">
            <p className="eyebrow mb-6">Grace Bible Church</p>
            <p className="font-display text-display text-ink leading-tight">
              LOVE God. <br />
              LOVE People. <br />
              <span className="text-gilt">IMPACT the World.</span>
            </p>
          </div>

          {/* Contact */}
          <div className="md:col-span-5 lg:col-span-3 md:col-start-8 lg:col-start-8">
            <p className="eyebrow mb-4">Visit</p>
            <address className="not-italic font-body text-lede leading-snug">
              2809 Old Washington Hwy
              <br />
              Dayton, TN 37321
            </address>
            <p className="mt-6 font-body text-body text-ink-mute">
              Sunday School — 9:15 AM
              <br />
              Worship — 10:30 AM
            </p>
            <p className="mt-6 font-body text-body">
              <a
                href="tel:+14237755460"
                className="text-ink hover:text-gilt transition-colors"
              >
                423-775-5460
              </a>
              <br />
              <a
                href="mailto:office@gbcdayton.org"
                className="text-ink hover:text-gilt transition-colors"
              >
                office@gbcdayton.org
              </a>
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-12 lg:col-span-3">
            <p className="eyebrow mb-4">Quick Links</p>
            <ul className="space-y-2 font-body text-body">
              {[
                ['/visit', 'Plan a Visit'],
                ['/live', 'Watch Live'],
                ['/sermons', 'Sermon Archive'],
                ['/next-steps', 'Next Steps'],
                ['/grace-groups', 'Grace Groups'],
                ['/contact', 'Contact'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-ink hover:text-gilt transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://gracebibledayton.churchcenter.com/unproxy/giving"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gilt hover:text-gilt-deep transition-colors"
                >
                  Give →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Editorial rule */}
        <div className="editorial-rule my-macro" />

        {/* Accessibility note + colophon */}
        <div className="grid md:grid-cols-12 gap-x-8 gap-y-8 items-start">
          <div className="md:col-span-7">
            <AccessibilityNote variant="footer" />
          </div>
          <div className="md:col-span-5 text-micro text-ink-mute md:text-right space-y-1">
            <p>
              An elder-led congregation. Member of the local body of Christ in Dayton, Tennessee.
            </p>
            <p>© {new Date().getFullYear()} Grace Bible Church. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
