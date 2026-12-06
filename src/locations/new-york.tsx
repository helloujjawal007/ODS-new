import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "new-york";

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
          label: "New Jersey FinTech & S332 Compliant Software",
          sublabel: "Jersey City, Princeton & Newark engineering partner corridor",
          href: "/locations/new-jersey/"
        },
        {
          label: "Chicago Enterprise Apex & RevOps Systems",
          sublabel: "Financial services CRM & Kafka integration engineering",
          href: "/locations/illinois/chicago/salesforce-consulting/"
        },
        {
          label: "Baltimore Digital Product & UI/UX Systems",
          sublabel: "WCAG-audited Figma systems across the Northeast corridor",
          href: "/locations/maryland/baltimore/ui-ux-design/"
        }
      ]}
    />
  );
}
