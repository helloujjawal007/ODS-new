import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "arizona";

export function generateMetadata() {
  return buildLocationMetadata(SLUG);
}

export default function Page() {
  const location = getLocationBySlug(SLUG);
  if (!location) notFound();
  return (
    <LocationDetailPage
      location={location}
      extraLinks={[
        {
          label: "Phoenix Headless Shopify & B2B Storefronts",
          sublabel: "Shopify Plus, Checkout Extensibility & ERP warehouse sync",
          href: "/locations/arizona/phoenix/shopify-bigcommerce-development/"
        },
        {
          label: "Los Angeles Media & Silicon Beach Android Engineering",
          sublabel: "Southwest Pacific Time native Kotlin mobile builds",
          href: "/locations/california/los-angeles/android-app-development/"
        }
      ]}
    />
  );
}
