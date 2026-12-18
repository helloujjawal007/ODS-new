import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  devIndicators: false,
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1200],
    imageSizes: [64, 128, 256, 384]
  },
  experimental: {
    agentUpgrade: "security",
    optimizePackageImports: ["lucide-react"],
  },
  outputFileTracingIncludes: {
    "/*": ["./content/blog/published/**/*"],
    "/blog/preview/[slug]": ["./content/blog/drafts/**/*"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://tagmanager.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net; style-src 'self' 'unsafe-inline' https://googletagmanager.com https://tagmanager.google.com https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://www.googleapis.com https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.google.com https://*.google.com https://*.doubleclick.net https://*.googlesyndication.com https://www.googleadservices.com; frame-src 'self' https://www.googletagmanager.com https://td.doubleclick.net; frame-ancestors 'none'; base-uri 'self'; form-action 'self';",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
      {
        source: "/blog/preview/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
          {
            key: "Cache-Control",
            value: "no-store",
          },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
          {
            key: "Cache-Control",
            value: "no-store",
          },
        ],
      },
      {
        source: "/api/admin/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
          {
            key: "Cache-Control",
            value: "no-store",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/services/crm-integration",
        destination: "/salesforce/",
        permanent: true,
      },
      {
        source: "/services/salesforce-support",
        destination: "/salesforce/",
        permanent: true,
      },
      {
        source: "/services/salesforce-development-support",
        destination: "/salesforce/",
        permanent: true,
      },
      {
        source: "/services/crm-management-integration",
        destination: "/salesforce/",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/portfolio/",
        permanent: true,
      },
      {
        source: "/work/",
        destination: "/portfolio/",
        permanent: true,
      },
      {
        source: "/work/:slug*",
        destination: "/portfolio/:slug*/",
        permanent: true,
      },
      {
        source: "/pricing",
        destination: "/contact/",
        permanent: true,
      },
      {
        source: "/pricing/",
        destination: "/contact/",
        permanent: true,
      },
      {
        source: "/pricing/:slug*",
        destination: "/contact/",
        permanent: true,
      },
      ...[
        { from: "finvantage-portal", to: "fintech-portfolio-dashboard" },
        { from: "cloudsphere-seo-overhaul", to: "saas-technical-seo-architecture" },
        { from: "auramed-ios-telehealth", to: "telehealth-ios-consultation-app" },
        { from: "urbanrider-cross-platform", to: "fleet-mobility-cross-platform-app" },
        { from: "innotech-salesforce-lwc", to: "b2b-salesforce-quoting-automation" },
        { from: "zenith-product-design-system", to: "modular-analytics-design-system" },
        { from: "aeterna-luxury-ecommerce", to: "specialty-apparel-shopify-store" },
      ].flatMap(({ from, to }) => [
        {
          source: `/portfolio/${from}`,
          destination: `/portfolio/${to}/`,
          permanent: true,
        },
        {
          source: `/portfolio/${from}/`,
          destination: `/portfolio/${to}/`,
          permanent: true,
        },
      ]),
      {
        source: "/authors/anjali-das",
        destination: "/authors/anjali/",
        permanent: true,
      },
      {
        source: "/authors/anjali-das/",
        destination: "/authors/anjali/",
        permanent: true,
      },
      {
        source: "/authors/vikash-kumar",
        destination: "/authors/",
        permanent: true,
      },
      {
        source: "/authors/vikash-kumar/",
        destination: "/authors/",
        permanent: true,
      },
      {
        source: "/authors/priya-sharma",
        destination: "/authors/",
        permanent: true,
      },
      {
        source: "/authors/priya-sharma/",
        destination: "/authors/",
        permanent: true,
      },
      {
        source: "/authors/rahul-sengupta",
        destination: "/authors/",
        permanent: true,
      },
      {
        source: "/authors/rahul-sengupta/",
        destination: "/authors/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
