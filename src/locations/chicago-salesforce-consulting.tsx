import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Salesforce Consultants in Chicago, IL",
  description:
    "Senior Salesforce consultants in Chicago for CRM setup, lead-gen routing, LWC, Apex & ERP integrations. Remote CT overlap. Get a quote in 24 hours.",
  path: "/locations/illinois/chicago/salesforce-consulting/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find((p) => p.slug === "b2b-salesforce-quoting-automation") ||
  PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "chicago-salesforce-consulting",
  canonicalPath: "/locations/illinois/chicago/salesforce-consulting/",
  locationLabel: "Chicago, IL",
  areaName: "Chicago",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Chicago",
  parentStateName: "Illinois",
  parentStateSlug: "illinois",
  serviceCategoryLabel: "CRM & Enterprise Engineering",
  serviceName: "Salesforce Setup, Integration & Consulting",
  h1: "Salesforce Consultants in Chicago, IL",
  heroImage: "/images/service_salesforce_support.webp",
  heroImageAlt: "Chicago Salesforce consultants configuring LWC and CRM lead pipelines",
  directAnswerParagraphs: [
    "We provide senior Salesforce consulting, greenfield CRM setup, automated lead-generation routing, bulkified Apex engineering, and Lightning Web Components (LWC) for Chicago enterprises and growth-stage B2B companies across the Loop, Fulton Market, and Oak Brook corridors. Our engineers eliminate CPQ quoting bottlenecks, resolve recursive trigger loops, and sync web marketing leads cleanly without governor limit crashes.",
    "Based in Kolkata, India, our team works remotely with Chicago revenue ops leaders and CTOs on daily Central Time overlap hours, committing metadata and Apex test suites directly to your SFDX Git repository while never maintaining a fake Illinois office."
  ],
  remoteOverlapBadges: [
    "Central Time Overlap · Remote from Kolkata",
    "Salesforce Setup, Lead Routing & Apex/LWC"
  ],
  industriesHeading: "Industries we serve in Chicago",
  industriesIntro:
    "Chicagoland B2B operators depend on reliable CRM pipelines bridging field sales, multi-tier distribution pricing, and automated inbound marketing capture [VERIFY].",
  industries: [
    {
      name: "Industrial Distribution & Manufacturing",
      softwareNeed:
        "Needs multi-tier CPQ discounting, ERP inventory sync, and distributor portal lead capture inside Sales Cloud [VERIFY]."
    },
    {
      name: "Chicago Loop Financial & Advisory",
      softwareNeed:
        "Needs Financial Services Cloud household hierarchies, BIPA/GLBA-conscious permission scoping, and automated compliance activity logs [VERIFY]."
    },
    {
      name: "3PL Freight & Supply Chain Operators",
      softwareNeed:
        "Needs lane quoting automation, carrier onboarding Service Cloud queues, and real-time TMS webhook updates [VERIFY]."
    },
    {
      name: "B2B SaaS & Commercial PropTech",
      softwareNeed:
        "Needs HubSpot/web form lead deduplication, territory assignment Flows, and usage telemetry streaming via Change Data Capture [VERIFY]."
    }
  ],
  timezoneHeading: "Chicago (CT) vs. Kolkata Studio Timezone Overlap",
  timezoneName: "Central Time",
  timezoneRows: [
    {
      window: "Live RevOps & Architecture Reviews",
      clientTime: "[PLACEHOLDER: confirm hours] (Morning CT)",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Evening IST)",
      focus: "Lead-routing UAT, sandbox demos & Slack collaboration"
    },
    {
      window: "Dedicated Apex & Flow Development",
      clientTime: "Overnight CT build cycle",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Daytime IST)",
      focus: "Bulkified Apex triggers, LWC UIs & Composite API webhooks"
    }
  ],
  architectureSection: {
    eyebrow: "Reliable Salesforce Setup & Lead Generation Capture",
    heading: "Stop Losing Paid Leads to Synchronous Webhook Timeouts & Org Sprawl",
    paragraphs: [
      "When Chicago B2B teams launch paid search or LinkedIn campaigns, sending website form payloads synchronously into bloated Salesforce orgs often triggers Apex CPU timeouts or duplicate Contact records that ruin sales attribution across regional territories.",
      "Our Salesforce setup and integration framework places a resilient Redis or SQS webhook buffer between your web properties and Salesforce, deduplicating accounts via indexed SOQL queries and bundling upserts through the Composite API, Bulk API 2.0, or Pub/Sub event streams so marketing leads reach reps instantaneously.",
      "Inside Sales Cloud and Service Cloud, our remote Apex and LWC engineers consolidate tangled Process Builders into deterministic Record-Triggered Flows, enforce strict FLS/CRUD security reviews, and replace slow Visualforce screens with responsive Lightning Web Components built cleanly in SFDX Git repositories."
    ],
    pillars: [
      {
        title: "Clean Salesforce Setup & Data Hygiene",
        detail:
          "Structured Sales Cloud territory rules, validation gates, and indexed duplicate-matching rules for clean pipeline reporting."
      },
      {
        title: "Loss-Free Lead Generation Webhooks",
        detail:
          "Asynchronous queue ingestion ensuring zero dropped inbound leads during traffic bursts or Salesforce maintenance windows."
      },
      {
        title: "CDC & Kafka Enterprise Streaming",
        detail:
          "Event-driven Change Data Capture pipelines linking Chicago ERP billing and customer portals cleanly without polling limits."
      },
      {
        title: "LWC Performance & CPQ Refactoring",
        detail:
          "Replacing slow Aura/Visualforce quoting tables with responsive Lightning Web Components and bulkified pricing rules."
      }
    ]
  },
  deliverablesHeading: "Chicago Salesforce Engineering Deliverables",
  deliverablesIntro:
    "Version-controlled CRM codebases built cleanly inside your sandboxes and SFDX Git repositories.",
  deliverables: [
    {
      title: "CRM Architecture & Lead Routing Setup",
      detail:
        "Custom Lead-to-Opportunity conversion logic, territory assignment Flows, and attribution UTM preservation."
    },
    {
      title: "Bulkified Apex & LWC Components",
      detail:
        "Governor-limit-safe triggers and fast custom quoting interfaces replacing legacy Visualforce pages."
    },
    {
      title: "Web, ERP & Marketing Integrations",
      detail:
        "Resilient bidirectional REST, Composite API, and Change Data Capture bridges to Next.js and ERPs."
    },
    {
      title: "Security Profiles & FLS Hardening",
      detail:
        "Least-privilege permission sets, sharing rules, and Shield field encryption aligned with compliance audits."
    },
    {
      title: "Automated Apex Tests & CI/CD",
      detail:
        "Sandbox-to-production deployment pipelines backed by >= 85% automated Apex test coverage."
    }
  ],
  techStack: [
    "Salesforce Sales & Service Cloud",
    "Lightning Web Components (LWC)",
    "Apex Async & Record Flows",
    "Change Data Capture (CDC)",
    "Composite API & Webhooks",
    "SFDX CLI & GitHub Actions"
  ],
  caseStudy,
  faqs: [
    {
      question: "How much does hiring Salesforce consultants in Chicago cost?",
      answer:
        "Fixed-scope Salesforce setups, lead-routing builds, and Apex rescues vary by integration count and org size—[PLACEHOLDER: insert Chicago Salesforce cost range] provided after discovery."
    },
    {
      question: "How does a remote Kolkata Salesforce squad compare to local Chicago agencies?",
      answer:
        "You talk directly to the senior Apex and LWC developers committing to your SFDX repository during daily Central Time overlap hours, without paying Chicago agency account-management overhead."
    },
    {
      question: "How fast can you complete a Salesforce setup or lead-generation integration?",
      answer:
        "Clean greenfield Sales Cloud setups or webhook/lead-routing fixes typically wrap up in 2 to 4 weeks; larger ERP and multi-cloud migrations run in two-week sprint phases."
    },
    {
      question: "Who owns the custom Apex, Flows, and integration middleware?",
      answer:
        "Your Chicago team retains Day 1 access to Git repositories and Salesforce sandboxes, with 100% exclusive IP ownership transferred upon final payment."
    },
    {
      question: "Do you offer ongoing Salesforce maintenance and release management?",
      answer:
        "Yes. A 30-day warranty covers every launch, with optional monthly retainers for ongoing Flow enhancements, release regression checks, and API monitoring."
    },
    {
      question: "How do you protect sensitive customer data under Illinois privacy expectations?",
      answer:
        "We coordinate with your security team to apply Shield encryption, strict profile/permission-set scoping, and audit-logged API credentials."
    }
  ],
  outboundLinks: {
    primaryServiceUrl: "/salesforce/",
    primaryServiceLabel: "Visit Full Salesforce Practice",
    contactUrl: "/contact/?service=salesforce",
    blogUrl: "/blog/salesforce-platform-events-change-data-capture-kafka/",
    blogLabel: "Event-Driven Salesforce Architecture: CDC & Kafka",
    authorityCategory: "salesforce"
  },
  inboundContextLinksHeading: "Related Chicago & Salesforce Hubs",
  relatedLinks: [
    {
      label: "Illinois Software & Cloud Directory",
      sublabel: "Parent state engineering overview",
      href: "/locations/illinois/"
    },
    {
      label: "Technical SEO Services in Chicago",
      sublabel: "Crawl budget, JSON-LD & Core Web Vitals",
      href: "/locations/illinois/chicago/seo-technical-seo/"
    },
    {
      label: "Salesforce Consultant in Nashville",
      sublabel: "Healthcare & logistics CRM engineering",
      href: "/locations/tennessee/nashville/salesforce-consulting/"
    },
    {
      label: "Salesforce Consultants in Boston",
      sublabel: "Sales Cloud & LWC architecture",
      href: "/locations/massachusetts/boston/salesforce-consulting/"
    },
    {
      label: "Chicago Web & Portal Development",
      sublabel: "Next.js portals connected to Salesforce",
      href: "/locations/illinois/chicago/website-development/"
    }
  ],
  relatedReading: [
    {
      slug: "salesforce-implementation-cost-2026",
      anchor: "How Enterprise Salesforce Consulting Costs Scale in 2026"
    },
    {
      slug: "salesforce-setup-checklist-first-30-days",
      anchor: "Chicago Salesforce Setup Checklist for Weeks 1 to 4"
    }
  ],
  defaultFormProjectType: "Salesforce Consulting & Integrations"
};

export default function Page() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
