import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "indiana",
  "indianapolis",
  "salesforce-consulting"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="indiana"
      citySlug="indianapolis"
      serviceSlug="salesforce-consulting"
    />
  );
}
