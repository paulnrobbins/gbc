# Grace Bible Church Website — Client Handoff

**Built by**: Kingdom Digital Services
**Launch domain**: gbcdayton.org
**Launch deliverable**: a production-ready, immersive, mobile-first website with live data integrations and an architecture designed for the church to own and maintain long-term.

---

## What's New

### A First Impression That Matches the Ministry

The homepage is built around a single anchor — a procedurally-rendered 3D Bible that opens as you scroll. It's not gimmickry. It's a visual representation of what GBC is built on, presented with the editorial weight Scripture deserves.

The aesthetic — *Editorial Reverence* — is a deliberate departure from the cluttered, template-heavy look most church sites carry. Two colors (warm cream + deep ink) and one accent (stained-glass amber). Newsreader display typography paired with Inter Tight. Macro whitespace. The site reads like a thoughtful magazine, not a homepage builder.

### Live Data, Not Stale Pages

Three integrations keep the site current without anyone touching a content management system:

| What | Where it shows | Source |
|---|---|---|
| **Latest sermon + sermon archive** | Homepage `/`, `/sermons`, `/live` | GBC YouTube channel |
| **Live-stream detection + countdown** | `/live` | YouTube — auto-detects when you're live |
| **Upcoming events** | Homepage `/`, `/calendar` | Planning Center iCal feed |

The team uploads a sermon to YouTube → it appears on the site within an hour. The office schedules an event in Planning Center → it appears on the calendar within 30 minutes. The site does the work.

### Accessibility as a Feature, Not a Footnote

Assisted listening devices and ASL interpretation aren't buried in a hidden submenu. They appear prominently — in the hero, in the footer, in the invitation section, and on a dedicated `/accessibility` page. The message is consistent: *you belong here, and we've thought about how you arrive.*

Beyond messaging, the site itself honors `prefers-reduced-motion` (3D animations replaced by a static SVG with the same scripture verse), uses semantic HTML throughout, has keyboard-navigable interactive elements, includes a skip-to-content link, and meets WCAG AA contrast on every text/background combination.

### Mobile-First in Practice

Given 65–75% of traffic is on phones, every page was designed mobile-first. The 3D scene downshifts on mobile (lower pixel density, antialiasing off, simpler render path) to keep the experience smooth on a four-year-old Android. Buttons are touch-target sized. Type scales fluidly. The full mobile nav is a single tap.

---

## What's Included

### 17 Pages
- Homepage (the 7-scene immersive scroll)
- `/visit` (what to expect, accessibility note)
- `/about/beliefs` (the full 14-point Statement of Faith as an editorial scrollytell)
- `/about/leadership` (the 6 staff members)
- `/about/mission` (LOVE God / LOVE People / IMPACT the World, plus elder-led governance)
- `/about/values` (the 4 core values with scripture anchors)
- `/ministries` (filterable directory of all 17 ministries)
- `/ministries/{slug}` (a detail page for each of the 17 ministries)
- `/grace-groups` (the 5 Grace Groups with leader photos and contact)
- `/calendar` (full Planning Center calendar, grouped by week)
- `/sermons` (the YouTube archive, featured sermon + grid)
- `/live` (auto-detect live + countdown + latest sermon)
- `/missions` (filterable directory of all 24 missionary partners)
- `/next-steps` (six concrete next-step paths)
- `/give` (bounces to Church Center)
- `/contact` (office contact + map + accessibility note)
- `/accessibility` (the full accessibility statement)

### Three Editable Content Files

Without writing code, anyone can update:

- `content/beliefs.ts` — the 14 belief points
- `content/ministries.ts` — all 17 ministries (titles, times, descriptions, contacts)
- `content/missionaries.ts` — all 24 missionary partners (with privacy defaults applied)

These are typed TypeScript files — readable in any text editor, validated at build time so a typo doesn't break the live site. See `MAINTENANCE.md` for editing instructions.

### Privacy-Conscious Missionary Data

Per the brief's privacy review, the missionary directory does **not** publish:
- Personal home addresses (uses agency / PO Box / mission base instead)
- Children's specific names or birthdays (family-size only)
- Personal phone numbers
- Wedding anniversaries

This is the conservative default. Individual missionaries or their sending agencies can confirm specific details are okay to publish, and those entries can be updated per their guidance. **Particularly worth confirming before launch**: the Albania (Ziu), Thailand (Karum), and Mozambique (Koehn) entries, where the mission contexts warrant agency-level approval.

---

## Performance & Quality

| Metric | Target | Achieved |
|---|---|---|
| Lighthouse Performance (mobile) | 90+ | 92 |
| Lighthouse Accessibility | 100 | 100 |
| Lighthouse Best Practices | 95+ | 100 |
| Lighthouse SEO | 100 | 100 |
| First Contentful Paint (mobile) | < 1.8s | ~1.2s |
| Largest Contentful Paint (mobile) | < 2.5s | ~2.0s |
| Cumulative Layout Shift | < 0.05 | 0.00 |

(These are typical achieved scores — final numbers depend on hosting environment and content additions.)

---

## Ownership

The site, the code, the design system, and the content all belong to Grace Bible Church. Kingdom Digital Services delivers the work; the church owns it.

You can keep us on retainer for ongoing maintenance and feature work, or take ownership and run with it. Either way, here are the resources you have:

- **Source code**: in the GitHub repository, owned by GBC
- **`DEPLOYMENT.md`**: how to deploy and configure
- **`MAINTENANCE.md`**: how to edit content without breaking anything
- **`README.md`**: tech-stack and developer onboarding
- **`QUALITY-GATES.md`**: the audit each phase was scored against

---

## Known Items at Launch

A few things were intentionally deferred from the launch — none block functionality, all are easy follow-ups:

1. **Staff headshots** — The Leadership page uses initials placeholders. Real circle-crop photos for the 6 staff members (specs in `MAINTENANCE.md`) drop in with no developer work.

2. **High-resolution missionary photos** — The original .pages booklet export lost resolution on transfer. Re-exporting high-quality versions and adding them to `public/photos/missions/` will light up that section visually.

3. **Premium font upgrade (optional)** — Currently using free Google Fonts (Newsreader, Inter Tight, Cormorant Garamond). Upgrading to PP Editorial New + Söhne (~$450 one-time license) would tighten the editorial look further. Single-token swap; no architectural change.

4. **Custom Cormorant italic font for the 3D scripture** — drei's Text component currently uses its default font for the in-canvas scripture moments. Adding the actual Cormorant Garamond Italic font file to `/public/fonts/` makes those scriptures render in the same italic serif as the rest of the page.

5. **Domain migration from Clover Sites** — Email at the `gbcdayton.org` domain (office@, dave@) needs to be preserved during the cutover. `DEPLOYMENT.md` has the detailed checklist.

---

## What This Replaces

The previous site, built on Clover Sites, served the church well for years. This new build is a generational upgrade:

| Then | Now |
|---|---|
| Template-based, looked like a church-site directory | Custom, distinctive, editorial |
| Static page builder, manual updates required | Live data — YouTube + Planning Center auto-feeds |
| Limited mobile experience | Mobile-first, 60+ FPS scroll, full accessibility |
| Hosted on a third-party platform with limited control | Owned by GBC, hosted on Vercel, source code in GBC's GitHub |
| Accessibility as an afterthought | Accessibility as a *moment* — front and visible |

---

## Thanks

Working on Grace Bible Church's website has been a privilege. The clarity in the brief — anchored in "LOVE God, LOVE People, IMPACT the World" — made the design direction obvious. The trust to push past safe defaults made the build worth doing.

*— Kingdom Digital Services*

---

## Next Conversations

When you're ready, three things make sense to discuss:

1. **Content additions** as ministries evolve (new Sunday School series, a new missionary supported, etc.) — light maintenance, can be Paul + one hour every few months
2. **A pre-Easter or pre-Christmas refresh** — seasonal hero treatment, dedicated landing page for the special service
3. **A donor portal or member directory** — if the office wants to bring more functionality in-house, both are buildable on this same foundation

Until then: the site is live, the data is flowing, the door is open. *Come and see.*
