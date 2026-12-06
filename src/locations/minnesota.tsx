import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "minnesota";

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
          label: "Minneapolis Healthcare & B2B Product UX",
          sublabel: "WCAG-verified Figma design systems for Twin Cities teams",
          href: "/locations/minnesota/minneapolis/ui-ux-design/"
        },
        {
          label: "Chicago Enterprise Apex & RevOps Systems",
          sublabel: "Midwest Salesforce CRM & Event-Driven architecture",
          href: "/locations/illinois/chicago/salesforce-consulting/"
        }
      ]}
    />
  );
}
