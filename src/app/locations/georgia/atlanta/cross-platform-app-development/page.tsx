import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "georgia",
  "atlanta",
  "cross-platform-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="georgia"
      citySlug="atlanta"
      serviceSlug="cross-platform-app-development"
    />
  );
}
