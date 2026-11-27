import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "california",
  "los-angeles",
  "seo-technical-seo"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="california"
      citySlug="los-angeles"
      serviceSlug="seo-technical-seo"
    />
  );
}
