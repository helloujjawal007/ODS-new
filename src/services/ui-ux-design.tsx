import ServiceDetailPage, {
  generateMetadata as getServiceMetadata
} from "@/components/services/ServiceDetailPage";

const SLUG = "ui-ux-design";

export function generateMetadata() {
  return getServiceMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function ServiceRoutePage() {
  return <ServiceDetailPage params={Promise.resolve({ slug: SLUG })} />;
}
