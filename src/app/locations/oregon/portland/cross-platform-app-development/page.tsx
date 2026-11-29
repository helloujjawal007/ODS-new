import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "oregon",
  "portland",
  "cross-platform-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="oregon"
      citySlug="portland"
      serviceSlug="cross-platform-app-development"
    />
  );
}
