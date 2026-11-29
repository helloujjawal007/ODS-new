import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "nevada",
  "las-vegas",
  "devops-consulting"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="nevada"
      citySlug="las-vegas"
      serviceSlug="devops-consulting"
    />
  );
}
