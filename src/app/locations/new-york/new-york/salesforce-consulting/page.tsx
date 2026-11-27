import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "new-york",
  "new-york",
  "salesforce-consulting"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="new-york"
      citySlug="new-york"
      serviceSlug="salesforce-consulting"
    />
  );
}
