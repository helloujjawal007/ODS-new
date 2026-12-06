import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "tennessee";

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
          label: "Nashville CRM & Salesforce Engineering",
          sublabel: "Custom Apex, LWC & MuleSoft integration for Middle Tennessee",
          href: "/locations/tennessee/nashville/salesforce-consulting/"
        },
        {
          label: "Atlanta SaaS UI/UX Design Corridor",
          sublabel: "Southeast product design & Figma token engineering",
          href: "/locations/georgia/atlanta/ui-ux-design/"
        }
      ]}
    />
  );
}
