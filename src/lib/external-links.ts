export interface ExternalReference {
  label: string;
  href: string;
  source: string;
  description: string;
}

const REFERENCE_CATALOG = {
  nextjsDocs: {
    label: "Next.js Official Documentation",
    href: "https://nextjs.org/docs",
    source: "Vercel / Next.js",
    description: "App Router, Server Components, caching, and metadata standards."
  },
  reactDocs: {
    label: "React Official Documentation",
    href: "https://react.dev",
    source: "Meta Open Source",
    description: "React Server Components, Suspense boundaries, and concurrent UI patterns."
  },
  webVitals: {
    label: "Google Core Web Vitals Guidelines",
    href: "https://web.dev/explore/learn-core-web-vitals",
    source: "Google web.dev",
    description: "Official LCP, INP, and CLS measurement and optimization criteria."
  },
  googleSearchCentral: {
    label: "Google Search Central Documentation",
    href: "https://developers.google.com/search/docs",
    source: "Google Search",
    description: "Crawlability, structured data, canonicals, and indexing standards."
  },
  schemaOrg: {
    label: "Schema.org Vocabulary",
    href: "https://schema.org",
    source: "Schema.org",
    description: "Structured data schemas for Services, Organizations, and Articles."
  },
  owaspHeaders: {
    label: "OWASP Secure Headers Project",
    href: "https://owasp.org/projects/secure-headers-project",
    source: "OWASP Foundation",
    description: "Industry benchmarks for CSP, HSTS, X-Frame-Options, and header hardening."
  },
  mdnWebHttp: {
    label: "MDN HTTP Security & CSP Guide",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
    source: "MDN Web Docs",
    description: "HTTP headers, TLS transport security, and Content-Security-Policy syntax."
  },
  w3cWcag: {
    label: "W3C WCAG Accessibility Standards",
    href: "https://www.w3.org/WAI/standards-guidelines/wcag/",
    source: "W3C WAI",
    description: "Web Content Accessibility Guidelines (WCAG 2.2 AA) compliance criteria."
  },
  shopifyDocs: {
    label: "Shopify Developer Documentation",
    href: "https://shopify.dev/docs",
    source: "Shopify",
    description: "Liquid OS 2.0 themes, Storefront API, and Checkout Extensibility."
  },
  bigcommerceDocs: {
    label: "BigCommerce Developer Center",
    href: "https://docs.bigcommerce.com/developer/docs/overview/quick-start",
    source: "BigCommerce",
    description: "Multi-storefront APIs, B2B catalog sync, and Stencil customization."
  },
  salesforceDocs: {
    label: "Salesforce Developers Documentation",
    href: "https://developer.salesforce.com/docs",
    source: "Salesforce",
    description: "Apex development, Lightning Web Components, Flow, and API limits."
  },
  salesforceArchitect: {
    label: "Salesforce Architecture Guides",
    href: "https://architect.salesforce.com",
    source: "Salesforce Architects",
    description: "Well-Architected enterprise data modeling and multi-system patterns."
  },
  mulesoftDocs: {
    label: "MuleSoft Documentation",
    href: "https://docs.mulesoft.com/general/",
    source: "MuleSoft",
    description: "API-led connectivity and enterprise ERP synchronization specs."
  },
  appleSwift: {
    label: "Apple Swift & SwiftUI Documentation",
    href: "https://developer.apple.com/documentation/swiftui",
    source: "Apple Developer",
    description: "Native iOS application interfaces, HealthKit, and concurrency APIs."
  },
  appleReview: {
    label: "App Store Review Guidelines",
    href: "https://developer.apple.com/app-store/review/guidelines/",
    source: "Apple Developer",
    description: "Security, privacy nutrition labels, and App Store release standards."
  },
  androidKotlin: {
    label: "Android Developers & Jetpack Compose",
    href: "https://developer.android.com/compose",
    source: "Google Android",
    description: "Modern Kotlin UI toolkit, background WorkManager, and Play standards."
  },
  flutterDocs: {
    label: "Flutter Official Documentation",
    href: "https://docs.flutter.dev",
    source: "Google Flutter",
    description: "Cross-platform rendering engine, platform channels, and release builds."
  },
  reactNativeDocs: {
    label: "React Native Documentation",
    href: "https://reactnative.dev/docs/getting-started",
    source: "Meta Open Source",
    description: "New Architecture (Fabric/TurboModules) for iOS and Android."
  },
  tailwindDocs: {
    label: "Tailwind CSS Documentation",
    href: "https://tailwindcss.com/docs/installation/using-vite",
    source: "Tailwind Labs",
    description: "Design tokens, responsive breakpoints, and utility styling."
  },
  chromeExtensions: {
    label: "Chrome Extensions MV3 Docs",
    href: "https://developer.chrome.com/docs/extensions/",
    source: "Chrome for Developers",
    description: "Manifest V3 service workers, storage APIs, and permissions model."
  },
  terraformDocs: {
    label: "HashiCorp Terraform Documentation",
    href: "https://developer.hashicorp.com/terraform/docs",
    source: "HashiCorp",
    description: "Declarative Infrastructure as Code modules and state management."
  },
  awsDocs: {
    label: "Amazon Web Services (AWS) Docs",
    href: "https://docs.aws.amazon.com",
    source: "AWS",
    description: "ECS, IAM least-privilege security, RDS, and VPC networking."
  },
  gcpDocs: {
    label: "Google Cloud Documentation",
    href: "https://docs.cloud.google.com/docs",
    source: "Google Cloud",
    description: "Cloud Run containers, Cloud SQL, and managed observability."
  },
  kafkaDocs: {
    label: "Apache Kafka Documentation",
    href: "https://kafka.apache.org/documentation/",
    source: "Apache Software Foundation",
    description: "Distributed event streaming, consumer groups, and retention."
  }
} as const satisfies Record<string, ExternalReference>;

export const HOME_AUTHORITY_REFERENCES: ExternalReference[] = [
  REFERENCE_CATALOG.nextjsDocs,
  REFERENCE_CATALOG.webVitals,
  REFERENCE_CATALOG.owaspHeaders,
  REFERENCE_CATALOG.salesforceDocs,
  REFERENCE_CATALOG.shopifyDocs,
  REFERENCE_CATALOG.w3cWcag
];

export const ENGINEERING_STANDARDS_REFERENCES: ExternalReference[] = [
  REFERENCE_CATALOG.webVitals,
  REFERENCE_CATALOG.w3cWcag,
  REFERENCE_CATALOG.owaspHeaders,
  REFERENCE_CATALOG.googleSearchCentral
];

export function getExternalLinksForService(serviceSlug: string): ExternalReference[] {
  switch (serviceSlug) {
    case "website-development":
      return [
        REFERENCE_CATALOG.nextjsDocs,
        REFERENCE_CATALOG.reactDocs,
        REFERENCE_CATALOG.webVitals,
        REFERENCE_CATALOG.owaspHeaders
      ];
    case "shopify-bigcommerce-development":
      return [
        REFERENCE_CATALOG.shopifyDocs,
        REFERENCE_CATALOG.bigcommerceDocs,
        REFERENCE_CATALOG.webVitals
      ];
    case "salesforce-consulting":
    case "salesforce":
      return [
        REFERENCE_CATALOG.salesforceDocs,
        REFERENCE_CATALOG.salesforceArchitect,
        REFERENCE_CATALOG.mulesoftDocs
      ];
    case "ios-app-development":
      return [
        REFERENCE_CATALOG.appleSwift,
        REFERENCE_CATALOG.appleReview
      ];
    case "android-app-development":
      return [
        REFERENCE_CATALOG.androidKotlin,
        REFERENCE_CATALOG.flutterDocs
      ];
    case "cross-platform-app-development":
      return [
        REFERENCE_CATALOG.flutterDocs,
        REFERENCE_CATALOG.reactNativeDocs,
        REFERENCE_CATALOG.appleReview
      ];
    case "ui-ux-design":
      return [
        REFERENCE_CATALOG.w3cWcag,
        REFERENCE_CATALOG.tailwindDocs,
        REFERENCE_CATALOG.reactDocs
      ];
    case "plugins-extensions-development":
      return [
        REFERENCE_CATALOG.chromeExtensions,
        REFERENCE_CATALOG.shopifyDocs,
        REFERENCE_CATALOG.owaspHeaders
      ];
    case "seo":
    case "seo-technical-seo":
      return [
        REFERENCE_CATALOG.googleSearchCentral,
        REFERENCE_CATALOG.webVitals,
        REFERENCE_CATALOG.schemaOrg
      ];
    case "cloud-devops":
    case "devops-consulting":
      return [
        REFERENCE_CATALOG.terraformDocs,
        REFERENCE_CATALOG.awsDocs,
        REFERENCE_CATALOG.gcpDocs,
        REFERENCE_CATALOG.owaspHeaders
      ];
    default:
      return [
        REFERENCE_CATALOG.nextjsDocs,
        REFERENCE_CATALOG.webVitals,
        REFERENCE_CATALOG.owaspHeaders
      ];
  }
}

export function getExternalLinksForBlog(slug: string, pillar?: string): ExternalReference[] {
  if (slug.includes("csp") || slug.includes("crlf")) {
    return [
      REFERENCE_CATALOG.owaspHeaders,
      REFERENCE_CATALOG.mdnWebHttp,
      REFERENCE_CATALOG.nextjsDocs
    ];
  }
  if (slug.includes("kafka")) {
    return [
      REFERENCE_CATALOG.salesforceDocs,
      REFERENCE_CATALOG.kafkaDocs,
      REFERENCE_CATALOG.salesforceArchitect
    ];
  }
  if (slug.includes("chrome-extension")) {
    return [
      REFERENCE_CATALOG.chromeExtensions,
      REFERENCE_CATALOG.owaspHeaders
    ];
  }
  if (slug.includes("bigcommerce")) {
    return [
      REFERENCE_CATALOG.bigcommerceDocs,
      REFERENCE_CATALOG.nextjsDocs
    ];
  }
  if (slug.includes("flutter-vs-react-native")) {
    return [
      REFERENCE_CATALOG.flutterDocs,
      REFERENCE_CATALOG.reactNativeDocs
    ];
  }
  if (pillar) {
    return getExternalLinksForService(pillar).slice(0, 3);
  }
  return [
    REFERENCE_CATALOG.nextjsDocs,
    REFERENCE_CATALOG.webVitals,
    REFERENCE_CATALOG.googleSearchCentral
  ];
}
