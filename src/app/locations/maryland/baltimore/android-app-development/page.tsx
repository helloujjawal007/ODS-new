import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "maryland",
  "baltimore",
  "android-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="maryland"
      citySlug="baltimore"
      serviceSlug="android-app-development"
    />
  );
}
