# Deployment Guide

This site is deployed on **Vercel** with the custom domain **gbcdayton.org**. This guide covers initial deployment, environment configuration, and ongoing release management.

---

## Initial Deployment

### 1. Push the Repository to GitHub

```bash
cd grace-bible-church
git init
git add .
git commit -m "Initial commit: production-ready site"
git branch -M main
git remote add origin https://github.com/[your-username]/grace-bible-church.git
git push -u origin main
```

### 2. Connect to Vercel

1. Log in to [vercel.com](https://vercel.com) (free tier works — paid tier optional for analytics)
2. Click **Add New → Project**
3. Import the `grace-bible-church` repository
4. Vercel auto-detects Next.js — no framework configuration needed
5. **Do not click Deploy yet** — first add the environment variables (next step)

### 3. Configure Environment Variables

In the Vercel project's **Settings → Environment Variables**, add the following.

#### Required for production

| Name | Value | Notes |
|---|---|---|
| `YOUTUBE_API_KEY` | *Provisioned via Google Cloud Console* | See "Provisioning the YouTube API Key" below. |
| `YOUTUBE_CHANNEL_ID` | `UCLtcNDdjDaSVqI-UJ9AF4KA` | The GBC YouTube channel ID. |
| `PLANNING_CENTER_ICAL_URL` | *The webcal:// URL from Planning Center* | Already locked in `.env.example`. |
| `CHURCH_CENTER_GIVING_URL` | `https://gracebibledayton.churchcenter.com/unproxy/giving` | The Church Center giving page. |
| `NEXT_PUBLIC_SITE_URL` | `https://gbcdayton.org` | Used by sitemap.xml and OG image generation. |

Set each variable's **Environment** to `Production`, `Preview`, and `Development`.

### 4. Deploy

Click **Deploy**. Vercel builds and publishes the site on a `*.vercel.app` URL. The first deploy takes 2–4 minutes.

### 5. Connect the Custom Domain

1. In Vercel: **Settings → Domains → Add → `gbcdayton.org`**
2. Vercel shows DNS records to configure at your registrar (currently Clover Sites — they'll need to remove their own setup first)
3. Add the A record (or CNAME) pointed at Vercel's IP/host
4. Wait 5–60 minutes for DNS propagation
5. Vercel auto-provisions an SSL certificate via Let's Encrypt

---

## Provisioning the YouTube API Key

This is required for the sermon archive (`/sermons`) and the auto-detect live page (`/live`) to function. Without it, both pages render graceful fallbacks linking to YouTube directly.

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project — name it `gbc-website` (or use an existing one)
3. Enable the **YouTube Data API v3**:
   - Navigation menu → **APIs & Services → Library**
   - Search for "YouTube Data API v3" → Enable
4. Create an API key:
   - **APIs & Services → Credentials → Create Credentials → API key**
   - Copy the generated key
5. Restrict the key (recommended for security):
   - Click the new key to edit
   - **Application restrictions** → HTTP referrers — add `https://gbcdayton.org/*` and `https://*.vercel.app/*`
   - **API restrictions** → Restrict key → Select YouTube Data API v3 only
6. Paste the key into Vercel as `YOUTUBE_API_KEY`
7. Trigger a redeploy (push any commit, or use Vercel's "Redeploy" button)

**Quota note**: YouTube Data API v3 gives 10,000 units/day free. The site uses ~1,500 units/day at expected traffic — well under the limit.

---

## Ongoing Deployments

Every push to `main` auto-deploys to production within ~60 seconds. Workflow:

```bash
# Edit content or code
git add .
git commit -m "Update sermon series content"
git push
# → Vercel builds + deploys automatically
```

**Preview deploys**: every pull request gets a unique preview URL — useful for staging changes before they hit production.

---

## Rollback

If a deploy breaks something:

1. Vercel dashboard → **Deployments**
2. Find the last good deploy
3. Click **⋯ → Promote to Production**

The site reverts in seconds. Fix the issue locally, push again to redeploy.

---

## Performance Targets (Lighthouse)

The site is designed to hit:

- **Performance**: 90+ on mobile, 95+ on desktop
- **Accessibility**: 100
- **Best Practices**: 95+
- **SEO**: 100

Run audits via Chrome DevTools → Lighthouse, or use the Vercel Speed Insights integration (paid tier).

---

## Domain Migration from Clover Sites

The current site is hosted by Clover Sites at `gbcdayton.org`. To migrate:

1. **Before pointing the domain to Vercel**, document any forwarding rules, MX records (for email), or subdomain delegations that need to be preserved
2. Email is presumably handled via the `office@gbcdayton.org` and `dave@gbcdayton.org` aliases — check whether these are at the domain registrar level or with a separate mail provider (e.g., Google Workspace). **Do NOT change DNS records that affect mail.**
3. Point the A record / CNAME for the apex domain (`gbcdayton.org`) to Vercel
4. Confirm the new site renders correctly before notifying the congregation
5. Cancel Clover Sites once you've verified email continues working and the new site is fully functional

---

## Backup & Disaster Recovery

- **Source code**: backed up at GitHub (the canonical source)
- **Content** (markdown + TypeScript data files): same — lives in the repo
- **YouTube sermon archive**: lives on YouTube itself; site just queries the API
- **Planning Center events**: live on Planning Center; site queries the iCal feed
- **Photos**: in the repo under `/public/`

Practical effect: the site is mostly stateless. A catastrophic Vercel failure means a 10-minute redeploy elsewhere (Netlify, Cloudflare Pages, even AWS Amplify) with the same env vars.
