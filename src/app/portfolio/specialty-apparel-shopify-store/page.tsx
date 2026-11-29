import PortfolioDetailPage, { generateMetadata as getPortfolioMetadata } from "../[slug]/PortfolioDetailPage";

export const dynamic = "force-dynamic";

const SLUG = "specialty-apparel-shopify-store";

export async function generateMetadata() {
  return getPortfolioMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function Page() {
  return <PortfolioDetailPage params={Promise.resolve({ slug: SLUG })} />;
}
