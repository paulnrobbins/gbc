/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],

  // node-ical is a CommonJS module with Node-specific deps;
  // mark it as an external server component package so Next bundles it correctly.
  experimental: {
    serverComponentsExternalPackages: ['node-ical'],
    optimizePackageImports: ['@react-three/drei', 'lucide-react'],
  },

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 'yt3.ggpht.com' },
      { protocol: 'https', hostname: 'gracebibledayton.churchcenter.com' },
    ],
    // Modern format selection; Next handles AVIF + WebP fallback
    formats: ['image/avif', 'image/webp'],
  },

  // Security headers (set by Vercel; this is a no-op pass-through that documents intent)
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
