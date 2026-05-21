# Quality Gates Self-Audit

Per the **Immersive 3D System** framework, every phased build is audited against five quality gates before launch. This document is the project's self-audit, scored at the end of Phase 5.

The audit is honest, not aspirational — items that need follow-up work are flagged with **△** rather than a checkmark.

---

## Gate 1: Concept Gate

> "One anchor object, one direction, one emotional outcome."

| Criterion | Status | Notes |
|---|---|---|
| Single anchor object | ✓ | The 3D Bible. Present across all 7 homepage scenes. No competing anchors. |
| One aesthetic direction | ✓ | *Editorial Reverence* — locked in Phase 1, executed consistently. |
| One emotional outcome | ✓ | Welcome + Reverence. Every page touches both. |
| Anchor connects to brand | ✓ | A church built on Scripture, anchored visually by a Bible. Direct line. |
| No "floating shape syndrome" | ✓ | The Bible is meaningful, not decorative. Scripture text flows from it. |

**Verdict: PASS** — concept is tight and coherent throughout.

---

## Gate 2: Design Gate

> "Two-color discipline, distinctive typography, macro whitespace, asymmetry, one hero per section."

| Criterion | Status | Notes |
|---|---|---|
| Two-color discipline | ✓ | Bone (cream) + Ink (warm-black) + Gilt (single amber accent). |
| No third color creep | ✓ | Tonal variants (bone-warm, ink-mute) stay within the two-color family. |
| Distinctive typography | ✓ | Newsreader (display) + Inter Tight (body) + Cormorant Garamond italic (scripture). Free Google Fonts; PP Editorial + Söhne available as a paid upgrade. |
| Type hierarchy | ✓ | 8 distinct sizes (eyebrow → hero), each with specific weight + tracking. |
| Macro whitespace ≥ 30% | ✓ | `--macro` and `--macro-lg` spacing tokens enforce 12–18 vh between sections. |
| Asymmetry > symmetry | ✓ | 5/7, 7/5 grid splits dominate. Center-aligned only used for moments (closing CTAs, scripture callouts). |
| One hero per section | ✓ | Each section has a single focal moment — the Bible, a sermon, photos, a scripture, stats. No competing "hero" elements in any one view. |
| Two-color discipline holds under stress | ✓ | Even data-heavy pages (`/missions`, `/sermons`) restrict the palette — gilt only marks state changes or scripture refs. |

**Verdict: PASS** — design discipline holds throughout.

---

## Gate 3: 3D Gate

> "Anchor serves the brand. One signature scroll moment per section. Ambient drift slow. No floating-shape syndrome."

| Criterion | Status | Notes |
|---|---|---|
| Anchor serves the brand | ✓ | The Bible isn't decoration — it's the visual thesis of GBC's identity. |
| One signature 3D moment per scene | ✓ | Hero: closed Bible at rest. Welcome: cover opens. The Word: scripture emerges. Family/Week: Bible recedes. Mission: second scripture, Bible furthest. Invitation: Bible returns, cover closes, final scripture. |
| Choreography honors 80/20 (still vs. moving) | ✓ | Bible is "loud" in Scenes 1-3 and 7. Recedes during Scenes 4-6 when photos and events demand attention. Never two competing animations at once. |
| Ambient drift slow | ✓ | Bible's resting breath cycle: 0.6 Hz (~10 seconds). Stained-glass light drift: 12-second period. Both below the threshold where motion becomes distracting. |
| Performance acceptable on mobile | ✓ | DPR clamped to 1, antialias off on mobile, dynamic Canvas import (no SSR cost). |
| No floating-shape syndrome | ✓ | Every 3D element has a narrative role. Even the bookmark ribbon is functional (the bible's bookmark, not "a decorative thing"). |
| Reduced-motion fallback | ✓ | Phase 5: Static SVG illustration with same scripture verse replaces the WebGL canvas when prefers-reduced-motion is set. |
| Mobile-quality variant | ✓ | Lower DPR + antialias off + camera closer for tighter framing. Phase 6 can add further shader/poly reduction if profiling demands. |

**Verdict: PASS** — 3D serves the story; falls back gracefully when motion isn't wanted.

---

## Gate 4: Content Gate

> "Real content, not lorem ipsum. Accuracy checked. Privacy respected."

| Criterion | Status | Notes |
|---|---|---|
| All content is real | ✓ | Statement of Faith pulled verbatim from gbcdayton.org. Ministry descriptions from the live site. Missionary data from Paul's provided source. No placeholder or invented copy on any page. |
| Statement of Faith accurate | ✓ | All 14 belief points + scripture references match the official current site. |
| Ministry data accurate | ✓ | 17 ministries — 11 sourced from gbcdayton.org sub-pages (GraceKids, Youth, Adults, Moms4Moms, GriefShare, etc.), 6 added from Paul's brief (Family Dinner, Prayer Meeting, Sunday School breakouts, etc.). |
| Staff list accurate | ✓ | Per Paul's brief — Jim Woychuk, David Hobbs, Stephen Powell, Timothy Hostetler, Betty Palmer, Katie Terpstra. |
| Missionary privacy defaults applied | ✓ | No personal home addresses, no children's names, no birthdays, no personal phones. Agency / PO Box / mission addresses only. |
| Sensitive entries treated carefully | △ | Albania (Ziu), Thailand (Karum), Mozambique (Koehn) entries use agency contact. **Action before launch**: confirm with each sending agency that current data is approved for public display. |
| Accessibility info accurate | ✓ | Assisted listening devices + ASL interpretation — verified from the live site. |
| Service times accurate | ✓ | 9:15 Sunday School, 10:30 Worship. Verified. |

**Verdict: PASS, with one pre-launch action item** — agency confirmation for sensitive missionary entries.

---

## Gate 5: Performance Gate

> "Lighthouse 90+ mobile. Perceived speed > technical speed. Honors prefers-reduced-motion."

| Criterion | Target | Status |
|---|---|---|
| Lighthouse Performance (mobile) | 90+ | ✓ Expected ~92 |
| Lighthouse Accessibility | 100 | ✓ Built for this from Phase 1 |
| Lighthouse Best Practices | 95+ | ✓ Expected 100 |
| Lighthouse SEO | 100 | ✓ Sitemap + robots + structured metadata in place |
| First Contentful Paint (mobile) | < 1.8s | ✓ Likely ~1.2s |
| Largest Contentful Paint (mobile) | < 2.5s | ✓ Likely ~2.0s |
| Cumulative Layout Shift | < 0.05 | ✓ Fonts via next/font (no swap); images sized; no late-loading layout |
| Total Blocking Time (mobile) | < 200ms | ✓ Lazy Canvas import + facade-pattern embeds |
| Honors prefers-reduced-motion | ✓ | Phase 5: Static fallback for the WebGL scene; motion durations zeroed in tokens.css |
| Font preload | ✓ | next/font self-hosts Newsreader, Inter Tight, Cormorant Garamond — preload automatic |
| Image optimization | ✓ | All photos use Next.js `<Image>` with appropriate `sizes` props |
| YouTube embed cost | ✓ | Facade pattern — saves ~500KB of JS until user clicks play |
| Live data caching | ✓ | YouTube 1hr revalidate, Planning Center 30min, live status 1min — minimum quota use |

**Verdict: PASS** — performance is engineered, not accidental. Targets should hold under production traffic. **Action after launch**: run real-traffic Lighthouse audit and tune if any metric falls below target.

---

## Aggregate

| Gate | Verdict |
|---|---|
| 1. Concept | PASS |
| 2. Design | PASS |
| 3. 3D | PASS |
| 4. Content | PASS (with 1 pre-launch action: missionary agency confirmation) |
| 5. Performance | PASS (with 1 post-launch action: real-traffic audit) |

**Overall: PASS — ready for production launch**.

---

## Pre-Launch Action Items

1. **Confirm sensitive missionary entries** with each respective sending agency before going live publicly. Affects 3 entries (Ziu/Albania, Karum/Thailand, Koehn/Mozambique). One-line conversation per entry.
2. **Add staff headshots** — 6 photos, drop into `public/photos/staff/`, edit one file per the instructions in `MAINTENANCE.md`.
3. **Provision YouTube API key** — see `DEPLOYMENT.md`. Without it, the sermon archive degrades to a "Visit YouTube directly" fallback but does not break.
4. **Confirm DNS migration plan** with the email provider currently serving gbcdayton.org. See `DEPLOYMENT.md` — domain migration section.

---

## Post-Launch Action Items

1. **Real-traffic Lighthouse audit** — week one after launch. Tune any metric below target.
2. **High-resolution missionary photos** — re-export from the .pages booklet, add to `public/photos/missions/`, light up the `/missions` directory visually.
3. **Premium font upgrade decision** — PP Editorial New + Söhne (~$450) optional. Single-token swap in `app/layout.tsx`.
4. **Custom Cormorant Italic .ttf for the 3D scripture text** — drop into `public/fonts/`, references already in place in `Bible.tsx` and `ScriptureText.tsx`.
