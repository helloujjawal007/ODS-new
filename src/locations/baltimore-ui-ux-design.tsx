import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "UX Design Agency in Baltimore, MD",
  description:
    "Remote UX design agency for Baltimore, MD healthcare, cybersecurity & construction teams. Accessible Figma systems & ET overlap. Get a quote.",
  path: "/locations/maryland/baltimore/ui-ux-design/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find((p) => p.slug === "modular-analytics-design-system") ||
  PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "baltimore-ui-ux-design",
  canonicalPath: "/locations/maryland/baltimore/ui-ux-design/",
  locationLabel: "Baltimore, MD",
  areaName: "Baltimore",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Baltimore",
  parentStateName: "Maryland",
  parentStateSlug: "maryland",
  serviceCategoryLabel: "Product Design & UX Architecture",
  serviceName: "UX Design Agency & Product Systems",
  h1: "UX Design Agency in Baltimore, MD",
  heroImage: "/images/service_ui_ux.webp",
  heroImageAlt: "Product UX design and WCAG accessibility architecture for Baltimore teams",
  directAnswerParagraphs: [
    "We operate as a remote UX design agency serving Baltimore, Maryland organizations across BioHealth clinics, Harbor East cybersecurity platforms, Port of Baltimore logistics portals, and commercial construction software. Our product designers deliver research-backed user workflows, clickable Figma prototypes, and WCAG 2.2 AA tokenized design systems engineered specifically for clean React, Next.js, and mobile implementation.",
    "Based in Kolkata, India, our senior UX engineers sync daily with Baltimore product managers and Azure developers on Eastern Time business-hour overlap, handing off structured Figma variables and accessible component specs rather than unbuildable visual slides."
  ],
  remoteOverlapBadges: [
    "Eastern Time Overlap · Remote from Kolkata",
    "WCAG 2.2 AA & MODPA-Conscious UX"
  ],
  industriesHeading: "Industries we serve in Baltimore",
  industriesIntro:
    "Baltimore digital teams build data-dense clinical, security, and field-operations portals where usability directly governs adoption and compliance [VERIFY].",
  industries: [
    {
      name: "BioHealth & Clinical Care Systems",
      softwareNeed:
        "Needs accessible patient portals, plain-language telehealth booking, and role-scoped clinician dashboards meeting WCAG 2.2 AA [VERIFY]."
    },
    {
      name: "Cybersecurity & Compliance Platforms",
      softwareNeed:
        "Needs clear threat-triage tables, audit log filtering, and low-friction RBAC configuration screens [VERIFY]."
    },
    {
      name: "Commercial Construction & Field Tech",
      softwareNeed:
        "Needs high-contrast, glove-friendly field tablet interfaces for daily superintendent logs, RFIs, and blueprint sign-offs [VERIFY]."
    },
    {
      name: "Port Logistics & Regional Commerce",
      softwareNeed:
        "Needs B2B self-serve ordering dashboards, shipment visibility timelines, and mobile-first checkout UX [VERIFY]."
    }
  ],
  timezoneHeading: "Baltimore (ET) vs. Kolkata Studio Timezone Overlap",
  timezoneName: "Eastern Time",
  timezoneRows: [
    {
      window: "Live UX Workshops & Figma Reviews",
      clientTime: "[PLACEHOLDER: confirm hours] (Morning ET)",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Evening IST)",
      focus: "Stakeholder usability walkthroughs & developer handoff calls"
    },
    {
      window: "Wireframing & Component Design",
      clientTime: "Overnight ET design turnarounds",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Daytime IST)",
      focus: "Figma component tokens, keyboard specs & responsive prototypes"
    }
  ],
  architectureSection: {
    eyebrow: "Practical UX Engineered for Regulated Maryland Workflows",
    heading: "Turning Complex Enterprise Screens into Intuitive Daily Tools",
    paragraphs: [
      "Baltimore teams running legacy .NET portals, clinical patient registries, or construction estimating tools often lose staff productivity to cluttered fifteen-tab forms, invisible validation failures, and broken tablet layouts out in the field.",
      "We audit real operator tasks and support tickets first, streamline bloated workflows into clear progressive disclosure, and assemble tokenized Figma component libraries directly compatible with Tailwind CSS, Next.js, and Azure App Service web portals.",
      "Because our product designers pair directly with senior frontend engineers in Kolkata on Eastern Time morning overlap, interactive prototypes transition rapidly into WCAG 2.2 AA accessible components with Maryland Online Data Privacy Act (MODPA) transparent consent controls and predictable keyboard navigation."
    ],
    pillars: [
      {
        title: "Field & Tablet Ergonomics",
        detail:
          "Outdoor-readable contrast, oversized touch targets, and offline-state feedback for field engineers."
      },
      {
        title: "MODPA & Privacy-Clear UX",
        detail:
          "Transparent preference controls and clean permission UIs aligned with Maryland privacy workflows."
      },
      {
        title: "Engineering-Ready Figma Tokens",
        detail:
          "Exact spacing, color, and state variables structured for zero-ambiguity frontend implementation across React and Razor/Azure views."
      },
      {
        title: "Clinical & Cyber Triage Clarity",
        detail:
          "Scannable alert hierarchies, plain-language empty states, and progressive filter drawers designed for busy Baltimore operators."
      }
    ]
  },
  deliverablesHeading: "Baltimore UX Design Deliverables",
  deliverablesIntro:
    "Focused user-experience assets delivered with transparent sprint milestones, interactive Figma handoffs, and accessibility sign-offs.",
  deliverables: [
    {
      title: "Usability & Accessibility Audit",
      detail:
        "Actionable review of friction points, keyboard navigation gaps, and mobile Core Web Vitals UX bottlenecks across existing screens."
    },
    {
      title: "Information Architecture & Flows",
      detail:
        "Clean sitemap structures, multi-role navigation permissions, and simplified onboarding journeys tuned for enterprise adoption."
    },
    {
      title: "Tokenized Figma Component Kit",
      detail:
        "Reusable dark/light or enterprise components with documented hover, error, focus-visible, and loading states."
    },
    {
      title: "Interactive Usability Prototypes",
      detail:
        "Clickable user-testing flows ready for Harbor East stakeholder reviews, clinician walkthroughs, and pre-build validation."
    },
    {
      title: "Frontend Handoff & QA Pairing",
      detail:
        "Direct pairing with your React, Azure, or Shopify engineers—or full build delivery by our senior engineering team."
    }
  ],
  techStack: [
    "Figma & Auto Layout Tokens",
    "WCAG 2.2 AA Standards",
    "MODPA Consent UX Patterns",
    "Next.js / Tailwind UI Specs",
    "Mobile iOS & Android Guidelines"
  ],
  caseStudy,
  faqs: [
    {
      question: "How much does a UX design agency engagement in Baltimore cost?",
      answer:
        "Scope depends on whether you need a focused product UX audit, a multi-role dashboard redesign, or a full design system—[PLACEHOLDER: insert Baltimore UX design cost range]."
    },
    {
      question: "How does working remotely with Kolkata compare to hiring locally in Baltimore?",
      answer:
        "You get direct Eastern Time collaboration with senior UX designers who understand React, Azure portals, and accessibility code, without Baltimore agency overhead."
    },
    {
      question: "How long does a Baltimore UX redesign or design system take?",
      answer:
        "UX audits and core wireframes take 2 weeks, while comprehensive tokenized Figma libraries and interactive prototypes typically complete in 4 to 6 weeks."
    },
    {
      question: "Who owns the Figma workspace and design tokens?",
      answer:
        "Your organization receives Day 1 visibility inside shared Figma files and full intellectual property ownership upon final payment."
    },
    {
      question: "Do you stay involved during frontend development and post-launch updates?",
      answer:
        "Yes. We include 30 days of implementation QA support and offer ongoing design retainers as your product roadmap expands."
    },
    {
      question: "Can you design around HIPAA-conscious and MODPA compliance needs?",
      answer:
        "Yes. We collaborate with your compliance leads to incorporate accessible consent flows, session-timeout states, and role-based portal screens."
    }
  ],
  outboundLinks: {
    primaryServiceUrl: "/services/ui-ux-design/",
    primaryServiceLabel: "View Full UI/UX Design Practice",
    contactUrl: "/contact/?service=uiux",
    blogUrl: "/blog/wcag-2-2-aa-keyboard-accessibility-react-tailwind/",
    blogLabel: "WCAG 2.2 AA Keyboard Accessibility in React & Tailwind",
    authorityCategory: "ui-ux-design"
  },
  inboundContextLinksHeading: "Related Maryland & UX Design Hubs",
  relatedLinks: [
    {
      label: "IT Consulting Maryland & Azure Hub",
      sublabel: "Parent state page (Baltimore, Gaithersburg, Construction IT)",
      href: "/locations/maryland/"
    },
    {
      label: "Baltimore BigCommerce & Shopify",
      sublabel: "High-speed Mid-Atlantic commerce storefronts",
      href: "/locations/maryland/baltimore/shopify-bigcommerce-development/"
    },
    {
      label: "Baltimore Next.js Web Development",
      sublabel: "Custom portals & Azure-hosted React builds",
      href: "/locations/maryland/baltimore/website-development/"
    },
    {
      label: "Chicago Technical SEO Audits",
      sublabel: "Core Web Vitals, layout shift & DOM hygiene",
      href: "/locations/illinois/chicago/seo-technical-seo/"
    },
    {
      label: "Atlanta UI/UX Design Services",
      sublabel: "East Coast FinTech & SaaS design systems",
      href: "/locations/georgia/atlanta/ui-ux-design/"
    },
    {
      label: "UI/UX Design Consultancy Minneapolis",
      sublabel: "MedTech & enterprise design systems",
      href: "/locations/minnesota/minneapolis/ui-ux-design/"
    }
  ],
  relatedReading: [
    {
      slug: "ux-audit-checklist-web-apps",
      anchor: "Running a 25-Check SaaS & Web App UX Audit"
    },
    {
      slug: "ui-ux-design-cost-us-agency-vs-freelancer-vs-studio",
      anchor: "UI/UX Design Pricing Models Across the US Market"
    }
  ],
  defaultFormProjectType: "UI/UX Design & Design Systems"
};

export default function Page() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
