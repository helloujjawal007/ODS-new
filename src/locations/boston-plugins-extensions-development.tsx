import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "massachusetts",
  "boston",
  "plugins-extensions-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="massachusetts"
      citySlug="boston"
      serviceSlug="plugins-extensions-development"
      extraLinks={[
        {
          label: "Manifest V3 Architecture & MV2 Migration Handbook",
          sublabel: "Avoid background service worker pitfalls before Chrome enforcement",
          href: "/blog/chrome-extension-manifest-v3-migration-guide/"
        },
        {
          label: "New Jersey Custom Software & Enterprise SaaS",
          sublabel: "Northeast corridor API and privacy-compliant web architecture",
          href: "/locations/new-jersey/"
        },
        {
          label: "Chicago Crawl Budget & Core Web Vitals Audits",
          sublabel: "Technical SEO & browser performance optimization",
          href: "/locations/illinois/chicago/seo-technical-seo/"
        }
      ]}
    />
  );
}
