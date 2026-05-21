'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { PageShell } from '@/components/layout/PageShell';

const groups = [
  {
    leaders: 'Al & Alice Buxton',
    meeting: '2nd & 4th Sundays, 5:00 PM',
    format: 'Fellowship dinner, prayer, review of Sunday sermon',
    photo: '/grace-groups/01-buxton.png',
    contact: '330-603-6367',
  },
  {
    leaders: 'Scott & Kim Jones',
    meeting: '1st & 3rd Thursdays, 6:00–8:00 PM (Aug–May)',
    format: 'Meal, fellowship, prayer, review of Sunday sermon',
    photo: '/grace-groups/02-jones.png',
  },
  {
    leaders: 'Tim & Anita Joy Hostetler',
    meeting: 'Every other week, 5:30 PM · Church Annex',
    photo: '/grace-groups/03-hostetler.png',
  },
  {
    leaders: 'Chris & Heidi Rose',
    meeting: '1st Sunday monthly, after church',
    photo: '/grace-groups/04-rose.png',
  },
  {
    leaders: 'Marty & Connie Hartzell',
    meeting: 'Regular in-home meetings',
    photo: '/grace-groups/05-hartzell.png',
    contact: '423-413-4741',
  },
];

function GroupCard({ group, index }: { group: (typeof groups)[number]; index: number }) {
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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className="group transition-all duration-1000 ease-editorial"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transitionDelay: `${index * 90}ms`,
      }}
    >
      <div className="aspect-square w-full max-w-[14rem] mx-auto sm:mx-0 rounded-full overflow-hidden bg-bone-shadow relative grain mb-6">
        <Image
          src={group.photo}
          alt={group.leaders}
          fill
          sizes="(min-width: 1024px) 14rem, (min-width: 640px) 33vw, 14rem"
          className="object-cover transition-transform duration-editorial ease-editorial group-hover:scale-105"
        />
      </div>
      <h2 className="font-display text-subhead text-ink leading-snug">{group.leaders}</h2>
      <p className="font-body text-micro text-gilt tracking-[0.04em] uppercase mt-2">
        {group.meeting}
      </p>
      {group.format && (
        <p className="font-body text-body text-ink-soft mt-3 leading-body">{group.format}</p>
      )}
      {group.contact && (
        <p className="font-body text-body text-ink-mute mt-3">
          <a
            href={`tel:${group.contact.replace(/[^\d]/g, '')}`}
            className="hover:text-gilt transition-colors"
          >
            {group.contact}
          </a>
        </p>
      )}
    </article>
  );
}

export default function GraceGroupsPage() {
  return (
    <PageShell
      eyebrow="Grace Groups"
      title="As iron"
      italicWord="sharpens iron."
      lede="Grace Groups are where friendships deepen, prayer becomes specific, and the sermon gets lived out. They meet in homes and quiet corners of the church — and the door is open."
    >
      {/* What Grace Groups are — added intro */}
      <div className="mt-macro grid md:grid-cols-12 gap-x-8 gap-y-12 max-w-wide mx-auto">
        <div className="md:col-span-5">
          <p className="eyebrow text-gilt mb-4">What they are</p>
          <h2 className="font-display text-header text-ink leading-tight">
            A smaller circle <br />
            in a bigger family.
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7 space-y-6">
          <p className="font-body text-lede text-ink-soft leading-snug">
            The most important ministry of any community of believers is the one that creates space for close friendships and the care that follows them.
          </p>
          <p className="font-body text-body text-ink-mute leading-body">
            Grace Groups meet in homes or comfortable church spaces. Formats vary — some share a meal and review the Sunday sermon together; others walk through Scripture or a curriculum. Childcare is generally provided. Groups thrive as they care for one another through sickness, hospitalization, the loss of a loved one — and in the everyday seasons in between.
          </p>
          <p className="font-body text-body text-ink-mute leading-body italic">
            Pick a group whose rhythm fits yours — or simply email Pastor Dave and he&apos;ll help you find your fit.
          </p>
        </div>
      </div>

      {/* Editorial rule */}
      <div className="editorial-rule max-w-wide mx-auto my-macro" />

      {/* The five groups */}
      <div className="max-w-wide mx-auto">
        <p className="eyebrow text-ink-mute mb-8 text-center">Five groups, five rhythms</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {groups.map((g, i) => (
            <GroupCard key={g.leaders} group={g} index={i} />
          ))}
        </div>
      </div>

      {/* Contact Pastor Dave CTA */}
      <aside className="mt-macro-lg text-center max-w-reading mx-auto border-t border-ink/10 pt-macro">
        <p className="eyebrow text-gilt mb-6">Interested in joining a group?</p>
        <h2 className="font-display text-header text-ink leading-tight">
          Reach out to <span className="italic">Pastor Dave</span>.
        </h2>
        <p className="font-body text-body text-ink-soft mt-6 max-w-prose mx-auto leading-body">
          David Hobbs, Pastor of Discipleship & Pastoral Care, will help you find the right group for your season. No form to fill out — just a quick email.
        </p>
        <a
          href="mailto:dave@gbcdayton.org?subject=Grace%20Groups"
          className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.04em] uppercase text-ink bg-gilt hover:bg-gilt-deep px-7 py-4 rounded-sm transition-colors duration-fast mt-10"
        >
          Email Pastor Dave
          <span aria-hidden>→</span>
        </a>
      </aside>
    </PageShell>
  );
}
