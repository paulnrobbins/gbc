'use client';

import { useScrollScope } from '@/lib/scrollContext';

/**
 * Scene 2: Welcome
 *
 * The Bible's cover opens during this scene (progress 0.13 → 0.27). DOM text
 * reveals are coordinated with that 3D moment:
 *  - Headline appears as cover begins opening (0.16 → 0.22)
 *  - Pillar list appears as cover finishes opening (0.22 → 0.32)
 *
 * Right column intentionally avoids the canvas's primary Bible position
 * (which is roughly center → right) so the pillar list sits in the left-right
 * area where the open cover lies flat.
 */
export function Welcome() {
  const scope = useScrollScope();
  const p = scope?.progress ?? 1;

  const headlineOpacity = clamp01((p - 0.16) / 0.06);
  const pillarsOpacity = clamp01((p - 0.22) / 0.10);

  return (
    <section
      id="welcome"
      data-scene="2"
      className="relative bg-bone py-macro-lg min-h-[100dvh] flex items-center"
    >
      <div className="mx-auto max-w-wide px-6 md:px-10 w-full grid md:grid-cols-12 gap-x-8 gap-y-16">
        <div
          className="md:col-span-5 transition-opacity duration-700 ease-editorial"
          style={{ opacity: headlineOpacity }}
        >
          <p className="eyebrow text-gilt mb-6">Welcome</p>
          <h2 className="font-display text-display text-ink leading-tight tracking-[-0.025em]">
            You are <br />
            <span className="italic">welcome</span> <br />
            here.
          </h2>
        </div>

        <ul
          className="md:col-span-6 md:col-start-7 space-y-8 md:pt-24 transition-opacity duration-1000 ease-editorial"
          style={{ opacity: pillarsOpacity }}
        >
          {[
            {
              eyebrow: 'Welcome',
              title: 'Whoever you are, however you arrive.',
              body: 'First-time visitor, returning seeker, lifelong believer. The door is open and the seat is saved.',
            },
            {
              eyebrow: 'Word',
              title: 'Scripture, taught carefully.',
              body: 'We hold the Bible as final and supreme authority — and we teach it with the weight that deserves.',
            },
            {
              eyebrow: 'Witness',
              title: 'A family that gathers and goes.',
              body: 'Twenty-three missionaries on five continents. Local ministries every week. The work continues.',
            },
          ].map((item) => (
            <li key={item.eyebrow} className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              <span className="eyebrow text-gilt pt-1.5">{item.eyebrow}</span>
              <div>
                <h3 className="font-display text-subhead text-ink leading-snug">
                  {item.title}
                </h3>
                <p className="font-body text-body text-ink-mute mt-2 leading-body max-w-prose">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}
