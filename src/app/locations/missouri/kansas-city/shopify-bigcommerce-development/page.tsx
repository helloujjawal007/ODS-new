import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "missouri",
  "kansas-city",
  "shopify-bigcommerce-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="missouri"
      citySlug="kansas-city"
      serviceSlug="shopify-bigcommerce-development"
    />
  );
}
