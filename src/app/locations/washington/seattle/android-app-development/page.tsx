import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "washington",
  "seattle",
  "android-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="washington"
      citySlug="seattle"
      serviceSlug="android-app-development"
    />
  );
}
