import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "florida",
  "tampa",
  "ui-ux-design"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="florida"
      citySlug="tampa"
      serviceSlug="ui-ux-design"
    />
  );
}
