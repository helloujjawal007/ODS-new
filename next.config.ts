import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  devIndicators: false,
  experimental: {
    agentUpgrade: "security",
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
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://www.googleapis.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self';",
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
        source: "/work/:slug",
        destination: "/portfolio/:slug/",
        permanent: true,
      },
      {
        source: "/pricing",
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
      ...[
        "florida",
        "massachusetts",
        "illinois",
        "colorado",
        "georgia",
        "north-carolina",
        "virginia",
        "pennsylvania",
        "ohio",
        "michigan",
        "new-jersey",
        "arizona",
        "minnesota",
        "tennessee",
        "maryland",
        "utah",
        "oregon",
        "missouri",
        "indiana",
        "wisconsin",
        "nevada",
      ].flatMap((slug) => [
        {
          source: `/locations/${slug}`,
          destination: "/locations/",
          permanent: true,
        },
        {
          source: `/locations/${slug}/`,
          destination: "/locations/",
          permanent: true,
        },
      ]),
    ];
  },
};

export default nextConfig;
