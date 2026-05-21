'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/visit', label: 'Visit' },
  { href: '/about/beliefs', label: 'About' },
  { href: '/ministries', label: 'Ministries' },
  { href: '/sermons', label: 'Sermons' },
  { href: '/calendar', label: 'Calendar' },
  { href: '/missions', label: 'Missions' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-40 transition-all duration-editorial ease-editorial',
          scrolled || open
            ? 'bg-bone/85 backdrop-blur-md border-b border-ink/5'
            : 'bg-transparent'
        )}
      >
        <nav
          className="mx-auto max-w-wide px-6 md:px-10 h-[var(--nav-height)] flex items-center justify-between"
          aria-label="Primary"
        >
          {/* Logo — using the existing gbc circle mark per sacred cow */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="Grace Bible Church home">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-bone text-[0.65rem] font-bold tracking-wider transition-transform duration-editorial ease-editorial group-hover:scale-105">
              gbc
            </span>
            <span className="hidden md:inline font-display text-[1.05rem] tracking-tight text-ink">
              Grace Bible Church
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-micro font-medium tracking-[0.04em] text-ink-soft hover:text-ink transition-colors duration-fast"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={process.env.CHURCH_CENTER_GIVING_URL ?? 'https://gracebibledayton.churchcenter.com/unproxy/giving'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-micro font-medium tracking-[0.04em] text-gilt hover:text-gilt-deep transition-colors duration-fast"
              >
                Give
              </Link>
            </li>
          </ul>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 -mr-2"
          >
            <span className="block w-6 h-px bg-ink mb-1.5" />
            <span className={cn('block w-6 h-px bg-ink transition-transform', open && 'rotate-45 -translate-y-px')} />
            <span className={cn('block w-6 h-px bg-ink mt-1.5 transition-opacity', open && 'opacity-0')} />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-30 pt-[var(--nav-height)] bg-bone md:hidden">
          <ul className="px-6 py-10 space-y-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block font-display text-display text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://gracebibledayton.churchcenter.com/unproxy/giving"
                target="_blank"
                rel="noopener noreferrer"
                className="block font-display text-display text-gilt"
              >
                Give
              </a>
            </li>
          </ul>
          <p className="px-6 mt-8 text-micro text-ink-mute">
            Sunday Worship — 10:30 AM
            <br />
            2809 Old Washington Hwy, Dayton, TN
          </p>
        </div>
      )}
    </>
  );
}
