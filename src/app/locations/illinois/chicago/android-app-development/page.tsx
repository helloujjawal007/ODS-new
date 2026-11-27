import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "illinois",
  "chicago",
  "android-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="illinois"
      citySlug="chicago"
      serviceSlug="android-app-development"
    />
  );
}
