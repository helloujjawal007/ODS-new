import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "utah",
  "salt-lake-city",
  "salesforce-consulting"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="utah"
      citySlug="salt-lake-city"
      serviceSlug="salesforce-consulting"
    />
  );
}
