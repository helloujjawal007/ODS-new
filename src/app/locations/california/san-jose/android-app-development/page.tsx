import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "california",
  "san-jose",
  "android-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="california"
      citySlug="san-jose"
      serviceSlug="android-app-development"
    />
  );
}
