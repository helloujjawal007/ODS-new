import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "california",
  "san-diego",
  "shopify-bigcommerce-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="california"
      citySlug="san-diego"
      serviceSlug="shopify-bigcommerce-development"
    />
  );
}
