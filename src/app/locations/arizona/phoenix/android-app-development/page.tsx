import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "arizona",
  "phoenix",
  "android-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="arizona"
      citySlug="phoenix"
      serviceSlug="android-app-development"
    />
  );
}
