'use client';

import { useEffect, useState } from 'react';

/**
 * Countdown to the next Sunday service at 10:30 AM Eastern (US/Eastern).
 * Updates every second. SSR-safe — renders a placeholder until mount.
 */
export function Countdown() {
  const [mounted, setMounted] = useState(false);
  const [{ days, hours, minutes, seconds }, setRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setMounted(true);
    const update = () => {
      const target = getNextSundayServiceEastern();
      const now = new Date();
      const diff = Math.max(0, target.getTime() - now.getTime());

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setRemaining({ days: d, hours: h, minutes: m, seconds: s });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="flex gap-4 md:gap-8 justify-center" aria-hidden>
        {['—', '—', '—', '—'].map((_, i) => (
          <div key={i} className="text-center">
            <span className="block font-display text-display text-ink-mute leading-none">—</span>
            <span className="block eyebrow text-ink-mute mt-2">—</span>
          </div>
        ))}
      </div>
    );
  }

  const units: { value: number; label: string }[] = [
    { value: days, label: 'Days' },
    { value: hours, label: 'Hours' },
    { value: minutes, label: 'Minutes' },
    { value: seconds, label: 'Seconds' },
  ];

  return (
    <div
      className="flex gap-4 md:gap-8 justify-center"
      aria-label={`${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds until next service`}
    >
      {units.map((u) => (
        <div key={u.label} className="text-center">
          <span className="block font-display text-display text-gilt leading-none tabular-nums">
            {u.value.toString().padStart(2, '0')}
          </span>
          <span className="block eyebrow text-ink-mute mt-2">{u.label}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Returns the next Sunday at 10:30 AM US/Eastern, expressed as a Date in
 * the local timezone (whatever the user's browser is set to).
 *
 * Uses Intl.DateTimeFormat to compute the offset for US/Eastern at the target
 * moment, accounting for DST automatically.
 */
function getNextSundayServiceEastern(): Date {
  const now = new Date();

  // Find the next Sunday in local time
  const target = new Date(now);
  const daysUntilSunday = (7 - now.getDay()) % 7;
  target.setDate(now.getDate() + daysUntilSunday);
  target.setHours(10, 30, 0, 0);

  // If today is Sunday but service has passed, jump to next Sunday
  if (daysUntilSunday === 0 && now.getTime() >= target.getTime()) {
    target.setDate(target.getDate() + 7);
  }

  // Now adjust target so that 10:30 is *Eastern* time, not local
  // — compute the offset between local and US/Eastern at the target date
  const easternOffsetMinutes = getEasternOffsetMinutes(target);
  const localOffsetMinutes = -target.getTimezoneOffset();
  const adjustmentMinutes = localOffsetMinutes - easternOffsetMinutes;
  target.setMinutes(target.getMinutes() + adjustmentMinutes);

  return target;
}

/**
 * Returns the UTC offset (in minutes) for the US/Eastern timezone at a given date.
 * Positive means ahead of UTC; for Eastern this is always negative (-300 EST / -240 EDT).
 */
function getEasternOffsetMinutes(date: Date): number {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    timeZoneName: 'shortOffset',
  });
  const parts = formatter.formatToParts(date);
  const offsetPart = parts.find((p) => p.type === 'timeZoneName');
  if (!offsetPart) return -300; // safe fallback
  // Parse "GMT-5" / "GMT-4" / "GMT+0" etc.
  const m = offsetPart.value.match(/GMT([+-]\d+)(?::(\d+))?/);
  if (!m) return -300;
  const hours = parseInt(m[1], 10);
  const minutes = m[2] ? parseInt(m[2], 10) : 0;
  return hours * 60 + (hours < 0 ? -minutes : minutes);
}
