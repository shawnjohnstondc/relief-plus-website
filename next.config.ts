import type { NextConfig } from "next";

const publicHosts = new Set(["myreliefplus.com", "www.myreliefplus.com"]);

const legacyContinuityPaths = [
  "/blog/lipolaser-understanding-the-effectiveness-of-targeted-fat-loss",
  "/blog/treating-vertigo-with-acupuncture-a-holistic-approach",
  "/blog/team",
] as const;

// Keep Next.js hydration and inline styles working without turning cached
// pages into dynamic pages. Production does not allow eval or off-site scripts.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "form-action 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
].join("; ");

const browserSecurityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

function configuredLegacyPublicOrigin() {
  const value = process.env.LEGACY_PUBLIC_ORIGIN;

  if (!value) return null;

  const url = new URL(value);

  if (url.protocol !== "https:" || publicHosts.has(url.hostname)) {
    throw new Error(
      "LEGACY_PUBLIC_ORIGIN must be an HTTPS origin outside the public Relief Plus hostname.",
    );
  }

  return url.origin;
}

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // The isolated dashboard route already supplies its own CSP and
        // privacy headers; do not layer a second policy over its response.
        source: "/((?!dashboard(?:/|$)).*)",
        headers: browserSecurityHeaders,
      },
      // Legacy continuity pages can come from an external origin with their
      // own assets. Keep framing/plugins blocked without changing asset loads.
      ...(configuredLegacyPublicOrigin()
        ? legacyContinuityPaths.map((source) => ({
            source,
            headers: [
              { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'" },
            ],
          }))
        : []),
      {
        source: "/time-card/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "Referrer-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/hippa-privacy",
        destination: "/hipaa-notice-of-privacy-practices",
        statusCode: 301,
      },
      {
        source: "/privacy-policy-3",
        destination: "/good-faith-estimate",
        statusCode: 301,
      },
      {
        source: "/faqs-1",
        destination: "/faq-lafayette",
        statusCode: 301,
      },
      {
        source: "/new-dropdown",
        destination: "/chiropractic-adjustments-lafayette",
        statusCode: 301,
      },
      {
        source: "/sciatica-lafayette",
        destination: "/sciatica-treatment-lafayette",
        statusCode: 301,
      },
      {
        source: "/blog/car-accident-injury-treatment-in-lafayette-la-what-to-do-immediately-and-why-waiting-can-make-it-worse",
        destination: "/car-accident-injuries-lafayette",
        statusCode: 301,
      },
      {
        source: "/blog/whiplash-treatment-in-lafayette-la-symptoms-causes-and-how-to-recover-faster",
        destination: "/car-accident-injuries-lafayette",
        statusCode: 301,
      },
      {
        source: "/blog/shoulder-pain-treatment-in-lafayette-la-why-it-wont-go-away-and-what-actually-helps",
        destination: "/shoulder-pain-lafayette",
        statusCode: 301,
      },
      {
        source: "/blog/knee-pain-treatment-in-lafayette-la-causes-solutions-and-when-to-get-help",
        destination: "/knee-pain-lafayette",
        statusCode: 301,
      },
      {
        source: "/blog/sciatica-treatment-in-lafayette-la-how-to-get-relief-fast-and-what-actually-works",
        destination: "/sciatica-treatment-lafayette",
        statusCode: 301,
      },
      {
        source: "/blog/when-to-see-a-chiropractor-in-lafayette-la-signs-you-shouldnt-ignore",
        destination: "/chiropractic-adjustments-lafayette",
        statusCode: 301,
      },
      {
        source: "/blog/back-pain-treatment-in-lafayette-la-what-actually-works-and-why-most-treatments-fail",
        destination: "/back-pain-lafayette",
        statusCode: 301,
      },
      {
        source: "/blog/beyond-the-adjustment-why-carencros-industrial-athletes-trust-relief-plus-for-total-recovery",
        destination: "/blog/the-carencro-commute-and-the-industrial-athlete-is-your-job-winning-the-war-on-your-spine",
        statusCode: 301,
      },
      {
        source: "/blog/rediscovering-primal-movement-patterns-for-modern-wellness",
        destination: "/blog/unlocking-the-bodys-potential-the-science-of-natural-movement",
        statusCode: 301,
      },
      {
        source: "/blog/relieving-tension-headaches-the-chiropractic-approach",
        destination: "/blog/understanding-the-difference-tension-headaches-vs-migraines",
        statusCode: 301,
      },
      {
        source: "/blog/treating-plantar-fasciitis-through-dry-needling-efficacy-and-mechanism",
        destination: "/blog/the-effectiveness-of-dry-needling-for-plantar-fasciitis-insights-by-dr-shawn-d-johnston-at-relief-plus",
        statusCode: 301,
      },
    ];
  },
  async rewrites() {
    const origin = configuredLegacyPublicOrigin();

    return {
      afterFiles: origin
        ? legacyContinuityPaths.map((source) => ({
            source,
            destination: `${origin}${source.replaceAll("\\", "")}`,
          }))
        : [],
      beforeFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
