import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Custom Software Development Company in New Jersey",
  skipBrandSuffix: true,
  description:
    "Remote custom software, Next.js, Salesforce & cloud engineering for New Jersey FinTech and pharma teams. Daily ET overlap. Get a quote in 24 hours.",
  path: "/locations/new-jersey/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find((p) => p.slug === "fintech-portfolio-dashboard") ||
  PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "new-jersey",
  canonicalPath: "/locations/new-jersey/",
  locationLabel: "New Jersey",
  areaName: "New Jersey",
  areaType: "State",
  areaWikiUrl: "https://en.wikipedia.org/wiki/New_Jersey",
  serviceCategoryLabel: "Statewide Custom Software & Cloud Engineering",
  serviceName: "Custom Software Development & Cloud Architecture",
  h1: "Custom Software Development in New Jersey",
  heroImage: "/images/locations/location_new-jersey_hero.webp",
  heroImageAlt:
    "Custom software engineering and cloud platforms for New Jersey enterprises",
  directAnswerParagraphs: [
    "We partner with product leaders, CTOs, and operations directors across New Jersey—from Jersey City and Hoboken along the Hudson River to Princeton, Newark, Edison, and Morristown—to engineer custom Next.js web platforms, Salesforce CRM integrations, mobile apps, and compliant cloud backends.",
    "Our engineering studio operates remotely from Kolkata, India with daily Eastern Time (ET) morning overlap. Instead of juggling fragmented freelance contractors or bloated agency retainers, New Jersey businesses work directly with senior architects who write production code, enforce NJ S332 data-privacy controls, and commit cleanly to your repositories."
  ],
  remoteOverlapBadges: [
    "Eastern Time Overlap · Remote from Kolkata",
    "Custom Software, FinTech & Life Sciences"
  ],
  industriesHeading: "Industries we serve in New Jersey",
  industriesIntro:
    "New Jersey's corridor connects Wall Street FinTech infrastructure, Central Jersey pharmaceuticals, and Northeast port logistics. State sector profiles below are marked [VERIFY].",
  industries: [
    {
      name: "Jersey City & Hoboken FinTech Infrastructure [VERIFY]",
      softwareNeed:
        "Hudson County financial technology firms need low-latency Next.js client portals, SOC 2-ready RBAC audit trails, and strict server-side validation for institutional reporting."
    },
    {
      name: "Princeton & Route 1 Pharma / Life Sciences [VERIFY]",
      softwareNeed:
        "Biopharma and clinical research organizations require validated data collection portals, HIPAA-aligned mobile trial companions, and Salesforce Health Cloud workflows."
    },
    {
      name: "Newark & Port Elizabeth Supply Chain Tech [VERIFY]",
      softwareNeed:
        "Freight forwarders, customs brokers, and 3PL warehouses rely on EDI integration bridges, real-time shipment dashboards, and offline Android warehouse apps."
    },
    {
      name: "Edison & Morristown B2B SaaS & Telecom [VERIFY]",
      softwareNeed:
        "Multi-tenant SaaS products, billing automation engines, automated CI/CD Kubernetes pipelines, and technical SEO architecture to drive organic US enterprise leads."
    }
  ],
  timezoneHeading: "New Jersey (ET) & Kolkata remote overlap",
  timezoneName: "Eastern Time (America/New_York)",
  timezoneRows: [
    {
      window: "NJ Morning Engineering Standup",
      clientTime: "8:00 AM – 11:30 AM ET [PLACEHOLDER: confirm hours]",
      kolkataTime: "6:30 PM – 10:00 PM IST (EST) / 5:30 PM – 9:00 PM IST (EDT) [PLACEHOLDER: confirm hours]",
      focus: "Architecture reviews, sprint planning, security sign-offs, and live demos"
    },
    {
      window: "Overnight Deep Implementation",
      clientTime: "11:30 AM – 6:00 PM ET",
      kolkataTime: "Dedicated IST build day",
      focus: "Full-stack TypeScript features, Salesforce Apex triggers, and automated Playwright suites"
    },
    {
      window: "Morning Pull Request Ready",
      clientTime: "8:00 AM ET Next Business Day",
      kolkataTime: "6:30 PM IST",
      focus: "Code diffs, test reports, and Vercel/AWS preview deployments awaiting NJ review"
    }
  ],
  architectureSection: {
    eyebrow: "New Jersey Compliance & Software Delivery",
    heading: "Privacy-first architecture built around New Jersey S332 and enterprise audits",
    paragraphs: [
      "Enacted under New Jersey law (NJDPA / S332), covered New Jersey controllers must enforce strict data minimization, explicit consent signals, universal opt-out recognition, and consumer deletion workflows. We bake Consent Mode v2 gating, encrypted PII isolation, and automated audit logs into custom web and mobile software from sprint one.",
      "Because Kolkata runs 9.5 to 10.5 hours ahead of New Jersey, your internal product managers wrap up reviews by late morning ET while our engineers execute feature builds, database migrations, and automated test verification overnight."
    ],
    pillars: [
      {
        title: "Full-Stack Next.js & TypeScript Systems",
        detail:
          "Engineer server-rendered React portals with PostgreSQL/Prisma, strict Zod boundary validation, and zero client-side bundle bloat."
      },
      {
        title: "NJDPA / S332 Privacy & Cookie Readiness",
        detail:
          "Implement granular Google Consent Mode v2 state, audit-ready preference persistence, and PII redaction before analytics ever fires."
      },
      {
        title: "Salesforce & Legacy ERP Modernization",
        detail:
          "Connect legacy SQL servers or NetSuite instances to Salesforce Sales/Service Cloud via bulkified Apex and event-driven middleware."
      },
      {
        title: "Cloud Infrastructure & FinOps",
        detail:
          "Automate AWS and GCP infrastructure via Terraform, tighten IAM least privilege, and eliminate idle staging compute waste."
      }
    ]
  },
  deliverablesHeading: "New Jersey custom software deliverables",
  deliverablesIntro:
    "Fixed-scope software delivery and dedicated engineering capacity built around measurable staging checkpoints.",
  deliverables: [
    {
      title: "Enterprise Web Portals & Dashboards",
      detail:
        "High-throughput TypeScript and Next.js platforms built for institutional finance, healthcare, and B2B operations."
    },
    {
      title: "Custom API & Legacy Integration Layers",
      detail:
        "Typed GraphQL/REST middleware uniting fragmented SQL backends, billing providers, and CRM systems."
    },
    {
      title: "Mobile iOS & Android Engineering",
      detail:
        "Native Swift, Kotlin, or cross-platform apps supporting offline workflows and secure biometric auth."
    },
    {
      title: "Salesforce Architecture & Migration",
      detail:
        "Governor-safe Apex refactoring, LWC portals, and CPQ/CDC event integrations."
    },
    {
      title: "Security & Privacy Hardening",
      detail:
        "CSP headers, OWASP mitigation, role-based access enforcement, and consent compliance engineering."
    },
    {
      title: "Ongoing Engineering Retainers",
      detail:
        "SLA-backed upgrades, Core Web Vitals optimization, and continuous security patching."
    }
  ],
  techStack: [
    "Next.js 16 & React 19",
    "TypeScript",
    "PostgreSQL & Redis",
    "AWS & GCP",
    "Terraform & Docker",
    "Salesforce Apex & LWC",
    "Swift & Kotlin",
    "Node.js / Go Microservices",
    "Playwright CI Testing",
    "OpenTelemetry"
  ],
  caseStudy,
  faqs: [
    {
      question: "Where is Cloud Consultancy located if we engage you for a New Jersey project?",
      answer:
        "We are based in Kolkata, India and serve New Jersey companies remotely—we do not operate a physical New Jersey office or US phone center. Our workflow centers on reliable morning Eastern Time overlap [PLACEHOLDER: confirm hours] and transparent daily Git commits."
    },
    {
      question: "How much does custom software development cost for a New Jersey firm?",
      answer:
        "Project investment scales with integrations, compliance requirements, and platform scope. Discovery and MVP software builds typically begin around [PLACEHOLDER: insert starting software build range] under fixed-scope milestones."
    },
    {
      question: "Do your software builds account for the New Jersey Data Privacy Act (S332)?",
      answer:
        "Yes. We architect strict data-minimization patterns, consent-state enforcement before third-party analytics tags fire, universal opt-out handling, and clean export/deletion endpoints for customer records."
    },
    {
      question: "Can you integrate with existing Hudson County FinTech or healthcare systems?",
      answer:
        "Yes. We routinely build typed integration layers around REST/SOAP APIs, SFTP EDI feeds, Snowflake/BigQuery warehouses, and Salesforce orgs without forcing risky big-bang rewrites."
    },
    {
      question: "How do you protect intellectual property when working remotely from India?",
      answer:
        "Work happens directly inside your organization's GitHub, AWS, or GCP accounts under written NDA and work-for-hire IP assignment agreements—so you hold full control over codebases and cloud keys at all times."
    },
    {
      question: "Do you handle both initial product engineering and post-launch maintenance?",
      answer:
        "Yes. After shipping your initial release, we offer structured maintenance retainers covering dependency upgrades, uptime alerts, and incremental feature sprints."
    }
  ],
  outboundLinks: {
    primaryServiceUrl: "/services/website-development/",
    primaryServiceLabel: "Custom Web & Software Engineering Practice",
    contactUrl: "/contact/?service=web",
    blogUrl: "/blog/salesforce-platform-events-change-data-capture-kafka/",
    blogLabel: "Enterprise Event-Driven Architecture Guide",
    authorityCategory: "Web"
  },
  inboundContextLinksHeading: "Connected East Coast & specialized engineering hubs",
  relatedLinks: [
    {
      label: "New York Custom Software Hub",
      sublabel: "Adjacent tri-state financial and SaaS engineering corridor",
      href: "/locations/new-york/"
    },
    {
      label: "Baltimore UI/UX Design Services",
      sublabel: "Product discovery and Figma design systems across I-95",
      href: "/locations/maryland/baltimore/ui-ux-design/"
    },
    {
      label: "Chicago Salesforce Consultants",
      sublabel: "Enterprise CRM, Apex, and LWC integration engineering",
      href: "/locations/illinois/chicago/salesforce-consulting/"
    },
    {
      label: "Austin DevOps & Kubernetes Consulting",
      sublabel: "Terraform cloud automation and multi-region Kubernetes ops",
      href: "/locations/texas/austin/devops-consulting/"
    },
    {
      label: "All US Locations & Industries",
      sublabel: "Explore every remote US engineering market we serve",
      href: "/locations/"
    }
  ],
  relatedReading: [
    {
      slug: "custom-software-vs-off-the-shelf-saas",
      anchor: "Custom Software vs. Off-the-Shelf SaaS Decision Framework for US SMBs"
    }
  ],
  defaultFormProjectType: "Custom Software / SaaS Platform"
};

export default function NewJerseyLocationPage() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
