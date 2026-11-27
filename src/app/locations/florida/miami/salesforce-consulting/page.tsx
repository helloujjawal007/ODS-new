import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "florida",
  "miami",
  "salesforce-consulting"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="florida"
      citySlug="miami"
      serviceSlug="salesforce-consulting"
    />
  );
}
