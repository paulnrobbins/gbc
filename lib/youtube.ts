/**
 * YouTube Data API v3 client.
 * Server-side only — uses YOUTUBE_API_KEY which must never reach the client bundle.
 *
 * Caching strategy (Next.js fetch revalidate):
 *  - Latest sermons:  1 hour (rarely changes mid-day)
 *  - Live status:     1 minute (needs to detect "we're live" reasonably quickly)
 *
 * Quota considerations: YouTube Data API gives 10,000 units/day by default.
 * Each search.list call costs 100 units. At 1 sermon-fetch/hour and 1 live-check/min,
 * we consume: 24 + 1440 = 1464 units/day. Well under the 10k limit.
 */

import type { Sermon, LiveStatus } from '@/types';

const API_BASE = 'https://www.googleapis.com/youtube/v3';

interface YouTubeSearchItem {
  id: { videoId: string };
  snippet: {
    title: string;
    description: string;
    publishedAt: string;
    thumbnails: {
      default?: { url: string };
      medium?: { url: string };
      high?: { url: string };
      standard?: { url: string };
      maxres?: { url: string };
    };
  };
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function toSermon(item: YouTubeSearchItem): Sermon {
  const id = item.id.videoId;
  const thumb =
    item.snippet.thumbnails.maxres?.url ||
    item.snippet.thumbnails.standard?.url ||
    item.snippet.thumbnails.high?.url ||
    item.snippet.thumbnails.medium?.url ||
    item.snippet.thumbnails.default?.url ||
    '';
  return {
    id,
    videoId: id,
    title: decodeEntities(item.snippet.title),
    description: decodeEntities(item.snippet.description),
    publishedAt: item.snippet.publishedAt,
    thumbnail: thumb,
    url: `https://www.youtube.com/watch?v=${id}`,
  };
}

/**
 * Fetch the latest videos from the GBC channel.
 * Returns an empty array if the API key isn't configured or the call fails —
 * UI must handle the empty state gracefully (every consumer should).
 */
export async function getLatestSermons(count = 12): Promise<Sermon[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;

  if (!apiKey || !channelId) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[youtube] YOUTUBE_API_KEY or YOUTUBE_CHANNEL_ID not set — returning []');
    }
    return [];
  }

  const url =
    `${API_BASE}/search` +
    `?part=snippet` +
    `&channelId=${channelId}` +
    `&maxResults=${Math.min(50, Math.max(1, count))}` +
    `&order=date` +
    `&type=video` +
    `&key=${apiKey}`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) {
      console.error('[youtube] search.list failed:', res.status, res.statusText);
      return [];
    }
    const data = await res.json();
    return (data.items || []).map(toSermon);
  } catch (err) {
    console.error('[youtube] fetch error:', err);
    return [];
  }
}

/**
 * Convenience: fetch only the most recent sermon.
 * Used by the homepage TheWord scene.
 */
export async function getLatestSermon(): Promise<Sermon | null> {
  const sermons = await getLatestSermons(1);
  return sermons[0] ?? null;
}

/**
 * Check whether the GBC channel is currently live-streaming.
 * Returns { isLive: false } if not live or if the call fails.
 *
 * Cached at 60s — fresh enough that "we just went live" updates within a minute,
 * cheap enough to call on every /live page request without burning quota.
 */
export async function getLiveStatus(): Promise<LiveStatus> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;
  if (!apiKey || !channelId) return { isLive: false };

  const url =
    `${API_BASE}/search` +
    `?part=snippet` +
    `&channelId=${channelId}` +
    `&eventType=live` +
    `&type=video` +
    `&key=${apiKey}`;

  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return { isLive: false };
    const data = await res.json();
    const live = data.items?.[0];
    if (!live) return { isLive: false };
    return {
      isLive: true,
      videoId: live.id.videoId,
      title: decodeEntities(live.snippet.title),
      startedAt: live.snippet.publishedAt,
    };
  } catch (err) {
    console.error('[youtube] live check error:', err);
    return { isLive: false };
  }
}

/**
 * Helper: derive a YouTube embed URL for a given video ID.
 * Configured with no related videos at end + no branding for a cleaner embed.
 */
export function getEmbedUrl(videoId: string, autoplay = false): string {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    color: 'white',
    ...(autoplay && { autoplay: '1', mute: '1' }),
  });
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}
