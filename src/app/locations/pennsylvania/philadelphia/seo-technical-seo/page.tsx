import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "pennsylvania",
  "philadelphia",
  "seo-technical-seo"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="pennsylvania"
      citySlug="philadelphia"
      serviceSlug="seo-technical-seo"
    />
  );
}
