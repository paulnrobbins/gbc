import type { Metadata, Viewport } from 'next';
import { Newsreader, Inter_Tight, Cormorant_Garamond } from 'next/font/google';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { Providers } from './providers';
import { CustomCursor } from '@/components/ui/CustomCursor';
import './globals.css';

// ─── Fonts via next/font (zero runtime cost; self-hosted) ─────
// adjustFontFallback:false silences "Failed to find font override values for font ..."
// warnings for fonts whose metrics aren't in Next's local registry. The font still loads
// correctly; we just skip the auto-generated fallback metric injection.
const display = Newsreader({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
  preload: true,
  adjustFontFallback: false,
});

const body = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
  preload: true,
  adjustFontFallback: false,
});

const scripture = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['italic'],
  variable: '--font-scripture',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

// ─── Viewport (Next.js 14+ — separate export) ───────────────
export const viewport: Viewport = {
  themeColor: '#F4ECDC',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// ─── Metadata ───────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gbcdayton.org'),
  title: {
    default: 'Grace Bible Church | Dayton, TN',
    template: '%s | Grace Bible Church',
  },
  description:
    'Grace Bible Church in Dayton, Tennessee. Sunday worship at 10:30 AM. ' +
    'Steady, scholarly, gracious — teaching the Word, caring for each other, ' +
    'sharing the Gospel, worshiping the Lord.',
  keywords: [
    'Grace Bible Church',
    'Dayton Tennessee church',
    'Bible teaching',
    'Sunday worship',
    'GBC Dayton',
  ],
  openGraph: {
    title: 'Grace Bible Church | Dayton, TN',
    description: 'Steady. Scholarly. Gracious. Sunday worship at 10:30 AM in Dayton, Tennessee.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Grace Bible Church',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grace Bible Church | Dayton, TN',
    description: 'Sunday worship at 10:30 AM. Steady, scholarly, gracious.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  category: 'religion',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${scripture.variable}`}
    >
      <body className="font-body bg-bone text-ink-soft antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-ink focus:text-bone focus:px-4 focus:py-2 focus:rounded"
          >
            Skip to main content
          </a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <CustomCursor />
        </Providers>
      </body>
    </html>
  );
}
