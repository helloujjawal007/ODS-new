import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "california";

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
          label: "Los Angeles Media & Silicon Beach Android Engineering",
          sublabel: "Native Kotlin, Jetpack Compose & Media3 OTT apps",
          href: "/locations/california/los-angeles/android-app-development/"
        },
        {
          label: "San Diego BLE & Hardware Kotlin Apps",
          sublabel: "Southern California connected-device Android engineering",
          href: "/locations/california/san-diego/android-app-development/"
        },
        {
          label: "Phoenix Headless Shopify & B2B Storefronts",
          sublabel: "Southwest e-commerce and NetSuite wholesale integrations",
          href: "/locations/arizona/phoenix/shopify-bigcommerce-development/"
        }
      ]}
    />
  );
}
