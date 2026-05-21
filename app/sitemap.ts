import type { MetadataRoute } from 'next';
import { ministries } from '@/content/ministries';

/**
 * Sitemap generator — Next.js auto-renders this to /sitemap.xml at build.
 *
 * Includes:
 *  - All 17 static routes
 *  - The 17 dynamic /ministries/[slug] detail pages
 *
 * Phase 6 / production: when /sermons/[id] detail pages exist, add them here too
 * (would require fetching the YouTube archive at build time).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gbcdayton.org';
  const now = new Date();

  // Static routes with their priority + change frequency hints
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/visit`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/live`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/sermons`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/calendar`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/ministries`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/grace-groups`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/missions`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/next-steps`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/about/beliefs`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/about/leadership`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/about/mission`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/about/values`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/give`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/accessibility`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
  ];

  // Dynamic ministry detail routes
  const ministryRoutes: MetadataRoute.Sitemap = ministries.map((m) => ({
    url: `${base}/ministries/${m.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...ministryRoutes];
}
