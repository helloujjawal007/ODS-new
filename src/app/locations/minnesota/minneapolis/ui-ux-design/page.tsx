import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "minnesota",
  "minneapolis",
  "ui-ux-design"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="minnesota"
      citySlug="minneapolis"
      serviceSlug="ui-ux-design"
    />
  );
}
