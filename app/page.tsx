import { ScrollScopeProvider } from '@/lib/scrollContext';
import { PersistentCanvas } from '@/components/three/PersistentCanvas';
import { Hero } from '@/components/sections/Hero';
import { Welcome } from '@/components/sections/Welcome';
import { TheWord } from '@/components/sections/TheWord';
import { TheFamily } from '@/components/sections/TheFamily';
import { TheWeek } from '@/components/sections/TheWeek';
import { TheMission } from '@/components/sections/TheMission';
import { TheInvitation } from '@/components/sections/TheInvitation';
import { getLatestSermon } from '@/lib/youtube';
import { getUpcomingEvents } from '@/lib/planningCenter';

/**
 * Homepage — 7-scene immersive scroll.
 *
 * Architecture (Phase 4a):
 *  - ScrollScopeProvider tracks scroll progress (0–1) through the entire active zone
 *  - PersistentCanvas wraps ALL 7 sections; Bible persists with choreographed
 *    visibility/scale through the scroll (see Bible.tsx for the per-scene phases)
 *  - Live data fetched server-side in this RSC and passed to scene components
 *
 * Data fetches are cached:
 *  - Latest sermon: 1hr revalidate
 *  - Upcoming events: 30min revalidate
 *
 * If the YouTube API key is missing or the iCal feed is unreachable, the helpers
 * return empty/null and the section components render their graceful fallbacks.
 */
export default async function HomePage() {
  // Server-side data fetch — runs at request time (cached per revalidate window)
  const [latestSermon, upcomingEvents] = await Promise.all([
    getLatestSermon(),
    getUpcomingEvents(4),
  ]);

  return (
    <ScrollScopeProvider>
      <PersistentCanvas>
        <Hero />
        <Welcome />
        <TheWord sermon={latestSermon} />
        <TheFamily />
        <TheWeek events={upcomingEvents} />
        <TheMission />
        <TheInvitation />
      </PersistentCanvas>
    </ScrollScopeProvider>
  );
}
