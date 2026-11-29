import BlogPostPage, { generateMetadata as getBlogMetadata } from "../[slug]/BlogPostDetailPage";

export const dynamic = "force-dynamic";

const SLUG = "resolving-308-redirect-loops-canonical-desync-nextjs";

export async function generateMetadata() {
  return getBlogMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function Page() {
  return <BlogPostPage params={Promise.resolve({ slug: SLUG })} />;
}
