import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "michigan",
  "detroit",
  "ui-ux-design"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="michigan"
      citySlug="detroit"
      serviceSlug="ui-ux-design"
    />
  );
}
