import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "UI/UX Design Consultancy in Minneapolis, MN",
  skipBrandSuffix: true,
  description:
    "Remote UI/UX design consultancy for Minneapolis MedTech, retail, and enterprise SaaS teams. Tokenized Figma systems & CT overlap. Request a 24h quote.",
  path: "/locations/minnesota/minneapolis/ui-ux-design/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find((p) => p.slug === "modular-analytics-design-system") ||
  PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "minneapolis-ui-ux-design",
  canonicalPath: "/locations/minnesota/minneapolis/ui-ux-design/",
  locationLabel: "Minneapolis, MN",
  areaName: "Minneapolis",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Minneapolis",
  parentStateName: "Minnesota",
  parentStateSlug: "minnesota",
  serviceCategoryLabel: "Product Design & UX Systems",
  serviceName: "User Interface Design Consultancy",
  h1: "User Interface Design Consultancy in Minneapolis, MN",
  heroImage: "/images/service_ui_ux.webp",
  heroImageAlt: "User interface design consultancy and Figma tokens for Minneapolis teams",
  directAnswerParagraphs: [
    "We operate as a remote user interface design consultancy for Minneapolis, St. Paul, and Twin Cities Medical Alley MedTech firms, multi-brand retailers, and enterprise SaaS engineering teams. Our product designers and UI engineers deliver accessible Figma variable systems, high-clarity clinical and analytics interfaces, and interactive prototypes structured cleanly for React, Tailwind CSS, Flutter, and Shopify builds.",
    "From Kolkata, India, our team collaborates daily with North Loop and Downtown Minneapolis stakeholders on Central Time morning overlap, eliminating communication gaps between Figma architecture and frontend pull requests."
  ],
  remoteOverlapBadges: [
    "Central Time Overlap · Remote from Kolkata",
    "MedTech, Retail & Enterprise Figma Systems"
  ],
  industriesHeading: "Industries we serve in Minneapolis",
  industriesIntro:
    "Twin Cities product teams build regulated medical software, omnichannel retail tools, and industrial platforms requiring rock-solid UX clarity [VERIFY].",
  industries: [
    {
      name: "Medical Alley MedTech & Clinical Devices",
      softwareNeed:
        "Needs human-factors-conscious clinician dashboards, patient onboarding clarity, and WCAG 2.2 AA accessibility across web and tablet viewports [VERIFY]."
    },
    {
      name: "Twin Cities Omnichannel Retail & DTC",
      softwareNeed:
        "Needs modular merchandising design tokens, mobile cart-drawer UX, and fast checkout flows tested for low layout shift [VERIFY]."
    },
    {
      name: "Enterprise FinTech & Insurance",
      softwareNeed:
        "Needs error-proof multi-step quoting calculators, accessible form validation, and unified internal portal UIs [VERIFY]."
    },
    {
      name: "Agri-Food & Supply Chain Software",
      softwareNeed:
        "Needs offline-tolerant field UX patterns, clear data visualizations, and high-contrast outdoor tablet interfaces [VERIFY]."
    }
  ],
  timezoneHeading: "Minneapolis (CT) vs. Kolkata Studio Timezone Overlap",
  timezoneName: "Central Time",
  timezoneRows: [
    {
      window: "Live Design Reviews & Dev Sync",
      clientTime: "[PLACEHOLDER: confirm hours] (Morning CT)",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Evening IST)",
      focus: "Prototype walkthroughs, accessibility reviews & sprint demos"
    },
    {
      window: "UI Systems & Component Creation",
      clientTime: "Overnight CT build cycle",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Daytime IST)",
      focus: "Figma variables, dark/light themes, states & Tailwind specs"
    }
  ],
  architectureSection: {
    eyebrow: "Systematic UI Architecture for Twin Cities Teams",
    heading: "Scaling Multi-Product Interfaces with Tokenized Component Libraries",
    paragraphs: [
      "As Minneapolis SaaS, retail, and MedTech products expand across clinical portals, enterprise dashboards, and consumer mobile apps, hardcoded one-off styles create UX fragmentation, inconsistent error handling, and slow frontend release velocity across engineering squads.",
      "Our user interface design consultancy structures multi-brand Figma variable tokens—covering semantic typography scales, accessible high-contrast palettes, focus rings, and responsive spacing grids—paired with documented React, Tailwind CSS, and Flutter specs so teams reuse vetted patterns.",
      "Across Medical Alley and Twin Cities retail corridors, we test keyboard tab sequences, assistive screen-reader ARIA states, and media slot dimensions before engineering handoff begins, safeguarding WCAG 2.2 AA accessibility alongside mobile Core Web Vitals performance."
    ],
    pillars: [
      {
        title: "Multi-Brand Figma Variables",
        detail:
          "Semantic design tokens enabling shared component maintenance across web portals and mobile platforms."
      },
      {
        title: "Data-Dense Analytics UX",
        detail:
          "Configurable charts, filter drawers, and bulk action tables engineered for low cognitive load."
      },
      {
        title: "MNCDPA & Accessibility Readiness",
        detail:
          "Privacy-transparent preference UIs and WCAG 2.2 AA keyboard/screen-reader conformance built into clinical & retail views."
      },
      {
        title: "Cross-Platform Mobile Token Parity",
        detail:
          "Aligned typography, spacing, and adaptive rules supporting Next.js web portals alongside Flutter and SwiftUI mobile apps."
      }
    ]
  },
  deliverablesHeading: "Minneapolis UI/UX Consultancy Deliverables",
  deliverablesIntro:
    "Structured design artifacts, Figma variable systems, and component guidelines delivered straight to your Twin Cities product team.",
  deliverables: [
    {
      title: "Product UX & Heuristic Audit",
      detail:
        "Pinpointing workflow friction, conversion leaks, and WCAG accessibility violations across key customer & clinician screens."
    },
    {
      title: "Interactive User Journeys",
      detail:
        "End-to-end clickable Figma prototypes ready for stakeholder alignment, MedTech human-factors reviews, and user testing."
    },
    {
      title: "Tokenized Design System",
      detail:
        "Scalable component library covering forms, tables, empty states, notifications, and responsive breakpoints."
    },
    {
      title: "Accessibility & Layout Shift Specs",
      detail:
        "Documented focus states, ARIA landmarks, and image reservation rules preventing CLS spikes in React builds."
    },
    {
      title: "Developer Handoff & Pairing",
      detail:
        "Tailwind/React token exports and sprint-by-sprint visual QA with your Minneapolis engineering squad."
    }
  ],
  techStack: [
    "Figma Design Tokens",
    "WCAG 2.2 AA Accessibility",
    "Next.js / React / Tailwind",
    "Flutter & SwiftUI Design Specs",
    "Interactive Prototyping"
  ],
  caseStudy,
  faqs: [
    {
      question: "How much does a UI/UX design consultancy engagement in Minneapolis cost?",
      answer:
        "Project cost varies by screen count, clinical or enterprise user research depth, and Figma component library scope—[PLACEHOLDER: insert Minneapolis UI/UX cost range] shared on transparent fixed milestones after discovery, with full repository and Figma workspace ownership retained by your Twin Cities team."
    },
    {
      question: "What is the advantage of a remote Kolkata UI/UX team over a Twin Cities agency?",
      answer:
        "You work directly with senior product designers and UI engineers who map tokens straight into React/Tailwind during daily Central Time overlap, without paying large agency retainers."
    },
    {
      question: "How long does it take to deliver a Twin Cities design system or portal redesign?",
      answer:
        "UX audits and clickable prototypes take 2 to 3 weeks; full tokenized multi-screen Figma design systems typically finish in 4 to 6 weeks."
    },
    {
      question: "Who retains ownership of Figma libraries and design assets?",
      answer:
        "Your Minneapolis organization accesses shared Figma files from Day 1 and receives full IP ownership upon final payment."
    },
    {
      question: "Can we retain your designers for ongoing feature sprints after launch?",
      answer:
        "Yes. After 30 days of included handoff QA support, ongoing retainers cover new product modules, A/B test variants, and accessibility audits."
    },
    {
      question: "How do you address accessibility and Minnesota privacy expectations in UI work?",
      answer:
        "We design to WCAG 2.2 AA standards and align cookie/consent preference UIs with Minnesota Consumer Data Privacy Act (MNCDPA) requirements."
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
  inboundContextLinksHeading: "Related Minnesota & Product Design Hubs",
  relatedLinks: [
    {
      label: "Minnesota Software & Engineering Hub",
      sublabel: "Parent state directory (Minneapolis & St. Paul)",
      href: "/locations/minnesota/"
    },
    {
      label: "Atlanta UI/UX Design Services",
      sublabel: "FinTech & B2B SaaS Figma systems",
      href: "/locations/georgia/atlanta/ui-ux-design/"
    },
    {
      label: "UX Design Agency in Baltimore",
      sublabel: "BioHealth & cyber accessibility UI/UX",
      href: "/locations/maryland/baltimore/ui-ux-design/"
    },
    {
      label: "User Experience Design in Dallas",
      sublabel: "Central Time product UX architecture",
      href: "/locations/texas/dallas/ui-ux-design/"
    },
    {
      label: "Minneapolis Next.js Web Development",
      sublabel: "Sub-second App Router engineering",
      href: "/locations/minnesota/minneapolis/website-development/"
    },
    {
      label: "Houston Field Android Engineering",
      sublabel: "Offline-first Kotlin tablet & field UIs",
      href: "/locations/texas/houston/android-app-development/"
    }
  ],
  relatedReading: [
    {
      slug: "ux-audit-checklist-web-apps",
      anchor: "SaaS & MedTech UX Audit Checklist: 25 Essential Checks"
    },
    {
      slug: "ui-ux-design-cost-us-agency-vs-freelancer-vs-studio",
      anchor: "What UI/UX Product Design Costs for US Teams in 2026"
    }
  ],
  defaultFormProjectType: "UI/UX Design & Design Systems"
};

export default function Page() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
