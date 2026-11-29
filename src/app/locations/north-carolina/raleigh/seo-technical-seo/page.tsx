import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "north-carolina",
  "raleigh",
  "seo-technical-seo"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="north-carolina"
      citySlug="raleigh"
      serviceSlug="seo-technical-seo"
    />
  );
}
