import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "../[slug]/LocationDetailPage";

const SLUG = "new-hampshire";

export function generateMetadata() {
  return buildLocationMetadata(SLUG);
}

export default function Page() {
  const location = getLocationBySlug(SLUG);
  if (!location) notFound();
  return <LocationDetailPage location={location} />;
}
