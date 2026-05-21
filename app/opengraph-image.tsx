import { ImageResponse } from 'next/og';

/**
 * Generates the site's default Open Graph + Twitter share image.
 * Auto-served by Next.js at /opengraph-image.
 *
 * Per-page OG images can override by adding their own opengraph-image.tsx
 * to a route folder. This is the default shared by all pages that don't override.
 */
export const alt = 'Grace Bible Church — Dayton, TN';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          backgroundColor: '#F4ECDC',
          padding: '80px',
          fontFamily: 'Georgia, serif',
          position: 'relative',
        }}
      >
        {/* Ambient gilt halo (top right) */}
        <div
          style={{
            position: 'absolute',
            top: '-200px',
            right: '-200px',
            width: '600px',
            height: '600px',
            borderRadius: '300px',
            background:
              'radial-gradient(circle, rgba(200, 150, 74, 0.18) 0%, transparent 70%)',
            display: 'flex',
          }}
        />

        {/* Top: eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: '22px',
            color: '#C8964A',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            fontWeight: 500,
            fontFamily: 'sans-serif',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '24px',
              backgroundColor: '#1A1410',
              color: '#F4ECDC',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              letterSpacing: '0.05em',
            }}
          >
            gbc
          </div>
          Dayton, Tennessee · Est. 1965
        </div>

        {/* Middle: hero title */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            color: '#1A1410',
          }}
        >
          <div
            style={{
              fontSize: '128px',
              fontWeight: 400,
              lineHeight: 0.95,
              letterSpacing: '-0.045em',
            }}
          >
            Grace
          </div>
          <div
            style={{
              fontSize: '128px',
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 0.95,
              letterSpacing: '-0.045em',
              marginLeft: '60px',
            }}
          >
            Bible
          </div>
          <div
            style={{
              fontSize: '128px',
              fontWeight: 400,
              lineHeight: 0.95,
              letterSpacing: '-0.045em',
            }}
          >
            Church
          </div>
        </div>

        {/* Bottom: tagline + service times */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            width: '100%',
            fontFamily: 'sans-serif',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '24px',
              color: '#5A4F46',
              fontStyle: 'italic',
            }}
          >
            LOVE God · LOVE People · IMPACT the World
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '20px',
              color: '#1A1410',
              fontWeight: 500,
              letterSpacing: '0.02em',
            }}
          >
            Sunday Worship · 10:30 AM
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
