import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "utah",
  "salt-lake-city",
  "plugins-extensions-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="utah"
      citySlug="salt-lake-city"
      serviceSlug="plugins-extensions-development"
    />
  );
}
