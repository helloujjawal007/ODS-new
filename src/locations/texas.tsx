import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "texas";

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
          label: "Austin Kubernetes & Cloud Automation",
          sublabel: "EKS/GKE, Helm & FinOps infrastructure across Central Texas",
          href: "/locations/texas/austin/devops-consulting/"
        },
        {
          label: "Austin Swift & Healthtech iOS Builds",
          sublabel: "Native iOS & StoreKit 2 engineering for Silicon Hills teams",
          href: "/locations/texas/austin/ios-app-development/"
        },
        {
          label: "Austin BLE & Mobile Kotlin Systems",
          sublabel: "Native Android engineering for hardware & field-ops startups",
          href: "/locations/texas/austin/android-app-development/"
        },
        {
          label: "Houston Kotlin & Field Android Apps",
          sublabel: "Offline-first Android engineering for energy & logistics fleets",
          href: "/locations/texas/houston/android-app-development/"
        }
      ]}
    />
  );
}
