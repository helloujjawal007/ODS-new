import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "illinois";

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
          label: "Chicago Crawl Budget & Core Web Vitals Audits",
          sublabel: "Next.js rendering, structured data & technical SEO recovery",
          href: "/locations/illinois/chicago/seo-technical-seo/"
        },
        {
          label: "Chicago Enterprise Apex & RevOps Systems",
          sublabel: "Salesforce CPQ, Sales Cloud & ERP integration consulting",
          href: "/locations/illinois/chicago/salesforce-consulting/"
        },
        {
          label: "Minneapolis Healthcare & B2B Product UX",
          sublabel: "Midwest accessible UI/UX design & Figma systems",
          href: "/locations/minnesota/minneapolis/ui-ux-design/"
        }
      ]}
    />
  );
}
