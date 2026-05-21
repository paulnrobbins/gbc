/**
 * Shared TypeScript types for the Grace Bible Church website.
 * Lives at the project root so any client or server module can import from `@/types`.
 */

// ─── YouTube / Sermons ────────────────────────────────────────
export interface Sermon {
  id: string;
  videoId: string;
  title: string;
  description: string;
  publishedAt: string; // ISO 8601
  thumbnail: string;
  url: string;
}

export interface LiveStatus {
  isLive: boolean;
  videoId?: string;
  title?: string;
  startedAt?: string;
}

// ─── Planning Center / Calendar ───────────────────────────────
export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: string; // ISO 8601
  end?: string;  // ISO 8601
  location?: string;
  /** True when the event was expanded from an RRULE recurrence */
  isRecurring: boolean;
  /** Optional URL — Planning Center sometimes provides one in the iCal feed */
  url?: string;
}

// ─── Ministries ───────────────────────────────────────────────
export type MinistryCategory = 'adults' | 'young-adults' | 'youth' | 'kids';

export interface Ministry {
  slug: string;
  title: string;
  category: MinistryCategory;
  shortDescription: string;
  fullDescription?: string;
  meetingTime?: string;
  location?: string;
  ageRange?: string;
  contact?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  ctaLabel?: string;
  ctaHref?: string;
}

// ─── Grace Groups ─────────────────────────────────────────────
export interface GraceGroup {
  leaders: string;
  meeting: string;
  format?: string;
  photo: string;
  contact?: string;
}

// ─── Missionaries ─────────────────────────────────────────────
export type MissionaryRegion = 'local' | 'domestic' | 'international';

export interface Missionary {
  slug: string;
  name: string;
  region: MissionaryRegion;
  location: string;
  agency?: string;
  role?: string;
  description?: string;
  email?: string;
  website?: string;
  /** Public-safe address — agency or P.O. Box per privacy defaults */
  publicAddress?: string;
  prayerRequests?: string[];
  photo?: string;
  focus?: string[]; // For filtering: e.g. ['Bible Translation', 'Campus Ministry']
}

// ─── Staff ────────────────────────────────────────────────────
export interface StaffMember {
  name: string;
  title: string;
  email: string;
  photo?: string;
}
