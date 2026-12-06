import BlogPostPage, {
  generateMetadata as getBlogMetadata
} from "@/components/blog/BlogPostDetailPage";

const SLUG = "rag-hybrid-vector-search-postgresql-pgvector-production";

export function generateMetadata() {
  return getBlogMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function BlogPostRoutePage() {
  return <BlogPostPage params={Promise.resolve({ slug: SLUG })} />;
}
