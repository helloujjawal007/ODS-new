import BlogPostPage, {
  generateMetadata as getBlogMetadata
} from "@/components/blog/BlogPostDetailPage";

const SLUG = "hardening-content-security-policy-removing-x-powered-by";

export function generateMetadata() {
  return getBlogMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function BlogPostRoutePage() {
  return <BlogPostPage params={Promise.resolve({ slug: SLUG })} />;
}
