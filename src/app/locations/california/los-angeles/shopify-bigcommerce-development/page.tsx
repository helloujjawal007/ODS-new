import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "california",
  "los-angeles",
  "shopify-bigcommerce-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="california"
      citySlug="los-angeles"
      serviceSlug="shopify-bigcommerce-development"
    />
  );
}
