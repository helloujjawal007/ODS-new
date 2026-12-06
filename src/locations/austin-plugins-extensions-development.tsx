import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "texas",
  "austin",
  "plugins-extensions-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="texas"
      citySlug="austin"
      serviceSlug="plugins-extensions-development"
      extraLinks={[
        {
          label: "Chrome Extension Manifest V3 Migration Guide",
          sublabel: "Deep-dive on service workers, declarativeNetRequest & Chrome Web Store review",
          href: "/blog/chrome-extension-manifest-v3-migration-guide/"
        },
        {
          label: "Austin Kubernetes & Cloud Automation",
          sublabel: "Backends & CI/CD pipelines for Silicon Hills SaaS extensions",
          href: "/locations/texas/austin/devops-consulting/"
        },
        {
          label: "New Jersey Custom SaaS & Extension Backends",
          sublabel: "Tri-state enterprise API and compliance engineering",
          href: "/locations/new-jersey/"
        }
      ]}
    />
  );
}
