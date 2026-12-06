import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "UI/UX Design Services in Atlanta, GA",
  description:
    "Remote UI/UX design, tokenized Figma systems & WCAG 2.2 AA interfaces for Atlanta FinTech, SaaS & logistics teams. Request a 24h quote.",
  path: "/locations/georgia/atlanta/ui-ux-design/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find((p) => p.slug === "modular-analytics-design-system") ||
  PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "atlanta-ui-ux-design",
  canonicalPath: "/locations/georgia/atlanta/ui-ux-design/",
  locationLabel: "Atlanta, GA",
  areaName: "Atlanta",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Atlanta",
  parentStateName: "Georgia",
  parentStateSlug: "georgia",
  serviceCategoryLabel: "Product Design & Frontend Systems",
  serviceName: "UI/UX Design Services & Design Systems",
  h1: "Atlanta UI/UX Design Services & Product Design Systems",
  heroImage: "/images/service_ui_ux.webp",
  heroImageAlt: "Figma design systems and product UI/UX engineering for Atlanta SaaS",
  directAnswerParagraphs: [
    "We provide Atlanta UI/UX design services built specifically for engineering handoff—combining UX information architecture audits, interactive Figma prototypes, and tokenized Figma-to-React/Tailwind design systems for Transaction Alley FinTechs, Tech Square SaaS teams, and Southeast freight networks. Our product designers and frontend architects eliminate trial-signup drop-offs, form abandonment, and UI inconsistency across web and mobile apps.",
    "From Kolkata, India, our senior design-engineering team partners remotely with Midtown, Buckhead, and Alpharetta product leads during daily Eastern Time business-hour overlap—conducting live interactive Figma critiques without claiming a physical Georgia studio."
  ],
  remoteOverlapBadges: [
    "Eastern Time Overlap · Remote from Kolkata",
    "Figma Tokens Mapped Directly to React"
  ],
  industriesHeading: "Industries we serve in Atlanta",
  industriesIntro:
    "Atlanta's payment processing, freight logistics, and enterprise SaaS corridors rely on clear, accessible workflows rather than decorative templates [VERIFY].",
  industries: [
    {
      name: "FinTech & Payment Processing (Transaction Alley)",
      softwareNeed:
        "Needs high-trust merchant onboarding flows, compliance-verified settlement dashboards, and clear error recovery UX [VERIFY]."
    },
    {
      name: "Supply Chain & Freight Tech",
      softwareNeed:
        "Needs dense dispatch tables, keyboard-first operator shortcuts, and mobile driver companion layouts tuned for fast scanning [VERIFY]."
    },
    {
      name: "B2B SaaS (Midtown & Tech Square)",
      softwareNeed:
        "Needs tokenized Figma component libraries paired with React/Tailwind primitives to triple frontend feature velocity [VERIFY]."
    },
    {
      name: "HealthTech & Clinical Operations",
      softwareNeed:
        "Needs WCAG 2.2 AA contrast compliance, plain-language patient scheduling, and accessible screen-reader navigation [VERIFY]."
    }
  ],
  timezoneHeading: "Atlanta (ET) vs. Kolkata Studio Timezone Overlap",
  timezoneName: "Eastern Time",
  timezoneRows: [
    {
      window: "Live Design Critiques & UX Reviews",
      clientTime: "[PLACEHOLDER: confirm hours] (Morning ET)",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Evening IST)",
      focus: "Figma prototype walkthroughs, component reviews & dev handoffs"
    },
    {
      window: "Token Architecture & Prototyping",
      clientTime: "Overnight ET iteration cycle",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Daytime IST)",
      focus: "Wireframes, Figma variable tokens, WCAG contrast & React specs"
    }
  ],
  architectureSection: {
    eyebrow: "Design Engineering Without Handoff Drift",
    heading: "Figma Variables Built by People Who Also Write Production React",
    paragraphs: [
      "Static agency mockups routinely break when engineers try implementing them in responsive Next.js or Flutter apps—leaving Atlanta SaaS and payments teams with mismatched spacing, inaccessible contrast ratios, fragmented modal behaviors, and endless visual QA tickets across engineering sprints.",
      "Because our UI/UX specialists work side by side with frontend architects inside your repositories, every Figma spacing token, semantic color role, interactive state matrix (hover, focus-visible, disabled, loading, empty, error), and fluid breakpoint maps directly to production Tailwind CSS variables and typed React component props.",
      "From Transaction Alley merchant portals to freight dispatch tables in Midtown and Alpharetta, we test keyboard tab order, screen-reader landmarks (WCAG 2.2 AA), and image/skeleton aspect ratios up front so Cumulative Layout Shift stays under 0.05 on production mobile connections."
    ],
    pillars: [
      {
        title: "UX Funnel & IA Remediation",
        detail:
          "Identifying onboarding friction and restructuring complex navigation before polishing visual layers."
      },
      {
        title: "40+ Tokenized UI Components",
        detail:
          "Auto-layout Figma libraries covering forms, tables, modals, and responsive breakpoints ready for engineering."
      },
      {
        title: "WCAG 2.2 AA Accessibility",
        detail:
          "Keyboard focus rings, ARIA labels, and verified color contrast baked into every interactive state across forms and modals."
      },
      {
        title: "Conversion-Focused Onboarding Flows",
        detail:
          "Progressive disclosure sign-up steps, inline form validation, and clear recovery messaging tuned for FinTech & SaaS activation."
      }
    ]
  },
  deliverablesHeading: "Atlanta UI/UX Design Deliverables",
  deliverablesIntro:
    "Editable Figma master files and production-ready code specifications committed directly to your workspace with zero vendor lock-in.",
  deliverables: [
    {
      title: "UX Audit & User Flow Maps",
      detail:
        "Annotated teardowns of drop-off points, navigation architecture, and mobile usability gaps across key product funnels."
    },
    {
      title: "Interactive Figma Prototypes",
      detail:
        "Clickable stakeholder-ready prototypes testing critical user journeys before writing backend code."
    },
    {
      title: "Design System & Token Library",
      detail:
        "Versioned Figma variables for typography, color, elevation, spacing, and reusable application components."
    },
    {
      title: "Responsive & Accessibility QA Pack",
      detail:
        "Documented contrast ratios, tab-order specs, and breakpoint rules tested across desktop, tablet, and mobile viewports."
    },
    {
      title: "Tailwind / React Component Specs",
      detail:
        "Optional TypeScript UI component code committed directly into your frontend repository."
    }
  ],
  techStack: [
    "Figma & Variables API",
    "Design Tokens & Style Dictionary",
    "WCAG 2.2 AA Accessibility",
    "Next.js / React / Tailwind CSS",
    "Interactive Prototyping",
    "Core Web Vitals UX Ergonomics"
  ],
  caseStudy,
  faqs: [
    {
      question: "How much do UI/UX design services cost in Atlanta?",
      answer:
        "Focused UX audits and Figma design systems scale by screen count and component complexity—[PLACEHOLDER: insert Atlanta UI/UX engagement cost range] quoted on fixed milestones."
    },
    {
      question: "How does a remote Kolkata UX team compare to a local Atlanta design studio?",
      answer:
        "You work directly with senior product designers and frontend engineers during Eastern Time morning overlap—getting production-ready tokens rather than bloated branding slide decks."
    },
    {
      question: "What is the typical timeline for a Figma design system or app redesign?",
      answer:
        "Focused UX audits and core flows typically complete in 2 to 3 weeks, while full multi-screen SaaS design systems and prototypes ship in 4 to 6 weeks."
    },
    {
      question: "Who owns the Figma master files and component assets?",
      answer:
        "Your Atlanta team works inside Figma files shared with your organization from Day 1, receiving 100% exclusive ownership upon final payment."
    },
    {
      question: "Do you support ongoing product design updates after launch?",
      answer:
        "Yes. Launches include a 30-day implementation support window for dev handoff questions, plus optional monthly retainers for new product features."
    },
    {
      question: "Can you design accessible UIs meeting financial and healthcare compliance?",
      answer:
        "Yes. We design strictly to WCAG 2.2 AA contrast and keyboard standards alongside clear consent/privacy UX patterns for Atlanta regulated teams."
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
  inboundContextLinksHeading: "Related Georgia & Product Design Hubs",
  relatedLinks: [
    {
      label: "Georgia Software & Engineering Hub",
      sublabel: "Parent state directory (Atlanta, Alpharetta, Savannah)",
      href: "/locations/georgia/"
    },
    {
      label: "UX Design Agency in Baltimore",
      sublabel: "Mid-Atlantic product design & accessibility",
      href: "/locations/maryland/baltimore/ui-ux-design/"
    },
    {
      label: "UI/UX Design Consultancy in Minneapolis",
      sublabel: "MedTech & enterprise design systems",
      href: "/locations/minnesota/minneapolis/ui-ux-design/"
    },
    {
      label: "User Experience Design in Dallas",
      sublabel: "Central Time SaaS Figma systems",
      href: "/locations/texas/dallas/ui-ux-design/"
    },
    {
      label: "Atlanta Salesforce Consulting",
      sublabel: "CRM workflows & LWC engineering",
      href: "/locations/georgia/atlanta/salesforce-consulting/"
    },
    {
      label: "Atlanta Next.js Web Development",
      sublabel: "Fast React web platforms",
      href: "/locations/georgia/atlanta/website-development/"
    }
  ],
  relatedReading: [
    {
      slug: "ux-audit-checklist-web-apps",
      anchor: "25-Point UX Audit Checklist Before Redesigning a Web App"
    },
    {
      slug: "ui-ux-design-cost-us-agency-vs-freelancer-vs-studio",
      anchor: "Comparing US Agency, Freelancer & Remote Studio UI/UX Costs"
    }
  ],
  defaultFormProjectType: "UI/UX Design & Design Systems"
};

export default function Page() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
