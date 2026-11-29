import PortfolioDetailPage, { generateMetadata as getPortfolioMetadata } from "../[slug]/PortfolioDetailPage";

export const dynamic = "force-dynamic";

const SLUG = "saas-technical-seo-architecture";

export async function generateMetadata() {
  return getPortfolioMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function Page() {
  return <PortfolioDetailPage params={Promise.resolve({ slug: SLUG })} />;
}
