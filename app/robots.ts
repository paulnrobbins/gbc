import type { MetadataRoute } from 'next';

/**
 * robots.txt generator. Allows all crawlers since this is a public-facing
 * church site, and points to the sitemap for discovery.
 */
export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gbcdayton.org';
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${base}/sitemap.xml`,
  };
}
