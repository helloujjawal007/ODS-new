import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "maryland",
  "baltimore",
  "ios-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="maryland"
      citySlug="baltimore"
      serviceSlug="ios-app-development"
    />
  );
}
