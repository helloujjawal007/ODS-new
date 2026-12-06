import { Metadata } from "next";
import LocationsHubPage from "@/components/locations/LocationsHubClient";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Software Engineering Hubs USA",
  description: "Explore our US software engineering presence across major state technology hubs. Next.js, Salesforce, and cloud development with US business hours overlap.",
  path: "/locations/",
  image: "/images/cloud_workspace_hero.webp"
});

export default function LocationsPage() {
  return <LocationsHubPage />;
}
