import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "pennsylvania";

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
          label: "New Jersey Enterprise Cloud & Life Sciences Tech",
          sublabel: "Princeton biopharma & Hudson corridor custom engineering",
          href: "/locations/new-jersey/"
        },
        {
          label: "Baltimore Product UI/UX & Accessibility Systems",
          sublabel: "Adjacent Mid-Atlantic Figma & React engineering partner",
          href: "/locations/maryland/baltimore/ui-ux-design/"
        }
      ]}
    />
  );
}
