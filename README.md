# Grace Bible Church — Website

Production immersive website for Grace Bible Church (Dayton, TN). Built on the Immersive 3D System.

## Stack

- **Next.js 14** (App Router, RSC where it makes sense)
- **React Three Fiber** + **drei** + **Three.js** for the 3D Bible anchor and scripture-text moments
- **Lenis** for smooth scroll
- **GSAP + ScrollTrigger** for scroll-driven choreography
- **Tailwind CSS** with custom design tokens mapped to CSS variables
- **MDX / Markdown** for all content (no CMS — Paul edits files, pushes to Git, Vercel auto-deploys)
- **node-ical** for parsing the Planning Center iCal feed server-side
- **YouTube Data API v3** for sermon archive + live-stream detection

## Setup

```bash
npm install
cp .env.example .env.local
# Fill in YOUTUBE_API_KEY in .env.local
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build && npm run start
```

## Architecture

- `app/` — file-based routes (17 routes total)
- `components/sections/` — homepage scenes (Hero, Welcome, TheWord, etc.)
- `components/three/` — R3F scenes and 3D primitives
- `components/layout/` — Nav, Footer, AccessibilityNote
- `content/` — all editable content as Markdown / MDX files
  - `content/pages/*` — single-page content (visit, beliefs, etc.)
  - `content/ministries/*` — one file per ministry
  - `content/grace-groups/` — Grace Groups page content
  - `content/missionaries/` — missionary directory source
  - `content/photos/` — all imagery organized by section
- `lib/` — utility modules (gsap, lenis, content loader, API clients)
- `hooks/` — shared React hooks
- `styles/tokens.css` — the design token system (--bone / --ink / --gilt + typography)

## Design Tokens

The site uses **two dominant colors + one accent** by design discipline:

| Token | Hex | Use |
|---|---|---|
| `--bone` | `#F4ECDC` | Warm cream surface — default background |
| `--ink` | `#1A1410` | Deep warm-black — text and structure |
| `--gilt` | `#C8964A` | Stained-glass amber — the single accent (CTAs, hero detail, scripture reveals) |

Typography pair: **Newsreader** (display serif) + **Inter Tight** (body sans) + **Cormorant Garamond Italic** (scripture callouts). All free via Google Fonts; can be upgraded to **PP Editorial New** + **Söhne** post-launch with a single token swap.

See `grace-bible-church-brief.md` (in project root) for the full design system documentation.

## Editing Content

All content lives in `/content` as Markdown / MDX files. To edit:

1. Open the file in any editor
2. Change the content
3. Commit to Git (`git add . && git commit -m "..."`)
4. Push to main (`git push`)
5. Vercel auto-deploys within ~60 seconds

Full editing instructions ship in `MAINTENANCE.md` (added in Phase 5).

## Deployment

Vercel + custom domain `gbcdayton.org`. See `DEPLOYMENT.md` (added in Phase 5) for the full launch checklist.
