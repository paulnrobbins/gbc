'use client';

import { useRef, useEffect, useState } from 'react';
import { PageShell } from '@/components/layout/PageShell';

const values = [
  {
    eyebrow: 'I',
    title: 'Teach the Word',
    tagline: "Planting God's Word to disciple, equip, and shape people to be like Jesus Christ.",
    body:
      'The Bible is final and supreme authority in faith and life. We teach it carefully, expositionally, and with the weight that Scripture deserves — not as one voice among many, but as the foundation of everything we are and do.',
    scripture: 'II Timothy 3:16-17',
  },
  {
    eyebrow: 'II',
    title: 'Care for each other',
    tagline: 'Strengthening families, connecting generations, welcoming newcomers into the unity of the body of Christ.',
    body:
      'Whether through Grace Groups gathering in homes, GriefShare walking with the bereaved, Moms4Moms mentoring across generations, or simply a saved seat on Sunday — care looks like presence over time, not programs.',
    scripture: 'John 13:34-35',
  },
  {
    eyebrow: 'III',
    title: 'Share the Gospel',
    tagline: 'Bringing the good news to neighbors and nations.',
    body:
      'Twenty-three missionaries on five continents, AWANA reaching children weekly, and a congregation that knows the Gospel is meant to be carried — locally to Dayton and globally to the unreached.',
    scripture: 'Matthew 28:19-20',
  },
  {
    eyebrow: 'IV',
    title: 'Worship the Lord',
    tagline: 'Praying, singing, and giving in a lifestyle of worship.',
    body:
      'Sunday worship is the center, but it is not the limit. Worship is what we sing on Sunday morning and how we live on Tuesday afternoon. It is praise, prayer, giving, and the steady reorientation of the heart toward Christ.',
    scripture: 'John 4:23-24',
  },
];

function ValueMoment({
  value,
  isLast,
}: {
  value: (typeof values)[number];
  isLast: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`grid md:grid-cols-12 gap-x-8 gap-y-6 items-start transition-all duration-1000 ease-editorial ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${isLast ? '' : 'pb-macro-lg border-b border-ink/10'}`}
    >
      <div className="md:col-span-3">
        <p className="font-display text-display text-gilt italic leading-none">
          {value.eyebrow}
        </p>
        <p className="eyebrow text-ink-mute mt-3">Value {value.eyebrow.length} of 4</p>
      </div>
      <div className="md:col-span-9">
        <h2 className="font-display text-header text-ink leading-tight">{value.title}</h2>
        <p className="font-body text-lede text-ink-soft mt-4 leading-snug max-w-prose">
          {value.tagline}
        </p>
        <p className="font-body text-body text-ink-mute mt-6 leading-body max-w-prose">
          {value.body}
        </p>
        <p className="mt-8 font-body text-micro text-gilt tracking-[0.04em]">
          ✦ {value.scripture}
        </p>
      </div>
    </article>
  );
}

export default function ValuesPage() {
  return (
    <PageShell
      eyebrow="Core Values"
      title="Four convictions"
      italicWord="that shape us."
      lede="The four values below describe who Grace Bible Church is and what we return to when the path is unclear. They are not slogans; they are the order of our common life."
    >
      <div className="mt-macro space-y-macro-lg max-w-wide mx-auto">
        {values.map((v, i) => (
          <ValueMoment key={v.title} value={v} isLast={i === values.length - 1} />
        ))}
      </div>

      <aside className="mt-macro-lg max-w-reading mx-auto text-center border-t border-ink/10 pt-macro">
        <p className="eyebrow text-gilt mb-4">Want the full story?</p>
        <h2 className="font-display text-header text-ink leading-tight">
          Our <span className="italic">Statement of Faith</span> follows next.
        </h2>
        <p className="font-body text-body text-ink-soft mt-6 max-w-prose mx-auto leading-body">
          The values describe how we live as a body. The Statement of Faith describes the doctrine we stand on — fourteen convictions drawn from Scripture.
        </p>
        <a
          href="/about/beliefs"
          className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast mt-8"
        >
          Read What We Believe
          <span aria-hidden>→</span>
        </a>
      </aside>
    </PageShell>
  );
}
