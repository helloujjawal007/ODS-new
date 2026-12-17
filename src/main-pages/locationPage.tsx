import { Metadata } from "next";
import LocationsHubPage from "@/components/locations/LocationsHubClient";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "IT Consulting Services USA",
  description: "IT consulting services USA businesses rely on across major state hubs. Next.js, Salesforce, and cloud engineering with US business hours overlap. Free consultation.",
  path: "/locations/",
  image: "/images/cloud_workspace_hero.webp"
});

export default function LocationsPage() {
  return <LocationsHubPage />;
}
