# Maintenance Guide

How to edit content, update photos, swap leaders, and keep the site fresh — without writing code.

This guide assumes you're comfortable with: opening files in a text editor, using Git basics (clone, edit, commit, push). If you're not — set aside an hour with a coding-comfortable friend the first time and you'll have it.

---

## Editing Workflow at a Glance

```
1. Edit the relevant file in any text editor
2. Save
3. git add . && git commit -m "What you changed"
4. git push
5. Vercel auto-deploys in ~60 seconds
6. Refresh gbcdayton.org — your change is live
```

That's the whole loop. Below are the specific files for each kind of change.

---

## Updating Beliefs (Statement of Faith)

**File**: `content/beliefs.ts`

Each belief is an entry in the `beliefs` array. To edit one, find it by number and change the relevant field:

```typescript
{
  number: 1,
  numeral: 'I',
  title: 'The Authority of Scripture',   // ← edit me
  body: 'That the Holy Bible...',         // ← edit me
  scriptures: ['Hebrews 4:12', ...],      // ← add/remove refs
},
```

To **add a belief**: copy an existing entry, paste at the right position, increment the `number`. Update the Roman `numeral` (I, II, III...). The `/about/beliefs` page renders them in order automatically.

---

## Updating Ministries

**File**: `content/ministries.ts`

Each ministry has its own entry. Fields are self-documenting — `title`, `meetingTime`, `location`, `ageRange`, `shortDescription`, `fullDescription`, etc.

To **add a new ministry**:
1. Pick a slug (URL-safe, lowercase-with-hyphens — e.g., `mens-mens-prayer`)
2. Copy a similar existing entry
3. Edit the fields
4. Make sure the `category` is one of: `kids`, `youth`, `young-adults`, `adults`, `care`

The `/ministries` directory and its detail pages update automatically. A new page at `/ministries/{your-slug}` is generated at build time.

To **remove a ministry**: delete the entry.

To **change which category a ministry belongs in**: change the `category` field. The filter chips update automatically.

---

## Updating Missionaries

**File**: `content/missionaries.ts`

Same pattern as ministries. Each missionary is an entry in the `missionaries` array.

**Important — Privacy defaults are already applied** per the conversation with each sending agency. The current data omits:
- Personal home addresses (only PO Boxes / agency / mission addresses appear)
- Children's specific names or birthdays
- Anniversaries
- Personal phone numbers

**If an agency confirms it's safe to publish more detail** for one of their missionaries, update the relevant fields in that one entry. For example, if Cru clears the Ziu family's full address for public display, replace the `family: '2 children'` field with `family: 'Iseo (b. 2019), Ohana (b. 2021)'` and add the `publicAddress` field.

**To add a new missionary**: copy an existing entry, change the fields, and add a `focus` array (these power the filter chips on `/missions`). Available focus tags are listed at the top of the file in the comment block.

---

## Updating Grace Groups

**File**: `app/grace-groups/page.tsx`

Grace Groups are still hard-coded in the page itself (5 groups; this scale didn't justify a separate data file). The `groups` array at the top of the file has each entry — leaders, meeting time, format, photo path, contact.

To **update a group leader**: change the relevant entry.

To **add a new group**: copy an entry, change the fields. Add the group's leader photo to `public/grace-groups/` as a `.png` file and reference its path in the `photo` field.

---

## Updating Staff

**File**: `app/about/leadership/page.tsx`

The `staff` array near the top has each staff member. Edit the fields:

```typescript
{ name: 'Jim Woychuk', title: 'Senior Pastor', email: 'jim@gbcdayton.org' },
```

To **add a real photo for someone**: drop the photo in `public/photos/staff/` as a `.jpg` or `.png`, then add `photo: '/photos/staff/jim-woychuk.jpg'` to the entry.

When a `photo` is present, the placeholder initials are replaced with the photo automatically. Recommended specs: 600×600px, circle-friendly composition (face centered), JPG at 85% quality.

---

## Updating Service Times or Address

These appear in multiple places. Search the codebase for `10:30` and `2809 Old Washington` to find all locations. Most relevant files:

- `components/layout/Footer.tsx`
- `components/sections/Hero.tsx`
- `components/sections/TheInvitation.tsx`
- `app/visit/page.tsx`
- `app/contact/page.tsx`
- `app/layout.tsx` (metadata.description)

Edit each occurrence. **One-day project**: move these into a single `content/site.ts` config file if service times change frequently. For now, the 4–5 locations are manageable.

---

## Updating Photos

All photos live under `public/`:
- `public/photos/church/` — congregational and ministry photos (used on `/`, `/visit`, etc.)
- `public/grace-groups/` — Grace Group leader headshots
- `public/photos/staff/` — staff headshots (when added)
- `public/photos/missions/` — missionary photos (when added, Phase 6)

To **replace a photo**: drop the new file with the same filename. The site picks it up automatically.

To **add new photos**: place them in the relevant folder, then update the referencing component (e.g., `components/sections/TheFamily.tsx`) to point at the new file.

**Recommended formats**:
- JPG for photos at 85% quality
- PNG for graphics with transparency
- Use Next.js `<Image>` component (already done throughout the site) for automatic optimization

---

## What's Live-Sourced (no editing needed)

These pull from external services and auto-update — you don't touch them:

| Section | Source | Refresh |
|---|---|---|
| Latest sermon on homepage | YouTube channel | every 1 hour |
| Sermon archive `/sermons` | YouTube channel | every 1 hour |
| Live status `/live` | YouTube channel | every 1 minute |
| Calendar events `/calendar` | Planning Center iCal | every 30 minutes |
| Upcoming events on homepage | Planning Center iCal | every 30 minutes |

To update sermons: upload to YouTube. The site picks them up within an hour.
To update calendar: edit in Planning Center. The site picks it up within 30 minutes.
To update giving: managed entirely through Church Center; the site just bounces users there.

---

## Common Tasks Cheat Sheet

| I want to... | Edit this file |
|---|---|
| Change a Sunday school class | `content/ministries.ts` (adult-sunday-school entry) |
| Add a new belief to the SoF | `content/beliefs.ts` |
| Update a missionary's prayer requests | `content/missionaries.ts` (their entry) |
| Replace a staff headshot | Drop into `public/photos/staff/`, update `app/about/leadership/page.tsx` |
| Change a service time | Search the codebase for `10:30`, edit each occurrence |
| Add a new Grace Group | `app/grace-groups/page.tsx` (groups array) |
| Update accessibility info | `components/layout/AccessibilityNote.tsx` + `app/accessibility/page.tsx` |
| Change the homepage tagline | `components/sections/Hero.tsx` |

---

## What NOT to Edit (Without a Developer)

- `app/page.tsx` (homepage composition)
- `components/three/*` (the 3D Bible scene)
- `lib/youtube.ts` and `lib/planningCenter.ts` (live data layer)
- `tailwind.config.ts` and `styles/tokens.css` (design system)
- Anything that imports from `@react-three/...`

If something in these areas needs to change, that's a developer conversation, not a content edit.

---

## When Things Go Wrong

1. **The site is showing yesterday's data**: refresh the page (cache); if persistent, wait the cache window (1hr for YouTube, 30min for calendar)
2. **The sermon archive is empty**: check that `YOUTUBE_API_KEY` is still valid in Vercel env vars; YouTube quotas can pause it temporarily but reset daily
3. **The calendar shows nothing**: Planning Center may have changed the iCal feed URL — verify in Planning Center and update `PLANNING_CENTER_ICAL_URL` env var
4. **The site is broken after a commit**: roll back via Vercel dashboard → Deployments → previous good deploy → Promote to Production
5. **You're not sure what broke**: contact the developer; preserve the broken state so they can diagnose

---

## Quarterly Maintenance Checklist

Once a quarter, take 30 minutes to:

- [ ] Review the staff list in `/about/leadership` — anyone new? Anyone left?
- [ ] Review missionaries on `/missions` — any new partners? Anyone returned? Prayer requests current?
- [ ] Review Grace Groups — group leaders or schedules changed?
- [ ] Check that YouTube sermons are appearing on `/sermons`
- [ ] Check that Planning Center events are appearing on `/calendar`
- [ ] Run a Lighthouse audit (Chrome DevTools → Lighthouse) — confirm 90+ scores
- [ ] Review the accessibility note copy — still accurate?
