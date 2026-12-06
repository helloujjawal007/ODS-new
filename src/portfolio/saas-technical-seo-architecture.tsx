import PortfolioDetailPage, {
  generateMetadata as getPortfolioMetadata
} from "@/components/portfolio/PortfolioDetailPage";

const SLUG = "saas-technical-seo-architecture";

export function generateMetadata() {
  return getPortfolioMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function PortfolioRoutePage() {
  return <PortfolioDetailPage params={Promise.resolve({ slug: SLUG })} />;
}
