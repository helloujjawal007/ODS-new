import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "california",
  "san-francisco",
  "salesforce-consulting"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="california"
      citySlug="san-francisco"
      serviceSlug="salesforce-consulting"
    />
  );
}
