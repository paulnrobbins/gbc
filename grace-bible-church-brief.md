# Grace Bible Church — Phase 1 Brief
*Canonical reference for the build. All subsequent phases inherit these decisions.*

---

## Project Metadata

| Field | Value |
|---|---|
| **Project name** | Grace Bible Church (gbc-dayton) |
| **Current URL** | gbcdayton.org (Clover Sites template) |
| **Target stack** | Next.js 14 (App Router) + React Three Fiber + Lenis + GSAP/ScrollTrigger + Tailwind |
| **Deployment** | **Self-Deploy by Paul** (Paul manages the site himself — accounts under his Kingdom Digital Services umbrella) |
| **CMS** | **No CMS — content lives in markdown files in the repo** (Mode 2 from system doc). Paul edits in code, pushes to GitHub, Vercel auto-redeploys. Faster build, zero recurring CMS overhead. Decap CMS can be layered on later if GBC ever wants to take over editing. |
| **Calendar source** | Planning Center iCal feed: `webcal://calendar.planningcenteronline.com/icals/eJxj4ajmsGLLz2Se6M1oxZVanF9QAhIozWROVOO3Ysv2VOJIzMlhs2JzDbFiLyvxVBIsKE3KyUyOL8nMTS1ms-YMseIuSCxKzC2uZgAA7LEU8A==65de98ba9be86a1ab5d608b33662e890a1a4add2` |
| **Donation link** | Church Center external URL: `https://gracebibledayton.churchcenter.com/unproxy/giving` |
| **Mobile traffic** | 65–75% (confirmed) — mobile-first design |
| **Build scope** | Production-ready build (not prototype) |
| **Sacred cows** | The `gbc` black-circle logo stays as-is; tagline "LOVE God, LOVE People, IMPACT the World" stays |
| **Build mode** | Phased (4–5 phases) |
| **Mode** | Remake/Replace (with substantial new content) |
| **Target audience** | Primary: visitors feeling out the church's vibe. Secondary: current congregants using the site as a resource. |
| **YouTube channel ID** | `UCLtcNDdjDaSVqI-UJ9AF4KA` |
| **Service times** | Sunday 9:15–10:15am Sunday School (all ages); 10:30am Worship Service |
| **Address** | 2809 Old Washington Hwy, Dayton, TN 37321 |
| **Phone** | 423-775-5460 |
| **Office email** | office@gbcdayton.org |
| **Tagline** | "LOVE God, LOVE People, IMPACT the World" |

---

## Vision (from Discovery Batch 1)

- **The feeling**: Welcome + Reverence
- **The audience**: A visitor scanning to feel out the vibe of the church, AND a current congregant using the site as a weekly resource
- **The personality**: Steady. Scholarly. Gracious.
- **Bold dial**: Push the envelope (mode: Creative Freedom Mode — Paul defers benchmarks to me)

**The creative tension to honor**: "Scholarly + push-the-envelope" is the most interesting brief. The wrong reading is "loud, energetic, flashy." The right reading is *deeply considered, editorially crafted, with one bold 3D moment that earns its place*. The push is in **how** the central element is rendered — not in **how many** effects there are.

---

## The Concept (Committed)

### Anchor Object: "The Living Page"

A 3D Bible — closed at rest in the hero. As the user scrolls, the cover opens and pages turn in sequence; each page-turn triggers a section transition. At each section, **scripture text emerges from the page in 3D space** — rising, hovering, dissolving as the user continues — becoming the visual frame for that section's content. The Bible never leaves the scene; it is the persistent anchor for the entire homepage. At the bottom, the Bible closes.

**Why this anchor:**
- Literal to the brand (*Grace Bible Church*; the first core value is *Teach the Word*)
- Push-envelope: no church website in the category renders scripture as continuous-scroll 3D type. This is differentiating without abandoning reverence.
- Scholarly: editorial framing of scripture is considered, not flashy. The motion is slow, the typography is precise.
- Reverent: pages turn gradually; light is warm; nothing aggressive.
- Gracious: the welcome reveal is gentle — the book opens *to* the visitor.

**What it does NOT do:**
- No particles swarming around the Bible
- No glitch effects on the scripture text
- No aggressive zoom on the cover
- No animated lighting flares
- The Bible is the *only* place 3D is loud. Everything else is still or slow ambient drift.

### Aesthetic Direction: "Editorial Reverence"

Cinematic. Editorial typography. Warm cream + ink + amber-gold. Photos treated with unifying golden warmth (matches the warm-amber color grade already in your photographer's existing work). One bold 3D moment (the Bible + Scripture). Everything else exercises restraint.

Reference energy (not copy): the editorial weight of a fine theological journal married to the scroll choreography of an award-winning brand site (Lando Norris-tier restraint, applied to the warmth of a small-town church).

### Color Lock

| Role | Token | Hex | Notes |
|---|---|---|---|
| Primary surface (light) | `--bone` | `#F4ECDC` | Warm cream. Matches the natural church light in your photos. Default background. |
| Primary ink | `--ink` | `#1A1410` | Deep warm-black for text and structural elements. Slightly warmer than pure black — evokes ink on a page. Used for dark sections (hero, mission, footer). |
| Accent | `--gilt` | `#C8964A` | Stained-glass amber/gold. The ONE high-energy accent. Used for: scripture text reveals, primary CTAs, interactive states, hero accents. Never used decoratively. |

Total: 2 dominant colors + 1 accent. Strict two-color discipline.

Together these read as an old leather-bound Bible with gold leaf — exactly the metaphor.

### Type Pair

**Recommended (premium path, ~$450 one-time licensing):**
- **Display**: PP Editorial New (Pangram Pangram Foundry). Editorial gravitas, multiple weights, distinctive. Used by current Awwwards-tier sites.
- **Body**: Söhne (Klim Type Foundry). Premium technical sans. Refined, readable.
- **Scripture (italic, used sparingly for callouts)**: Tiempos Text Italic.

**Free fallback (build with these; upgrade at launch if desired):**
- **Display**: Newsreader (Google Fonts). Designed for editorial use; has gravitas; free.
- **Body**: Inter Tight (Google Fonts). Modern, technical, readable; free.
- **Scripture (italic)**: Cormorant Garamond Italic (Google Fonts). Classic editorial italic; free.

Build phases 2–5 use the **free fallback**. Upgrade to premium fonts is a single-token-swap at any time post-launch.

### Watching For (Primary Failure Mode)

**Effect Stacking.** With this much warmth, this much narrative ambition, and a "scholarly + push-envelope" brief, the temptation will be to over-decorate every section. Hard rule: only the Bible + scripture text are allowed to carry visible motion. Everything else is **still** or **slow ambient drift** (light shift, dust motes barely visible, slow parallax — never more than 20% of the screen in motion at any time).

Secondary watchout: **Mobile afterthought.** The audience skews multi-generational including older members (visible in your photos). Mobile reduced-quality variant is required, not optional. Lighthouse mobile target: ≥ 80.

---

## Scroll Score — Homepage (7 Scenes)

| # | Scene | 3D state | Content state | Motion state | User goal |
|---|---|---|---|---|---|
| 1 | **Open** | Bible closed, golden-warm spotlight, centered | Hero: large editorial display type "Grace Bible Church"; service times below; one CTA "Plan a Visit" | Slow ambient: light shifts as if morning sun through stained glass | Feel reverence immediately |
| 2 | **Welcome** | Bible cover opens (1.2s page-turn animation triggered by scroll progress) | "You are welcome here" — pulled from the actual sign outside. Subhead intro. | Type fades in line-by-line as page completes opening | Feel welcomed |
| 3 | **The Word** | First page-turn; scripture text rises off the page as floating 3D type, hovers, dissolves | Current sermon series + YouTube embed of latest sermon (Billboard photo pattern, warm grain overlay). Scripture: this week's primary verse. | Scripture text: 3D float-up | See what's being taught |
| 4 | **The Family** | Second page-turn; subtle camera drift | Three photos from the asset set (Billboard pattern, warm grain) — one congregation, one kids, one worship. Captioned with three of the four Core Values: *Teach the Word*, *Care for each other*, *Worship the Lord*. | Photos slide in from edges; ambient drift | See the community |
| 5 | **The Week** | Third page-turn | Upcoming events from Planning Center API — 3 nearest events as glassy 3D cards | Cards stack and rotate slightly on scroll | See what's happening; CTA: "Full calendar" |
| 6 | **The Mission** | Fourth page-turn; subtle world map in background (Layer 3 ambient — never competes) | "We send people. Here's where they are." Featured missionary count + Core Value: *Share the Gospel*. CTA: "Our missionaries." | World map slowly rotates; no UI movement | See the global reach |
| 7 | **The Invitation** | Bible closes (reverse of opening animation); bookmark ribbon settles | "Come and see." Service times. Address with embedded map. **Accessibility note** ("Assisted listening devices and ASL interpretation available every service"). Connection card CTA. Footer. | Final close animation | Take next step |

7 scenes from top to bottom. Bible state and page-turns are the spine of the entire scroll.

---

## Site Architecture

| Route | Purpose | Source of truth |
|---|---|---|
| `/` | 7-scene immersive homepage (per scroll score above) | Markdown content + Planning Center iCal + YouTube Data API |
| `/visit` | What to expect for first-time visitors | `content/pages/visit.mdx` |
| `/about/beliefs` | Statement of Faith (editorial scrollytell — see Better-Solution #2) | `content/pages/beliefs.mdx` |
| `/about/leadership` | Staff (6 people, circle-crop headshots, names + titles + emails only — no bios per Paul's direction) | `content/pages/leadership.mdx` |
| `/about/mission` | Vision/mission + elder-led governance narrative (no names) | `content/pages/mission.mdx` |
| `/about/values` | Four Core Values expanded | `content/pages/values.mdx` |
| `/ministries` | Filterable directory (Adult / Young Adult / Youth / Kids) | `content/ministries/*.mdx` |
| `/ministries/[slug]` | Each ministry detail page | `content/ministries/*.mdx` |
| `/grace-groups` | 5 group leader cards + "Contact Pastor Dave" CTA (no form per Paul) | `content/grace-groups/grace-groups-source.md` |
| `/calendar` | Planning Center iCal parsed and rendered in site's design system | iCal feed (see metadata) |
| `/sermons` | Sermon archive | YouTube Data API |
| `/live` | Livestream + auto-detect of live state | YouTube Data API (channel `UCLtcNDdjDaSVqI-UJ9AF4KA`) |
| `/missions` | Filterable missionary directory (23 entries — filter by region / agency / focus) | `content/missionaries/missionaries-source.md` |
| `/next-steps` | Connection card / volunteer / membership / give shortcuts | `content/pages/next-steps.mdx` |
| `/give` | External link / button to Church Center: `https://gracebibledayton.churchcenter.com/unproxy/giving` | external URL — single-button page |
| `/contact` | Office contact + map + accessibility note | hardcoded in `content/pages/contact.mdx` |
| `/accessibility` *(optional)* | Detailed accessibility info | hardcoded |

**Decisions baked in (updated this turn):**
- Markdown-driven (Mode 2 maintenance): all content lives in `/content` as `.mdx` or `.md` files; Paul edits files, pushes to GitHub, Vercel auto-redeploys
- `/give` is a single-button bounce to Church Center (no embed needed; external trusted destination)
- `/calendar` reads the iCal feed server-side and re-renders in the site's design system (so it looks like the rest of the site, not a Planning Center iframe)
- `/grace-groups` is a 5-card grid + single "Contact Pastor Dave" CTA (no form)
- `/about/leadership` shows 6 staff in circle-crop with names+titles+emails (no bios)

---

## Better-Solution Audit (Items Paul Should Confirm/Modify)

These are recommendations that improve on the original brief. Paul can accept, reject, or modify each before Phase 2 begins.

1. **The accessibility detail becomes a *moment*, not a footnote.** Current site has it as a parenthetical. On the new site it appears in Scene 7 with the same craft as everything else — one sentence treated as a quietly proud detail. It's a visual manifestation of "Care for each other" and a real differentiator in the church-site category. **Recommend: accept.**

2. **Statement of Faith → editorial scrollytell, not wall of text.** 14 numbered beliefs with scripture refs becomes a per-belief scroll moment: large display type for the belief; small editorial treatment for the scripture refs. Each belief is its own "page" in the scroll. Mobile: same structure, vertical. **Recommend: accept.**

3. **Ministries: one filterable directory page, not nested sub-pages.** With 13+ ministries across four categories, a long-scroll filterable directory with category chips is better UX than navigating into separate pages. Each ministry has a detail view that opens inline or as a route. **Recommend: accept.**

4. **Grace Groups: elevate the Fellowship Bible pattern.** Keep the card-grid-with-leader-photos structure. Add: unified warm-grain photo treatment, editorial typography, Planning Center People integration on the interest form so submissions auto-populate the church's PCO People list. **Recommend: accept.**

5. **Core Values: redesign the iconography.** The current Core Values graphic uses pink/blue/teal/lime — vivid and disconnected from the new palette. We rebuild the four values with custom line-icons in the Gilt accent, same four values, much more cohesive with the "Editorial Reverence" direction. **Recommend: accept; the original graphic file is a brand artifact, not a sacred-cow font.**

6. **Sermons via YouTube-as-CMS in Phase 1, Sanity sermon-metadata layer in Phase 2.** YouTube channel already contains every sermon. YouTube Data API pulls them. Display in archive grid. Later, when GBC wants series-grouping, scripture-tag search, sermon notes PDFs, transcripts — we add a Sanity layer where each sermon entry references its YouTube URL. **Recommend: accept; ships value faster with no church-staff overhead.**

7. **Planning Center is the single calendar source.** Don't duplicate events in Sanity. The `/calendar` page pulls directly from Planning Center via their API; the homepage's "The Week" section pulls the 3 nearest events from the same source. Staff edits one place; site updates everywhere. **Recommend: accept; confirm Planning Center setup details in Batch 2.**

---

## File Structure (Will Be Built in Phase 2)

```
grace-bible-church/
├── README.md
├── DEPLOYMENT.md
├── MAINTENANCE.md
├── CLIENT-HANDOFF.md
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── .env.example
├── app/
│   ├── layout.tsx
│   ├── page.tsx                       (7-scene homepage)
│   ├── globals.css
│   ├── visit/page.tsx
│   ├── about/
│   │   ├── beliefs/page.tsx          (scrollytell statement of faith)
│   │   ├── leadership/page.tsx
│   │   ├── mission/page.tsx
│   │   └── values/page.tsx
│   ├── ministries/
│   │   ├── page.tsx                  (filterable directory)
│   │   └── [slug]/page.tsx
│   ├── grace-groups/page.tsx
│   ├── calendar/page.tsx
│   ├── sermons/page.tsx
│   ├── live/page.tsx
│   ├── missions/page.tsx
│   ├── next-steps/page.tsx
│   ├── give/page.tsx
│   ├── contact/page.tsx
│   └── accessibility/page.tsx
├── components/
│   ├── sections/                     (homepage scenes)
│   │   ├── Hero.tsx
│   │   ├── Welcome.tsx
│   │   ├── TheWord.tsx
│   │   ├── TheFamily.tsx
│   │   ├── TheWeek.tsx
│   │   ├── TheMission.tsx
│   │   └── TheInvitation.tsx
│   ├── three/                        (R3F components)
│   │   ├── BibleScene.tsx            (the master anchor)
│   │   ├── Bible.tsx                 (the 3D Bible itself)
│   │   ├── ScriptureText.tsx         (3D floating scripture)
│   │   ├── StainedGlassLight.tsx     (ambient light shift)
│   │   └── WorldMap.tsx              (mission scene background)
│   ├── layout/
│   │   ├── Nav.tsx
│   │   ├── Footer.tsx
│   │   └── AccessibilityNote.tsx
│   └── ui/                           (cards, buttons, forms)
├── lib/
│   ├── gsap.ts                       (ScrollTrigger registration)
│   ├── lenis.ts                      (smooth scroll setup)
│   ├── planningCenter.ts             (PCO iCal feed parser — server-side)
│   ├── youtube.ts                    (YouTube Data API client)
│   ├── content.ts                    (MDX loader + frontmatter parser)
│   └── utils.ts
├── hooks/
│   ├── useScrollProgress.ts
│   ├── useReducedMotion.ts
│   ├── useYoutubeLive.ts
│   └── useResponsive.ts
├── styles/
│   └── tokens.css                    (--bone, --ink, --gilt + type scale)
├── types/
│   └── index.ts
├── content/                          (markdown content — Paul edits these)
│   ├── pages/                        (visit, beliefs, leadership, mission, values, next-steps, contact)
│   ├── ministries/                   (one .mdx per ministry)
│   ├── grace-groups/                 (grace-groups-source.md)
│   ├── missionaries/                 (missionaries-source.md or per-missionary .mdx files)
│   └── photos/                       (assets organized by section)
│       ├── church/                   (the 28 photographer photos)
│       ├── grace-groups/             (5 leader photos)
│       ├── missionaries/             (TBD — needs re-export)
│       └── staff/                    (TBD — circle-crop headshots)
├── public/
│   ├── fonts/
│   ├── og/
│   └── favicon/
└── (no sanity/ directory — content is markdown-driven)
```

---

## Content Inventory (What We Have / What We Need)

### Locked content (we have it):
- Statement of Faith (14 belief points with scripture refs) — pulled from current site
- Four Core Values + descriptions — from your uploaded graphic
- Full ministries text — Adult, Young Adult, Youth, Kids — from this conversation
- Staff names, titles, emails (6 people) — from this conversation
- Service times, address, phone, email, tagline — from current site
- 17 professional photos of church life
- Missionary surnames (10 families) — from .pages file metadata

### Received (since brief first written):
- ✓ **Missionary content** — 23 missionaries + AWANA leadership detail. Saved to `content/missionaries/missionaries-source.md`.
- ✓ **Grace Groups content** — 5 groups + leader photos. Saved to `content/grace-groups/`.
- ✓ **28 professional church photos** + 5 Grace Group leader photos
- ✓ **Planning Center iCal feed** and **Church Center donation URL** (in project metadata)
- ✓ **Self-Deploy confirmed** — Paul manages the site himself; markdown content files replace Sanity/CMS need
- ✓ **Sacred cows confirmed** — gbc logo + tagline stay; everything else open to redesign
- ✓ **Production-ready scope** + **65–75% mobile target** confirmed

### Explicitly NOT included (Paul's call):
- ❌ Staff bio paragraphs (page will list names + titles + emails only with circle-crop headshots; no bios)
- ❌ Elder / Deacon / Deaconess individual names (page will describe the elder-led governance structure narratively without listing names)

### Still needed (not blocking Phase 2 scaffolding):
- **Staff headshots** — circle-crop photos for the 6 staff members for the Leadership page (Jim Woychuk, David Hobbs, Stephen Powell, Timothy Hostetler, Betty Palmer, Katie Terpstra). Can use defaults / silhouette placeholders during build; needed before production launch.
- **High-resolution missionary photos** — the .pages export was low-resolution. Need re-exports for the `/missions` cards before Phase 4c.
- **Grace Groups photo mapping confirmation** — photos saved in the order listed (Buxton, Jones, Hostetler, Rose, Hartzell); Paul to verify or rename.

### Privacy & Public Visibility Flag (needs Paul's call)
The missionary content as delivered is a **printed booklet format** — assumes congregation-only distribution. A public website has different visibility implications. Specific items to confirm before publishing publicly:
- **Home street addresses** — most missionaries have their personal home address in the source. Standard practice on church-public missionary pages is to publish the **mission/agency address** OR a P.O. Box, NOT personal residences. Defaulting to: publish agency / P.O. Box / mission field address; suppress personal home addresses unless they're explicitly the "send mail here" address.
- **Children's full names + birthdays** — printed booklets often include these for prayer support. Public site recommendation: family names yes, but suppress specific birth dates and child names by default. *(Paul to confirm.)*
- **Sensitive-location missionaries** — Albania (Dionis & Jetmira Ziu, Muslim-majority context), Thailand anti-trafficking work (Joel & Amy Karum), Mozambique (Robert & Karis Koehn). Default: publish the mission/agency address rather than the field address. Use first names only for the security-sensitive ones if standard practice for their sending agency. *(Paul to confirm based on each agency's security protocol.)*
- **Personal phone numbers** — most have them. Standard church-public practice: omit personal phones; route contact through agency / church office. *(Paul to confirm.)*

I'll implement conservative defaults during Phase 4c (agency addresses, no children's birthdays, no personal phones) and Paul can override per-entry if the agency confirms it's fine. **This is a one-line conversation with each missionary or their sending agency at deployment time.**

### Coming from Paul later (mentioned, no rush):
- Additional photos
- Anything else missing

---

## Quality Gates Reference (Will Be Checked at Phase 5)

Per Part 5 of the system doc, the final build must pass:
- **Concept Gate**: One anchor (Bible), one direction (Editorial Reverence), one emotional outcome (Welcome + Reverence) ✓ locked
- **Design Gate**: 2-color discipline (Bone + Ink + Gilt accent), distinctive type (Newsreader + Inter Tight), macro whitespace ≥ 30%, asymmetry, one hero per section
- **3D Gate**: Bible serves the brand; no floating-shape syndrome; one signature scroll moment per section; ambient drift slow
- **Functional Gate**: Every original-site page has a home; Planning Center events work; YouTube live auto-detects; service times findable in ≤ 5 seconds
- **Performance Gate**: FCP < 2s mobile; Lighthouse ≥ 80 mobile / ≥ 90 desktop; GLB models < 2MB each; lazy-load 3D; reduced-motion fallback
- **Polish Gate**: Custom cursor on interactive zones; subtle grain on dark sections; one signature micro-interaction; favicon + OG image + 404 on-brand; no placeholder copy

---

## Deployment Plan (Confirmed at Phase 6)

**Path**: **Self-Deploy** (Paul manages the site personally under his Kingdom Digital Services umbrella).
- Domain `gbcdayton.org` is currently pointed at Clover Sites — needs DNS updated to point to new Vercel hosting at launch
- Vercel account: Paul's existing
- GitHub repo: under Paul's GitHub
- No Sanity / no CMS — all content is markdown files in the repo; Paul edits, pushes, Vercel auto-deploys
- Planning Center iCal feed: public URL (no API token needed for read-only event display)
- YouTube Data API key: Paul provisions in his Google Cloud account (server-side env var only)
- Donations: external link to Church Center URL — no payment infrastructure on this site
- **No `CLIENT-HANDOFF.md` needed** (since Paul is self-managing); `MAINTENANCE.md` still ships with detailed editing instructions in case Paul ever hands off later

**Estimated recurring cost**: ~$15/year (domain). Vercel + GitHub + Planning Center iCal + YouTube API all free at this scale. No Sanity subscription.

---

## Phased Build Plan

This is a **multi-page client site (Faith Baptist–tier)** in the system doc's complexity matrix → 4–5 phase build.

| Phase | Scope | Files produced (approx.) |
|---|---|---|
| **1 — Foundation** *(this brief)* | Audit, concept, scroll score, site architecture, content inventory, decisions locked | This brief file |
| **2 — Scaffolding & Design Tokens** | Project shell, Tailwind/CSS variables, font loading, Lenis+GSAP+R3F base, empty section placeholders, layout chrome (nav + footer), `lib/content.ts`, route shells | ~15–20 files |
| **3 — Hero + Anchor Object** | Bible 3D component, opening choreography, Scene 1 + Scene 2 (Open + Welcome), scripture-text reveal system, stained-glass light shift | ~6–8 files |
| **4a — Homepage Sections 3–7** | The Word + The Family + The Week + The Mission + The Invitation; Planning Center events fetcher; YouTube embed component | ~10 files |
| **4b — Subpages: Beliefs, Ministries, Grace Groups** | Scrollytell Statement of Faith; filterable ministries directory + detail; Grace Groups card grid + form | ~8 files |
| **4c — Subpages: Sermons, Live, Calendar, Missions, About** | YouTube-as-CMS sermon archive; live page with auto-detect; calendar page; missions page; leadership/mission/values | ~10 files |
| **5 — Polish, Mobile, Performance, Handoff** | Custom cursor, mobile reduced-quality variant, prefers-reduced-motion fallback, 404, loading state, OG images, Quality Gates run, README + DEPLOYMENT + MAINTENANCE + CLIENT-HANDOFF | ~8 files |

Estimated total: ~60 files. Phases 2 and 3 are the longest; phases 4a/4b/4c can each fit one response; phase 5 is broad but lighter.

---

## Resume Protocol

If a future conversation needs to resume this build, the resume prompt should reference:
- This brief file (`grace-bible-church-brief.md`)
- The system doc (`immersive-3d-system.md`)
- All project code files produced to date

Decisions in this brief are **locked**. Do not re-litigate the anchor object, color lock, type pair, or scroll score in subsequent phases unless Paul explicitly requests a change.

---

*End of Phase 1 Brief.*
