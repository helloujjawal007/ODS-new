import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Shopify Development Company in Phoenix, AZ",
  skipBrandSuffix: true,
  description:
    "Remote Shopify Plus & BigCommerce engineering for Phoenix, AZ brands. Fast Liquid, headless & ERP sync with MST overlap. Get a quote in 24 hours.",
  path: "/locations/arizona/phoenix/shopify-bigcommerce-development/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find((p) => p.slug === "specialty-apparel-shopify-store") ||
  PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "phoenix-shopify-bigcommerce-development",
  canonicalPath: "/locations/arizona/phoenix/shopify-bigcommerce-development/",
  locationLabel: "Phoenix, AZ",
  areaName: "Phoenix",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Phoenix,_Arizona",
  parentStateName: "Arizona",
  parentStateSlug: "arizona",
  serviceCategoryLabel: "E-Commerce & Storefront Engineering",
  serviceName: "Shopify Plus & BigCommerce Development",
  h1: "Shopify Development Company in Phoenix, AZ",
  heroImage: "/images/service_shopify_bigcommerce.webp",
  heroImageAlt:
    "Shopify Plus and BigCommerce storefront engineering for Phoenix e-commerce brands",
  directAnswerParagraphs: [
    "We engineer high-converting Shopify Plus, Online Store 2.0, Hydrogen headless, and BigCommerce storefronts for consumer brands and B2B distributors operating across Phoenix, Scottsdale, Tempe, and the East Valley. Rather than stacking slow third-party theme apps that inflate Total Blocking Time, our senior storefront developers build lean native sections, Shopify Functions pricing rules, and resilient ERP inventory syncs.",
    "Our engineering team is headquartered in Kolkata, India and collaborates remotely with Phoenix retail founders, merchandisers, and NetSuite administrators during Mountain Standard Time (MST / America/Phoenix, UTC-7) business overlap. You communicate directly with the developers pushing code to GitHub—never an account middleman—and retain full repository ownership."
  ],
  remoteOverlapBadges: [
    "Phoenix MST Overlap · Remote from Kolkata",
    "Shopify Functions & ERP Sync Specialists"
  ],
  industriesHeading: "Industries we serve in Phoenix",
  industriesIntro:
    "Valley commerce spans high-growth direct-to-consumer labels and regional industrial wholesalers shipping across the Southwest. Local Arizona sector assumptions below are marked [VERIFY].",
  industries: [
    {
      name: "B2B Semiconductor & Industrial Distribution [VERIFY]",
      softwareNeed:
        "Phoenix metro manufacturing corridors rely on B2B catalogs with contract price lists, Net-30 purchase-order checkout flows, EDI/NetSuite inventory sync, and multi-warehouse fulfillment across Sky Harbor logistics hubs."
    },
    {
      name: "Desert Lifestyle, Home & DTC Consumer Brands [VERIFY]",
      softwareNeed:
        "Scottsdale and Chandler lifestyle merchants need custom Online Store 2.0 bundle builders, subscription retention portals, and sub-second mobile PDP loads for paid-social acquisition."
    },
    {
      name: "Health, Wellness & MedSpa Retail [VERIFY]",
      softwareNeed:
        "Wellness brands across Central Phoenix and Gilbert require compliant supplement subscription flows, HSA/FSA checkout eligibility integrations, and automated replenishment triggers."
    },
    {
      name: "Outdoor Gear & Automotive Aftermarket Parts [VERIFY]",
      softwareNeed:
        "Year-round off-road and solar equipment sellers in Maricopa County benefit from fast year/make/model fitment filtering, vehicle compatibility lookup tables, and oversized-freight shipping calculators."
    }
  ],
  timezoneHeading: "Phoenix (MST) & Kolkata remote overlap",
  timezoneName: "Mountain Standard Time (Phoenix — no DST)",
  timezoneRows: [
    {
      window: "Phoenix Morning Block",
      clientTime: "7:30 AM – 10:30 AM MST [PLACEHOLDER: confirm hours]",
      kolkataTime: "8:00 PM – 11:00 PM IST [PLACEHOLDER: confirm hours]",
      focus: "Merchandising standups, Figma theme critiques, and launch sign-offs"
    },
    {
      window: "Overnight Heavy Build Window",
      clientTime: "10:30 AM – 6:00 PM MST",
      kolkataTime: "Asynchronous build cycle",
      focus: "Shopify Functions Rust/JS extensions, webhook queues, and checkout audits"
    },
    {
      window: "Next-Morning Staging Ready",
      clientTime: "7:00 AM MST Next Business Day",
      kolkataTime: "7:30 PM IST",
      focus: "Automated Playwright checkout regression tests and Core Web Vitals trace"
    }
  ],
  architectureSection: {
    eyebrow: "Phoenix E-Commerce Architecture",
    heading: "Built for mobile speed, B2B catalogs, and zero app bloat",
    paragraphs: [
      "Most Shopify Plus stores in Phoenix lose checkout conversion due to accumulated third-party scripts injecting render-blocking JavaScript onto every product page. We systematically audit app payloads, migrate discount logic off legacy Scripts into native Shopify Functions, and build modular Liquid Web Components that load cleanly over congested cellular connections.",
      "Note on Daylight Saving Time: unlike most US metros, Phoenix remains on Mountain Standard Time year-round (UTC-7). Our scheduling workflows account for that offset shift every spring and fall so daily standups and scheduled flash-sale code freezes never slip by an hour."
    ],
    pillars: [
      {
        title: "Shopify Functions & Checkout Extensibility",
        detail:
          "Replace deprecated checkout.liquid customizations and heavy discount apps with UI Extensions, tiered B2B volume rules, and delivery customization functions executed natively at Shopify edge nodes."
      },
      {
        title: "NetSuite, SAP & Warehouse Sync",
        detail:
          "Build idempotent middleware between Shopify Plus or BigCommerce and Midwest/Southwest 3PL warehouses using dead-letter queues, SKU-level rate limiting, and webhook replay protection."
      },
      {
        title: "Headless Hydrogen vs. Lean Liquid",
        detail:
          "Adopt Shopify Hydrogen on Oxygen only when bespoke configurators or international multi-storefront routing require it; default to fast Online Store 2.0 Liquid when agility matters most."
      },
      {
        title: "Core Web Vitals Conversion Engineering",
        detail:
          "Eliminate layout shift (CLS) from predictive search drawers, preload hero LCP variant media, and keep third-party analytics inside async web pixels."
      }
    ]
  },
  deliverablesHeading: "Phoenix storefront engineering deliverables",
  deliverablesIntro:
    "Fixed-scope migrations, theme rebuilds, and B2B integration sprints packaged around clear staging milestones.",
  deliverables: [
    {
      title: "Custom Online Store 2.0 Themes",
      detail:
        "Bespoke accessible Liquid sections built from your Figma system without heavy page-builder apps."
    },
    {
      title: "BigCommerce & WooCommerce Migrations",
      detail:
        "Zero-downtime URL redirect maps, customer password migration UX, and historical order imports."
    },
    {
      title: "B2B Wholesale Portals",
      detail:
        "Company location hierarchies, negotiated catalogs, and automated Net-30 invoicing workflows."
    },
    {
      title: "Subscription & Bundle Logic",
      detail:
        "Build-a-box cart transformers and Recharge or native selling-plan subscription UI components."
    },
    {
      title: "3PL & ERP Connector Services",
      detail:
        "Resilient Node.js or Go synchronization bridges for NetSuite, Brightpearl, and ShipBob."
    },
    {
      title: "Speed & CRO Forensics",
      detail:
        "Theme script pruning, cart drawer latency fixes, and Lighthouse mobile performance tuning."
    }
  ],
  techStack: [
    "Shopify Plus",
    "Online Store 2.0 Liquid",
    "Shopify Functions",
    "Checkout UI Extensions",
    "BigCommerce Stencil",
    "Hydrogen & Oxygen",
    "TypeScript",
    "GraphQL Storefront API",
    "NetSuite / ERP Webhooks",
    "Playwright Checkout QA"
  ],
  caseStudy,
  faqs: [
    {
      question: "Do you work in Phoenix locally or operate remotely from India?",
      answer:
        "Our engineers work remotely from our studio in Kolkata, India—we do not maintain a local Phoenix office or US phone desk. Because Phoenix stays on Mountain Standard Time all year, we align a dedicated morning overlap window [PLACEHOLDER: confirm hours] for sprint calls and launch coordination."
    },
    {
      question: "How much does a custom Shopify Plus rebuild cost for a Phoenix brand?",
      answer:
        "Pricing depends on catalog size, custom Shopify Functions, and ERP integration complexity. Typical storefront sprints start around [PLACEHOLDER: insert starting Shopify retainer/fixed range] under a written fixed-scope Statement of Work."
    },
    {
      question: "Should we choose Online Store 2.0 Liquid or headless Hydrogen for our store?",
      answer:
        "For most Phoenix DTC and wholesale brands, a clean Online Store 2.0 Liquid theme delivers faster iteration and lower ongoing engineering cost. We recommend headless Hydrogen only when complex configurators or bespoke web-app behavior demand full React routing."
    },
    {
      question: "Can you fix slow speed scores caused by legacy Shopify marketing apps?",
      answer:
        "Yes. We profile Third-Party JavaScript blocking time, consolidate overlapping popup/review/tracking scripts into Customer Events web pixels, and refactor bloated Liquid loops without breaking attribution."
    },
    {
      question: "Do you handle BigCommerce Stencil as well as Shopify Plus?",
      answer:
        "Yes. We build and maintain custom BigCommerce Stencil themes and multi-storefront APIs, as well as structured platform migrations from WooCommerce or Magento to either Shopify Plus or BigCommerce."
    },
    {
      question: "How do you prevent broken URLs when migrating an established Phoenix store?",
      answer:
        "Before cutover, we crawl every indexed product, collection, blog, and query URL, author exact 301 redirect matrices verified against Google Search Console traffic logs, and validate them on staging."
    }
  ],
  outboundLinks: {
    primaryServiceUrl: "/services/shopify-bigcommerce-development/",
    primaryServiceLabel: "Shopify & BigCommerce Development Practice",
    contactUrl: "/contact/?service=ecommerce",
    blogUrl: "/blog/shopify-headless-vs-liquid-os-2-architecture-guide/",
    blogLabel: "Shopify Headless Hydrogen vs. Liquid OS 2.0 Architecture Guide",
    authorityCategory: "Shopify"
  },
  inboundContextLinksHeading: "Related Arizona & e-commerce engineering hubs",
  relatedLinks: [
    {
      label: "Arizona Software Engineering",
      sublabel: "Parent state hub covering Phoenix, Scottsdale, and Tucson",
      href: "/locations/arizona/"
    },
    {
      label: "Baltimore Shopify & BigCommerce",
      sublabel: "East Coast storefront architecture & speed optimization",
      href: "/locations/maryland/baltimore/shopify-bigcommerce-development/"
    },
    {
      label: "Atlanta UI/UX Design Services",
      sublabel: "Conversion-focused Figma checkout and PDP design systems",
      href: "/locations/georgia/atlanta/ui-ux-design/"
    },
    {
      label: "Austin DevOps & Kubernetes Consulting",
      sublabel: "High-availability webhook middleware and cloud infrastructure",
      href: "/locations/texas/austin/devops-consulting/"
    },
    {
      label: "Technical SEO Architecture Study",
      sublabel: "Full case study detailing Core Web Vitals & organic growth",
      href: "/portfolio/saas-technical-seo-architecture/"
    }
  ],
  relatedReading: [
    {
      slug: "shopify-vs-bigcommerce-b2b-ecommerce",
      anchor: "Shopify Plus vs. BigCommerce for B2B Wholesale Catalogs"
    }
  ],
  defaultFormProjectType: "Shopify / BigCommerce Storefront"
};

export default function PhoenixShopifyBigCommercePage() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
