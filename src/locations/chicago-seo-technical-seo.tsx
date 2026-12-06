import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Technical SEO Services in Chicago, IL",
  description:
    "Code-level technical SEO audits, crawl budget fixes, JSON-LD & Core Web Vitals engineering for Chicago B2B & SaaS teams. Request an audit quote.",
  path: "/locations/illinois/chicago/seo-technical-seo/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find((p) => p.slug === "saas-technical-seo-architecture") ||
  PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "chicago-technical-seo",
  canonicalPath: "/locations/illinois/chicago/seo-technical-seo/",
  locationLabel: "Chicago, IL",
  areaName: "Chicago",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Chicago",
  parentStateName: "Illinois",
  parentStateSlug: "illinois",
  serviceCategoryLabel: "Organic Growth & Search Engineering",
  serviceName: "Technical SEO Services & Audits",
  h1: "Technical SEO Services in Chicago, IL",
  heroImage: "/images/service_seo.webp",
  heroImageAlt: "Technical SEO audits and Core Web Vitals engineering for Chicago websites",
  directAnswerParagraphs: [
    "We provide code-level technical SEO audits, crawl budget remediation, programmatic JSON-LD schema, and Core Web Vitals engineering for Chicago B2B, manufacturing, and SaaS teams. Instead of handing you generic PDF spreadsheets, our senior engineers fix routing, rendering, and speed directly inside your Next.js, Shopify, or web repositories.",
    "Based remotely in Kolkata, India, our technical SEO consultants work on Central Time overlap with Loop, Fulton Market, and River North marketing and engineering directors."
  ],
  remoteOverlapBadges: [
    "Central Time Overlap · Remote from Kolkata",
    "Direct Repo Implementation · Zero Fluff Audits"
  ],
  industriesHeading: "Industries we serve in Chicago",
  industriesIntro:
    "Chicago organizations manage deep multi-thousand-URL catalogs, B2B specification libraries, and regional service directories that stall when Googlebot hits JavaScript rendering traps [VERIFY].",
  industries: [
    {
      name: "Industrial Supply & B2B Manufacturing",
      softwareNeed:
        "Needs clean faceted-filter canonicals, automated product specification XML sitemaps, and Product JSON-LD markup across massive SKU catalogs [VERIFY]."
    },
    {
      name: "Chicago Loop B2B SaaS & FinTech",
      softwareNeed:
        "Needs SSR/ISR documentation pre-rendering, internal topic-cluster graphs, and fast LCP/INP landing pages for commercial software terms [VERIFY]."
    },
    {
      name: "Freight Brokerage & 3PL Logistics",
      softwareNeed:
        "Needs structured lane/corridor landing architecture with high unique content ratios and clean trailing-slash canonical normalization [VERIFY]."
    },
    {
      name: "Multi-Site Healthcare & Legal Practices",
      softwareNeed:
        "Needs WCAG accessibility hygiene, FAQPage/Organization schema validation, and BIPA-conscious consent-mode analytics setups [VERIFY]."
    }
  ],
  timezoneHeading: "Chicago (CT) vs. Kolkata Studio Timezone Overlap",
  timezoneName: "Central Time",
  timezoneRows: [
    {
      window: "Live Search Console & PR Triage",
      clientTime: "[PLACEHOLDER: confirm hours] (Morning CT)",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Evening IST)",
      focus: "GSC crawl log reviews, schema validation & engineering standups"
    },
    {
      window: "Code-Level SEO Sprint Execution",
      clientTime: "Overnight CT build cycle",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Daytime IST)",
      focus: "SSR migrations, 301 redirect rules, CWV tuning & JSON-LD builds"
    }
  ],
  architectureSection: {
    eyebrow: "Fixing Crawl Waste, Canonical Desyncs & Slow Hydration",
    heading: "Why Chicago Technical SEO Requires Engineers Inside Your Codebase",
    paragraphs: [
      "Most traditional SEO agencies stop at exporting Screaming Frog CSVs that sit unactioned in Jira backlogs for six months. Meanwhile, parameterized filter URLs burn crawl budget, client-side React bundles starve Googlebot of rendered HTML, and redirect chains dilute link authority across key category hubs.",
      "As a dedicated Chicago technical SEO consultant team, we implement fixes straight into production pull requests—replacing multi-hop redirects with 1-hop edge middleware rules, pre-rendering JS-heavy docs and product grids via SSR/ISR, and eliminating Cumulative Layout Shift (CLS) caused by un-sized hero media and web fonts.",
      "For multi-regional Midwest B2B distributors in the Chicago corridor, we also engineer clean internal anchor distribution, programmatic XML sitemap partitioning, and Google Search Console log diagnostics so high-margin commercial terms climb onto Page 1 without artificial link schemes. Every change aligns strictly with Google Search Essentials and ships with verifiable Lighthouse and Rich Results validation."
    ],
    pillars: [
      {
        title: "Crawl Budget & Canonical Governance",
        detail:
          "Eliminating parameterized index bloat, 308/trailing-slash conflicts, and orphaned URLs across B2B and e-commerce sites."
      },
      {
        title: "Core Web Vitals Engineering",
        detail:
          "Targeting < 1.2s LCP, < 0.05 CLS, and < 200ms INP through font subsetting, image prioritization, and bundle trimming."
      },
      {
        title: "Programmatic JSON-LD Graphs",
        detail:
          "Clean Organization, Service, Product, BreadcrumbList, and FAQPage structured data wired directly into route templates."
      }
    ]
  },
  deliverablesHeading: "Chicago Technical SEO Audit & Implementation Deliverables",
  deliverablesIntro:
    "Concrete repository pull requests paired with transparent Search Console reporting.",
  deliverables: [
    {
      title: "Full Technical SEO Audit",
      detail:
        "Crawl diagnostics, server log patterns, canonical audits, and prioritized impact roadmap within Sprint 1."
    },
    {
      title: "SSR & Metadata Remediation",
      detail:
        "Fixing client-rendered bottlenecks, duplicate titles, meta descriptions, and dynamic OpenGraph cards in code."
    },
    {
      title: "Core Web Vitals Optimization",
      detail:
        "Code-level fixes reducing Time to First Byte, render-blocking CSS/JS, and mobile Largest Contentful Paint."
    },
    {
      title: "Structured Data & Internal Links",
      detail:
        "Validated JSON-LD entities and topic-cluster internal linking across high-value commercial landing pages."
    }
  ],
  techStack: [
    "Google Search Console",
    "Next.js SSR / ISR Metadata",
    "JSON-LD Schema Graphs",
    "Screaming Frog & Server Logs",
    "Ahrefs & Semrush Intel",
    "Core Web Vitals Telemetry"
  ],
  caseStudy,
  faqs: [
    {
      question: "How much does a technical SEO audit or monthly retainer cost in Chicago?",
      answer:
        "Cost depends on site size, platform (Next.js, Shopify, WordPress, custom), and whether our engineers also ship code fixes directly—[PLACEHOLDER: insert Chicago technical SEO price range]."
    },
    {
      question: "How is a remote technical SEO consultant team better than a local Chicago marketing agency?",
      answer:
        "Marketing agencies email audit PDFs to your devs. Our senior engineers actually open PRs in your repo to fix SSR, canonicals, schema, and Core Web Vitals directly during Central Time overlap."
    },
    {
      question: "How soon do Chicago technical SEO fixes show up in Search Console?",
      answer:
        "Crawl error reductions, sitemap re-indexing, and rich snippet eligibility often surface within 2 to 6 weeks, while competitive keyword ranking climbs typically compound over 3 to 6 months."
    },
    {
      question: "Who owns all schemas, audits, and metadata changes created?",
      answer:
        "You keep Day 1 access to every repository commit, Search Console dashboard, and audit spreadsheet with full IP ownership upon final payment."
    },
    {
      question: "Do you offer ongoing technical SEO monitoring after the initial audit?",
      answer:
        "Yes. Monthly retainers track Search Console indexing anomalies, validate schema after code deploys, and protect Core Web Vitals thresholds against regressions."
    },
    {
      question: "How do Illinois BIPA and consent rules affect SEO tracking?",
      answer:
        "We implement Google Consent Mode v2 and minimal-data analytics hooks with your legal leads so search attribution operates cleanly alongside Illinois privacy rules."
    }
  ],
  outboundLinks: {
    primaryServiceUrl: "/services/seo/",
    primaryServiceLabel: "View Full Technical SEO Practice",
    contactUrl: "/contact/?service=seo",
    blogUrl: "/blog/resolving-308-redirect-loops-canonical-desync-nextjs/",
    blogLabel: "Resolving 308 Redirect Loops & Canonical Desyncs in Next.js",
    authorityCategory: "seo-technical-seo"
  },
  inboundContextLinksHeading: "Related Illinois & Search Architecture Hubs",
  relatedLinks: [
    {
      label: "Illinois Software & Engineering Hub",
      sublabel: "Parent state page (Chicago, Naperville, Evanston)",
      href: "/locations/illinois/"
    },
    {
      label: "Salesforce Consultants in Chicago",
      sublabel: "CRM lead generation & Apex integration",
      href: "/locations/illinois/chicago/salesforce-consulting/"
    },
    {
      label: "Chicago Next.js Web Development",
      sublabel: "Sub-second App Router web builds",
      href: "/locations/illinois/chicago/website-development/"
    },
    {
      label: "Chicago Shopify & BigCommerce",
      sublabel: "Fast e-commerce storefronts & schema",
      href: "/locations/illinois/chicago/shopify-bigcommerce-development/"
    },
    {
      label: "SaaS Technical SEO Case Study",
      sublabel: "+160% organic search impressions verified",
      href: "/portfolio/saas-technical-seo-architecture/"
    }
  ],
  relatedReading: [
    {
      slug: "google-december-2026-core-update-checklist-engineering-teams",
      anchor: "Google December 2026 Core Update Engineering Checklist"
    },
    {
      slug: "search-console-ai-performance-report-guide",
      anchor: "How to Read Search Console's AI Performance Metrics"
    },
    {
      slug: "structure-pages-for-long-conversational-searches",
      anchor: "Formatting Pages for Long Conversational Queries"
    },
    {
      slug: "nextjs-16-technical-seo-audit-checklist",
      anchor: "Next.js 16 Canonicals, Trailing Slashes & Sitemaps Audit"
    },
    {
      slug: "ai-overviews-ai-mode-spam-policy-manipulation",
      anchor: "AI Mode & Google Spam Policy Risk Checklist"
    }
  ],
  defaultFormProjectType: "Technical SEO & Core Web Vitals"
};

export default function Page() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
