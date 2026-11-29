import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "utah",
  "salt-lake-city",
  "shopify-bigcommerce-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="utah"
      citySlug="salt-lake-city"
      serviceSlug="shopify-bigcommerce-development"
    />
  );
}
