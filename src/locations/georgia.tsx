import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "georgia";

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
          label: "Atlanta Figma Systems & SaaS UX Audits",
          sublabel: "Midtown & Buckhead UI/UX design systems and conversion flows",
          href: "/locations/georgia/atlanta/ui-ux-design/"
        },
        {
          label: "Nashville CRM & Salesforce Engineering",
          sublabel: "Regional Southeast Apex, LWC & RevOps automation",
          href: "/locations/tennessee/nashville/salesforce-consulting/"
        }
      ]}
    />
  );
}
