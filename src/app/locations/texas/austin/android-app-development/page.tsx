import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "texas",
  "austin",
  "android-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="texas"
      citySlug="austin"
      serviceSlug="android-app-development"
    />
  );
}
