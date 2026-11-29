import BlogPostPage, { generateMetadata as getBlogMetadata } from "../[slug]/BlogPostDetailPage";

export const dynamic = "force-dynamic";

const SLUG = "shopify-headless-vs-liquid-os-2-architecture-guide";

export async function generateMetadata() {
  return getBlogMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function Page() {
  return <BlogPostPage params={Promise.resolve({ slug: SLUG })} />;
}
