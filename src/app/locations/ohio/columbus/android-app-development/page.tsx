import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "ohio",
  "columbus",
  "android-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="ohio"
      citySlug="columbus"
      serviceSlug="android-app-development"
    />
  );
}
