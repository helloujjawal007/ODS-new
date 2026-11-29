import ServiceDetailPage, { generateMetadata as getServiceMetadata } from "../[slug]/ServiceDetailPage";

export const dynamic = "force-dynamic";

const SLUG = "plugins-extensions-development";

export async function generateMetadata() {
  return getServiceMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function Page() {
  return <ServiceDetailPage params={Promise.resolve({ slug: SLUG })} />;
}
