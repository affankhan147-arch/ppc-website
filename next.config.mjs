/** @type {import('next').NextConfig} */

const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()'
  },
  {
    // CSP (15 Dec 2026): this policy previously existed only as a Cloudflare
    // edge Transform Rule, whose img-src did not include images.pexels.com —
    // every direct-CDN Pexels image was blocked by the browser (blank cards).
    // Kept identical to the live edge policy, with https://images.pexels.com
    // added to img-src. The Cloudflare rule must be updated to match (or
    // removed) or it will overwrite this header at the edge.
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https://images.pexels.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net",
      "frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com",
      "connect-src 'self' https://pagead2.googlesyndication.com https://www.google-analytics.com",
      "font-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
    ].join('; ')
  },
];

const nextConfig = {
  experimental: { optimizePackageImports: ['lucide-react'] },
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    // Image speed (15 Dec 2026): bypass the Next /_next/image optimiser —
    // its first-hit processing (0.8-1.1s) left card images blank/slow.
    // Custom loader serves Pexels direct from its CDN at the exact width
    // the browser picks from srcSet; local files serve as-is (hero 87KB).
    loader: 'custom',
    loaderFile: './src/lib/imageLoader.ts',
    // AVIF disabled because the w=1920 hero and w=1200 toilet-overflow AVIF optimiser-cache entries are poisoned — WebP body served under image/avif Content-Type — and the optimiser cache is not cleared by Cloudflare purge or redeploy; WebP verified correct at every width.
    formats: ['image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.pexels.com' }],
    // PH-I-SRC: cap the default next/image src width. Next.js defaults go up
    // to 3840w, so the src fallback on every image tag was w=3840. The widest
    // source on the site is 1600px and the widest layout is a full-width hero,
    // so 1920w is the largest useful variant; smaller fixed-width images cap
    // at 256w.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256]
  },
  async rewrites() {
    return [
      // 21 Dec 2026 technical batch: /favicon.ico returned 404 (only
      // src/app/icon.svg existed). Serve the existing brand icon at the
      // conventional favicon URL so browsers/crawlers get a 200.
      { source: '/favicon.ico', destination: '/icon.svg' },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders
      },
      // Task208: embeddable badge/widget endpoints (/api/widgets/...) were showing up in
      // Google web results as thin pages competing with the real cost guides.
      {
        source: '/api/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex' },
          // Lead-form / health / widget responses: never shared-cache (EEA/privacy).
          { key: 'Cache-Control', value: 'private, no-store' }
        ]
      },
      // Workers CPU free-fix (23 Dec 2026, shortened 29 Dec): HTML edge-cached
      // 1 hour, stale-while-revalidate 1 day (was 1d/7d = stale pages); browsers
      // revalidate (max-age=0). Cache Rule bypasses Cookie/RSC/prefetch.
      {
        source: '/((?!api/|_next/static/).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400'
          }
        ]
      },
      {
        source: '/(sitemap.xml|robots.txt)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800'
          }
        ]
      },
      // Consolidation test 23 Dec 2026 (staged, reversible; NO 301, NO
      // canonical-to-hub): these 5 city subpages earned 0 clicks at
      // position 28.7-37.2 in GSC 3mo to 15 Dec while their city hubs
      // rank far stronger. noindex,follow lets the hub + generic
      // service owner absorb the queries; pages stay live for direct
      // visitors, phone CTA unchanged. Keep this list in sync with
      // src/data/consolidationNoindex.ts (sitemap exclusion). Rollback
      // = delete this block + the sitemap filter. Judge at Day 14 on
      // owner clicks/impressions, never average position alone.
      {
        source: '/cities/arlington/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mckinney/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/frisco/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/carrollton/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/denton/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      // GSC 13th batch 2, 28 Dec 2026: keep in sync with
      // src/data/consolidationNoindex.ts (now 8 paths).
      {
        source: '/cities/plano/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/allen/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/san-marcos/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      // Perfection v2 28 Dec: Austin 24h 0/5,748/38.1, sync consolidationNoindex.ts (9 paths).
      {
        source: '/cities/austin/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      // Emergency consolidation batch 29 Dec 2026 (+7, total 16): sync consolidationNoindex.ts.
      {
        source: '/cities/houston/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/fort-worth/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/dallas/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/san-antonio/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/cedar-hill/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/bedford/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/bedford/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      // Emergency batch2 29 Dec 2026 (+56, total 72): sync consolidationNoindex.ts.
      {
        source: '/cities/dallas/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/fort-worth/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/arlington/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/plano/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/irving/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/irving/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/garland/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/garland/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/frisco/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mckinney/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/denton/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/lewisville/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/richardson/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/richardson/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/grand-prairie/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/grand-prairie/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mesquite/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mesquite/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/grapevine/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/grapevine/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/euless/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/euless/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/hurst/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/hurst/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/keller/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/keller/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/southlake/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/southlake/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/flower-mound/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/the-colony/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/the-colony/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/allen/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/rockwall/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/rockwall/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/houston/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/san-marcos/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/rowlett/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/rowlett/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mansfield/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/cedar-hill/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/desoto/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/duncanville/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/duncanville/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/wylie/24-hour-emergency-plumber',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/wylie/emergency-drain-cleaning',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/dallas/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/fort-worth/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/arlington/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/plano/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/irving/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/garland/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/frisco/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mckinney/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/denton/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/austin/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/san-marcos/same-day-plumber-connection',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      // Drain+water-heater consolidation 30 Dec 2026 (+57, total 129): sync consolidationNoindex.ts.
      {
        source: '/cities/dallas/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/plano/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/denton/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mesquite/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/grapevine/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/euless/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/bedford/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/hurst/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/southlake/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/flower-mound/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/the-colony/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/allen/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/rockwall/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/rowlett/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mansfield/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/cedar-hill/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/desoto/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/wylie/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/austin/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/san-marcos/water-heater-emergency',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/dallas/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/fort-worth/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/arlington/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/plano/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/irving/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/garland/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/frisco/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mckinney/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/denton/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/lewisville/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/carrollton/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/richardson/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/grand-prairie/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mesquite/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/grapevine/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/euless/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/bedford/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/hurst/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/keller/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/southlake/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/flower-mound/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/the-colony/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/allen/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/rockwall/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/rowlett/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/mansfield/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/cedar-hill/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/duncanville/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/wylie/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/houston/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/austin/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/san-antonio/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/san-marcos/sink-and-shower-drain-backup',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/dallas/tankless-water-heater-repair',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/fort-worth/tankless-water-heater-repair',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/arlington/tankless-water-heater-repair',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
      {
        source: '/cities/plano/tankless-water-heater-repair',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }]
      },
    ];
  },
  async redirects() {
    return [
      // Cloudflare/OpenNext fix (2026-12-02): the ':path*' wildcard does not
      // substitute on the bare root path — www.plumbinghands.com/ redirected to
      // the literal https://plumbinghands.com/:path* (404). An exact '/' rule
      // first sends the www homepage to the apex homepage; all other paths
      // still fall through to the wildcard rule below.
      {
        source: '/',
        has: [{ type: 'host', value: 'www.plumbinghands.com' }],
        destination: 'https://plumbinghands.com/',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.plumbinghands.com' }],
        destination: 'https://plumbinghands.com/:path*',
        permanent: true,
      },
      {
        source: '/blog/main-sewer-line-clogged-in-dallas-warning-signs-and-fast-options',
        destination: '/blog/main-sewer-line-clogged-in-dallas-warning-signs',
        permanent: true,
      },
      {
        source: '/blog/toilet-overflowing-at-night-in-dallas-fast-steps-for-homeowners',
        destination: '/blog/toilet-overflowing-at-night-in-dallas-fast-steps',
        permanent: true,
      },
      {
        source: '/services/burst-pipe-emergency-what-to-do-first',
        destination: '/services/burst-pipe-emergency',
        permanent: true,
      },
      {
        source: '/services/water-heater-not-heating-emergency-service',
        destination: '/services/water-heater-emergency',
        permanent: true,
      },
      {
        source: '/services/same-day-emergency-plumber-dfw',
        destination: '/services/same-day-plumber-connection',
        permanent: true,
      },
      {
        source: '/services/toilet-backup-emergency-repair-dallas',
        destination: '/services/toilet-overflow-emergency',
        permanent: true,
      },
      {
        source: '/services/emergency-plumbing-under-200-dallas',
        destination: '/services/24-hour-emergency-plumber',
        permanent: true,
      },
      {
        source: '/services/emergency-plumbing',
        destination: '/services/24-hour-emergency-plumber',
        permanent: true,
      },
      // Task208 (2026-10-08): consolidate the three "emergency plumber cost" pages that were
      // splitting the same GSC queries into the one with the real DFW price table.
      {
        source: '/cost-guides/emergency-plumbing-cost-dfw',
        destination: '/guides/dfw-emergency-plumbing-costs',
        permanent: true,
      },
      {
        source: '/blog/emergency-plumbing-cost-guide-for-dallas-homeowners',
        destination: '/guides/dfw-emergency-plumbing-costs',
        permanent: true,
      },
      // GSC indexing fix (2026-12-01, approved by user 2026-12-01 00:01 PKT):
      // Google was crawling dead /cities/<city>-tx URLs (GSC 30 Nov 2026: 45 Discovered
      // not indexed, 23 Crawled not indexed). The live site pattern is /cities/<city>
      // with no -tx suffix — verified from the live sitemap (558 URLs, 374 city URLs,
      // zero with -tx, 30 Nov 2026). These 301s send each dead -tx city URL to its
      // live city page. Cities with no live page (Abilene, Amarillo, Beaumont,
      // Brownsville, Haltom City, Lancaster, North Richland Hills) go to /cities,
      // the live cities hub, instead of to a page that would 404 again.
      // /guides now has a live index page (src/app/guides/page.tsx, verified
      // 200 on 2026-12-13), so it needs no redirect; the 8 dead top-rated
      // blog posts below go to /blog.
      { source: '/cities/allen-tx', destination: '/cities/allen', permanent: true },
      { source: '/cities/arlington-tx', destination: '/cities/arlington', permanent: true },
      { source: '/cities/austin-tx', destination: '/cities/austin', permanent: true },
      { source: '/cities/bedford-tx', destination: '/cities/bedford', permanent: true },
      { source: '/cities/carrollton-tx', destination: '/cities/carrollton', permanent: true },
      { source: '/cities/cedar-hill-tx', destination: '/cities/cedar-hill', permanent: true },
      { source: '/cities/dallas-tx', destination: '/cities/dallas', permanent: true },
      { source: '/cities/denton-tx', destination: '/cities/denton', permanent: true },
      { source: '/cities/desoto-tx', destination: '/cities/desoto', permanent: true },
      { source: '/cities/duncanville-tx', destination: '/cities/duncanville', permanent: true },
      { source: '/cities/euless-tx', destination: '/cities/euless', permanent: true },
      { source: '/cities/flower-mound-tx', destination: '/cities/flower-mound', permanent: true },
      { source: '/cities/fort-worth-tx', destination: '/cities/fort-worth', permanent: true },
      { source: '/cities/frisco-tx', destination: '/cities/frisco', permanent: true },
      { source: '/cities/garland-tx', destination: '/cities/garland', permanent: true },
      { source: '/cities/grand-prairie-tx', destination: '/cities/grand-prairie', permanent: true },
      { source: '/cities/grapevine-tx', destination: '/cities/grapevine', permanent: true },
      { source: '/cities/houston-tx', destination: '/cities/houston', permanent: true },
      { source: '/cities/hurst-tx', destination: '/cities/hurst', permanent: true },
      { source: '/cities/irving-tx', destination: '/cities/irving', permanent: true },
      { source: '/cities/keller-tx', destination: '/cities/keller', permanent: true },
      { source: '/cities/lewisville-tx', destination: '/cities/lewisville', permanent: true },
      { source: '/cities/mansfield-tx', destination: '/cities/mansfield', permanent: true },
      { source: '/cities/mckinney-tx', destination: '/cities/mckinney', permanent: true },
      { source: '/cities/mesquite-tx', destination: '/cities/mesquite', permanent: true },
      { source: '/cities/plano-tx', destination: '/cities/plano', permanent: true },
      { source: '/cities/richardson-tx', destination: '/cities/richardson', permanent: true },
      { source: '/cities/rockwall-tx', destination: '/cities/rockwall', permanent: true },
      { source: '/cities/rowlett-tx', destination: '/cities/rowlett', permanent: true },
      { source: '/cities/san-antonio-tx', destination: '/cities/san-antonio', permanent: true },
      { source: '/cities/san-marcos-tx', destination: '/cities/san-marcos', permanent: true },
      { source: '/cities/southlake-tx', destination: '/cities/southlake', permanent: true },
      { source: '/cities/the-colony-tx', destination: '/cities/the-colony', permanent: true },
      { source: '/cities/wylie-tx', destination: '/cities/wylie', permanent: true },
      { source: '/cities/abilene-tx', destination: '/cities', permanent: true },
      { source: '/cities/amarillo-tx', destination: '/cities', permanent: true },
      { source: '/cities/beaumont-tx', destination: '/cities', permanent: true },
      { source: '/cities/brownsville-tx', destination: '/cities', permanent: true },
      { source: '/cities/haltom-city-tx', destination: '/cities', permanent: true },
      { source: '/cities/lancaster-tx', destination: '/cities', permanent: true },
      { source: '/cities/north-richland-hills-tx', destination: '/cities', permanent: true },
      { source: '/blog/top-rated-plumbing-companies-in-fort-worth-tx', destination: '/blog', permanent: true },
      { source: '/blog/top-rated-plumbing-companies-in-san-antonio-tx', destination: '/blog', permanent: true },
      { source: '/blog/top-rated-plumbing-companies-in-fort-worth', destination: '/blog', permanent: true },
      { source: '/blog/top-rated-plumbing-companies-in-arlington-tx', destination: '/blog', permanent: true },
      { source: '/blog/top-rated-plumbing-companies-in-plano-tx', destination: '/blog', permanent: true },
      { source: '/blog/top-rated-plumbing-companies-in-dallas-tx', destination: '/blog', permanent: true },
      { source: '/blog/top-rated-plumbing-companies-in-houston-tx', destination: '/blog', permanent: true },
      { source: '/blog/top-rated-plumbing-companies-in-austin-tx', destination: '/blog', permanent: true },
      // GSC indexing fix batch 2 (2026-12-01): the full GSC drill-downs (re-checked
      // 1 Dec 2026, Pages data last update 27 Nov) list 8 more dead blog posts, different
      // from the top-rated set in batch 1. Each goes to its closest live page, or to
      // /blog where there is no single equivalent.
      { source: '/blog/dallas-storms-and-sewer-backups-what-to-check-after-heavy-rain', destination: '/blog', permanent: true },
      { source: '/blog/commercial-drain-backup-what-business-owners-should-do-first', destination: '/services/commercial-emergency-plumbing', permanent: true },
      { source: '/blog/emergency-drain-cleaning-cost-in-dallas-what-affects-the-price', destination: '/guides/dfw-emergency-plumbing-costs', permanent: true },
      { source: '/blog/how-to-know-if-a-clogged-drain-is-actually-a-sewer-line-problem', destination: '/guides/dfw-sewer-root-intrusion', permanent: true },
      { source: '/blog/emergency-plumbing-in-arlington-tx-common-night-and-weekend-problems', destination: '/cities/arlington', permanent: true },
      { source: '/blog/roto-rooter-vs-local-emergency-plumber-in-dallas-which-should-you-call', destination: '/cities/dallas', permanent: true },
      { source: '/blog/dallas-hard-water-and-drain-problems-what-homeowners-should-know', destination: '/blog', permanent: true },
      { source: '/blog/emergency-plumber-near-me-open-now-what-to-do-before-help-arrives', destination: '/blog', permanent: true },
      // GSC collapse fix (2026-12-20, user-approved 17:31 PKT for 20:00 portion):
      // old indexed URLs return 404 noindex live; these were top GSC impression
      // pages 15-16 Dec before impressions fell 6,979 -> 273 (17-18 Dec).
      // Exact one-hop permanent redirects to the single live owner page each;
      // all targets verified in the live 533-URL sitemap. No blind pattern rule
      // until the full GSC 404 list is extracted.
      { source: '/emergency-plumber-dallas-tx', destination: '/cities/dallas/24-hour-emergency-plumber', permanent: true },
      { source: '/emergency-plumber-austin-tx', destination: '/cities/austin/24-hour-emergency-plumber', permanent: true },
      { source: '/emergency-plumber-arlington-tx', destination: '/cities/arlington/24-hour-emergency-plumber', permanent: true },
      { source: '/emergency-plumber-fort-worth-tx', destination: '/cities/fort-worth/24-hour-emergency-plumber', permanent: true },
      { source: '/emergency-plumber-plano-tx', destination: '/cities/plano/24-hour-emergency-plumber', permanent: true },
      { source: '/emergency-plumber-irving-tx', destination: '/cities/irving/24-hour-emergency-plumber', permanent: true },
      { source: '/emergency-plumber-houston-tx', destination: '/cities/houston/24-hour-emergency-plumber', permanent: true },
      { source: '/emergency-plumber-san-antonio-tx', destination: '/cities/san-antonio/24-hour-emergency-plumber', permanent: true },
      { source: '/plumber-mansfield-tx', destination: '/cities/mansfield', permanent: true },
      { source: '/sewer-line-replacement-cost-calculator', destination: '/tools/sewer-line-repair-cost-calculator', permanent: true },
      { source: '/water-pressure-regulator-installation-cost-calculator', destination: '/tools/water-pressure-regulator-cost-calculator', permanent: true },
      // Extra old-URL redirects (2026-12-21, user-approved): five more
      // plausible old URLs verified 404 live 21-22 Dec (indexed status
      // unconfirmed); one-hop permanent to nearest live owner, all
      // targets verified 200 and in the live sitemap.
      { source: '/emergency-plumber-texas', destination: '/services/24-hour-emergency-plumber', permanent: true },
      { source: '/plumbing-cost-calculator', destination: '/tools', permanent: true },
      { source: '/water-heater-cost-calculator', destination: '/tools/water-heater-repair-or-replace-calculator', permanent: true },
      { source: '/tools/plumbing-cost-calculator', destination: '/tools', permanent: true },
      { source: '/calculator', destination: '/tools', permanent: true },
      // Licence de-cannibalisation (2026-12-26): guide is single owner;
      // permanent:true = 308 one-hop, preserves blog equity (11 clicks /
      // 2,187 impressions 28d, 26 Dec GSC). Do not 404/delete.
      { source: '/blog/how-to-verify-a-texas-plumbers-license', destination: '/guides/how-to-verify-a-texas-plumber-license', permanent: true },
    ];
  },
};

export default nextConfig;
