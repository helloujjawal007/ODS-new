import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "arizona",
  "phoenix",
  "seo-technical-seo"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="arizona"
      citySlug="phoenix"
      serviceSlug="seo-technical-seo"
      extraRelatedReading={[
        {
          slug: "google-december-2026-core-update-checklist-engineering-teams",
          anchor: "Pre-Rollout Engineering Checklist for the December 2026 Core Update"
        },
        {
          slug: "search-console-ai-performance-report-guide",
          anchor: "Interpreting AI Overviews Clicks & CTR in Search Console"
        },
        {
          slug: "structure-pages-for-long-conversational-searches",
          anchor: "Answer-First Page Structure for Complex Search Queries"
        },
        {
          slug: "nextjs-16-technical-seo-audit-checklist",
          anchor: "Next.js 16 Technical SEO Audit: Canonicals, Trailing Slashes & Sitemaps"
        },
        {
          slug: "ai-overviews-ai-mode-spam-policy-manipulation",
          anchor: "What Google Spam Policies Prohibit in AI Overviews & AI Mode"
        }
      ]}
    />
  );
}
