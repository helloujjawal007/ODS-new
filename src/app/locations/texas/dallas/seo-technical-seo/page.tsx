import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "texas",
  "dallas",
  "seo-technical-seo"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="texas"
      citySlug="dallas"
      serviceSlug="seo-technical-seo"
    />
  );
}
