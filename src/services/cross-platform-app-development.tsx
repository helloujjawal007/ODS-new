import ServiceDetailPage, {
  generateMetadata as getServiceMetadata
} from "@/components/services/ServiceDetailPage";

const SLUG = "cross-platform-app-development";

export function generateMetadata() {
  return getServiceMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function ServiceRoutePage() {
  return <ServiceDetailPage params={Promise.resolve({ slug: SLUG })} />;
}
