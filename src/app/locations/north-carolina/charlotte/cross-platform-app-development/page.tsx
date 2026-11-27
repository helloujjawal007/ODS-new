import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "north-carolina",
  "charlotte",
  "cross-platform-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="north-carolina"
      citySlug="charlotte"
      serviceSlug="cross-platform-app-development"
    />
  );
}
