import PortfolioDetailPage, { generateMetadata as getPortfolioMetadata } from "../[slug]/PortfolioDetailPage";

export const dynamic = "force-dynamic";

const SLUG = "fleet-mobility-cross-platform-app";

export async function generateMetadata() {
  return getPortfolioMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function Page() {
  return <PortfolioDetailPage params={Promise.resolve({ slug: SLUG })} />;
}
