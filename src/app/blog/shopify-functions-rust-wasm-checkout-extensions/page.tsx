import BlogPostPage, { generateMetadata as getBlogMetadata } from "../[slug]/BlogPostDetailPage";

export const dynamic = "force-dynamic";

const SLUG = "shopify-functions-rust-wasm-checkout-extensions";

export async function generateMetadata() {
  return getBlogMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function Page() {
  return <BlogPostPage params={Promise.resolve({ slug: SLUG })} />;
}
