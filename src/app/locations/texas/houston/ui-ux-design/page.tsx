import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "texas",
  "houston",
  "ui-ux-design"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="texas"
      citySlug="houston"
      serviceSlug="ui-ux-design"
    />
  );
}
