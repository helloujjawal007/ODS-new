import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "texas",
  "dallas",
  "ui-ux-design"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="texas"
      citySlug="dallas"
      serviceSlug="ui-ux-design"
      extraSection={{
        eyebrow: "Dallas Product UX & Tokenized Figma Systems",
        heading: "User Experience Design in Dallas",
        paragraphs: [
          "Enterprise B2B SaaS, logistics, and fintech companies across Uptown Dallas, Las Colinas, and Plano often struggle when growing product teams ship inconsistent interfaces and high-friction onboarding flows. Our user experience design practice pairs information architecture audits with reusable Figma variable libraries.",
          "Every component system we deliver maps design tokens directly to React and Tailwind CSS codebases with WCAG 2.2 AA contrast and keyboard navigation verification, eliminating design-to-engineering handoff drift."
        ],
        bullets: [
          {
            title: "Complex B2B Workflow Simplification",
            detail:
              "Task-flow mapping, multi-step onboarding prototypes, and data-dense table UX tuned for enterprise Dallas operators."
          },
          {
            title: "Figma-to-Code Design Tokens",
            detail:
              "Shared color, typography, and spacing variables synced directly to TypeScript component libraries."
          },
          {
            title: "Central Time Design Reviews",
            detail:
              "Live Figma walkthroughs and usability iterations scheduled during daily Dallas morning overlap hours."
          }
        ]
      }}
      extraFaqs={[
        {
          question: "How does your user experience design process integrate with Dallas engineering squads?",
          answer:
            "Our product designers and UI engineers join your Central Time Slack and sprint reviews, shipping interactive Figma prototypes alongside production-ready React and Tailwind components."
        },
        {
          question: "Do you audit existing Dallas SaaS products before rebuilding UI components?",
          answer:
            "Yes. We start with a heuristic UX and accessibility audit to pinpoint funnel drop-offs, keyboard traps, and mobile layout shifts before restructuring components."
        }
      ]}
      extraLinks={[
        {
          label: "Austin Salesforce Consulting",
          sublabel: "Central Texas CRM & RevOps engineering",
          href: "/locations/texas/austin/salesforce-consulting/"
        },
        {
          label: "Houston Android App Development",
          sublabel: "Enterprise & field mobile systems",
          href: "/locations/texas/houston/android-app-development/"
        },
        {
          label: "UI/UX Design System Practice",
          sublabel: "Full Figma & WCAG service details",
          href: "/services/ui-ux-design/"
        }
      ]}
    />
  );
}
