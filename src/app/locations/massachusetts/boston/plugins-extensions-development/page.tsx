import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "massachusetts",
  "boston",
  "plugins-extensions-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="massachusetts"
      citySlug="boston"
      serviceSlug="plugins-extensions-development"
    />
  );
}
