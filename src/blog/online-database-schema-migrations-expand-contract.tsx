import BlogPostPage, {
  generateMetadata as getBlogMetadata
} from "@/components/blog/BlogPostDetailPage";

const SLUG = "online-database-schema-migrations-expand-contract";

export function generateMetadata() {
  return getBlogMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function BlogPostRoutePage() {
  return <BlogPostPage params={Promise.resolve({ slug: SLUG })} />;
}
