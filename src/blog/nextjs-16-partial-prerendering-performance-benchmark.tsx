import BlogPostPage, {
  generateMetadata as getBlogMetadata
} from "@/components/blog/BlogPostDetailPage";

const SLUG = "nextjs-16-partial-prerendering-performance-benchmark";

export function generateMetadata() {
  return getBlogMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function BlogPostRoutePage() {
  return <BlogPostPage params={Promise.resolve({ slug: SLUG })} />;
}
